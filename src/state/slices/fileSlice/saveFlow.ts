import {
  handleWritePermission, localTargetName, saveDataDialog, saveTargetRef, saveToRef, type SaveOutcome,
} from '@/services/fileAccess';
import { OPN_FILE_FILTERS } from '@/services/formatRegistry';
import { opnBytesOf } from '../../opnSave';
import { isSiteConflict, siteErrorMessage, siteStorageAvailable } from '@/services/fileAccess/siteHost';
import { saveNewSiteFileBytes, saveSiteFileVersionBytes } from '@/services/fileAccess/siteBackend';
import { askSiteSave } from '@/services/fileAccess/siteDialogs';
import { changeSaving, documentContentOf, sameDocumentContent, stampSaved, type DocumentContentRef } from '../../documentSaveState';
import { saveQuestionOpen } from '@/state/blockingDialogs';
import { tightAnchorsIfSaved } from '../../dependentCandidates';
import { askDependentAnchors } from '../../dependentAnchorQuestion';
import { browserSaveNotice } from '../../browserSaveNotice';
import { basename, withOpnExtension } from '@/utils/filePath';
import { clearProjectDirty } from '../../projectPatch';
import { sameSaveSource, type SaveSource } from '../../saveSource';
import { runProjectFileWrite } from '@/services/fileAccess/writeCoordinator';
import { isTauri } from '@/utils/platform';
import { saveErrorDetail } from './exportImport';
import { documentFileName, type FileSliceShared, type SaveDestination } from './shared';
import type { FileSlice } from './index';
import type { AppState } from '../../appStore';
import { clearDocumentPayloadDirty } from '../../documentContract';

export type FileSaveFlow = Pick<FileSlice, 'saveFile' | 'saveFileForDocument' | 'saveFileAs' | 'commitSavedDocument'>;

