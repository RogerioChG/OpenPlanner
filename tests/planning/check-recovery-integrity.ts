import { useAppStore } from '@/state/appStore';
import { OpnError, readOpn, type OpnErrorCode } from '@/services/opn';
import { parseRecoveryManifest, RecoveryManifestError } from '@/services/recovery/recoveryStore';
import type { RecoveryDocInput } from '@/state/documentContract';
import { createDefaultCalendar } from '@/engine/calendar/defaultCalendar';
import { createDefaultTaskTime } from '@/utils/taskDefaults';
import type { Task } from '@/types/task';
import { writeViaTemp, type AtomicWriteFs } from '@/services/fileAccess/atomicWrite';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { checkVoltooid } from './checkKit';
import { opnBytes } from './opnRoundTrip';

declare const process: { exit(code: number): never };

const S = () => useAppStore.getState();
const diffs: string[] = [];
let checks = 0;
const J = (v: unknown) => JSON.stringify(v);
const eq = (label: string, got: unknown, want: unknown) => {
  checks++;
  if (J(got) !== J(want)) diffs.push(`${label}: verwacht ${J(want)}, kreeg ${J(got)}`);
};
const truthy = (label: string, cond: boolean) => {
  checks++;
  if (!cond) diffs.push(`${label}: verwacht waar, kreeg onwaar`);
};

const gooit = async (bytes: Uint8Array): Promise<{ threw: boolean; typed: boolean; code: string | null }> => {
  try {
    await readOpn(bytes);
    return { threw: false, typed: false, code: null };
  } catch (err) {
    const typed = err instanceof OpnError;
    return { threw: true, typed, code: typed ? (err as OpnError).code : String(err) };
  }
};
const eistFout = async (label: string, bytes: Uint8Array, code: OpnErrorCode) => {
  eq(label, await gooit(bytes), { threw: true, typed: true, code });
};
const tekst = (t: string) => new TextEncoder().encode(t);

S().newProject();
const ids: string[] = [];
for (let i = 1; i <= 10; i++) ids.push(S().addTask({ name: `Taak ${i}` }));
for (let i = 0; i < 9; i++) {
  S().addSequence({ predecessorId: ids[i], successorId: ids[i + 1], type: 'FINISH_START', lagDays: 0 });
}
S().runCPM();
const VOLLEDIG = await opnBytes(S());

const rt = await readOpn(VOLLEDIG);
eq('1a volledige snapshot: 10 taken', rt.tasks.length, 10);
eq('1b volledige snapshot: 9 relaties', rt.sequences.length, 9);
eq('1c volledige snapshot: projectnaam behouden', rt.project.name, S().project.name);

for (const pct of [70, 80, 90]) {
  await eistFout(`3a afgekapt op ${pct}% wordt geweigerd als beschadigd`, VOLLEDIG.slice(0, Math.floor(VOLLEDIG.length * (pct / 100))), 'corrupt');
}

await eistFout('4a leeg bestand', new Uint8Array(0), 'not-opn');
await eistFout('4b alleen witruimte', tekst('   \n\t  '), 'not-opn');
await eistFout('4c gewone tekst', tekst('dit is helemaal geen projectbestand'), 'not-opn');
await eistFout('4d JSON', tekst('{"foo":1}'), 'not-opn');
await eistFout('4e HTML-foutpagina (typische mislukte download)', tekst('<!doctype html><html><body>404</body></html>'), 'not-opn');

S().newProject();
S().addResource({ name: 'Ploeg A', type: 'LABOR', description: '', maxUnits: 2 });
S().setStatusDate('2030-06-01');
const rtLeeg = await readOpn(await opnBytes(S()));
eq('6a leeg-maar-geldig project (0 taken) leest gewoon', rtLeeg.tasks.length, 0);
eq('6b … met zijn resources', rtLeeg.resources.length, 1);
eq('6c … en zijn statusdatum', rtLeeg.project.statusDate, '2030-06-01');

const geldigManifest = JSON.stringify({
  version: 1,
  activeDocumentId: 'doc-1',
  documents: [{ id: 'doc-1', ifc: 'recovery.doc-1.ifc', filePath: null, isDirty: true }],
});
eq('7a geldig manifest komt er ongewijzigd doorheen',
  parseRecoveryManifest(geldigManifest)?.documents.length, 1);
