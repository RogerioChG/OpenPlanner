import { sameFileRefSync, saveTargetRef, type FileRef, type SaveOutcome, type SaveTargetCheck } from '@/services/fileAccess';
import { addRecent } from '@/services/fileAccess/recentFiles';
import { saveQuestionOpen } from '@/state/blockingDialogs';
import { basename, withOpnExtension } from '@/utils/filePath';
import { documentContentOf, type DocumentContentRef } from '../../documentSaveState';
import { refusalNotice } from '@/state/refusalNotice';
import type { DocumentPayload } from '../../documentContract';
import { documentFileBase } from '@/utils/documents';
import { documentProjectCode } from '@/utils/documentProjectCode';
import type { AppSlice, NotifyInput } from '../types';
import type { StoreRuntime } from '../../runtime/storeRuntime';
import type { AppState } from '../../appStore';

export interface FileSliceDeps {
  readonly runtime: StoreRuntime;
  readonly set: Parameters<AppSlice<unknown>>[0];
  readonly get: Parameters<AppSlice<unknown>>[1];
}

export interface SaveDestination {
  filePath: string;
  fileHandle: FileSystemFileHandle | null;
  siteFileId: string | null;
  siteFileVersion: string | null;
}

export function suggestedFileBase(s: Pick<AppState, 'project' | 'xerImportMetadata'>): string {
  return documentFileBase(s.project.name, documentProjectCode(s.project, s.xerImportMetadata));
}

export function documentFileName(s: Pick<AppState, 'filePath' | 'project' | 'xerImportMetadata'>): string {
  return withOpnExtension(s.filePath ? basename(s.filePath) : suggestedFileBase(s));
}

export const TARGET_OPEN_IN_TAB_NOTICE: NotifyInput = refusalNotice({
  messageKey: 'notifications.saveTargetOpenInTab',
  dedupeKey: 'save-target-open-in-tab',
});

const EXPORT_TARGET_OPEN_IN_TAB_NOTICE: NotifyInput = refusalNotice({
  messageKey: 'notifications.exportTargetOpenInTab',
  dedupeKey: 'export-target-open-in-tab',
});

const EXPORT_TARGET_OPEN_DOCUMENT_NOTICE: NotifyInput = refusalNotice({
  messageKey: 'notifications.exportTargetOpenDocument',
  dedupeKey: 'export-target-open-document',
});

export function createFileSliceShared({ runtime, set, get }: FileSliceDeps) {
  const SAVE_CHANGED_NOTICE = refusalNotice({ messageKey: 'notifications.saveChangedWhileWaiting', dedupeKey: 'save-changed' });
  const snapshotContent = (snapshot: AppState): DocumentContentRef => documentContentOf(snapshot, snapshot.activeDocumentId)!;

  const targetOfOpenDocument = (target: FileRef, exceptDocumentId: string | null): boolean =>
    get().getOpenDocumentPayloads().some(({ id, payload }) => {
      if (id === exceptDocumentId) return false;
      const ref = saveTargetRef(payload);
      return !!ref && sameFileRefSync(ref, target);
    });

  const documentTargetCheck = (documentId: string): SaveTargetCheck => async target => {
    if (!targetOfOpenDocument(target, documentId)) return false;
    get().notify(TARGET_OPEN_IN_TAB_NOTICE);
    return true;
  };

  const exportTargetCheck = (exceptDocumentId: string | null): SaveTargetCheck => async target => {
    if (!targetOfOpenDocument(target, exceptDocumentId)) return false;
    get().notify(exceptDocumentId === null ? EXPORT_TARGET_OPEN_DOCUMENT_NOTICE : EXPORT_TARGET_OPEN_IN_TAB_NOTICE);
    return true;
  };

  const pushRecent = async (ref: FileRef | null, name: string) => {
    if (!ref) return;
    const list = await addRecent(ref, name);
    set((s) => { s.recentFiles = list; });
  };

  const downloadNotice = (outcome: SaveOutcome | null): NotifyInput | null => outcome?.viaDownload ? {
    severity: 'info',
    messageKey: 'notifications.savedViaDownload',
    params: { name: outcome.name },
    dedupeKey: 'saved-via-download',
  } : null;
  const noticeIfDownloaded = (outcome: SaveOutcome | null) => {
    const notice = downloadNotice(outcome);
    if (notice) get().notify(notice);
  };

  const saveSourceForDocument = (state: AppState, documentId: string): AppState | DocumentPayload | null => {
    if (state.activeDocumentId === documentId) return state;
    return state.documents.find(document => document.id === documentId)?.payload ?? null;
  };

  const siteQuestionOpen = () => saveQuestionOpen(get().ui);

  return {
    runtime,
    set,
    get,
    SAVE_CHANGED_NOTICE,
    snapshotContent,
    documentTargetCheck,
    exportTargetCheck,
    pushRecent,
    downloadNotice,
    noticeIfDownloaded,
    saveSourceForDocument,
    siteQuestionOpen,
    documentFileName,
  };
}

export type FileSliceShared = ReturnType<typeof createFileSliceShared>;
