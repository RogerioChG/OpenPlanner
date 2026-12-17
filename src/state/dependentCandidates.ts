import type { DependentCandidate, DependentLink } from '@/engine/dependentProjects';
import { findDependentLinks, tightDependentAnchors, type TightAnchor } from '@/engine/dependentProjects';
import { externalSourceFromImport } from './externalSource';
import { parseOpenedFile, type FormatInput } from '@/services/formatRegistry';
import { activeImportResult, type ImportLabels, type ImportResult } from '@/services/importTypes';
import { ensureUniqueImportIds } from '@/services/importNormalize';
import { payloadFromImport, type DocumentPayload } from './documentContract';
import type { DependentProjectsResult } from './slices/types';
import { basename, withOpnExtension } from '@/utils/filePath';
import { opnBytesOf } from './opnSave';
import type { OpnSource } from './opnDocumentOf';

type AsSavedSource = OpnSource;

export async function importAsSaved(document: AsSavedSource, fileName: string, labels?: ImportLabels): Promise<{ name: string; result: ImportResult }> {
  const name = withOpnExtension(fileName);
  const bytes = await opnBytesOf(document);
  return { name, result: activeImportResult(await parseOpenedFile({ name, bytes }, labels)) };
}

export async function candidateFromFile(input: FormatInput, labels?: ImportLabels): Promise<DependentCandidate | null> {
  const { name } = input;
  try {
    const { result } = ensureUniqueImportIds(activeImportResult(await parseOpenedFile(input, labels)));
    const payload = payloadFromImport(result, name);
    return {
      projectId: payload.project.id,
      projectName: payload.project.name,
      fileName: basename(name),
      opened: false,
      tasks: payload.tasks,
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
