import { installFakeRecoveryIndexedDb } from './fakeRecoveryIndexedDb';
import { isMultiDocumentImport } from '@/services/importTypes';
import { RecoveryDeltaTracker, type RecoverySourceDocument } from '@/services/recovery/recoveryDelta';
import { runRecoveryTick } from '@/services/recovery/recoverySnapshot';
import { clearRecovery, loadRecovery } from '@/services/recovery/recoveryStore';
import { readOpn } from '@/services/opn';
import { readXER } from '@/services/xer/xerReader';
import {
  decodeXerSourceArchive, precomputeSha256, sha256Hex, sha256HexPortable, XER_SOURCE_ARCHIVE_CHUNK_BYTES,
} from '@/services/xerSourceArchive';
import { useAppStore } from '@/state/appStore';
import { readRecoveryEntry } from '@/state/readRecoveryDocument';
import type { RecoveryDocInput } from '@/state/documentContract';
import { opnBytes } from './opnRoundTrip';
import { checkVoltooid } from './checkKit';

declare const process: { exit(code: number): never };

const TICK_BUDGET_BYTES = 256 * 1024;

const failures: string[] = [];
let checks = 0;
const expect = (label: string, condition: boolean) => {
  checks += 1;
  if (!condition) failures.push(label);
};

const written = { records: 0, archives: 0, archivePuts: 0, read: 0 };
const sizeOf = (value: unknown): number => {
  if (typeof value === 'string') return value.length;
  if (value instanceof Uint8Array) return value.byteLength;
  if (Array.isArray(value)) return value.reduce((sum: number, item) => sum + sizeOf(item), 0);
  if (value && typeof value === 'object') return Object.values(value).reduce((sum: number, item) => sum + sizeOf(item), 0);
  return 0;
};
const idb = installFakeRecoveryIndexedDb({
  onPut: (store, value) => {
    if (store === 'xer-archives') { written.archives += sizeOf(value); written.archivePuts += 1; }
    else written.records += sizeOf(value);
  },
  onRead: (_store, _method, result) => { written.read += sizeOf(result); },
});
const resetWritten = () => { written.records = 0; written.archives = 0; written.archivePuts = 0; written.read = 0; };

const PAYLOAD_CHUNKS = 82;
const bytes = new TextEncoder().encode([
  'ERMHDR\t23.12\t2026-08-01\t\t\t\t\t\tEUR',
  '%T\tPROJECT',
  '%F\tproj_id\tproj_short_name\tclndr_id\tlast_recalc_date',
  '%R\tP-A\tProject A\tC\t2026-08-01 08:00',
  '%R\tP-B\tProject B\tC\t2026-08-01 08:00',
  '%T\tCALENDAR',
  '%F\tclndr_id\tclndr_name\tday_hr_cnt\tweek_hr_cnt\tclndr_data',
  '%R\tC\tStandaard\t8\t40\t',
  '%T\tTASK',
  '%F\ttask_id\tproj_id\ttask_code\ttask_name\tclndr_id\ttarget_start_date\ttarget_end_date\ttarget_drtn_hr_cnt\ttask_type\tduration_type\tstatus_code',
  '%R\tT-A\tP-A\tA-1\tTaak A\tC\t2026-08-03 08:00\t2026-08-03 16:00\t8\tTT_Task\tDT_FixedDUR2\tTK_NotStart',
  '%R\tT-B\tP-B\tB-1\tTaak B\tC\t2026-08-03 08:00\t2026-08-03 16:00\t8\tTT_Task\tDT_FixedDUR2\tTK_NotStart',
  '%T\tUNKNOWN',
  '%F\tpayload',
  `%R\t${'x'.repeat(PAYLOAD_CHUNKS * XER_SOURCE_ARCHIVE_CHUNK_BYTES)}`,
  '%E',
].join('\r\n'));
const sourceSha = sha256Hex(bytes);

const opened = readXER(bytes);
expect('0 de synthetische bron levert twee documenten met één archief',
  isMultiDocumentImport(opened) && opened.results.length === 2
  && opened.results.every((result) => result.xerSourceArchive?.sha256 === sourceSha));

const store = () => useAppStore.getState();
store().newProject();
store().applyOpenedImport(opened, {
  filePath: null, fileHandle: null, recompute: false, fit: false, linkedOpen: false,
});

const tracker = new RecoveryDeltaTracker();
const recoveryDocs = (): RecoverySourceDocument[] => store().getOpenDocumentPayloads().map(({ id, payload }) => ({
  id, source: payload, filePath: payload.filePath, isDirty: payload.isDirty, datesAsRecorded: payload.datesAsRecorded,
}));
const tick = async () => {
  resetWritten();
  const started = performance.now();
  await runRecoveryTick(tracker, store().activeDocumentId, recoveryDocs());
  return { ms: performance.now() - started, records: written.records, archives: written.archives, archivePuts: written.archivePuts, read: written.read };
};

const docsAtStart = store().getOpenDocumentPayloads();
expect('0a beide documenten dragen het archief in het documentcontract',
  docsAtStart.length === 2 && docsAtStart.every((doc) => doc.payload.xerSourceArchive?.sha256 === sourceSha));
const first = await tick();
expect(`a1 eerste tick: de snapshots zelf blijven onder ${TICK_BUDGET_BYTES} B (gemeten ${first.records})`,
  first.records <= TICK_BUDGET_BYTES);
