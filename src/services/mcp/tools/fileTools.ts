import { errorText } from '@/utils/errors';
import { dirnameOf, extensionOf, isOpnName } from '@/utils/filePath';
import { ScopeEscapeError } from '../fileScopeError';
import { FileTextDecodingError } from '../fileTextError';
import { isTauri } from '@/utils/platform';
import { detectXmlFlavor, parseOpenedFile, readFormatInput, type FormatInput } from '@/services/formatRegistry';
import { runProjectFileWrite } from '@/services/fileAccess/writeCoordinator';
import { isOpnBytes, OPN_FILE_KEYS } from '@/services/opn';
import { opnBytesOf } from '@/state/opnSave';
import type { OpenedImport } from '@/services/importTypes';
import { bindExpectedDoc, buildEnvelope, guardNonTransactional, postAwaitGuards, toolError } from './runtime';
import { guardBridgeFlags } from './documentTools';
import type { McpToolAnnotations, McpToolDef, McpToolResult } from '../contracts';
import { writeUserFileTauri } from '@/services/fileAccess/atomicWrite';
import { compareFilePaths, missingTarget, type FileIdentityFs } from '@/services/fileAccess/fileIdentity';
import type { FileRef } from '@/services/fileAccess';
import type { AppState } from '@/state/appStore';

const OPEN_DOCUMENT_TARGET_REFUSAL = (path: string) => `'${path}' is the file of another open document. Writing here ` +
  'would replace that document\'s file. Export to another path, or close that document first.';

const DOCUMENT_CHANGED_DURING_EXPORT = 'The document changed while the export waited for another save. Nothing was written. Retry the export.';

export interface McpFileFs extends FileIdentityFs {
  homeDir(): Promise<string>;
  exists(path: string): Promise<boolean>;
  writeUserBytes(path: string, bytes: Uint8Array): Promise<void>;
  readTextFile(path: string): Promise<string>;
  readFile(path: string): Promise<Uint8Array>;
  confine?(path: string): Promise<string | null>;
}

export async function realFs(): Promise<McpFileFs> {
  if (!isTauri()) {
    throw new Error(
      'The file tools only work in the desktop app (Tauri): the browser version has no direct file system ' +
      'access. Use File → Open/Export there.',
    );
  }
  const { exists, stat, readTextFile, readFile, mkdir } = await import('@tauri-apps/plugin-fs');
  const { homeDir } = await import('@tauri-apps/api/path');
  return {
    homeDir: () => homeDir(),
    exists: (p) => exists(p),
    stat: (p) => stat(p),
    readTextFile: (p) => readTextFile(p),
    readFile: (p) => readFile(p),
    writeUserBytes: async (p, bytes) => {
      const dir = dirnameOf(p).replace(/\\/g, '/');
      if (dir) await mkdir(dir, { recursive: true });
      await writeUserFileTauri(p, bytes);
    },
  };
}

export const fileToolDeps: { getFs: () => Promise<McpFileFs> } = { getFs: realFs };


// --- Padnormalisatie + scope ---------------------------------------------------------------------

/**
 * Normaliseer een ABSOLUUT pad: backslashes → `/`, `.`/lege segmenten weg, `..` opgelost, geen
 * afsluitende slash. Retourneert `null` voor een relatief pad of een `..` dat boven de wortel klimt —
 * beide zijn per definitie niet te scopen en worden geweigerd. Bewust een eigen implementatie: het
 * Node-`path`-pakket bestaat niet in de webview-build.
 */
export function normalizeAbsolutePath(input: string): string | null {
  const unified = input.replace(/\\/g, '/');
  // UNC- en devicepaden mogen niet stil een lokaal POSIX-pad worden (knownbug 213).
  if (unified.startsWith('//')) return null;
  let root = '';
  let rest: string;
  const drive = /^([A-Za-z]:)\//.exec(unified); // Windows: C:/…
  if (drive) {
    root = drive[1];
    rest = unified.slice(drive[1].length);
  } else if (unified.startsWith('/')) {
    rest = unified;
  } else {
    return null; // relatief pad — er is geen werkmap-begrip aan deze kant van de bridge
  }
  const out: string[] = [];
  for (const seg of rest.split('/')) {
    if (seg === '' || seg === '.') continue;
    if (seg === '..') {
      if (out.length === 0) return null; // klimt boven de wortel uit
      out.pop();
      continue;
    }
    out.push(seg);
  }
  return `${root}/${out.join('/')}`;
}