eq('7b afgekapt manifest → null (terugval)', parseRecoveryManifest(geldigManifest.slice(0, 40)), null);
eq('7c lege inhoud → null', parseRecoveryManifest(''), null);
for (const [label, raw] of [
  ['7d object zonder versie/documents', '{"foo":1}'],
  ['7e array', '[1,2,3]'],
  ['7f null', 'null'],
  ['7g verkeerde documents-vorm', '{"version":5,"documents":{}}'],
  ['7h ongeldige documentregel', '{"version":5,"documents":[null]}'],
]) {
  let refused = false;
  try { parseRecoveryManifest(raw); } catch (error) { refused = error instanceof RecoveryManifestError; }
  eq(label + ' → expliciete manifestweigering', refused, true);
}

{
  const cal = { ...createDefaultCalendar(), id: 'cal-corrupt', name: 'Corrupt-kalender' };
  const mkProject = (id: string, name: string) => ({
    id: `proj-${id}`, name, description: '', startDate: '2031-01-01', endDate: '',
    calendarId: cal.id, createdAt: '', modifiedAt: '', author: '', company: '', wbsAutoNumber: true,
  });

  const gezond: RecoveryDocInput = {
    id: 'rec-gezond',
    project: mkProject('rec-gezond', 'Gezond document'),
    calendar: cal,
    tasks: [{
      id: 'task-gezond', name: 'Gewone taak', parentId: null, childIds: [],
      time: createDefaultTaskTime('2031-01-01', 1),
    } as unknown as Task],
    sequences: [], resources: [], assignments: [],
    resourceCalendars: [cal], activityCodeTypes: [], customFieldDefs: [], baselines: [],
    activeBaselineId: null, filePath: '/tmp/rec-gezond.opn', isDirty: true, datesAsRecorded: false,
  };
  const corrupt: RecoveryDocInput = {
    id: 'rec-corrupt',
    project: mkProject('rec-corrupt', 'Corrupt document'),
    calendar: cal,
    tasks: [{
      id: 'task-corrupt', name: 'Taak zonder kinderlijst', parentId: null, childIds: null,
      time: createDefaultTaskTime('2031-01-01', 1),
    } as unknown as Task],
    sequences: [], resources: [], assignments: [],
    resourceCalendars: [cal], activityCodeTypes: [], customFieldDefs: [], baselines: [],
    activeBaselineId: null, filePath: '/tmp/rec-corrupt.opn', isDirty: true, datesAsRecorded: false,
  };

  S().newProject();
  const result = S().restoreDocuments([corrupt, gezond], 'rec-corrupt');
  eq('8a corrupt document komt terug als overgeslagen', result.skippedIds, ['rec-corrupt']);
  eq('8b het GEZONDE document is toch actief geworden (uitwijk, niet de gevraagde activeId)',
    S().activeDocumentId, 'rec-gezond');
  eq('8c het gezonde document is echt doorgerekend (cpmResult niet null)', S().cpmResult !== null, true);
  eq('8d het corrupte document staat niet meer in de documentregistry',
    S().documents.some(d => d.id === 'rec-corrupt'), false);
  eq('8e het gezonde document staat wél in de registry (als actief, payload=null)',
    S().documents.map(d => d.id), ['rec-gezond']);
  const skipNotice = S().ui.notifications.find(n => n.messageKey === 'notifications.recoveryDocumentsSkipped');
  truthy('8f er is een gebruikerszichtbare melding over het overgeslagen document', !!skipNotice);
  eq('8g de melding telt exact één overgeslagen document', skipNotice?.params?.count, 1);

  S().newProject();
  const alleCorrupt: RecoveryDocInput = { ...corrupt, id: 'rec-corrupt-2', filePath: '/tmp/rec-corrupt-2.opn' };
  (alleCorrupt.tasks[0] as unknown as Task).id = 'task-corrupt-2';
  const activeIdVoor = S().activeDocumentId;
  const resultAlles = S().restoreDocuments([corrupt, alleCorrupt], 'rec-corrupt');
  eq('8h beide corrupte documenten komen terug als overgeslagen',
    [...resultAlles.skippedIds].sort(), ['rec-corrupt', 'rec-corrupt-2']);
  eq('8i geen enkel document is hersteld: de store blijft op het document van vóór de aanroep staan',
    S().activeDocumentId, activeIdVoor);
  truthy('8j er is nog steeds minstens één document', S().documents.length >= 1);
  truthy('8k activeDocumentId wijst naar een bestaand document',
    S().documents.some(d => d.id === S().activeDocumentId));
  const alleSkipNotice = S().ui.notifications.find(n => n.messageKey === 'notifications.recoveryDocumentsSkipped');
  truthy('8l ook bij een volledig corrupte set is er een zichtbare melding', !!alleSkipNotice);
  eq('8m die melding telt beide overgeslagen documenten', alleSkipNotice?.params?.count, 2);

  S().newProject();
  const resultGezond = S().restoreDocuments([gezond, corrupt], 'rec-gezond');
  eq('8n gezond gevraagd actief document → niets overgeslagen', resultGezond.skippedIds, []);
  eq('8o de gevraagde activeId is gehonoreerd', S().activeDocumentId, 'rec-gezond');
  eq('8p beide documenten staan in de registry', S().documents.map(d => d.id).sort(),
    ['rec-corrupt', 'rec-gezond']);
}

