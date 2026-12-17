import type { DependentCandidate, DependentLink } from '@/engine/dependentProjects';
import { findDependentLinks, tightDependentAnchors, type TightAnchor } from '@/engine/dependentProjects';
import { externalSourceFromImport } from './externalSource';
import { parseOpenedFile, type FormatInput, type FormatReadOptions } from '@/services/formatRegistry';
import { activeImportResult, type ImportLabels, type ImportResult } from '@/services/importTypes';
import { ensureUniqueImportIds } from '@/services/importNormalize';
import { payloadFromImport, type DocumentPayload } from './documentContract';
import type { DependentProjectsResult } from './slices/types';
import { basename, withOpnExtension } from '@/utils/filePath';
import { writeIFC } from '@/services/ifc/ifcWriter';
import { buildWriteIFCInput, type IFCSaveSource } from './ifcSaveInput';
import { isOpnDocument, opnBytesOf } from './opnSave';
import type { DocumentFileFormat } from './documentContractTypes';

type AsSavedSource = IFCSaveSource & {
  readonly fileFormat?: DocumentFileFormat;
  readonly filePath?: string | null;
  readonly fileHandle?: FileSystemFileHandle | null;
};

export async function importAsSaved(document: AsSavedSource, fileName: string, labels?: ImportLabels): Promise<{ name: string; result: ImportResult }> {
  if (document.fileFormat && isOpnDocument({ fileFormat: document.fileFormat, filePath: document.filePath ?? null, fileHandle: document.fileHandle ?? null })) {
    const name = withOpnExtension(fileName);
    const bytes = await opnBytesOf(document);
    return { name, result: activeImportResult(await parseOpenedFile({ name, bytes }, labels, { opn: true })) };
  }
  const name = fileName.toLowerCase().endsWith('.ifc') ? fileName : `${fileName}.ifc`;
  const text = writeIFC(buildWriteIFCInput(document, 'planOnly'));
  return { name, result: activeImportResult(await parseOpenedFile({ name, text }, labels)) };
}

type FileCandidate = DependentCandidate & { ifcPlanningRepairs?: ImportResult['ifcPlanningRepairs'] };

export function candidateFromIfcText(name: string, text: string, labels?: ImportLabels): Promise<FileCandidate | null> {
  return candidateFromFile({ name, text }, labels);
}

export async function candidateFromFile(
  input: FormatInput, labels?: ImportLabels, opts?: FormatReadOptions,
): Promise<FileCandidate | null> {
  const { name } = input;
  try {
    const { result } = ensureUniqueImportIds(activeImportResult(await parseOpenedFile(input, labels, opts)));
    const payload = payloadFromImport(result, name);
    return {
      projectId: payload.project.id,
      projectName: payload.project.name,
      fileName: basename(name),
      opened: false,
      tasks: payload.tasks,
      ...(result.ifcPlanningRepairs && { ifcPlanningRepairs: result.ifcPlanningRepairs }),
    };
  } catch {
    return null;
  }
}

export function candidatesFromOpenDocuments(
  docs: readonly { id: string; payload: DocumentPayload }[],
  activeDocumentId: string,
): DependentCandidate[] {
  return docs
    .filter(d => d.id !== activeDocumentId)
    .map(({ payload }) => ({
      projectId: payload.project.id,
      projectName: payload.project.name,
      ...(payload.filePath ? { fileName: basename(payload.filePath) } : {}),
      opened: true,
      tasks: payload.tasks,
    }));
}

export function dependentLinksFrom(
  opened: readonly DependentCandidate[],
  files: readonly DependentCandidate[],
  ownProjectId: string,
): DependentLink[] {
  return findDependentLinks([...opened, ...files], ownProjectId);
}

export function withDependentResult(
  list: readonly DependentProjectsResult[],
  next: DependentProjectsResult,
  openDocumentIds: ReadonlySet<string>,
): DependentProjectsResult[] {
  return [...list.filter(r => r.documentId !== next.documentId && openDocumentIds.has(r.documentId)), next];
}

export async function dependentAnchorsAsSaved(
  links: readonly DependentLink[], ifcText: string, labels?: ImportLabels,
): Promise<TightAnchor[]> {
  const name = 'opslaan.ifc';
  const source = externalSourceFromImport(activeImportResult(await parseOpenedFile({ name, text: ifcText }, labels)), name);
  return tightDependentAnchors(links, source.tasks, source);
}

export async function tightAnchorsIfSaved(
  results: readonly DependentProjectsResult[], documentId: string, document: AsSavedSource,
): Promise<TightAnchor[]> {
  const result = results.find(r => r.documentId === documentId);
  if (!result || result.projectId !== document.project.id || result.links.length === 0) return [];
  try {
    const { name, result: read } = await importAsSaved(document, 'opslaan');
    const source = externalSourceFromImport(read, name);
    return tightDependentAnchors(result.links, source.tasks, source);
  } catch (err) {
    console.warn('Afhankelijke projecten: bron als opgeslagen niet te lezen:', err);
    return tightDependentAnchors(result.links, document.tasks);
  }
}
