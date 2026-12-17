import type { SaveSource } from '@/state/saveSource';
import { saveRecovery } from './recoveryStore';
import type { RecoveryDeltaTracker, RecoverySourceDocument } from './recoveryDelta';
import { opnRecoverySnapshot } from './recoveryOpnSnapshot';

export async function runRecoveryTick(
  tracker: RecoveryDeltaTracker,
  activeDocumentId: string | null,
  documents: readonly RecoverySourceDocument[],
  serialize: (source: SaveSource) => Promise<string> = opnRecoverySnapshot,
  enabled: () => boolean = () => true,
): Promise<boolean> {
  return tracker.runExclusive(async () => {
    if (!enabled()) return false;
    const save = await tracker.prepareAsync(activeDocumentId, documents, serialize);
    if (!save || !enabled()) return false;
    await saveRecovery({ ...save, openDocumentIds: new Set(documents.map(document => document.id)) });
    tracker.commit(activeDocumentId, documents);
    return true;
  });
}