export function createFileSaveFlow(shared: FileSliceShared): FileSaveFlow {
  const {
    set, get, SAVE_CHANGED_NOTICE, pushRecent, noticeIfDownloaded, saveSourceForDocument, siteQuestionOpen, documentTargetCheck,
  } = shared;

  const localDestination = (outcome: SaveOutcome): SaveDestination => ({
    filePath: outcome.ref?.kind === 'path' ? outcome.ref.path : outcome.name,
    fileHandle: outcome.ref?.kind === 'handle' ? outcome.ref.handle : null,
    siteFileId: null,
    siteFileVersion: null,
  });

  const refuseReplacedContent = (requested: DocumentContentRef) => (): boolean => {
    if (sameDocumentContent(get(), requested)) return false;
    get().notify(SAVE_CHANGED_NOTICE);
    return true;
  };

  const notifyWriteError = (err: unknown) => {
    console.error('Save failed:', err);
    get().notify({
      severity: 'error', messageKey: 'notifications.saveFailed', detail: saveErrorDetail(err), dedupeKey: 'opn-save', replaceOnDedupe: true,
    });
  };

  const notifySiteSaveError = (err: unknown, name: string, dedupeKey?: string) => {
    console.error('Opslaan op de site mislukt:', err);
    if (isSiteConflict(err)) {
      get().notify({
        severity: 'error', messageKey: 'notifications.siteSaveConflict', params: { name }, detail: siteErrorMessage(err),
        dedupeKey, replaceOnDedupe: true,
      });
      return;
    }
    get().notify({ severity: 'error', messageKey: 'notifications.saveFailed', detail: siteErrorMessage(err), dedupeKey, replaceOnDedupe: true });
  };

  const notifyUnperformedSave = (state: Parameters<typeof documentFileName>[0]): false => {
    get().notify({ severity: 'error', messageKey: 'notifications.saveFailed', detail: documentFileName(state) });
    return false;
  };

  const settleDependentAnchors = async (before = get(), canAsk = true): Promise<boolean> => {
    const tight = await tightAnchorsIfSaved(before.ui.dependentProjects, before.activeDocumentId, before);
    if (tight.length === 0) return true;
    if (!canAsk) return notifyUnperformedSave(before);
    const documentId = before.activeDocumentId;
    if (!(await askDependentAnchors(tight))) return false;
    return get().activeDocumentId === documentId;
  };

  const commitSavedDocument = (document: DocumentContentRef, savedSource: SaveSource, destination?: SaveDestination): boolean => {
    if (!sameDocumentContent(get(), document)) return false;
    const documentId = document.id;
    const currentSource = saveSourceForDocument(get(), documentId);
    if (!currentSource) return false;
    const unchanged = sameSaveSource(savedSource, currentSource);
    const savedAt = Date.now();
    set((state) => {
      stampSaved(state, document, savedAt);
      const target = state.activeDocumentId === documentId ? state
        : state.documents.find(entry => entry.id === documentId)?.payload;
      if (!target) return;
      if (destination) {
        target.filePath = destination.filePath;
        target.fileHandle = destination.fileHandle;
        target.siteFileId = destination.siteFileId;
        target.siteFileVersion = destination.siteFileId ? destination.siteFileVersion : null;
        if (destination.siteFileId) target.autoSaveToFile = false;
      }
      if (!unchanged) return;
      if (state.activeDocumentId === documentId) clearProjectDirty(state);
      else clearDocumentPayloadDirty(state, documentId);
    });
    return unchanged;
  };

  const saveToNewSiteFile = async (
    requested: DocumentContentRef, state: AppState, bytes: Uint8Array, name: string,
  ): Promise<boolean> => {
    const info = await saveNewSiteFileBytes(name, bytes);
    const saved = commitSavedDocument(requested, state, {
      filePath: info.name, fileHandle: null, siteFileId: info.id, siteFileVersion: info.version,
    });
    await pushRecent({ kind: 'site', id: info.id }, info.name);
    return saved;
  };

  const saveViaDialog = async (
    requested: DocumentContentRef, state: AppState, bytes: Uint8Array, afterSave: (outcome: SaveOutcome) => void,
  ): Promise<boolean> => {
    const refuse = refuseReplacedContent(requested);
    const outcome = await saveDataDialog(documentFileName(state), bytes, [...OPN_FILE_FILTERS], {
      refuseTarget: documentTargetCheck(requested.id), refuseDownload: refuse, refuseBeforePlace: isTauri() ? refuse : null,
    });
    if (!outcome) return false;
    const saved = commitSavedDocument(requested, state, localDestination(outcome));
    if (!sameDocumentContent(get(), requested)) return false;
    await pushRecent(outcome.ref, outcome.name);
    afterSave(outcome);
    return saved;
  };

  const writeDocument = async (
    requested: DocumentContentRef, before: AppState, sleeping: boolean,
  ): Promise<boolean> => {
    if (!(await settleDependentAnchors(sleeping ? before : get(), !sleeping))) return false;
    const live = get();
    if ((!sleeping && live.activeDocumentId !== requested.id) || !sameDocumentContent(live, requested)) {
      live.notify(SAVE_CHANGED_NOTICE);
      return false;
    }
    const state = sleeping ? before : live;
    const ref = saveTargetRef(state);
    const refuse = refuseReplacedContent(requested);
    let siteName: string | null = null;
    let handleWriteFailed = false;
    try {
      const bytes = await opnBytesOf(state);
      if (ref?.kind === 'site' && siteStorageAvailable()) {
        siteName = documentFileName(state);
        if (refuse()) return false;
        const saved = await saveSiteFileVersionBytes(ref.id, siteName, bytes, state.siteFileVersion);
        const committed = commitSavedDocument(requested, state, {
          filePath: saved.conflictCopy ? saved.name : state.filePath ?? saved.name, fileHandle: null,
          siteFileId: saved.id, siteFileVersion: saved.version,
        });
        if (saved.conflictCopy) {
          await pushRecent({ kind: 'site', id: saved.id }, saved.name);
          get().notify({
            severity: 'info', sticky: true, messageKey: 'notifications.siteSaveConflictCopy',
            params: { name: saved.name, original: siteName },
          });
        }
        return committed;
      }
      if (sleeping) return notifyUnperformedSave(state);
      if (ref && ref.kind !== 'site') {
        let writable = false;
        try {
          writable = ref.kind === 'path' || await handleWritePermission(ref);
        } catch (err) {
          handleWriteFailed = true;
          notifyWriteError(err);
        }
        if (writable) {
          if (refuse()) return false;
          try {
            if (await saveToRef(ref, bytes, refuse, ref.kind === 'handle')) {
              return commitSavedDocument(requested, state, {
                filePath: state.filePath ?? localTargetName(ref), fileHandle: state.fileHandle,
                siteFileId: null, siteFileVersion: null,
              });
            }
            if (!sameDocumentContent(get(), requested)) return false;
          } catch (err) {
            if (isTauri() || ref.kind !== 'handle') throw err;
            handleWriteFailed = true;
            notifyWriteError(err);
          }
        }
      }
      if (siteStorageAvailable()) {
        const choice = await askSiteSave({ defaultName: documentFileName(state) });
        if (!choice) return false;
        if (choice.kind === 'site') {
          siteName = withOpnExtension(choice.name);
          if (refuse()) return false;
          return await saveToNewSiteFile(requested, state, bytes, siteName);
        }
      }
      const hadFile = !isTauri() && (state.fileHandle !== null || !!state.filePath);
      return await saveViaDialog(requested, state, bytes, outcome => {
        if (isTauri() || (handleWriteFailed && !outcome.viaDownload)) return;
        const notice = browserSaveNotice({ hadFile, existingName: state.filePath ? basename(state.filePath) : null, outcome });
        if (notice) get().notify(notice);
      });
    } catch (err) {
      if (siteName !== null) {
        notifySiteSaveError(err, siteName, 'opn-save');
        return false;
      }
      notifyWriteError(err);
      return false;
    }
  };

  const writeActiveDocument = (requested: DocumentContentRef, onTurn: () => void): Promise<boolean> => runProjectFileWrite(async () => {
    onTurn();
    const documentId = requested.id;
    const app = get();
    const source = saveSourceForDocument(app, documentId);
    if (!source || !sameDocumentContent(app, requested)) {
      app.notify(SAVE_CHANGED_NOTICE);
      return false;
    }
    const sleeping = app.activeDocumentId !== documentId;
    const before = sleeping ? { ...app, ...source, activeDocumentId: documentId } : app;
    const target = saveTargetRef(before);
    if (sleeping && (target?.kind !== 'site' || !before.siteFileVersion || !siteStorageAvailable())) {
      return notifyUnperformedSave(before);
    }
    return await writeDocument(requested, before, sleeping);
  }, () => false);

  const saveDocumentAsOnTurn = async (requested: DocumentContentRef): Promise<void> => {
    const before = get();
    if (!sameDocumentContent(before, requested)) {
      before.notify(SAVE_CHANGED_NOTICE);
      return;
    }
    if (before.activeDocumentId !== requested.id) {
      const source = saveSourceForDocument(before, requested.id);
      if (source) notifyUnperformedSave(source);
      return;
    }
    if (!(await settleDependentAnchors())) return;
    const state = get();
    if (state.activeDocumentId !== requested.id || !sameDocumentContent(state, requested)) return;
    let siteName: string | null = null;
    try {
      const bytes = await opnBytesOf(state);
      if (refuseReplacedContent(requested)()) return;
      if (siteStorageAvailable()) {
        const choice = await askSiteSave({ defaultName: documentFileName(state) });
        if (!choice) return;
        if (choice.kind === 'site') {
          siteName = withOpnExtension(choice.name);
          await saveToNewSiteFile(requested, state, bytes, siteName);
          return;
        }
      }
      await saveViaDialog(requested, state, bytes, noticeIfDownloaded);
    } catch (err) {
      if (siteName !== null) {
        notifySiteSaveError(err, siteName);
        return;
      }
      console.error('Save As failed:', err);
      get().notify({ severity: 'error', messageKey: 'notifications.saveFailed', detail: saveErrorDetail(err) });
    }
  };

  const trackSave = <T,>(requested: DocumentContentRef, save: Promise<T>): Promise<T> => {
    set(s => { changeSaving(s, requested, 1); });
    return save.finally(() => set(s => { changeSaving(s, requested, -1); }));
  };

  const waitingSaves = new Map<string, Promise<boolean>>();
  const saveActiveDocument = (expectedDocumentId?: string): Promise<boolean> => {
    const requested = documentContentOf(get(), expectedDocumentId ?? get().activeDocumentId);
    if (!requested) return Promise.resolve(false);
    if (saveQuestionOpen(get().ui)) return Promise.resolve(false);
    const key = `${requested.id}\u0000${requested.content}`;
    const waiting = waitingSaves.get(key);
    if (waiting) return waiting;
    const forget = () => { if (waitingSaves.get(key) === save) waitingSaves.delete(key); };
    const save: Promise<boolean> = trackSave(requested, writeActiveDocument(requested, forget));
    waitingSaves.set(key, save);
    void save.then(forget, forget);
    return save;
  };

  return {
    saveFile: async () => { await saveActiveDocument(); },
    saveFileForDocument: (documentId) => saveActiveDocument(documentId),
    saveFileAs: async () => {
      if (siteQuestionOpen()) return;
      const requested = documentContentOf(get(), get().activeDocumentId)!;
      await trackSave(requested, runProjectFileWrite(() => saveDocumentAsOnTurn(requested), () => undefined));
    },
    commitSavedDocument,
  };
}