/** Uitkomst van de scope-controle: het genormaliseerde pad, of een uitleg waarom het buiten de scope valt. */
type ScopeCheck = { ok: true; path: string } | { ok: false; reason: string };

/**
 * Controleer of `input` binnen de `$HOME`-fs-scope valt. `~`/`~/…` wordt eerst naar
 * de home-map geëxpandeerd (comfort — het resultaat ligt per definitie binnen de scope). Vergelijking
 * gebeurt op genormaliseerde paden; bij een Windows-driveletter hoofdletterongevoelig.
 */
export function checkScope(home: string, input: string): ScopeCheck {
  const expanded = input === '~' || input.startsWith('~/') || input.startsWith('~\\')
    ? `${home.replace(/[\\/]+$/, '')}/${input.slice(2)}`
    : input;
  if ([expanded, home].some(path => path.replace(/\\/g, '/').startsWith('//'))) {
    return {
      ok: false,
      reason: 'UNC/network and Windows device paths are not supported by the file tools. ' +
        'Use a local absolute path and a local home/working folder instead; no file was read or written.',
    };
  }
  const target = normalizeAbsolutePath(expanded);
  const root = normalizeAbsolutePath(home);
  if (target === null || root === null) {
    return {
      ok: false,
      reason:
        `Path '${input}' is not usable: give an ABSOLUTE path inside '${home}' (a relative path, or a path ` +
        'that climbs above the root via \'..\', is refused).',
    };
  }
  const windows = /^[A-Za-z]:/.test(target) || /^[A-Za-z]:/.test(root);
  const t = windows ? target.toLowerCase() : target;
  const r = windows ? root.toLowerCase() : root;
  const prefix = r.endsWith('/') ? r : `${r}/`;
  if (!t.startsWith(prefix)) {
    return {
      ok: false,
      reason:
        `Path '${input}' is outside the allowed file scope. The app may only read and write inside the home ` +
        `folder '${home}'; choose a path inside it.`,
    };
  }
  return { ok: true, path: target };
}

const SCHEDULE_EXTENSIONS = ['opn', 'xml', 'xer', 'mpp', 'csv'] as const;
type ScheduleExtension = typeof SCHEDULE_EXTENSIONS[number];
type ScheduleFormat = 'OPN' | 'CSV' | 'P6-XML' | 'MSPDI-XML' | 'MPP14' | 'XER';

function scheduleExtensionOf(path: string): ScheduleExtension | null {
  const ext = extensionOf(path);
  return SCHEDULE_EXTENSIONS.find(known => known === ext) ?? null;
}

const UNSUPPORTED_FILE = (path: string) => `'${path}' is not a schedule file this tool opens. It opens OpenPlanner ` +
  'project files (.opn), MS Project XML or P6 XML (.xml), Primavera XER (.xer), MS Project (.mpp) and CSV (.csv).';

function formatOf(extension: ScheduleExtension, content: string): ScheduleFormat {
  switch (extension) {
    case 'opn': return 'OPN';
    case 'csv': return 'CSV';
    case 'mpp': return 'MPP14';
    case 'xer': return 'XER';
    case 'xml': return detectXmlFlavor(content) === 'p6' ? 'P6-XML' : 'MSPDI-XML';
  }
}

const EXPORT_ANNOTATIONS: McpToolAnnotations = {
  readOnlyHint: false,
  destructiveHint: false,
  idempotentHint: false,
  openWorldHint: true,
};

