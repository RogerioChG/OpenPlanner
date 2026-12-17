# Headless kern: `@openaec/open-planner-core`

De headless kern is de rekenkern van Open Planner Studio als los Node-pakket. Het pakket heeft geen
React, geen DOM en geen desktopschil. (fork) Ele abre um projeto `.opn` do OpenPlanner (um banco SQLite por
projeto), calcula como o app e devolve um resumo em JSON; também grava o projeto de volta como `.opn`. O IFC saiu
do núcleo na fase F6 (`docs/plano-formato-opn.md`, decisão D1): não há `openIfc`, `openIfcBytes`, `toIfc` nem
`toIfcBytes`, e um arquivo IFC dá `INVALID_INPUT`.

Dit document hoort bij issue #429 (ecosystem readiness) en het gedeelde contract in
OpenAEC-style-book#12 (library en AWS).

## Grens van de library

| deel | waar | publiek? |
|---|---|---|
| API-module | `src/core/index.ts` | ja: alles wat hij exporteert |
| publieke typen | `src/core/api.ts` (importeert niets) | ja |
| store, solver, leitor e gravador `.opn` | `src/state/`, `src/engine/`, `src/services/` | nee, intern |
| pakketbouw | `scripts/build-core.mjs` → `dist-core/` | nee |
| consumeervoorbeeld | `headless/consumer-example/` | voorbeeld, geen deel van het pakket |

- Elk document krijgt een eigen storecontext (`createAppStoreContext` uit
  `src/state/appStoreFactory.ts`). Documenten delen niets met elkaar.
- De kern gebruikt niet de app-singleton (`appStoreContext`/`useAppStore` in `src/state/appStore.ts`).
  `npm run verify:store-boundaries` weigert elke waarde-import uit `appStore.ts` in `src/core/`.
- `npm run build:core` controleert de bundel. De bouw faalt als React, React DOM, `@tauri-apps/*`,
  `src/state/appStore.ts`, `src/components/` of de i18n-UI-config (`src/i18n/config.ts` met alle
  taalbestanden) in de bundel komt.
- Code die alleen achter een dynamische import of een React-hook staat (bijv. Tauri-bestandstoegang),
  vervangt de bouw door een stub. Die stub gooit pas een fout als iemand hem gebruikt. De
  rekenroute gebruikt hem niet; `check-headless-core.ts` en `verify:core-package` bewijzen dat.
- `zustand` gebruikt in het pakket alleen de vanilla store, zonder React-hook.
- (fork) Desde a F6 não há código IFC no app nem na bundle: o núcleo lê e grava só pelo `src/services/opn/`.

## API

```js
import { openOpn, PlannerCoreError, VERSION } from '@openaec/open-planner-core';

const doc = await openOpn(readFileSync('projeto.opn'));  // PlannerDocument (um Uint8Array)
const resumo = doc.schedule();                            // calcula como o F5 do app
const opn = await doc.toOpn();                            // bytes .opn com as datas calculadas
```

| export | o que faz |
|---|---|
| `openOpn(bytes): Promise<PlannerDocument>` | Abre um `.opn` (`Uint8Array` com o cabeçalho SQLite e o `application_id` do OpenPlanner, `isOpnBytes`) como o Arquivo → Abrir do app (`readOpn` e `openAsDocument`), sem destino de gravação. Abrir já calcula, como no app (veja abaixo). A kern faz uma cópia própria da entrada: mudar o buffer depois não muda nada. |
| `PlannerDocument.openWarnings: ScheduleWarning[]` | Os avisos da abertura (hoje só `MINUTE_MODEL_CONVERTED`), logo depois de `openOpn()`, também antes de `toOpn()` sem `schedule()`. Vazio quando a abertura não teve nada a avisar. |
| `PlannerDocument.schedule(): ScheduleSummary` | Roda `runCPM` no store deste documento: a mesma rota do F5, com as regras de trabalho e o perfil de cálculo do projeto. Devolve o resumo. |
| `PlannerDocument.toOpn(): Promise<Uint8Array>` | Grava o documento como `.opn` (`writeOpn(opnDocumentOf(estado))`, o mesmo conjunto de campos do Ctrl+S do app), com `appVersion` = `VERSION`. Cada chamada dá um buffer próprio. |
| `PlannerCoreError` | O único tipo de erro. Tem `code` e `details` (veja *Modelo de erros*). |
| `VERSION` | A versão do pacote (igual à versão do app). |
| tipos | `ScheduleSummary`, `ScheduleTaskSummary`, `ScheduleWarning`, `PlannerDocument`, `CoreErrorCode` |

**O SQLite vem dentro do pacote.** `build-core.mjs` embute `sql-wasm-browser.wasm` do sql.js em base64
(`__OPS_CORE_SQLITE_WASM__`) e a kern o entrega a `provideSqliteWasm` na primeira chamada. Rodando a partir do
código-fonte (os testes) não há WASM embutido: quem chama usa `provideSqliteWasm` de `@/services/opn`; sem isso a
leitura dá `OPN_READ_FAILED` e a gravação `OPN_WRITE_FAILED`, ambas com `details.reason` `sqlite-unavailable`.

