import type { XerWriteInput, XerWriteResult } from '@/services/xerWriteTypes';
import type { BuiltInProfileId } from '@/types/project';
import { precomputeSha256 } from '@/services/xerSourceArchive';
import { readCSV } from '@/services/csv/csvReader';
import { readMSPDI } from '@/services/msproject/mspdiReader';
import type { ImportLabels, OpenedImport } from '@/services/importTypes';
import type { FileFilter, FileRef } from '@/services/fileAccess/fileAccessTypes';
import { basename, extensionOf } from '@/utils/filePath';

export interface FormatInput { name: string; text?: string; bytes?: Uint8Array }

interface ReadFormat {
  id: string;
  extensions: string[];
  kind: 'text' | 'binary';
  filterName: string;
  canBeSaveTarget?: boolean;
  read(input: FormatInput, labels?: ImportLabels): Promise<OpenedImport>;
}

function xmlRootElement(content: string): { localName: string; namespace: string } | null {
  let i = content.charCodeAt(0) === 0xfeff ? 1 : 0;
  for (;;) {
    while (i < content.length && /\s/.test(content[i])) i++;
    if (content.startsWith('<?', i)) {
      const end = content.indexOf('?>', i + 2);
      if (end < 0) return null;
      i = end + 2;
    } else if (content.startsWith('<!--', i)) {
      const end = content.indexOf('-->', i + 4);
      if (end < 0) return null;
      i = end + 3;
    } else if (content.startsWith('<!', i)) {
      const bracket = content.indexOf('[', i);
      const close = content.indexOf('>', i);
      if (close < 0) return null;
      const end = bracket >= 0 && bracket < close ? content.indexOf(']>', bracket) : close - 1;
      if (end < 0) return null;
      i = end + 2;
    } else {
      break;
    }
  }
  const startTag = /<([A-Za-z_][\w.-]*)(?::([A-Za-z_][\w.-]*))?((?:\s+[^\s=>/]+\s*=\s*(?:"[^"]*"|'[^']*'))*)\s*\/?>/y;
  startTag.lastIndex = i;
  const tag = startTag.exec(content);
  if (!tag) return null;
  const prefix = tag[2] ? tag[1] : '';
  const localName = tag[2] ?? tag[1];
  const nsAttr = prefix ? `xmlns:${prefix}` : 'xmlns';
  let namespace = '';
  for (const m of tag[3].matchAll(/([^\s=]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g)) {
    if (m[1] === nsAttr) namespace = m[2] ?? m[3] ?? '';
  }
  return { localName, namespace };
}

export function detectXmlFlavor(content: string): 'p6' | 'mspdi' | null {
  const root = xmlRootElement(content);
  if (!root) return null;
  if (root.localName === 'APIBusinessObjects' || root.namespace.startsWith('http://xmlns.oracle.com/Primavera')) return 'p6';
  if (root.localName === 'Project' && (root.namespace === '' || root.namespace.startsWith('http://schemas.microsoft.com/project'))) return 'mspdi';
  return null;
}

export class UnknownScheduleXmlError extends Error {
  readonly xmlCode = 'XML_UNKNOWN_SCHEDULE';
  constructor() {
    super('Unknown XML format: the root element is not an MS Project (Project) or Primavera P6 (APIBusinessObjects) schedule');
    this.name = 'UnknownScheduleXmlError';
  }
}

async function parseProjectXml(content: string): Promise<OpenedImport> {
  const flavor = detectXmlFlavor(content);
  if (flavor === 'p6') {
    const { readP6XMLDocuments } = await import('@/services/p6/p6xmlReader');
    return readP6XMLDocuments(content);
  }
  if (flavor === 'mspdi') return readMSPDI(content);
  throw new UnknownScheduleXmlError();
}

export class UnsupportedFileError extends Error {
  readonly unsupportedCode: 'ifc' | 'unknown';
  constructor(name: string) {
    super(`Unsupported file type: ${name}`);
    this.name = 'UnsupportedFileError';
    this.unsupportedCode = extensionOf(name) === 'ifc' ? 'ifc' : 'unknown';
  }
}

const OPN_FORMAT: ReadFormat = {
  id: 'opn', extensions: ['opn'], kind: 'binary', filterName: 'OpenPlanner Files', canBeSaveTarget: true,
  read: async (i) => {
    if (!i.bytes) throw new Error('OPN requires binary content');
    const { readOpn } = await import('@/services/opn');
    return { ...(await readOpn(i.bytes)), opnRead: true };
  },
};

const UNSUPPORTED_FORMAT: ReadFormat = {
  id: 'unsupported', extensions: [], kind: 'binary', filterName: '',
  read: async (i) => { throw new UnsupportedFileError(i.name); },
};

const READ_FORMATS: ReadFormat[] = [
  OPN_FORMAT,
  { id: 'csv', extensions: ['csv'], kind: 'text', filterName: 'CSV Files',
    read: async (i) => readCSV(i.text ?? '') },
  { id: 'xml', extensions: ['xml'], kind: 'text', filterName: 'XML Files',
    read: async (i) => parseProjectXml(i.text ?? '') },
  { id: 'mpp', extensions: ['mpp'], kind: 'binary', filterName: 'MS Project Files',
    read: async (i, labels) => {
      if (!i.bytes) throw new Error('MPP requires binary content');
      const { readMPP } = await import('@/services/mpp/mppReader');
      return readMPP(i.bytes, labels);
    } },
  { id: 'xer', extensions: ['xer'], kind: 'binary', filterName: 'Primavera XER Files',
    read: async (i) => {
      if (!i.bytes) throw new Error('XER requires original binary content');
      const { readXER } = await import('@/services/xer/xerReader');
      await precomputeSha256(i.bytes);
      return readXER(i.bytes);
    } },
];

export function readFormatForFile(name: string): ReadFormat {
  const ext = extensionOf(name);
  return READ_FORMATS.find((f) => f.extensions.includes(ext)) ?? UNSUPPORTED_FORMAT;
}

export const OPN_FILE_FILTERS: readonly FileFilter[] = [{ name: OPN_FORMAT.filterName, extensions: OPN_FORMAT.extensions }];

export function isReadableFileName(name: string): boolean {
  const base = basename(name);
  const dot = base.lastIndexOf('.');
  if (dot < 0) return false;
  const ext = base.slice(dot + 1).toLowerCase();
  return READ_FORMATS.some((f) => f.extensions.includes(ext));
}

export function openDialogFilters(): FileFilter[] {
  const formats = READ_FORMATS;
  return [
    { name: 'All Supported', extensions: formats.flatMap((f) => f.extensions) },
    ...formats.map((f) => ({ name: f.filterName, extensions: f.extensions })),
  ];
}

export function binaryExtensions(): string[] {
  return READ_FORMATS.filter((f) => f.kind === 'binary').flatMap((f) => f.extensions);
}

export function readsAsBytes(name: string): boolean {
  return readFormatForFile(name).kind === 'binary';
}

export function allReadFormats(): readonly ReadFormat[] {
  return READ_FORMATS;
}

export function parseOpenedFile(input: FormatInput, labels?: ImportLabels): Promise<OpenedImport> {
  return readFormatForFile(input.name).read(input, labels);
}

export interface FormatIO {
  readTextFile(path: string): Promise<string>;
  readFile(path: string): Promise<Uint8Array>;
}

export async function readFormatInput(name: string, io: FormatIO): Promise<FormatInput> {
  return readsAsBytes(name) ? { name, bytes: await io.readFile(name) } : { name, text: await io.readTextFile(name) };
}

export function saveTargetFor(
  readFormat: ReadFormat,
  ref: FileRef | null,
  name: string,
): { filePath: string | null; fileHandle: FileSystemFileHandle | null; siteFileId: string | null } {
  if (!readFormat.canBeSaveTarget) return { filePath: null, fileHandle: null, siteFileId: null };
  return {
    filePath: ref?.kind === 'path' ? ref.path : name,
    fileHandle: ref?.kind === 'handle' ? ref.handle : null,
    siteFileId: ref?.kind === 'site' ? ref.id : null,
  };
}

export function importErrorMessageKey(
  err: unknown,
):
  | 'opn.open.ifcUnsupported'
  | 'opn.open.unsupportedFile'
  | 'opn.open.newer'
  | 'opn.open.invalid'
  | 'notifications.openFailed'
  | 'notifications.xmlUnknownSchedule'
  | 'notifications.mppEncrypted'
  | 'notifications.mppLegacy'
  | 'notifications.mppInvalidContainer'
  | 'notifications.xerInvalidInput'
  | 'notifications.xerInvalidFile'
  | 'notifications.xerInvalidEncoding'
  | 'notifications.xerDuplicateTable'
  | 'notifications.xerMissingRequiredColumns'
  | 'notifications.xerMissingRequiredValue'
  | 'notifications.xerAmbiguousDecimal'
  | 'notifications.xerInvalidNumberFormat'
  | 'notifications.xerInvalidNumber'
  | 'notifications.xerSingleProjectRequired'
  | 'notifications.xerEmptyProject'
  | 'notifications.xerDuplicateId'
  | 'notifications.xerAmbiguousLocalRelation'
  | 'notifications.xerDanglingLocalRelation' {
  const typed = err as { name?: string; mppCode?: string; xerCode?: string; xmlCode?: string; cfbCode?: string; code?: string; unsupportedCode?: string } | null | undefined;
  if (typed?.name === 'UnsupportedFileError') return typed.unsupportedCode === 'ifc' ? 'opn.open.ifcUnsupported' : 'opn.open.unsupportedFile';
  if (typed?.name === 'OpnError') {
    if (typed.code === 'newer-version') return 'opn.open.newer';
    if (typed.code === 'not-opn' || typed.code === 'corrupt') return 'opn.open.invalid';
    return 'notifications.openFailed';
  }
  if (typed?.xmlCode === 'XML_UNKNOWN_SCHEDULE') return 'notifications.xmlUnknownSchedule';
  if (typed?.cfbCode === 'CFB_INVALID') return 'notifications.mppInvalidContainer';
  if (typed?.mppCode === 'MPP_ENCRYPTED') return 'notifications.mppEncrypted';
  if (typed?.mppCode === 'MPP_LEGACY') return 'notifications.mppLegacy';
  const xerKeys = {
    XER_INVALID_INPUT: 'notifications.xerInvalidInput',
    XER_INVALID_FILE: 'notifications.xerInvalidFile',
    XER_INVALID_ENCODING: 'notifications.xerInvalidEncoding',
    XER_DUPLICATE_TABLE: 'notifications.xerDuplicateTable',
    XER_MISSING_REQUIRED_COLUMNS: 'notifications.xerMissingRequiredColumns',
    XER_MISSING_REQUIRED_VALUE: 'notifications.xerMissingRequiredValue',
    XER_AMBIGUOUS_DECIMAL: 'notifications.xerAmbiguousDecimal',
    XER_INVALID_NUMBER_FORMAT: 'notifications.xerInvalidNumberFormat',
    XER_INVALID_NUMBER: 'notifications.xerInvalidNumber',
    XER_SINGLE_PROJECT_REQUIRED: 'notifications.xerSingleProjectRequired',
    XER_EMPTY_PROJECT: 'notifications.xerEmptyProject',
    XER_DUPLICATE_ID: 'notifications.xerDuplicateId',
    XER_AMBIGUOUS_LOCAL_RELATION: 'notifications.xerAmbiguousLocalRelation',
    XER_DANGLING_LOCAL_RELATION: 'notifications.xerDanglingLocalRelation',
  } as const;
  if (typed?.xerCode && typed.xerCode in xerKeys) {
    return xerKeys[typed.xerCode as keyof typeof xerKeys];
  }
  return 'notifications.openFailed';
}

export async function writeXerExport(input: XerWriteInput): Promise<XerWriteResult> {
  const { writeXER } = await import('@/services/xer/xerWriter');
  return writeXER(input);
}

export type ExportFormat = 'csv' | 'mspdi' | 'p6' | 'xer' | 'progress-xlsx';

interface ExportFormatMeta {
  format: ExportFormat;
  icon: string;
  labelKey: string;
  descKey: string;
  shortLabelKey?: string;
  experimental?: boolean;
  recommendedProfile?: BuiltInProfileId;
}

export const EXPORT_FORMATS = [
  { format: 'progress-xlsx', icon: 'XLSX', labelKey: 'export.progressXlsxLabel', descKey: 'export.progressXlsxDesc', shortLabelKey: 'export.progressXlsxShort' },
  { format: 'csv', icon: 'CSV', labelKey: 'export.csvLabel', descKey: 'export.csvDesc', shortLabelKey: 'export.csvShort' },
  { format: 'mspdi', icon: 'XML', labelKey: 'export.mspdiLabel', descKey: 'export.mspdiDesc', shortLabelKey: undefined, recommendedProfile: 'msproject' },
  { format: 'p6', icon: 'P6', labelKey: 'export.p6Label', descKey: 'export.p6Desc', shortLabelKey: undefined, experimental: true, recommendedProfile: 'p6' },
  { format: 'xer', icon: 'XER', labelKey: 'export.xerLabel', descKey: 'export.xerDesc', shortLabelKey: undefined, experimental: true, recommendedProfile: 'p6' },
] as const satisfies readonly ExportFormatMeta[];