const IMPORT_ANNOTATIONS: McpToolAnnotations = {
  readOnlyHint: false,
  destructiveHint: true,
  idempotentHint: false,
  openWorldHint: true,
};

async function openDocumentWithFile(state: AppState, fs: McpFileFs, path: string): Promise<boolean> {
  const others = state.getOpenDocumentPayloads().flatMap(({ id, payload }) => (
    id !== state.activeDocumentId && payload.filePath && !payload.fileHandle && !payload.siteFileId ? [payload.filePath] : []));
  if (others.length === 0) return false;
  try {
    await fs.stat(path);
  } catch (error) {
    if (missingTarget(error)) return false;
  }
  for (const other of others) {
    if (await compareFilePaths(fs, path, other) !== 'different') return true;
  }
  return false;
}

function sameDocumentContent(a: AppState, b: AppState): boolean {
  return a.activeDocumentId === b.activeDocumentId && OPN_FILE_KEYS.every(key => a[key] === b[key]);
}

export const fileTools: McpToolDef[] = [
  {
    name: 'planner_export_opn',
    description:
      'Write the active document to an OpenPlanner project file (.opn, one SQLite database per project) inside the home ' +
      'folder. The path must end in .opn. An existing file is only replaced with `overwrite: true`, and only when it is ' +
      'already an OpenPlanner .opn file. The file of another open document is refused, even with `overwrite: true`. ' +
      'The document itself does not change: its save target and unsaved state stay as ' +
      'they are. Open the file again with planner_import_schedule.',
    kind: 'other',
    batchable: false,
    inputSchema: {
      type: 'object',
      properties: {
        path: { type: 'string', description: 'Absolute, or starting with ~. Ends in .opn.' },
        overwrite: { type: 'boolean' },
      },
      required: ['path'],
      additionalProperties: false,
    },
    annotations: EXPORT_ANNOTATIONS,
    handler: async (args, ctx): Promise<McpToolResult> => {
      const blocked = guardNonTransactional(ctx);
      if (blocked) return blocked;
      const raw = (args ?? {}) as { path?: unknown; overwrite?: unknown };
      if (typeof raw.path !== 'string' || raw.path.trim() === '') {
        return toolError(ctx, 'VALIDATION', 'Parameter \'path\' (text) is required: the absolute target path of the .opn file.');
      }
      if (raw.overwrite !== undefined && typeof raw.overwrite !== 'boolean') {
        return toolError(ctx, 'VALIDATION', 'Parameter \'overwrite\' must be true or false.');
      }
      if (!isOpnName(raw.path.trim())) {
        return toolError(ctx, 'VALIDATION', 'The path must end in .opn: this tool writes an OpenPlanner project file.');
      }
      const overwrite = raw.overwrite === true;
      let fs: McpFileFs;
      try {
        fs = await fileToolDeps.getFs();
      } catch (e) {
        return toolError(ctx, 'INTERNAL', errorText(e));
      }
      let path: string;
      let existed: boolean;
      try {
        const scope = checkScope(await fs.homeDir(), raw.path);
        if (!scope.ok) return toolError(ctx, 'SCOPE', scope.reason);
        path = scope.path;
        const escaped = await fs.confine?.(path);
        if (escaped) return toolError(ctx, 'SCOPE', escaped);
        existed = await fs.exists(path);
        if (existed && !overwrite) {
          return toolError(ctx, 'VALIDATION', `A file already exists at '${path}'. Pass 'overwrite': true to replace it, or choose another ` +
            'path — the AI does not overwrite on its own.');
        }
        if (existed && !isOpnBytes(await fs.readFile(path))) {
          return toolError(ctx, 'VALIDATION', `'${path}' exists and is not an OpenPlanner .opn file. Nothing was written. Choose another path.`);
        }
      } catch (e) {
        return toolError(ctx, e instanceof ScopeEscapeError ? 'SCOPE' : 'INTERNAL', `Could not check the target path: ${errorText(e)}`);
      }
      const lateBlocked = postAwaitGuards(ctx) ?? guardNonTransactional(ctx);
      if (lateBlocked) return lateBlocked;
      const state = ctx.app.store.getState();
      const openElsewhere = existed && await openDocumentWithFile(state, fs, path);
      const identityBlocked = postAwaitGuards(ctx) ?? guardNonTransactional(ctx);
      if (identityBlocked) return identityBlocked;
      if (openElsewhere) return toolError(ctx, 'VALIDATION', OPEN_DOCUMENT_TARGET_REFUSAL(path));
      let bytes: Uint8Array;
      try {
        bytes = await opnBytesOf(state);
      } catch (e) {
        return toolError(ctx, 'INTERNAL', `The .opn file could not be made: ${errorText(e)}`);
      }
      const writeError = await runProjectFileWrite(async () => {
        const waitBlocked = postAwaitGuards(ctx) ?? guardNonTransactional(ctx);
        if (waitBlocked) return waitBlocked;
        if (!sameDocumentContent(state, ctx.app.store.getState())) return toolError(ctx, 'VALIDATION', DOCUMENT_CHANGED_DURING_EXPORT);
        try {
          await fs.writeUserBytes(path, bytes);
        } catch (e) {
          return toolError(ctx, e instanceof ScopeEscapeError ? 'SCOPE' : 'INTERNAL', `Writing to '${path}' failed: ${errorText(e)}`);
        }
        return null;
      }, () => toolError(ctx, 'VALIDATION', 'The app is closing or installing an update. Nothing was written.'));
      if (writeError) return writeError;
      return {
        ok: true,
        envelope: buildEnvelope(ctx),
        data: { path, byteLength: bytes.byteLength, tasks: state.tasks.length, overwritten: existed },
      };
    },
  },
  {
    name: 'planner_import_schedule',
    description:
      'Open a schedule file (.opn, .xml from P6 or MS Project, .csv, .xer, .mpp) inside the home folder in a ' +
      'new active tab (an empty, unchanged active tab is reused); nothing is merged. Tell the user what is lost: CSV has ' +
      'no calendar (dates can shift), resources or assignments; P6 XML maps Nonlabor resources to EQUIPMENT; MPP has no ' +
      'baselines or custom fields. Also pass on `notice`. Use `documents` in the response (one file can open several). ' +
      'Ids are per document; rebuild calendars with planner_update_calendar.',
    kind: 'other',
    batchable: false,
    inputSchema: {
      type: 'object',
      properties: {
        path: { type: 'string', description: 'Absolute, or starting with ~.' },
      },
      required: ['path'],
      additionalProperties: false,
    },
    annotations: IMPORT_ANNOTATIONS,
    handler: async (args, ctx): Promise<McpToolResult> => {
      const blocked = guardBridgeFlags(ctx);
      if (blocked) return blocked;
      const raw = (args ?? {}) as { path?: unknown };
      if (typeof raw.path !== 'string' || raw.path.trim() === '') {
        return toolError(ctx, 'VALIDATION', 'Parameter \'path\' (text) is required: the absolute path of the file to import.');
      }

      let fs: McpFileFs;
      try {
        fs = await fileToolDeps.getFs();
      } catch (e) {
        return toolError(ctx, 'INTERNAL', errorText(e));
      }

      let path: string;
      try {
        const scope = checkScope(await fs.homeDir(), raw.path);
        if (!scope.ok) return toolError(ctx, 'SCOPE', scope.reason);
        path = scope.path;
        const escaped = await fs.confine?.(path);
        if (escaped) return toolError(ctx, 'SCOPE', escaped);
      } catch (e) {
        return toolError(ctx, e instanceof ScopeEscapeError ? 'SCOPE' : 'INTERNAL', `Could not check the source path: ${errorText(e)}`);
      }
      const extension = scheduleExtensionOf(path);
      if (extension === null) return toolError(ctx, 'VALIDATION', UNSUPPORTED_FILE(path));

      let input: FormatInput;
      try {
        input = await readFormatInput(path, fs);
      } catch (e) {
        const code = e instanceof ScopeEscapeError ? 'SCOPE' : e instanceof FileTextDecodingError ? 'VALIDATION' : 'NOT_FOUND';
        return toolError(ctx, code, `Could not read '${path}': ${errorText(e)}`);
      }

      let parsed: OpenedImport;
      try {
        parsed = await parseOpenedFile(input);
      } catch (e) {
        return toolError(ctx, 'VALIDATION', `'${path}' could not be read as a schedule: ${errorText(e)}`);
      }

      const format = formatOf(extension, input.text ?? '');
      const ref: FileRef = { kind: 'path', path };
      const lateBlocked = postAwaitGuards(ctx);
      if (lateBlocked) return lateBlocked;
      const opened = ctx.app.store.getState().openAsDocument(parsed, { name: path, ref });
      bindExpectedDoc(ctx);

      const after = ctx.app.store.getState();
      const payloadById = new Map(after.getOpenDocumentPayloads().map(document => [
        document.id,
        document.payload,
      ]));
      const conversionById = new Map((opened.minuteModelConversions ?? []).map(c => [c.documentId, c]));
      const documents = opened.documentIds.map(documentId => {
        const payload = payloadById.get(documentId);
        if (!payload) throw new Error(`Opened document '${documentId}' is missing after the import`);
        const conversion = conversionById.get(documentId);
        return {
          documentId,
          projectId: payload.project.id,
          projectName: payload.project.name,
          tasks: payload.tasks.length,
          sequences: payload.sequences.length,
          resources: payload.resources.length,
          filePath: payload.filePath,
          ...(conversion ? { minuteModelConversion: {
            shiftedTasks: conversion.shifted.length,
            maxShiftWorkdays: conversion.maxWorkdays,
          } } : {}),
        };
      });
      const notices: string[] = [];
      for (const document of documents) {
        if (!document.minuteModelConversion) continue;
        const { shiftedTasks, maxShiftWorkdays } = document.minuteModelConversion;
        notices.push(
          `${documents.length > 1 ? `Document '${document.documentId}': the` : 'The'} dates in this file ` +
          'were not calculated in minutes, so opening ' +
          `recalculated it: ${shiftedTasks} task${shiftedTasks === 1 ? ' has' : 's have'} a different start ` +
          `or finish; the largest shift is ${maxShiftWorkdays} workdays. Saving or exporting now writes the ` +
          'new dates; planner_undo restores the recorded dates (Dates as recorded). Tell the user.',
        );
      }
      if (format === 'CSV') {
        notices.push('CSV contains no calendar (the document now runs on the DEFAULT calendar — dates may differ) and no resources/assignments.');
      } else if (format === 'P6-XML') {
        notices.push('P6 XML: Nonlabor resources were imported as EQUIPMENT.');
      } else if (format === 'MPP14') {
        notices.push('MPP import is read-only (best effort; baselines and custom fields are not included). Saving writes an OpenPlanner .opn file; export to MS Project = MSPDI XML.');
      } else if (format === 'XER') {
        notices.push(
          `XER import is read-only; this step imports ${documents.length} non-empty P6 project` +
          `${documents.length === 1 ? '' : 's'} as ${documents.length} document` +
          `${documents.length === 1 ? '' : 's'}. Saving writes an OpenPlanner .opn file.`,
        );
      }
      if (format !== 'OPN') {
        notices.push('The document has NO save target yet: saving writes an OpenPlanner .opn file, so the source file is not overwritten — the user chooses a path when saving.');
      }
      return {
        ok: true,
        envelope: buildEnvelope(ctx),
        data: {
          documentId: after.activeDocumentId,
          documentsOpened: documents.length,
          documents,
          path,
          format,
          reusedActiveTab: opened.reusedActiveTab,
          filePath: after.filePath,
          tasks: after.tasks.length,
          sequences: after.sequences.length,
          resources: after.resources.length,
          notice: notices.length > 0 ? notices.join(' ') : undefined,
        },
      };
    },
  },
];