expect(`a2 eerste tick: precies één archiefblob met de ruwe bronbytes (gemeten ${first.archivePuts} blob(s), ${first.archives} B)`,
  first.archivePuts === 1 && first.archives >= bytes.length && first.archives <= bytes.length + 256);
expect('c1 twee documenten uit één bestand delen één blob in de opslag',
  idb.store('xer-archives').size === 1 && idb.store('xer-archives').has(sourceSha));

store().setProject({ description: 'bewerking-na-de-eerste-tick' });
const edit = await tick();
expect(`a3 bewerkingstick schrijft ≤ ${TICK_BUDGET_BYTES} B (gemeten ${edit.records} B snapshots + ${edit.archives} B archief)`,
  edit.records + edit.archives <= TICK_BUDGET_BYTES);
expect('a4 bewerkingstick schrijft geen archiefblob opnieuw', edit.archivePuts === 0);
expect(`a6 bewerkingstick leest alleen sleutels en manifesten terug (gemeten ${edit.read} B gelezen)`,
  edit.read <= 4 * 1024);
console.log(`X9 recovery-once: bron=${bytes.length} B | tick1 snapshots=${first.records} B archief=${first.archives} B ${first.ms.toFixed(0)} ms | bewerkingstick snapshots=${edit.records} B archief=${edit.archives} B gelezen=${edit.read} B ${edit.ms.toFixed(1)} ms`);

const restoreFrom = async () => {
  const loaded = await loadRecovery();
  const inputs: RecoveryDocInput[] = [];
  for (const doc of loaded.docs) {
    const input = await readRecoveryEntry(doc);
    if (input) inputs.push(input);
  }
  return { loaded, inputs };
};
const restored = await restoreFrom();
expect('b1 het manifest verwijst voor beide documenten naar dezelfde blob',
  restored.loaded.docs.length === 2 && restored.loaded.docs.every((doc) => doc.xerArchive === sourceSha)
  && restored.loaded.archives.size === 1);
expect('b2 herstel geeft byte-identieke bronbytes voor elk document',
  restored.inputs.length === 2
  && restored.inputs.every((result) => result.xerSourceArchive !== undefined
    && sha256Hex(decodeXerSourceArchive(result.xerSourceArchive)) === sourceSha
    && decodeXerSourceArchive(result.xerSourceArchive).every((byte, index) => byte === bytes[index])));
expect('b3 de herstelde selector en XER-metadata zijn er weer',
  restored.inputs.map((result) => result.xer?.sourceProjectId).sort().join(',') === 'P-A,P-B');
expect('b4 de bewerking uit de tweede tick is hersteld',
  restored.inputs.some((result) => result.project.description === 'bewerking-na-de-eerste-tick'));
const restoreResult = store().restoreDocuments(restored.inputs, restored.loaded.activeDocumentId);
expect('b5 de store herstelt beide documenten mét archief',
  restoreResult.skippedIds.length === 0
  && store().getOpenDocumentPayloads().every((doc) => doc.payload.xerSourceArchive?.sha256 === sourceSha));

const reopened = await readOpn(await opnBytes(store().getOpenDocumentPayloads()[0]!.payload));
expect('f2 heropenen van het opgeslagen .opn geeft byte-identieke bronbytes, zonder crashherstelopslag',
  reopened.xerSourceArchive !== undefined
  && sha256Hex(decodeXerSourceArchive(reopened.xerSourceArchive)) === sourceSha);

await clearRecovery();
const cleanupTracker = new RecoveryDeltaTracker();
const all = recoveryDocs();
await runRecoveryTick(cleanupTracker, all[0]!.id, all);
expect('f3 na een verse ronde staat er weer precies één blob', idb.store('xer-archives').size === 1);
await runRecoveryTick(cleanupTracker, all[1]!.id, [all[1]!]);
expect('f4 één van twee documenten dicht: de blob blijft (het andere verwijst er nog naar)',
  idb.store('xer-archives').size === 1);
const plainDoc = { ...all[1]!, source: { ...all[1]!.source, xerSourceArchive: null, xerSourceProjectId: null, xerImportMetadata: null } };
await runRecoveryTick(cleanupTracker, plainDoc.id, [plainDoc]);
expect('f5 geen enkele snapshot verwijst nog: de blob is opgeruimd', idb.store('xer-archives').size === 0);
await clearRecovery();
expect('f6 clearRecovery laat geen records of blobs achter',
  idb.store('records').size === 0 && idb.store('xer-archives').size === 0);

{
  const samples = [new Uint8Array(0), new TextEncoder().encode('abc'), bytes.subarray(5, 70_000), bytes];
  let same = true;
  for (const sample of samples) {
    const copy = sample.slice();
    same &&= (await precomputeSha256(copy)) === sha256HexPortable(sample) && sha256Hex(copy) === sha256HexPortable(sample);
  }
  expect('g1 precomputeSha256 (native) geeft dezelfde hex als de draagbare implementatie, ook voor een subarray', same);
  expect('g2 de bekende sha van de bron is de SHA-256 van de bytes', sha256HexPortable(bytes) === sourceSha);
}

if (failures.length > 0) {
  console.log(`XX  xer-archive-recovery-once: ${failures.length} afwijking(en) van ${checks}`);
  for (const failure of failures) console.log(`   - ${failure}`);
  process.exit(1);
}
console.log(`OK  xer-archive-recovery-once: alle ${checks} checks groen`);
checkVoltooid();
