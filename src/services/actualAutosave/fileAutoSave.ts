import type { AppState } from '@/state/appStore';
import type { DocumentPayload } from '@/state/documentContract';
import { sameSaveSource } from '@/state/saveSource';
import { documentContentOf, sameDocumentContent } from '@/state/documentSaveState';
import { opnBytesOf } from '@/state/opnSave';
import { canWriteToRefWithoutPrompt, sameFileRefSync, saveTargetRef, saveToRefWithoutPrompt } from '@/services/fileAccess';
import type { FileRef } from '@/services/fileAccess/fileAccessTypes';
import { isManualProjectFileWriteQueued, runAutoSaveTickWrite } from '@/services/fileAccess/writeCoordinator';
import {
  AutoSaveTargetUnavailableError, createActualAutoSaveController,
  type ActualAutoSaveCandidate, type ActualAutoSaveController, type ActualAutoSaveWrite,
} from './actualAutoSave';

export type FileAutoSaveController = ActualAutoSaveController;

const autoSaveRef = (payload: DocumentPayload): FileRef | null => {
  const target = saveTargetRef(payload);
  return target?.kind === 'site' ? null : target;
};

export function createFileAutoSaveController(deps: {
  getState: () => AppState;
  enabled: () => boolean;
}): FileAutoSaveController {
  const { getState } = deps;

  const listCandidates = (): ActualAutoSaveCandidate[] => {
    if (!deps.enabled() || isManualProjectFileWriteQueued()) return [];
    const state = getState();
    return state.getOpenDocumentPayloads().map(({ id, payload }) => ({
      id, content: documentContentOf(state, id)!.content, enabled: payload.autoSaveToFile, dirty: payload.isDirty,
      ref: autoSaveRef(payload), source: payload,
    }));
  };

  const write = (candidate: ActualAutoSaveCandidate) => runAutoSaveTickWrite<ActualAutoSaveWrite>(async () => {
    const current = getState().getOpenDocumentPayloads().find((d) => d.id === candidate.id)?.payload;
    if (!current) return false;
    const target = autoSaveRef(current);
    if (!deps.enabled() || !current.isDirty || !current.autoSaveToFile
      || !target || !sameFileRefSync(target, candidate.ref!)) return 'refused';
    const document = { id: candidate.id, content: candidate.content };
    if (!sameDocumentContent(getState(), document)) return 'stale';
    if (!sameSaveSource(candidate.source, current)) return 'stale';
    const bytes = await opnBytesOf(current);
    let replaced = false;
    const contentReplaced = () => (replaced = !sameDocumentContent(getState(), document));
    if (contentReplaced()) return 'stale';
    const written = await saveToRefWithoutPrompt(candidate.ref!, bytes, contentReplaced);
    if (replaced) return 'stale';
    if (!written) return false;
    getState().markAutoSaveVersionSaved(document, current);
    return true;
  }, () => 'refused');

  return createActualAutoSaveController({
    listCandidates,
    canWrite: canWriteToRefWithoutPrompt,
    write,
    onFailure: (_candidate, error) => {
      console.error('Werkelijke AutoSave mislukt:', error);
      getState().notify({
        severity: 'error',
        messageKey: error instanceof AutoSaveTargetUnavailableError
          ? 'notifications.autoSaveNotWritable' : 'notifications.autoSaveFailed',
        detail: error instanceof AutoSaveTargetUnavailableError ? undefined : (error as Error).message,
        dedupeKey: 'actual-autosave',
      });
    },
  });
}