{
  const files = new Map<string, string>([['doel.json', 'OUD-COMPLEET']]);
  let crashOn: string | null = null;
  let renameFails = false;
  const fs: AtomicWriteFs = {
    writeTextFile: async (path, text) => {
      if (path === crashOn) { files.set(path, text.slice(0, 3)); throw new Error('crash'); }
      files.set(path, text);
    },
    rename: async (from, to) => {
      if (renameFails) throw new Error('rename mislukt');
      files.set(to, files.get(from)!);
      files.delete(from);
    },
    remove: async (path) => { files.delete(path); },
  };

  crashOn = 'doel.json.tmp';
  const crash = await writeViaTemp(fs, 'doel.json', 'doel.json.tmp', 'NIEUW-COMPLEET').then(() => false, () => true);
  truthy('9a een crash tijdens het schrijven komt als fout terug', crash);
  eq('9b het doelbestand is na die crash nog het complete oude bestand', files.get('doel.json'), 'OUD-COMPLEET');

  crashOn = null;
  renameFails = true;
  const renameErr = await writeViaTemp(fs, 'doel.json', 'doel.json.tmp', 'NIEUW-COMPLEET').then(() => false, () => true);
  truthy('9c een mislukte rename komt als fout terug', renameErr);
  truthy('9d en ruimt het halffabricaat op', !files.has('doel.json.tmp'));
  eq('9e het doelbestand bleef ook dan onaangeroerd', files.get('doel.json'), 'OUD-COMPLEET');

  renameFails = false;
  await writeViaTemp(fs, 'doel.json', 'doel.json.tmp', 'NIEUW-COMPLEET');
  eq('9f een geslaagde schrijfactie vervangt het doel', files.get('doel.json'), 'NIEUW-COMPLEET');
  eq('9g en laat geen halffabricaat achter', [...files.keys()], ['doel.json']);

  const here = dirname(fileURLToPath(import.meta.url));
  for (const rel of ['services/library/libraryStore.ts', 'services/recovery/recoveryStore.ts']) {
    const src = readFileSync(join(here, '..', '..', 'src', rel), 'utf8');
    truthy(`9h ${rel} schrijft via writeTextFileAtomic, niet via een kale writeTextFile(`,
      src.includes('writeTextFileAtomic(') && !/\bwriteTextFile\(/.test(src));
  }
}

if (diffs.length === 0) {
  console.log(`OK  recovery-integrity-check: alle checks groen (${checks})`);
  checkVoltooid();
  process.exit(0);
} else {
  console.log(`XX  recovery-integrity-check: ${diffs.length} afwijking(en) van ${checks}`);
  for (const d of diffs) console.log(`   - ${d}`);
  process.exit(1);
}
