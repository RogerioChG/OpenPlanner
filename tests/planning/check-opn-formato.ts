import { mkdtempSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { createRequire } from 'node:module';
import { basename, join } from 'node:path';
import { readIFCWithXerReconstruction } from '@/services/ifc/ifcReadWithXer';
import { documentDataFromImport } from '@/services/documentData';
import { isOpnBytes, OpnError, OPN_FILE_KEYS, provideSqliteWasm, readOpn, writeOpn, type OpnDocument } from '@/services/opn';
import { createCheckKit } from './checkKit';
import { loadStore } from './ifcAppRoute';
import { installNodeFileIpc } from './nodeFileIpc';
import { settledAfterOpen } from './scanNaOpenen';
import type { FeatureFlagValues } from '@/utils/featureFlags';

const require = createRequire(import.meta.url);
const wasm = readFileSync(require.resolve('sql.js/dist/sql-wasm-browser.wasm'));
provideSqliteWasm({ wasmBinary: wasm.buffer.slice(wasm.byteOffset, wasm.byteOffset + wasm.byteLength) as ArrayBuffer });

const { eq, finish } = createCheckKit();
const FIXTURES = 'tests/fixtures/planningen';
const writtenAt = new Date('2026-12-17T10:00:00Z');

function fileFields(doc: OpnDocument): Record<string, unknown> {
  return Object.fromEntries(OPN_FILE_KEYS.map(key => [key, doc[key]]));
}

async function openedDocument(bytes: Uint8Array): Promise<OpnDocument> {
  const data = documentDataFromImport(await readOpn(bytes));
  return { ...data, datesAsRecorded: false, recordedDates: null };
}

async function codeOf(run: () => Promise<unknown>): Promise<string> {
  try {
    await run();
    return 'geen fout';
  } catch (err) {
    return err instanceof OpnError ? err.code : `andere fout: ${String(err)}`;
  }
}

for (const file of readdirSync(FIXTURES).filter(name => name.endsWith('.ifc')).sort()) {
  const data = documentDataFromImport(await readIFCWithXerReconstruction(readFileSync(join(FIXTURES, file), 'utf8')));
  const doc: OpnDocument = { ...data, datesAsRecorded: false, recordedDates: null };
  const bytes = await writeOpn(doc, { appVersion: '0.0.0-test', writtenAt });
  eq(`${file}: herkend als .opn`, isOpnBytes(bytes), true);
  const reopened = await openedDocument(bytes);
  eq(`${file}: opslaan en heropenen geeft dezelfde planning`, fileFields(reopened), fileFields(doc));
  const again = await writeOpn(reopened, { appVersion: '0.0.0-test', writtenAt });
  eq(`${file}: tweede opslag is bytegelijk`, Buffer.from(again).equals(Buffer.from(bytes)), true);
  const fixture = await openedDocument(new Uint8Array(readFileSync(join(FIXTURES, file.replace(/\.ifc$/, '.opn')))));
  const withoutAssignmentIds = (d: OpnDocument) => ({ ...fileFields(d), assignments: d.assignments.map(({ id: _id, ...rest }) => rest) });
  eq(`${file}: de vaste .opn-fixture heeft dezelfde planning`, withoutAssignmentIds(fixture), withoutAssignmentIds(doc));
}

{
  const data = documentDataFromImport(await readIFCWithXerReconstruction(readFileSync(join(FIXTURES, 'showcase-klein.ifc'), 'utf8')));
  const recorded: OpnDocument = {
    ...data, datesAsRecorded: true, importPristine: true,
    recordedDates: { sourceFormat: 'mspdi' } as OpnDocument['recordedDates'],
  };
  const parsed = await readOpn(await writeOpn(recorded, { appVersion: '0.0.0-test', writtenAt }));
  eq('datums zoals opgeslagen: het bronformaat komt terug', parsed.recordedSourceFormat, 'mspdi');
  eq('datums zoals opgeslagen: ongewijzigd sinds import komt terug', parsed.importPristine, true);
}

{
  const small = await writeOpn({
    ...documentDataFromImport(await readIFCWithXerReconstruction(readFileSync(join(FIXTURES, 'plan-01.ifc'), 'utf8'))),
    datesAsRecorded: false, recordedDates: null,
  }, { appVersion: '0.0.0-test', writtenAt });
  eq('weigering: willekeurige bytes zijn geen .opn', await codeOf(() => readOpn(new Uint8Array(4096).fill(7))), 'not-opn');
  const otherSqlite = new Uint8Array(small);
  new DataView(otherSqlite.buffer).setUint32(68, 0);
  eq('weigering: een SQLite-bestand van een ander programma', await codeOf(() => readOpn(otherSqlite)), 'not-opn');
  const newer = new Uint8Array(small);
  new DataView(newer.buffer).setUint32(60, 99);
  eq('weigering: een bestand van een nieuwere versie', await codeOf(() => readOpn(newer)), 'newer-version');
  eq('weigering: een afgekapt bestand', await codeOf(() => readOpn(small.slice(0, Math.floor(small.length / 2)))), 'corrupt');
}

{
  const { createAppStoreContext } = await loadStore();
  const { openDialogFilters, readOptionsFor, readsAsBytes } = await import('@/services/formatRegistry');
  const { createFileAutoSaveController } = await import('@/services/actualAutosave/fileAutoSave');
  const dir = mkdtempSync(join(tmpdir(), 'ops-opn-app-'));
  installNodeFileIpc({ appDataDir: mkdtempSync(join(tmpdir(), 'ops-opn-appdata-')) });
  const win = window as unknown as { __TAURI_INTERNALS__: { invoke: (...args: unknown[]) => Promise<unknown> } };
  const invoke = win.__TAURI_INTERNALS__.invoke;
  let chosen: string | null = null;
  const dialogs: { defaultPath?: string; filters?: { extensions: string[] }[] }[] = [];
  win.__TAURI_INTERNALS__.invoke = async (...args) => {
    if (args[0] === 'plugin:dialog|save') {
      dialogs.push(((args[1] ?? {}) as { options?: (typeof dialogs)[number] }).options ?? {});
      return chosen;
    }
    return invoke(...args);
  };
  const ON: FeatureFlagValues = { opn: true };
  const newApp = (flags: FeatureFlagValues) => {
    const app = createAppStoreContext({});
    app.store.setState(s => { s.ui.featureFlags = { ...flags }; });
    return app.store;
  };
  type Store = ReturnType<typeof newApp>;
  const openInto = async (store: Store, path: string) => {
    const data = new Uint8Array(readFileSync(path));
    const opened = readsAsBytes(path, readOptionsFor(store.getState().ui.featureFlags))
      ? { content: '', bytes: data } : { content: new TextDecoder().decode(data) };
    await store.getState().openOpenedFile({ name: basename(path), ...opened, ref: { kind: 'path', path } });
  };
  const save = (store: Store) => store.getState().saveFileForDocument(store.getState().activeDocumentId);
  const fileAt = (path: string) => new Uint8Array(readFileSync(path));
  const names = (store: Store) => store.getState().tasks.map(t => t.name).sort();
  const errors = (store: Store) => store.getState().ui.notifications.filter(n => n.severity === 'error').map(n => n.messageKey);

  eq('app: met de flag biedt Openen .opn als eerste formaat', openDialogFilters(readOptionsFor(ON))[1]?.extensions, ['opn']);
  eq('app: zonder de flag kent Openen geen .opn', openDialogFilters(readOptionsFor({})).some(f => f.extensions.includes('opn')), false);

  const fresh = newApp(ON);
  fresh.getState().addTask({ name: 'Parada da linha 3' });
  fresh.getState().runCPM();
  const newPath = join(dir, 'parada.opn');
  chosen = newPath;
  eq('app: Ctrl+S van een nieuw project slaagt', await save(fresh), true);
  eq('app: de kiezer van een nieuw project stelt .opn voor', dialogs.at(-1)?.filters?.[0]?.extensions, ['opn']);
  eq('app: het geschreven bestand is .opn', isOpnBytes(fileAt(newPath)), true);
  eq('app: na opslaan is het document .opn en opgeslagen', [fresh.getState().fileFormat, fresh.getState().isDirty, fresh.getState().filePath],
    ['opn', false, newPath]);

  const task = fresh.getState().tasks.find(t => t.name === 'Parada da linha 3')!;
  fresh.getState().updateTask(task.id, { name: 'Parada da linha 3 (revisada)' });
  const dialogCount = dialogs.length;
  eq('app: Ctrl+S op het eigen .opn slaagt', await save(fresh), true);
  eq('app: Ctrl+S op het eigen .opn opent geen kiezer', dialogs.length, dialogCount);
  const reopened = newApp(ON);
  await openInto(reopened, newPath);
  eq('app: heropenen toont de bewerking', names(reopened).includes('Parada da linha 3 (revisada)'), true);
  eq('app: heropenen geeft een .opn-document met dit bestand als doel',
    [reopened.getState().fileFormat, reopened.getState().filePath, reopened.getState().isDirty], ['opn', newPath, false]);

  const ifcApp = newApp(ON);
  await openInto(ifcApp, join(FIXTURES, 'plan-03.ifc'));
  const ifcNames = names(ifcApp);
  const asPath = join(dir, 'plan-03.opn');
  chosen = asPath;
  await ifcApp.getState().saveFileAs();
  eq('app: Opslaan als van een .ifc stelt een .opn-naam voor', dialogs.at(-1)?.defaultPath?.endsWith('plan-03.opn'), true);
  eq('app: Opslaan als schrijft .opn en het document wordt .opn', [isOpnBytes(fileAt(asPath)), ifcApp.getState().fileFormat, ifcApp.getState().filePath],
    [true, 'opn', asPath]);
  const fromSaveAs = newApp(ON);
  await openInto(fromSaveAs, asPath);
  eq('app: het .opn van Opslaan als heeft dezelfde taken', names(fromSaveAs), ifcNames);

  const withoutFlag = newApp(ON);
  await openInto(withoutFlag, newPath);
  withoutFlag.setState(s => { s.ui.featureFlags = {}; });
  withoutFlag.getState().addTask({ name: 'Inspeção' });
  eq('app: zonder de flag schrijft Ctrl+S een .opn-document nog steeds als .opn', [await save(withoutFlag), isOpnBytes(fileAt(newPath))], [true, true]);

  const auto = newApp(ON);
  await openInto(auto, newPath);
  auto.setState(s => { s.autoSaveToFile = true; });
  auto.getState().addTask({ name: 'Troca de rolamento' });
  await createFileAutoSaveController({ getState: auto.getState, enabled: () => true }).flush();
  const afterAuto = newApp(ON);
  await openInto(afterAuto, newPath);
  eq('app: Automatisch opslaan schrijft .opn met de bewerking', [isOpnBytes(fileAt(newPath)), names(afterAuto).includes('Troca de rolamento'), auto.getState().isDirty],
    [true, true, false]);

  const damagedPath = join(dir, 'kapot.opn');
  writeFileSync(damagedPath, fileAt(newPath).slice(0, 2000));
  const damaged = newApp(ON);
  await openInto(damaged, damagedPath);
  eq('app: een beschadigd .opn meldt dat het onleesbaar is', errors(damaged), ['opn.open.invalid']);

  const model = newApp({ ...ON, ifcForeignContent: true });
  await openInto(model, 'tests/fixtures/ifc-foreign/bonsai-4d.ifc');
  await settledAfterOpen(model);
  eq('app: het gebouwmodel heeft een bron met een vreemd deel', model.getState().ifcSource?.foreign, true);
  const modelOpn = join(dir, 'bonsai-4d.opn');
  chosen = modelOpn;
  await model.getState().saveFileAs();
  eq('app: na Opslaan als .opn draagt het document geen IFC-bron meer',
    [isOpnBytes(fileAt(modelOpn)), model.getState().fileFormat, model.getState().ifcSource], [true, 'opn', null]);

  const { isOpnLibBytes, readOpnLib } = await import('@/services/library/libraryOpn');
  const libraryApp = newApp(ON);
  await openInto(libraryApp, join(FIXTURES, 'plan-03.ifc'));
  const companyId = libraryApp.getState().defaultCompanyId;
  const [first] = libraryApp.getState().resources;
  const poolResources = [...libraryApp.getState().resources, { ...first, id: 'res-frete', name: 'Frete', type: 'COST' as const }];
  libraryApp.setState(s => {
    s.pools[companyId] = { ...s.pools[companyId], companyId, companyName: 'Manutenção', poolVersion: 4, resources: poolResources, calendars: [] };
  });
  const libPath = join(dir, 'manutencao.opnlib');
  chosen = libPath;
  await libraryApp.getState().exportLibrary(companyId);
  eq('bibliotheek: met de flag stelt de kiezer .opnlib voor', [dialogs.at(-1)?.filters?.[0]?.extensions, dialogs.at(-1)?.defaultPath?.endsWith('.opnlib')],
    [['opnlib'], true]);
  eq('bibliotheek: het bestand is een .opnlib en geen .opn', [isOpnLibBytes(fileAt(libPath)), isOpnBytes(fileAt(libPath))], [true, false]);
  const libRead = await readOpnLib(fileAt(libPath));
  eq('bibliotheek: heropenen geeft dezelfde resources, met hun type (ook kosten)',
    libRead.resources.map(r => [r.name, r.type]), poolResources.map(r => [r.name, r.type]));
  eq('bibliotheek: naam, id en versie van de bibliotheek komen terug',
    [libRead.companyId, libRead.companyName, libRead.poolVersion], [companyId, 'Manutenção', 4]);
  eq('bibliotheek: een .opn is geen bibliotheek', await codeOf(() => readOpnLib(fileAt(newPath))), 'not-opn');
  libraryApp.setState(s => { s.ui.featureFlags = {}; });
  const libIfcPath = join(dir, 'manutencao.ifc');
  chosen = libIfcPath;
  await libraryApp.getState().exportLibrary(companyId);
  eq('bibliotheek: zonder de flag blijft de export IFC', [dialogs.at(-1)?.filters?.[0]?.extensions, readFileSync(libIfcPath, 'utf8').includes('OPS_Library')],
    [['ifc'], true]);

  const { readDependentFolder } = await import('@/services/fileAccess/dependentFolder');
  const { candidateFromFile, importAsSaved } = await import('@/state/dependentCandidates');
  const folderFiles = [
    new File([fileAt(newPath)], 'parada.opn'),
    new File([readFileSync(join(FIXTURES, 'plan-01.ifc'))], 'plan-01.ifc'),
    new File(['x'], 'notas.txt'),
  ];
  const withOpn = await readDependentFolder({ kind: 'files', files: folderFiles }, { opn: true });
  eq('afhankelijk: met de flag leest de map .opn als bytes en .ifc als tekst',
    withOpn.map(f => [f.name, !!f.bytes, typeof f.text]), [['parada.opn', true, 'undefined'], ['plan-01.ifc', false, 'string']]);
  eq('afhankelijk: zonder de flag leest de map alleen .ifc',
    (await readDependentFolder({ kind: 'files', files: folderFiles })).map(f => f.name), ['plan-01.ifc']);
  const candidate = await candidateFromFile(withOpn[0], undefined, { opn: true });
  eq('afhankelijk: een .opn in de map is een kandidaat met zijn project en taken',
    [candidate?.projectName, candidate?.fileName, candidate?.tasks.map(t => t.name).sort()],
    [afterAuto.getState().project.name, 'parada.opn', names(afterAuto)]);
  const asSaved = await importAsSaved(reopened.getState(), 'parada');
  eq('afhankelijk: "zoals opgeslagen" van een .opn-document gaat door .opn', [asSaved.name, asSaved.result.tasks.map(t => t.name).sort()],
    ['parada.opn', names(reopened)]);
  const ifcAsSaved = await importAsSaved(ifcApp.getState().fileFormat === 'opn' ? fromSaveAs.getState() : ifcApp.getState(), 'plan-03');
  eq('afhankelijk: "zoals opgeslagen" volgt het formaat van het document', ifcAsSaved.name, 'plan-03.opn');
  const ifcOnly = newApp({});
  await openInto(ifcOnly, join(FIXTURES, 'plan-01.ifc'));
  eq('afhankelijk: een IFC-document blijft "zoals opgeslagen" IFC', (await importAsSaved(ifcOnly.getState(), 'plan-01')).name, 'plan-01.ifc');

  const { runBenchmark } = await import('@/services/benchmark/runner');
  const g = globalThis as unknown as { document?: unknown };
  const hadDocument = 'document' in g;
  if (!hadDocument) g.document = { createElement: () => ({ getContext: () => null }) };
  const bench = await runBenchmark({ size: 120, version: '0.0.0-test', fileFormat: 'opn' });
  if (!hadDocument) delete g.document;
  eq('benchmark: met .opn meet hij schrijven en lezen van .opn, en de ronde klopt',
    [bench.phases.map(p => p.phase), bench.fileFormat, bench.fileBytes > 0, bench.roundTripOk],
    [['generate', 'cpm', 'opnWrite', 'opnRead', 'render'], 'opn', true, true]);

  const { RecoveryDeltaTracker } = await import('@/services/recovery/recoveryDelta');
  const { runRecoveryTick } = await import('@/services/recovery/recoverySnapshot');
  const { loadRecovery } = await import('@/services/recovery/recoveryStore');
  const { isOpnRecoverySnapshot } = await import('@/services/recovery/recoveryOpnSnapshot');
  const { recoverySourceDocument } = await import('@/state/recoverySourceDocument');
  const { readRecoveryEntry } = await import('@/state/readRecoveryDocument');
  const crashed = newApp(ON);
  await openInto(crashed, newPath);
  crashed.getState().addTask({ name: 'Lubrificação' });
  const opnId = crashed.getState().activeDocumentId;
  await openInto(crashed, join(FIXTURES, 'plan-01.ifc'));
  const ifcId = crashed.getState().activeDocumentId;
  crashed.getState().newDocument();
  crashed.getState().addTask({ name: 'Calibração' });
  const newId = crashed.getState().activeDocumentId;
  const state = crashed.getState();
  await runRecoveryTick(new RecoveryDeltaTracker(), state.activeDocumentId, state.getOpenDocumentPayloads()
    .map(({ id, payload }) => recoverySourceDocument(id, payload, false, false, state.ui.featureFlags)));
  const loaded = await loadRecovery();
  const snapshotOf = (id: string) => loaded.docs.find(d => d.id === id)?.ifc ?? '';
  eq('herstel: een .opn-document, een .ifc-document en een nieuw project krijgen elk hun formaat als momentopname',
    [opnId, ifcId, newId].map(id => isOpnRecoverySnapshot(snapshotOf(id))), [true, false, true]);
  const restored = newApp(ON);
  const inputs = await Promise.all(loaded.docs.map(d => readRecoveryEntry(d, loaded.archives, false)));
  eq('herstel: alle drie de documenten komen terug', restored.getState().restoreDocuments(inputs, loaded.activeDocumentId).skippedIds, []);
  const payloads = new Map(restored.getState().getOpenDocumentPayloads().map(({ id, payload }) => [id, payload]));
  const after = (id: string) => payloads.get(id);
  eq('herstel: het .opn-document komt terug als .opn, met zijn bestand en de niet-opgeslagen bewerking',
    [after(opnId)?.fileFormat, after(opnId)?.filePath, after(opnId)?.isDirty, after(opnId)?.tasks.some(t => t.name === 'Lubrificação')],
    ['opn', newPath, true, true]);
  eq('herstel: het .ifc-document blijft IFC', after(ifcId)?.fileFormat, 'ifc');
  eq('herstel: het nieuwe project komt terug met zijn taak en zonder bestand',
    [after(newId)?.fileFormat, after(newId)?.filePath, after(newId)?.tasks.some(t => t.name === 'Calibração')], ['opn', null, true]);
}

{
  const { createOpnWriter } = await import('@/services/opn/opnWorkerClient');
  const doc: OpnDocument = {
    ...documentDataFromImport(await readIFCWithXerReconstruction(readFileSync(join(FIXTURES, 'plan-02.ifc'), 'utf8'))),
    datesAsRecorded: false, recordedDates: null,
  };
  const options = { appVersion: '0.0.0-test', writtenAt };
  const expected = await writeOpn(doc, options);
  type Fake = Parameters<typeof createOpnWriter>[0] extends (() => infer W) | undefined ? W : never;
  let terminated = 0;
  const crashing = (): Fake => {
    const worker = {
      onmessage: null, onmessageerror: null, onerror: null as ((event: ErrorEvent) => void) | null,
      terminate: () => { terminated += 1; },
      postMessage: () => { queueMicrotask(() => worker.onerror?.({ message: 'kapot', preventDefault: () => {} } as ErrorEvent)); },
    };
    return worker as unknown as Fake;
  };
  const fallback = createOpnWriter(crashing);
  eq('worker: een vastgelopen worker schrijft toch hetzelfde .opn op de hoofdthread',
    Buffer.from(await fallback.write(doc, options)).equals(Buffer.from(expected)), true);
  eq('worker: de vastgelopen worker wordt gestopt', terminated, 1);
  let posted = 0;
  const answering = (): Fake => {
    const worker = {
      onmessage: null as ((event: MessageEvent) => void) | null, onmessageerror: null, onerror: null, terminate: () => {},
      postMessage: (request: { id: number; document: OpnDocument; options: typeof options }) => {
        posted += 1;
        void writeOpn(request.document, request.options).then(bytes => worker.onmessage?.({ data: { id: request.id, bytes } } as MessageEvent));
      },
    };
    return worker as unknown as Fake;
  };
  const inWorker = createOpnWriter(answering);
  eq('worker: het .opn uit de worker is bytegelijk aan de hoofdthread',
    Buffer.from(await inWorker.write(doc, options)).equals(Buffer.from(expected)), true);
  eq('worker: het werk ging naar de worker', posted, 1);
}

finish('check-opn-formato');
