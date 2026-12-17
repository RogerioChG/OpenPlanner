import assert from 'node:assert/strict';
import { createAppStoreContext } from '@/state/appStoreFactory';
import { capturePayload } from '@/state/documentContract';
import type { SaveSource } from '@/state/saveSource';
import { opnRecoverySnapshot, opnRecoverySnapshotBytes } from '@/services/recovery/recoveryOpnSnapshot';
import { readOpn } from '@/services/opn';
import { RecoveryDeltaTracker, type RecoverySourceDocument } from '@/services/recovery/recoveryDelta';
import { runRecoveryTick } from '@/services/recovery/recoverySnapshot';
import { clearRecovery, loadRecovery } from '@/services/recovery/recoveryStore';
import { installFakeRecoveryIndexedDb } from './fakeRecoveryIndexedDb';
import { createTickQueue } from '@/services/asyncUtil';
import { registerRecoveryFlush, flushRecoveryNow } from '@/services/recovery/recoveryFlush';
import { checkRecoveryUpdateFlush, checkUpdaterFinalPhase } from './recoveryUpdateChecks';
import { checkVoltooid } from './checkKit';
import { provideNodeSqlite } from './opnRoundTrip';

async function main(): Promise<void> {
  provideNodeSqlite();
  const serializeRecoverySnapshot = opnRecoverySnapshot;
  const taskNames = async (snapshot: string) => (await readOpn(opnRecoverySnapshotBytes(snapshot)!)).tasks.map(task => task.name);
  const writes: string[] = [];
  let writeError: Error | undefined;
  installFakeRecoveryIndexedDb({ onTransaction: mode => {
    if (mode === 'readwrite' && writeError) throw writeError;
  }, onPut: (_store, value) => {
    const ifc = (value as { ifc?: string }).ifc;
    if (ifc) writes.push(ifc);
  } });
  const ctx = createAppStoreContext();
  const s = () => ctx.store.getState();
  s().newProject();
  const taskId = s().addTask({ name: 'Versie oud' });
  const old = capturePayload(s());
  s().updateTask(taskId, { name: 'Versie nieuw' });
  const newer = capturePayload(s());
  const doc = (source: SaveSource): RecoverySourceDocument => ({
    id: 'a', source, filePath: null, isDirty: true, datesAsRecorded: false,
    siteFileId: 'site-a', siteFileVersion: '7',
  });
  const turn = async () => { for (let i = 0; i < 20; i++) await Promise.resolve(); };
  const oldSnapshot = await serializeRecoverySnapshot(old);

  let release!: (ifc: string) => void;
  let serializations = 0;
  const tracker = new RecoveryDeltaTracker();
  const serialize = async (source: SaveSource) => {
    serializations++;
    if (serializations === 1) return new Promise<string>(resolve => { release = resolve; });
    return serializeRecoverySnapshot(source);
  };
  const a = runRecoveryTick(tracker, 'a', [doc(old)], serialize);
  const b = runRecoveryTick(tracker, 'a', [doc(newer)], serialize);
  await turn();
  assert.equal(serializations, 1);
  release(oldSnapshot);
  assert.equal(await a, true);
  assert.equal(await b, true);
  assert.equal(writes.length, 2);
  assert.deepEqual(await taskNames(writes[0]!), ['Versie oud']);
  assert.deepEqual(await taskNames(writes[1]!), ['Versie nieuw']);
  const loaded = await loadRecovery();
  assert.deepEqual(await taskNames(loaded.docs[0]!.ifc), ['Versie nieuw']);
  assert.equal(loaded.docs[0]!.siteFileId, 'site-a');
  assert.equal(await runRecoveryTick(tracker, 'a', [doc(newer)], serialize), false);
  assert.equal(serializations, 2, 'ongewijzigde versie doet geen extra workerwerk');

  let enabled = true;
  const stoppedTracker = new RecoveryDeltaTracker();
  const stopped = runRecoveryTick(stoppedTracker, 'a', [doc(old)], async () =>
    new Promise<string>(resolve => { release = resolve; }), () => enabled);
  await turn();
  enabled = false;
  await clearRecovery();
  release(oldSnapshot);
  assert.equal(await stopped, false);
  assert.equal((await loadRecovery()).docs.length, 0);
  assert.equal(stoppedTracker.hasPersistedSnapshot, false);

  const retryTracker = new RecoveryDeltaTracker();
  await assert.rejects(runRecoveryTick(retryTracker, 'a', [doc(old)], async () => { throw new Error('writerfout'); }));
  assert.equal(retryTracker.hasPersistedSnapshot, false);
  assert.equal(await runRecoveryTick(retryTracker, 'a', [doc(newer)]), true);
  const cached = new RecoveryDeltaTracker();
  let count = 0;
  const cachedSerialize = async (source: SaveSource) => { count++; return serializeRecoverySnapshot(source); };
  await cached.prepareAsync('a', [doc(old)], cachedSerialize);
  assert.equal((await cached.prepareAsync('a', [doc(old)], cachedSerialize))!.upserts.length, 1);
  assert.equal(count, 1);

  let releaseRound!: () => void;
  let currentVersion = 'oud';
  const rounds: string[] = [];
  const queue = createTickQueue(async () => {
    rounds.push(currentVersion);
    await new Promise<void>(resolve => { releaseRound = resolve; });
  }, () => true);
  const running = queue();
  await turn();
  const unregister = registerRecoveryFlush(queue);
  currentVersion = 'nieuw';
  let flushed = false;
  const flush = flushRecoveryNow().then(() => { flushed = true; });
  await turn();
  assert.equal(flushed, false);
  releaseRound();
  await turn();
  assert.deepEqual(rounds, ['oud', 'nieuw']);
  assert.equal(flushed, false, 'flush wacht ook op de tweede ronde');
  releaseRound();
  await Promise.all([running, flush]);
  assert.equal(flushed, true);
  unregister();
  let queueEnabled = true;
  let stoppedRounds = 0;
  const stopQueue = createTickQueue(async () => {
    stoppedRounds++;
    await new Promise<void>(resolve => { releaseRound = resolve; });
  }, () => queueEnabled);
  const activeRound = stopQueue();
  await turn();
  const pendingRound = stopQueue();
  queueEnabled = false;
  releaseRound();
  await Promise.all([activeRound, pendingRound]);
  assert.equal(stoppedRounds, 1, 'stop annuleert de nog niet begonnen vervolgronde');
  let attempts = 0;
  const rejectingQueue = createTickQueue(() => {
    if (++attempts === 1) throw new Error('synchrone fout');
    return Promise.resolve();
  }, () => true);
  await assert.rejects(rejectingQueue(), /synchrone fout/);
  await rejectingQueue();
  assert.equal(attempts, 2, 'ook een synchrone fout houdt de flushrij niet bezet');

  for (let depth = 0; depth <= 64; depth++) {
    await clearRecovery();
    const gapTracker = new RecoveryDeltaTracker();
    let current = old;
    let hold = true;
    let releaseFirst!: (ifc: string) => void;
    const request = createTickQueue(async () => {
      const captured = current;
      await runRecoveryTick(gapTracker, 'a', [doc(captured)], async source => {
        if (hold) return new Promise<string>(resolve => { releaseFirst = resolve; });
        return serializeRecoverySnapshot(source);
      });
    }, () => true);
    const firstFlush = request();
    await turn();
    hold = false;
    releaseFirst(oldSnapshot);
    let secondFlush: Promise<void> | undefined;
    await new Promise<void>(resolve => {
      const editAndFlush = (remaining: number) => {
        if (remaining > 0) { queueMicrotask(() => editAndFlush(remaining - 1)); return; }
        current = newer;
        secondFlush = request();
        resolve();
      };
      editAndFlush(depth);
    });
    await firstFlush;
    await secondFlush;
    assert.deepEqual(await taskNames((await loadRecovery()).docs[0]!.ifc), ['Versie nieuw'],
      `microtask-flush op diepte ${depth} resolveert vóór persistentie van de nieuwe versie`);
  }

  await checkRecoveryUpdateFlush(error => { writeError = error; });

  await checkUpdaterFinalPhase();
  console.log('OK  recovery-worker: volgorde, cache, flush en stopraces groen');
  checkVoltooid();
}

await main();
