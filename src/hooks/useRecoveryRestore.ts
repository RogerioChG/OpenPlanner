import { useEffect, useRef, useState, type MutableRefObject } from 'react';
import { useAppStore } from '@/state/appStore';
import { readRecoveryEntry } from '@/state/readRecoveryDocument';
import { documentTitle } from '@/utils/documents';
import { documentProjectCode } from '@/utils/documentProjectCode';
import type { RecoveryEntry } from '@/components/dialogs/RecoveryDialog';
import { type RecoveryDocInput } from '@/state/documentContract';
import type { LoadedRecoveryDoc } from '@/services/recovery/recoveryStore';
import { loadRecovery, clearRecovery, holdRecoveryForLater, retainRestoredRecovery } from '@/services/recovery/recoveryStore';
import { flushRecoveryNow } from '@/services/recovery/recoveryFlush';
import { notifyRecoveryError } from '@/state/recoveryManifestNotice';
import { errorText } from '@/utils/errors';

export interface RecoveryState {
  entries: RecoveryEntry[];
  discarding: boolean;
  discardError: string | null;
  onRestore: () => void;
  onDiscard: () => void;
  onClose: () => void;
}

interface RecoveryRestore {
  recovery: RecoveryState | null;
  recoveryResolved: boolean;
  autoSaveEnabled: MutableRefObject<boolean>;
}

export function useRecoveryRestore(): RecoveryRestore {
  const [recovery, setRecovery] = useState<RecoveryState | null>(null);
  const [recoveryResolved, setRecoveryResolved] = useState(false);
  const autoSaveEnabled = useRef(false);

  const recoveryChecked = useRef(false);
  useEffect(() => {
    if (recoveryChecked.current) return;
    recoveryChecked.current = true;

    void (async () => {
      const finish = () => { autoSaveEnabled.current = true; setRecoveryResolved(true); };
      try {
        const loaded = await loadRecovery();
        const readFailures = loaded.readFailures ?? [];
        if (loaded.docs.length === 0 && readFailures.length === 0) { finish(); return; }
        for (const failure of readFailures) {
          useAppStore.getState().notify({
            severity: 'error', messageKey: 'notifications.recoveryReadFailed',
            detail: failure.detail, dedupeKey: 'recovery-read',
          });
        }

        const restored: RecoveryDocInput[] = [];
        const entries: RecoveryEntry[] = [];
        const ignored: LoadedRecoveryDoc[] = [];
        let failed = readFailures.length;
        for (const d of loaded.docs) {
          try {
            const input = await readRecoveryEntry(d);
            if (!input) { ignored.push(d); continue; }
            restored.push(input);
            entries.push({
              id: d.id,
              name: documentTitle(d.filePath, input.project.name, documentProjectCode(input.project, input.xer)),
              filePath: d.filePath,
              taskCount: input.tasks.length,
              mtime: d.mtime,
            });
          } catch (err) {
            failed++;
            console.error('Failed to read recovery document:', d.id, err);
            useAppStore.getState().notify({
              severity: 'error',
              messageKey: 'notifications.recoveryReadFailed',
              detail: (err as Error).message,
              dedupeKey: 'recovery-read',
            });
          }
        }

        if (restored.length === 0 && failed === 0) {
          try { await clearRecovery(); } catch (err) {
            if (!notifyRecoveryError(err, useAppStore.getState().notify)) console.error('Recovery: oude herstelset niet gewist:', err);
          }
          finish();
          return;
        }

        let actionPending = false;
        setRecovery({
          entries,
          discarding: false,
          discardError: null,
          onRestore: () => {
            if (actionPending) return;
            actionPending = true;
            void (async () => {
              let restoredAny = false;
              try {
                const skipped = restored.length > 0
                  ? useAppStore.getState().restoreDocuments(restored, loaded.activeDocumentId).skippedIds
                  : [];
                setRecovery(null);
                restoredAny = restored.length > skipped.length;
                const accepted = restored.filter(doc => !skipped.includes(doc.id));
                const acceptedIds = new Set(accepted.map(doc => doc.id));
                await retainRestoredRecovery([...loaded.docs.filter(doc => acceptedIds.has(doc.id)), ...ignored],
                  failed === 0 && skipped.length === 0 ? 'complete' : 'partial');
              } catch (err) {
                console.error('Recovery: herstellen mislukt — snapshots blijven staan:', err);
                if (!notifyRecoveryError(err, useAppStore.getState().notify)) useAppStore.getState().notify({
                  severity: 'error',
                  messageKey: 'notifications.recoveryRestoreFailed',
                  detail: (err as Error).message,
                });
                try {
                  await holdRecoveryForLater();
                } catch (holdErr) {
                  console.error('Recovery: snapshots vasthouden na mislukt herstel mislukt:', holdErr);
                }
              } finally {
                setRecovery(null);
                finish();
                if (restoredAny) void flushRecoveryNow().catch(() => {});
              }
            })();
          },
          onDiscard: () => {
            if (actionPending) return;
            actionPending = true;
            setRecovery(current => current && { ...current, discarding: true, discardError: null });
            void clearRecovery().then(() => {
              setRecovery(null);
              finish();
            }, (err: unknown) => {
              actionPending = false;
              if (!notifyRecoveryError(err, useAppStore.getState().notify)) console.error('Recovery: verwerpen mislukt:', err);
              setRecovery(current => current && { ...current, discarding: false, discardError: errorText(err) });
            });
          },
          onClose: () => {
            if (actionPending) return;
            actionPending = true;
            setRecovery(null);
            void holdRecoveryForLater()
              .catch((err: unknown) => {
                if (!notifyRecoveryError(err, useAppStore.getState().notify)) {
                  console.error('Recovery: uitstellen kon de snapshots niet vasthouden:', err);
                }
              })
              .finally(finish);
          },
        });
      } catch (err) {
        if (!notifyRecoveryError(err, useAppStore.getState().notify)) {
          console.error('Recovery check failed:', err);
        }
        finish();
      }
    })();
  }, []);

  return { recovery, recoveryResolved, autoSaveEnabled };
}