**Abrir já calcula.** A kern segue o app: Arquivo → Abrir calcula o projeto na hora. Se esse resultado
difere das datas no arquivo, o documento (como no app) pode mostrar as datas do arquivo ("datas como
gravadas", regra `state`). `toOpn()` logo depois de `openOpn()` grava portanto o estado do app depois de abrir, não
necessariamente as datas da entrada. `schedule()` calcula de novo como o F5 e sai desse estado; depois disso `toOpn()`
contém as datas calculadas.

**Um projeto antigo é convertido ao abrir.** Um `.opn` gravado com `minuteModelPending` (um projeto de uma versão
antiga do app que ainda não foi calculado em minutos) é convertido ao abrir, como no app (decisão B5 em
`docs/superpowers/specs/2026-10-20-alleen-uren-design.md`). Se tarefas ganham outro início ou fim, isso aparece logo
em `openWarnings` como `MINUTE_MODEL_CONVERTED`: `ids` são essas tarefas, `maxShiftWorkdays` é o maior deslocamento em
dias úteis (uma casa decimal). O app avisa o mesmo com uma notificação. `toOpn()` grava as novas datas, já no modelo
de minutos. Um projeto novo não avisa nada.

De samenvatting (`formatVersion: 1`) bevat alleen gewone JSON-waarden:

- `project`: id, naam, rekenprofiel (bijv. `ops`, `p6`, `msproject`), de projectstart uit het bestand, het berekende
  einde en de projectduur in werkdagen;
- `counts`: taken, samenvattingstaken, mijlpalen, relaties, resources, toewijzingen, kritieke taken;
- `tasks`: per taak id, naam, WBS, ouder (`parentId`, `null` op het hoogste niveau), samenvatting ja/nee
  (`true` als de taak kindtaken heeft of als samenvatting gemarkeerd is), mijlpaal ja/nee, vroege start en einde, late start en einde,
  totale speling (werkdagen, fractioneel bij urenplanning) en kritiek ja/nee, in de volgorde van het bestand;
- `criticalPath`: de taak-id's van de kritieke taken, in topologische volgorde (parallelle takken kunnen erin
  staan);
- `warnings`: waarschuwingen; de planning is dan wel doorgerekend. Elke waarschuwing heeft een vaste
  `code` en `ids`: de betrokken taak-id's, of relatie-id's bij `OUT_OF_SEQUENCE` en `RELATION_IGNORED`.
  `detail` is een korte vaste reden, alleen bij codes die er een hebben. De codes van de berekening:
  - `CONSTRAINT_VIOLATED`: een datumbeperking wordt geschonden, meestal met negatieve speling; bij een harde
    beperking kan de taak nul speling houden;
  - `DEADLINE_MISSED`: de vroege einddatum valt na de deadline;
  - `OUT_OF_SEQUENCE`: voortgang die de relatielogica tegenspreekt;
  - `CALENDAR_CAPPED`: een kalender maakt het taakvenster onwerkbaar; de datum is afgekapt;
  - `RELATION_IGNORED`: een relatie is genegeerd, omdat ze naar een onbekende taak wees of omdat de uitbreiding
    van een samenvattingsrelatie de limiet overschreed;
  - `HAMMOCK_WITHOUT_FINISH_DRIVER`: een hamertaak zonder finish-driver; de duur valt terug op nul.

  Daarbij komt de waarschuwing van het openen (ook in `openWarnings`): `MINUTE_MODEL_CONVERTED`, hierboven.
  (fork) Os avisos que só uma leitura IFC produzia (`XER_ARCHIVE_DROPPED`, `OPS_JSON_UNREADABLE`,
  `OPS_01_TEXT_AMBIGUOUS`) e o campo `foreignContent` saíram do contrato na F6.

Datums zijn ISO-8601-tekst zoals de app ze bewaart: een datum (`2027-03-01`) of, bij urenplanning,
datum en tijd.

## Modelo de erros

Todo erro é um `PlannerCoreError` com um `code` fixo. Também um erro inesperado na rota do app (ao abrir, calcular ou
gravar) sai como `PlannerCoreError`. A `message` é em inglês e é para pessoas, não para ser interpretada.

| code | quando |
|---|---|
| `INVALID_INPUT` | A entrada não é um `Uint8Array`, está vazia ou não é um `.opn` do OpenPlanner (cabeçalho SQLite e `application_id`). Um arquivo IFC cai aqui. |
| `OPN_READ_FAILED` | O `.opn` não pode ser lido: danificado (`details.reason` `corrupt`), de uma versão mais nova do formato (`newer-version`) ou sem SQLite (`sqlite-unavailable`); ou abrir no store falha. |
| `NO_TASKS` | O projeto não tem tarefas. |
| `SCHEDULE_FAILED` | O cronograma não pode ser calculado, por exemplo por um ciclo nas relações, ou o cálculo lança um erro. `details.reason` tem o texto do solver, `details.taskIds` as tarefas do ciclo. |
| `OPN_WRITE_FAILED` | Gravar o `.opn` falha; `details.reason` como acima quando vem do SQLite. |

