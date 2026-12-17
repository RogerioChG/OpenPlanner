import { mkdtempSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { createRequire } from 'node:module';
import { basename, join } from 'node:path';
import { documentDataFromImport } from '@/services/documentData';
import { isOpnBytes, OpnError, OPN_FILE_KEYS, provideSqliteWasm, readOpn, writeOpn, type OpnDocument } from '@/services/opn';
import { createCheckKit } from './checkKit';
import { installNodeFileIpc } from './nodeFileIpc';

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

const fixtureDocument = (name: string) => openedDocument(new Uint8Array(readFileSync(join(FIXTURES, name))));

for (const file of readdirSync(FIXTURES).filter(name => name.endsWith('.opn')).sort()) {
  const doc = await fixtureDocument(file);
  const bytes = await writeOpn(doc, { appVersion: '0.0.0-test', writtenAt });
  eq(`${file}: herkend als .opn`, isOpnBytes(bytes), true);
  const reopened = await openedDocument(bytes);
  eq(`${file}: opslaan en heropenen geeft dezelfde planning`, fileFields(reopened), fileFields(doc));
  const again = await writeOpn(reopened, { appVersion: '0.0.0-test', writtenAt });
  eq(`${file}: tweede opslag is bytegelijk`, Buffer.from(again).equals(Buffer.from(bytes)), true);
}

{
  const recorded: OpnDocument = {
    ...await fixtureDocument('showcase-klein.opn'), datesAsRecorded: true, importPristine: true,
    recordedDates: { sourceFormat: 'mspdi' } as OpnDocument['recordedDates'],
  };
  const parsed = await readOpn(await writeOpn(recorded, { appVersion: '0.0.0-test', writtenAt }));
  eq('datums zoals opgeslagen: het bronformaat komt terug', parsed.recordedSourceFormat, 'mspdi');
  eq('datums zoals opgeslagen: ongewijzigd sinds import komt terug', parsed.importPristine, true);
}

{
  const small = await writeOpn(await fixtureDocument('plan-01.opn'), { appVersion: '0.0.0-test', writtenAt });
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
  const g0 = globalThis as unknown as Record<string, unknown>;
  if (g0.window === undefined) {
    const win0: Record<string, unknown> = {};
    win0.parent = win0;
    g0.window = win0;
    const mem = new Map<string, string>();
    const storage = {
      getItem: (key: string) => mem.get(key) ?? null,
      setItem: (key: string, value: string) => { mem.set(key, value); },
      removeItem: (key: string) => { mem.delete(key); },
      clear: () => { mem.clear(); },
    };
    g0.localStorage = storage;
    g0.sessionStorage = storage;
  }
  const { createAppStoreContext } = await import('@/state/appStoreFactory');
  const { openDialogFilters, readsAsBytes } = await import('@/services/formatRegistry');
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
  const newApp = () => createAppStoreContext({}).store;
  type Store = ReturnType<typeof newApp>;
  const openInto = async (store: Store, path: string) => {
    const data = new Uint8Array(readFileSync(path));
    const opened = readsAsBytes(path)
      ? { content: '', bytes: data } : { content: new TextDecoder().decode(data) };
    await store.getState().openOpenedFile({ name: basename(path), ...opened, ref: { kind: 'path', path } });
  };
  const save = (store: Store) => store.getState().saveFileForDocument(store.getState().activeDocumentId);
  const fileAt = (path: string) => new Uint8Array(readFileSync(path));
  const names = (store: Store) => store.getState().tasks.map(t => t.name).sort();
  const errors = (store: Store) => store.getState().ui.notifications.filter(n => n.severity === 'error').map(n => n.messageKey);

  eq('app: Openen biedt .opn als eerste formaat', openDialogFilters()[1]?.extensions, ['opn']);

  const fresh = newApp();
  fresh.getState().addTask({ name: 'Parada da linha 3' });
  fresh.getState().runCPM();
  const newPath = join(dir, 'parada.opn');
  chosen = newPath;
  eq('app: Ctrl+S van een nieuw project slaagt', await save(fresh), true);
  eq('app: de kiezer van een nieuw project stelt .opn voor', dialogs.at(-1)?.filters?.[0]?.extensions, ['opn']);
  eq('app: het geschreven bestand is .opn', isOpnBytes(fileAt(newPath)), true);
  eq('app: na opslaan is het document opgeslagen met dit bestand als doel', [fresh.getState().isDirty, fresh.getState().filePath],
    [false, newPath]);

  const task = fresh.getState().tasks.find(t => t.name === 'Parada da linha 3')!;
  fresh.getState().updateTask(task.id, { name: 'Parada da linha 3 (revisada)' });
  const dialogCount = dialogs.length;
  eq('app: Ctrl+S op het eigen .opn slaagt', await save(fresh), true);
  eq('app: Ctrl+S op het eigen .opn opent geen kiezer', dialogs.length, dialogCount);
  const reopened = newApp();
  await openInto(reopened, newPath);
  eq('app: heropenen toont de bewerking', names(reopened).includes('Parada da linha 3 (revisada)'), true);
  eq('app: heropenen geeft een document met dit bestand als doel',
    [reopened.getState().filePath, reopened.getState().isDirty], [newPath, false]);

  const planApp = newApp();
  await openInto(planApp, join(FIXTURES, 'plan-03.opn'));
  const planNames = names(planApp);
  const asPath = join(dir, 'plan-03-kopie.opn');
  chosen = asPath;
  await planApp.getState().saveFileAs();
  eq('app: Opslaan als stelt een .opn-naam voor', dialogs.at(-1)?.defaultPath?.endsWith('.opn'), true);
  eq('app: Opslaan als schrijft .opn en het document krijgt het nieuwe doel', [isOpnBytes(fileAt(asPath)), planApp.getState().filePath],
    [true, asPath]);
  const fromSaveAs = newApp();
  await openInto(fromSaveAs, asPath);
  eq('app: het .opn van Opslaan als heeft dezelfde taken', names(fromSaveAs), planNames);

  const auto = newApp();
  await openInto(auto, newPath);
  auto.setState(s => { s.autoSaveToFile = true; });
  auto.getState().addTask({ name: 'Troca de rolamento' });
  await createFileAutoSaveController({ getState: auto.getState, enabled: () => true }).flush();
  const afterAuto = newApp();
  await openInto(afterAuto, newPath);
  eq('app: Automatisch opslaan schrijft .opn met de bewerking', [isOpnBytes(fileAt(newPath)), names(afterAuto).includes('Troca de rolamento'), auto.getState().isDirty],
    [true, true, false]);

  const damagedPath = join(dir, 'kapot.opn');
  writeFileSync(damagedPath, fileAt(newPath).slice(0, 2000));
  const damaged = newApp();
  await openInto(damaged, damagedPath);
  eq('app: een beschadigd .opn meldt dat het onleesbaar is', errors(damaged), ['opn.open.invalid']);

  const { isOpnLibBytes, readOpnLib } = await import('@/services/library/libraryOpn');
  const libraryApp = newApp();
  await openInto(libraryApp, join(FIXTURES, 'plan-03.opn'));
  const companyId = libraryApp.getState().defaultCompanyId;
  const [first] = libraryApp.getState().resources;
  const poolResources = [...libraryApp.getState().resources, { ...first, id: 'res-frete', name: 'Frete', type: 'COST' as const }];
  libraryApp.setState(s => {
    s.pools[companyId] = { ...s.pools[companyId], companyId, companyName: 'Manutenção', poolVersion: 4, resources: poolResources, calendars: [] };
  });
  const libPath = join(dir, 'manutencao.opnlib');
  chosen = libPath;
  await libraryApp.getState().exportLibrary(companyId);
  eq('bibliotheek: de kiezer stelt .opnlib voor', [dialogs.at(-1)?.filters?.[0]?.extensions, dialogs.at(-1)?.defaultPath?.endsWith('.opnlib')],
    [['opnlib'], true]);
  eq('bibliotheek: het bestand is een .opnlib en geen .opn', [isOpnLibBytes(fileAt(libPath)), isOpnBytes(fileAt(libPath))], [true, false]);
  const libRead = await readOpnLib(fileAt(libPath));
  eq('bibliotheek: heropenen geeft dezelfde resources, met hun type (ook kosten)',
    libRead.resources.map(r => [r.name, r.type]), poolResources.map(r => [r.name, r.type]));
  eq('bibliotheek: naam, id en versie van de bibliotheek komen terug',
    [libRead.companyId, libRead.companyName, libRead.poolVersion], [companyId, 'Manutenção', 4]);
  eq('bibliotheek: een .opn is geen bibliotheek', await codeOf(() => readOpnLib(fileAt(newPath))), 'not-opn');

  const { readDependentFolder } = await import('@/services/fileAccess/dependentFolder');
  const { candidateFromFile, importAsSaved } = await import('@/state/dependentCandidates');
  const folderFiles = [
    new File([fileAt(newPath)], 'parada.opn'),
    new File([readFileSync(join(FIXTURES, 'plan-01.opn'))], 'plan-01.opn'),
    new File(['x'], 'notas.txt'),
  ];
  const withOpn = await readDependentFolder({ kind: 'files', files: folderFiles });
  eq('afhankelijk: de map leest alleen de .opn-bestanden, als bytes',
    withOpn.map(f => [f.name, f.bytes.length > 0]), [['parada.opn', true], ['plan-01.opn', true]]);
  const candidate = await candidateFromFile(withOpn[0]);
  eq('afhankelijk: een .opn in de map is een kandidaat met zijn project en taken',
    [candidate?.projectName, candidate?.fileName, candidate?.tasks.map(t => t.name).sort()],
    [afterAuto.getState().project.name, 'parada.opn', names(afterAuto)]);
  const asSaved = await importAsSaved(reopened.getState(), 'parada');
  eq('afhankelijk: "zoals opgeslagen" van een .opn-document gaat door .opn', [asSaved.name, asSaved.result.tasks.map(t => t.name).sort()],
    ['parada.opn', names(reopened)]);

  const { runBenchmark } = await import('@/services/benchmark/runner');
  const g = globalThis as unknown as { document?: unknown };
  const hadDocument = 'document' in g;
  if (!hadDocument) g.document = { createElement: () => ({ getContext: () => null }) };
  const bench = await runBenchmark({ size: 120, version: '0.0.0-test' });
  if (!hadDocument) delete g.document;
  eq('benchmark: hij meet schrijven en lezen van .opn, en de ronde klopt',
    [bench.phases.map(p => p.phase), bench.fileBytes > 0, bench.roundTripOk],
    [['generate', 'cpm', 'opnWrite', 'opnRead', 'render'], true, true]);

  const { RecoveryDeltaTracker } = await import('@/services/recovery/recoveryDelta');
  const { runRecoveryTick } = await import('@/services/recovery/recoverySnapshot');
  const { loadRecovery } = await import('@/services/recovery/recoveryStore');
  const { isOpnRecoverySnapshot } = await import('@/services/recovery/recoveryOpnSnapshot');
  const { recoverySourceDocument } = await import('@/state/recoverySourceDocument');
  const { readRecoveryEntry } = await import('@/state/readRecoveryDocument');
  const crashed = newApp();
  await openInto(crashed, newPath);
  crashed.getState().addTask({ name: 'Lubrificação' });
  const opnId = crashed.getState().activeDocumentId;
  await openInto(crashed, join(FIXTURES, 'plan-01.opn'));
  crashed.getState().newDocument();
  crashed.getState().addTask({ name: 'Calibração' });
  const newId = crashed.getState().activeDocumentId;
  const state = crashed.getState();
  await runRecoveryTick(new RecoveryDeltaTracker(), state.activeDocumentId, state.getOpenDocumentPayloads()
    .map(({ id, payload }) => recoverySourceDocument(id, payload)));
  const loaded = await loadRecovery();
  const snapshotOf = (id: string) => loaded.docs.find(d => d.id === id)?.ifc ?? '';
  eq('herstel: een bewerkt .opn-document en een nieuw project krijgen een .opn-momentopname',
    [opnId, newId].map(id => isOpnRecoverySnapshot(snapshotOf(id))), [true, true]);
  const restored = newApp();
  const inputs = (await Promise.all(loaded.docs.map(d => readRecoveryEntry(d))))
    .filter((input): input is NonNullable<typeof input> => input !== null);
  eq('herstel: de documenten komen terug', restored.getState().restoreDocuments(inputs, loaded.activeDocumentId).skippedIds, []);
  const payloads = new Map(restored.getState().getOpenDocumentPayloads().map(({ id, payload }) => [id, payload]));
  const after = (id: string) => payloads.get(id);
  eq('herstel: het .opn-document komt terug met zijn bestand en de niet-opgeslagen bewerking',
    [after(opnId)?.filePath, after(opnId)?.isDirty, after(opnId)?.tasks.some(t => t.name === 'Lubrificação')],
    [newPath, true, true]);
  eq('herstel: het nieuwe project komt terug met zijn taak en zonder bestand',
    [after(newId)?.filePath, after(newId)?.tasks.some(t => t.name === 'Calibração')], [null, true]);
}

{
  const { createOpnWriter } = await import('@/services/opn/opnWorkerClient');
  const doc = await fixtureDocument('plan-02.opn');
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