(fork) `IFC_READ_FAILED` e `IFC_WRITE_FAILED` saíram do contrato na F6.

## Versiemodel

- De pakketversie is de appversie (`JJJJ.W.N`: ISO-weekjaar, ISO-week zonder voorloopnul, volgnummer vanaf 0). `npm run bump` kiest de volgende versie uit vandaag, actuele origin-tags en de huidige versie (en stopt als origin niet bereikbaar is); `build-core.mjs` neemt die uit `package.json` over. De API-server, het consumeervoorbeeld en de OpenAPI-documentversie volgen hetzelfde nummer.
- Het publieke contract is `src/core/api.ts` plus de exports van `src/core/index.ts`. Een wijziging
  daar is een contractwijziging en hoort in de releasetekst.
- (fork) A F6 é uma mudança de contrato que quebra: saíram `openIfc`, `openIfcBytes`, `toIfc`, `toIfcBytes`, o campo
  `foreignContent` e os tipos `ForeignContentSummary` e `IfcWriteRefusalReason`, os códigos de erro `IFC_READ_FAILED` e
  `IFC_WRITE_FAILED` e os avisos `XER_ARCHIVE_DROPPED`, `OPS_JSON_UNREADABLE` e `OPS_01_TEXT_AMBIGUOUS`. O resumo de um
  `.opn` nunca teve esses campos e avisos (só uma entrada IFC os produzia), então para toda entrada que o contrato
  ainda aceita o resumo é o mesmo e `formatVersion` continua 1; a quebra está nas funções e na entrada, não no resumo.
- Een nieuw veld of een nieuwe code is een uitbreiding. Een veld weghalen of een betekenis veranderen
  is brekend en verhoogt `formatVersion` van de samenvatting.
- Het pakket wordt (nog) niet naar npm gepubliceerd. Een consument installeert de tarball van
  `npm pack`.

## Licentie

Het pakket heeft dezelfde licentie als de repository: `LGPL-3.0-or-later`. De bouw kopieert
`LICENSE` en `LICENSE.GPL` in het pakket.

De bundel bevat ook code van dependencies: nu zustand, immer, i18next en sql.js, alle vier MIT (sql.js bevat SQLite, public domain). De bouw
leidt die lijst af uit de esbuild-metafile en schrijft per pakket naam, versie, licentie en de
volledige licentietekst uit `node_modules` in `THIRD-PARTY-NOTICES.md`. Een gebundeld pakket zonder
licentiebestand laat de bouw falen. `verify:core-package` controleert dat het bestand in de tarball
zit, met de licentietekst van elk pakket.

## Bouwen en consumeervoorbeeld

```bash
npm run build:core                       # → dist-core/ (index.mjs, index.d.ts, api.d.ts, package.json, THIRD-PARTY-NOTICES.md, …)
cd headless/consumer-example
npm install                              # installeert dist-core als pakket
node index.mjs ../../tests/fixtures/planningen/plan-01.opn
node index.mjs ../../tests/fixtures/planningen/plan-01.opn --json --out /tmp/recalculado.opn
node index.mjs /tmp/recalculado.opn --json
```

(fork) O exemplo abre o `.opn` com `openOpn` e grava com `toOpn()` quando há `--out`. Het voorbeeld importeert alleen
`@openaec/open-planner-core`, nooit code uit `src/`.

- Node 22 of nieuwer, alleen ESM.
- Het pakket heeft geen runtime-dependencies; de bundel is ongeveer 4,4 MB (inclusief het SQLite-WebAssembly van
  sql.js, ongeveer 0,9 MB als base64).

## Provas

- `tests/planning/check-headless-core.ts`: para cada `.opn` de `tests/fixtures/planningen/`, kern = app (Arquivo →
  Abrir e F5) em cada tarefa, no fim e na duração do projeto, nas contagens e no caminho crítico; a ida
  e volta `toOpn` → `openOpn`; documentos independentes; os códigos de erro (também um IFC e um `.opn` sem SQLite); uma
  EAP de 6.000 níveis; o contrato de abrir (`toOpn()` antes de `schedule()` = o app depois de abrir); e a conversão de
  um projeto antigo (`tests/planning/fixtures/b5-lopend-oude-writer.opn`).
- `npm run verify:core-package`: constrói o pacote, faz `npm pack`, instala numa cópia temporária de
  `headless/consumer-example/`, roda o exemplo (`.opn` entra, resumo e `.opn` saem; IFC e `.opn` danificado dão o
  código certo) e faz o typecheck de um consumidor TypeScript contra as declarações (também que `toIfc` e os códigos
  IFC não existem mais).
