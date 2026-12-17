---
paths:
  - "src/state/**"
  - "src/engine/scheduler/solveProject.ts"
  - "src/engine/scheduler/recordedDates.ts"
  - "src/components/layout/RecordedDatesNotice.tsx"
  - "src/hooks/useAutoCalcCPM*"
  - "tests/planning/check-document-contract.ts"
  - "tests/planning/check-recorded-dates.ts"
---

<!-- Verplaatst uit CLAUDE.md (2026-09): laadt alleen wanneer Claude een bestand leest dat op `paths` past. Inhoud overgenomen; kruisverwijzingen wijzen naar het betreffende rules-bestand. -->

### State: één Zustand + Immer store, samengesteld uit slices

`src/state/appStoreFactory.ts` bevat de fabriek (`createAppStoreContext`) en `src/state/appStore.ts` de ene gemounte appcontext (die exporteert de fabriek opnieuw). De fabriek is de compositie-root: `create<AppState>()(immer(...))` combineert de slice-creators uit `src/state/slices/` plus de gridtransactieslice. Elke slice is getypeerd als `AppSlice<XSlice>` (zie `slices/types.ts`) tegen de **volledige** `AppState`, zodat cross-slice acties (runCPM, undo/redo, newProject, file-I/O) gewoon de hele Immer-draft muteren. Nieuwe state/acties horen in de passende slice; `slices/types.ts` bevat daarnaast gedeelde type/enum-definities (`ViewState`, `UIState`, …). Domain-types staan in `src/types/`. De renderer leest alleen uit de store.

De gemounte productinterface gebruikt bewust exact één `appStoreContext`; React-componenten blijven
die app-singleton atomisch lezen via `useAppStore(selector)`. Dezelfde compositie-root kan voor
headless code en isolatietests wel onafhankelijke contexten maken met `createAppStoreContext()`.
Ownership is daarbij expliciet:

| oppervlak | eigenaar |
|---|---|
| React UI-selectors en de gemounte productinterface | `useAppStore` / `appStoreContext` |
| documentstate, undo/redo en niet-documentaire state binnen één context | `AppStoreContext.store` |
| undo-coalescing, batchdiepte, MCP-lease en timephased-verliestelling | `AppStoreContext.runtime` |
| batch-, MCP- en extensie-`data.*`-uitvoering | de expliciet meegegeven documentcontext |
| extensie-ribbon/importers/cleanup en notificaties | de expliciet geïnjecteerde app-hostbinding |
| app-lifecycleregistries zoals extensie-instanties, eventbus, PDF-fontproviders en SDK-windowbinding | app-globaal |
| `batchTransaction.ts` en `mcpTransaction.ts` | dunne compatibiliteitsadapters die alleen `appStoreContext` binden |

Core runtimefactories en storegebonden MCP-tools mogen daarom nooit zelf `useAppStore` of
`appStoreContext` importeren. De headless kern (`src/core/`) importeert helemaal geen waarde uit
`appStore.ts`, alleen uit `appStoreFactory.ts`: anders laadt hij de singleton mee. `npm run verify:store-boundaries` bewaakt die grens mechanisch. Een
tweede context is een correct headless/testfundament, geen productbelofte voor multi-window of een
multi-store-Reactinterface.

Multi-document is **single-active**: het actieve document leeft op top-level (project/tasks/sequences/… zoals altijd), zodat alle slices, componenten en de renderer single-document blijven. `documentSlice` bewaart de overige geopende documenten als losse `DocumentPayload`-snapshots en swapt top-level ↔ payload bij `switchDocument`/`newDocument`/`closeDocument`. Per-document: project, kalender, taken/relaties/resources/toewijzingen, selectie, `cpmResult`, `view`, `collapsedTaskIds`, `filePath` (met `fileHandle`/`siteFileId` als opslagdoel, af te leiden via `saveTargetRef`) en `isDirty`. De undo/redo-opslag is geen stapel in iedere payload maar één niet-gepersisteerde sessiechronologie binnen de appcontext (`historyEvents`/`nextHistorySequence`); undo en redo kiezen daaruit het toepasselijke event voor het actieve document of de betreffende gridsurface. Ook de rest van `ui`, `taskClipboard` en de taakgridvoorkeuren is appcontext-globaal en wordt niet met een document geswapt. Er is altijd minstens één document; het laatste sluiten reset naar een leeg document. De document-chrome-UI staat in `src/components/layout/DocumentChrome/`: `DocumentTabBar`, `ProjectRail` en `SwitcherPill` zijn drie instelbare stijlen (`ui.documentChromeStyle` ∈ `'tabs' | 'rail' | 'switcher'`, persistent), plus een `ProjectOverview`-overlay en `CloseDocumentDialog` met 3-weg sluitbevestiging (opslaan/niet opslaan/annuleren); Ctrl/⌘ 1–9 springt naar het n-de document. `openFile`/`openRecentFile` openen in een **nieuw** document tenzij het actieve tabblad nog leeg en ongewijzigd is (`isActivePristine` in `fileSlice/exportImport.ts`); "Nieuw" opent de projectwizard (`ProjectInfoDialog` met kalender-presets en faseringssjablonen, via `ui.showNewProjectDialog`) in plaats van een kaal `newProject()`.

Scheduling is **manual, not reactive**: the actual solve — leaf-filter → `CPMSolver` (which owns `CalendarEngine`) → write computed fields (early/late dates, total float, critical-path flag) back onto the tasks — lives in `solveProject()` (`src/engine/scheduler/solveProject.ts`), extracted from `runCPM` in A3/M3 so it has exactly one implementation. The `runCPM` action (`scheduleSlice.ts`) is a thin wrapper: it calls `solveProject` on a `cloneTasksForSolve` clone outside the Immer producer, calculates resource load on those same solved tasks, then atomically writes changed `time` fields and summary `status` back alongside `cpmResult`/`resourceLoadResult` and clears `scheduleStale`. Unchanged tasks keep their references; errors do not write the clone back. It does not re-run on every edit — triggered explicitly by F5, the ribbon **Calculate** button, the menu, and after a file load. Editing tasks without calling `runCPM` leaves the schedule stale, so call it after mutating tasks/sequences/calendar. The same `solveProject` also powers the resource-occupancy overview (see *Resourcebibliotheken* below): opening the overview runs it there on a **clone** (`cloneTasksForSolve`) of a stale, non-active document's tasks — ephemeral, no write-back. Is **Automatisch berekenen** aan, dan gebeurt dat efemere doorrekenen nog steeds, en draait `documentSlice`'s `recalculateStaleSleepingDocuments()` er **daarnaast** overheen: die rekent óók op een kloon van de payload-taken en schrijft juist díé kloon terug (no undo snapshot, mirroring `runCPM`'s semantics). Die kloon is geen detail maar de atomiciteitsgarantie — de payload blijft onaangeraakt tot de solve slaagt, zodat een cyclus niets halfs achterlaat. Het actieve document blijft buiten die actie en houdt zijn eigen pad via `useAutoCalcCPM`. Elke solve krijgt zijn opties uitsluitend via `solveOptionsFor`/`solveInputFor` (`src/engine/scheduler/solveInput.ts`): het opgeloste rekenprofiel plus de projectopties — zie `.claude/rules/rekenprofielen.md`.

**Uitleg na F5 (issue #742).** F5, Bereken en de knoppen in de panelen roepen `recalculate` aan: dezelfde `runCPM`, plus `scheduleShift` (sessiestand, geen documentdata) en de melding rechtsonder. Alles wat zelf herrekent (MCP, laden, nivelleren, Automatisch berekenen) blijft `runCPM` aanroepen en meldt niets. De reden komt uit `shiftExplanation.ts`: wat de datums bepaalde staat in het solverspoor `CPMResult.dateDriverByTaskId` (alleen met `traceDateDrivers`, neemt niet deel aan de berekening); bleef de start gelijk, dan vergelijkt hij met de invoer bij de vorige berekening (`previousSolveBasis`, uit de sessiegeschiedenis). Dat geldt ook voor een lopende taak, want haar werkelijke start staat vast (`remainingWorkReason`). Geen enkelvoudige oorzaak ⇒ `unknown`; *Resource* alleen als de werkregel op een kopie van de vorige stand met alleen de toewijzing precies de nieuwe duur oplevert (`durationFollowsAssignments`). Ongedaan maken (`undoScheduleShift`) is bewust geen stap in de geschiedenis: `runCPM` is dat ook niet, en Ctrl+Z na F5 neemt de bewerking terug. Maakte `runCPM` wel een eigen event (datums zoals opgeslagen, urenomzetting), dan herstelt `undoHistoryEvent` precies dat event; `undo()` kiest het nieuwste en dat kan een kolom zijn.

**Datums zoals opgeslagen (issue #63).** Het laden herberekent nog steeds onvoorwaardelijk — die solve ís de detectie — maar de uitkomst kan bewust worden teruggedraaid. Wijkt het rekenresultaat af van wat het bestand vastlegde, dan zet `applyRecordedDatesOnLoad` (`state/documentActivation.ts`) de opgeslagen datums terug via `applyRecordedTimesToTasks` en reconstrueert `cpmResult` uit het bestand (`src/engine/scheduler/recordedDates.ts`), zónder te solven. Mislukt de berekening (een kringverwijzing), dan is er geen telling: een bestand dat in de modus werd opgeslagen komt dan toch in de modus terug, zonder `shifted` (`entersRecordedModeOnOpen`, ADR 0831). `RecordedDatesNotice` meldt alleen de modus; er is geen aanbod-stand meer (eigenaar, 2026-10-17): buiten de modus is `recordedDates` `null`. Drie gevolgen die je moet kennen voor je hier iets aanraakt: (1) `runCPM` pusht in deze situatie wél een undo-snapshot — buiten de modus maakt het alleen nog een eigen stap bij de minutenomzetting van een ouder document die datums verschuift en niet binnen een bewerking loopt (`recordMinuteModelTransition`, ADR 0431). Ongedaan maken van die stap geeft precies de stand die heropenen van het dan opgeslagen bestand geeft: de modus en de omzetting afgerond (`minuteModelPending` uit), taken zonder vastlegging met hun berekende tijden, verzameltaken met vastlegging met hun duur uit het bestand (`spanDuration`, alleen als `recordedFields` het slot `scheduleDuration` noemt; bij `$` de berekende duur, via `recordedModeBase`); de vastlegging leest dezelfde laag als de modus en neemt haar herkomst uit dezelfde regel als heropenen (`conversionRecordedDates` met `recordedDatesSource`: `xer` bij een XER-bronarchief, anders het opgeslagen bronformaat). Zo schrijft Ctrl+S daarna een bestand dat in die stand terugkomt (knownbugs 2905, 2913 en 2914). Dat kan ook via de MCP-verversing vóór een leestool: `ensureFreshSchedule` (`mcp/freshness.ts`) roept `runCPM()` zonder `withinEvent` aan, dus een leestool op een verouderde of nog nooit berekende planning (`cpmResult: null`) met een openstaande omzetting maakt de stap *Omzetting naar minuten*, alleen als `ensureFreshScheduleForRead` echt herrekent (niet bij `datesAsRecorded`, een lopende bewerking of een mislukte berekening met ongewijzigde invoer) en de omzetting datums verschuift; de tussentijdse berekening in `batchTool` (`recomputeMidBatch`) geeft `withinEvent: true` mee en maakt die stap niet. Verder geldt de oude invariant dat `runCPM` geen undo-snapshot pusht; (2) `scheduleStale` mag nooit `true` zijn terwijl `datesAsRecorded` aanstaat, want in de modus staat het bestand op het scherm en niet een berekening — zet de vlag daarom via `markScheduleStale` (`state/transaction.ts`) en nooit rechtstreeks, wat een broncode-check in `check-recorded-dates.ts` afdwingt; (3) "welke datums gaf het bestand écht" komt uit `ImportResult.recordedFields` en niet uit de gelezen taakvelden. Sinds 2026-09-09 (eigenaarsbesluit "elk formaat zoals XER") levert élke lezer een herkomst (`ImportResult.recordedTimesOrigin`): XER, P6 XML, MSPDI, `.mpp` en CSV leveren de bronuitvoer als `recordedTimes` (bak 4: weergave, nooit solverinvoer — `buildRecordedTime` in `recordedDates.ts`, ontbrekende assen ontbreken), `readOpn` levert voor een eigen `.opn` de herkomst `'ifc-own'` (de naam bleef). `applyRecordedDatesOnLoad` zet de modus automatisch aan bij een verse import mét afwijkingen, en bij een heropening van een eigen bestand (`'ifc-own'`/`'xer-archive'`) als `importPristine` ("ongewijzigd sinds import", documentveld) nog `true` is óf het bestand in de modus is opgeslagen (`recordedSourceFormat`, alleen in de modus geschreven; eigenaar 2026-10-17, "zoals je het achterliet") — elke mutator wist die vlag via `markDocumentEdited` (`state/documentEdited.ts`, de enige plek met `isDirty = true`; broncodescan in `check-recorded-dates.ts` §16), F5 en opslaan niet. Regressie: `check-recorded-times-formats.ts` (lezers + herkomst), `check-recorded-dates.ts` §7/7B/16, `recorded-dates.spec.ts`.

**Het documentcontract — lees dit vóór je een veld aan de state toevoegt.** Naast de slices staan er in `src/state/` vijf modules die samen bepalen wat een "document" ís. Ze bestaan omdat deze afspraken eerder ~50× met de hand herhaald werden en dan stilzwijgend uit elkaar liepen:

| module | rol |
|---|---|
| `documentContract.ts` | `DOCUMENT_FIELDS` — één descriptorlijst met per veld: waar het in de live state woont (`get`/`set`), de verse default (`fresh`), de rol in de undo-snapshot (`data` = muteerbare projectdata, `derived` = afgeleid resultaat/scalar, beide per referentie bewaard; `none` = niet in de snapshot), en optioneel een leesmigratie. `capturePayload`/`hydratePayload`/`freshPayload` lopen key-gedreven over die ene lijst, dus capture en hydrate kúnnen niet divergeren. Een nieuw veld in `DocumentPayload` dat de lijst mist geeft een **compile-fout**. |
| `snapshot.ts` | de undo/redo-snapshot als expliciete `Pick<>`-subset van datzelfde contract, gestuurd door de `snapshot`-rol per veld. |
| `transaction.ts` | compatibele re-export (`createStoreRuntime`, `MAX_UNDO`, `markScheduleStale`/`markDateMutation`); het muteer-ritueel zelf zit in `runtime/storeRuntime.ts`: `beginUndoable` legt de vóór-snapshot vast, `finishMutation` roept `markDocumentEdited` (`isDirty`) en bij `stale` `markDateMutation` aan en sluit af via `finishUndoable`, dat het event in de sessiechronologie `historyEvents` zet (geen aparte redo-stapel) — op één plek in plaats van per actie. |
| `opnDocumentOf.ts` | wat in het `.opn` komt: `OPN_FILE_KEYS` (in het bestand) en `OPN_SESSION_KEYS` (alleen sessie) in `src/services/opn/opnDocument.ts`; een compile-assert eist dat elk `DocumentPayload`-veld in één van beide staat. `opnDocumentOf` maakt van de payload het `OpnDocument` voor `writeOpn`. `SaveSource` (`saveSource.ts`) is dezelfde selectie; `sameSaveSource` beslist of het document na opslaan schoon is. |
| `defaults.ts` | de `fresh`-fabrieken (`createDefaultProject`/`createDefaultView`) als **bladmodule**: hij importeert niets uit `slices/`. Dat is geen stijlkeuze — stonden ze in hun slice, dan ontstaat de cyclus `projectSlice → transaction → snapshot → documentContract → projectSlice`, die alleen werkt zolang het function *declarations* zijn (hoisting). `npm run verify:cycles` bewaakt dat. |

Voeg je projectdata toe, dan hoort die dus in `DOCUMENT_FIELDS` — anders overleeft hij geen documentwissel, geen undo, geen crashherstel en geen opslaan. `tests/planning/check-document-contract.ts` bewaakt de keten.

**Besluiten in `documentContract.ts`** staan in `docs/adr/`: één lijst en twee compilepoorten (0430), de rollen
`data` en `derived` in de undo-snapshot (0431), weergave, opslagdoel en sessiestand buiten undo (0432), bronnen,
bronkenmerk en eenrichtingsvlaggen buiten undo (0433), een payload laden en normaliseren (0434) en de herstelinvoer
met de payload uit herstel (0435).

**Besluiten in `slices/documentSlice.ts`** staan in `docs/adr/`: het register met het actieve document zonder payload
en een eerste id per context (0470), sessiegegevens per tabblad op `DocumentEntry` (0471), de volgorde van een
documentwissel en `resetDocumentScopedUI` (0472), sluiten (0473), dupliceren met de variantnaam (0474), herstel na een
crash met de gedeelde XER-archieven (0475) en het doorrekenen van slapende documenten (0476).

**De opslagstand** (#804 stap 5, besluit eigenaar 17 november 2026, voor elk document): de statusbalk toont "Opslaan…"
zolang een gevraagde opslag van het document loopt of wacht (`trackSave` in `fileSlice/saveFlow.ts`, van de vraag tot en met het
einde van de hele werkgang, ook na annuleren, weigering of fout weg), daarna "Opgeslagen 14:32" en "Niet opgeslagen"
zodra het weer gewijzigd is. Hij leeft op `DocumentEntry.saveState` (`documentSaveState.ts`), sessie-UI zoals
`pendingWorkRuleSettle`, niet in `DOCUMENT_FIELDS`; `commitSavedDocument` zet de tijd, en een nieuwe inhoud in hetzelfde
tabblad wist hem (zie de inhoudsidentiteit hieronder).

**De identiteit van de inhoud** (fixronde 1 van #1020, `documentSaveState.ts`): een opslag hoort bij de inhoud waarvoor
ze gevraagd werd (`DocumentContentRef`: document-id plus `DocumentEntry.content`), niet bij het tabblad. Alleen
`replaceDocumentContent` laat haar wisselen: een ander project in hetzelfde tabblad (`applyLoadedProject` zonder
bewerking met een ander project-id, dus ook `api.data.loadProject`, openen in het lege tabblad en een voorbeeld),
`newProject` en `createNewProject`. Een lees-wijzig-laad van hetzelfde project houdt haar (en dus ook "Opslaan…"); dan
beslist de inhoudsvergelijking (`sameSaveSource`) of het document schoon is. `refuseReplacedContent`
(`fileSlice/saveFlow.ts`) toetst haar vlak vóór het schrijven en nog eens op het laatste veilige punt van de schrijflaag
(`refuseBeforePlace`, knownbug 1896, zie `tauri-ifc.md`); `commitSavedDocument(ref, savedSource, destination?)` legt
niets vast op een vervangen inhoud (het bestand houdt de opgeslagen inhoud, de nieuwe inhoud krijgt geen doel,
"opgeslagen" of tijd). De wachtende Ctrl+S (`waitingSaves`), de opslagstand en `markAutoSaveVersionSaved` (de kandidaat
van Automatisch opslaan onthoudt `content`) volgen dezelfde identiteit. Sessiegegeven op de documentregistratie, niet in
`DOCUMENT_FIELDS`: het hoort bij het open tabblad, niet bij het bestand, en hoeft geen undo, herstel of opslag te overleven.

`commitSavedDocument` legt na geslaagde I/O doel en "opgeslagen" vast, voor actief of slapend document. De
inhoudsvergelijking gebeurt vóór de Immer-producer: tussentijds werk blijft dirty. `markAutoSaveVersionSaved` verwijst
naar dezelfde commit. Exports gebruiken hem niet.
**Wachtende Ctrl+S of Opslaan als na een tabbladwissel (#1814).** Als het document bij zijn beurt
inactief is, geeft de app een foutmelding met de documentnaam. Een bestaande siteversie kan wel worden
opgeslagen wanneer haar basisversie bekend is en er geen vraag nodig is. Een opslag die al begonnen was
in het actieve tabblad kan afronden en wordt in datzelfde document vastgelegd.
`sameSaveSource` vergelijkt per referentie, met één uitzondering: een andere werksoortcatalogus telt alleen als de door
taken gebruikte definities verschillen (`savedCustomTaskTypes`). Zo is de stille naam van een ongebruikte werksoort
(`renameUnusedProjectTaskType`) geen inhoudsverschil voor opslaan, AutoSave en herstel.
Een doel dat een ander open tabblad als opslagdoel heeft, weigert Ctrl+S en Opslaan als (`documentTargetCheck`,
`notifications.saveTargetOpenInTab`); een export naar zo'n bestand weigert ook (`exportTargetCheck`).
*Opslaan* in de sluitvraag sluit, voor elk document, alleen als de opslag `true` gaf én hetzelfde document vlak vóór het
sluiten schoon is. Dat beslist `closeDocument(id, { onlyIfClean: true })` op één plek, in de volgorde open veldinvoer
afronden → schooncontrole → verwijderen (`closeDocumentAfterSaves` wacht alleen en geeft de uitkomst door);
`ui.closeQuestionSaving` houdt intussen de knoppen en Escape (`edit.deselect`) tegen. Na de momentopname leest een
opslag het actieve document niet meer: een tabbladwissel tijdens de opslag weigert niet, en de commit gaat naar dat
document.

**Besluiten in `fileSlice/`** staan in `docs/adr/`: externe bronnen controleren en verversen (0070), één melding per
geopend bestand (0071), openen laadt gekoppeld en de andere laadroutes los (0072), opslagdoel en melding per
opslagpoging (0073) en de keuzes van de exportroute (0074).

**Besluiten in `taskSlice.ts`** staan in `docs/adr/`: de volgorde van taken op drie plekken (0150), verhangen eerst op
een proefkopie (0151), de vraag bij een nieuwe samenvattingstaak (0152), een taakbewerking telt op haar uitkomst
(0153), voortgang invullen en inlezen (0154), taken opheffen (0155) en taken toevoegen, invoegen en verwijderen (0156). Handmatig plannen aan- en uitzetten, ook voor een selectie (`setTasksManuallyScheduled`): ADR 1390.

**Besluiten in `gridTransaction.ts`** staan in `docs/adr/`: voorbereiden op een kopie en één keer vastleggen (0440), de
kolomcontext volgt het raster (0441), de volgorde van writes rond een overgang (0442), alleen-lezen cellen (0443), een
celbewerking toepassen (0444), toewijzingen (0445), relaties (0446) en voortgang (0447).

**Besluiten in `utils/taskDefaults.ts`** staan in `docs/adr/`: het ingevoerde einde van een urentaak (0210), de verse
tijd en de velden van een nieuwe taak (0211), een tijdpatch samenvoegen (0212), een bewerking laat afgeleide sturing
los (0213), de gevolgen van een duurwijziging (0214) en MSP-herkomst in bewerkregels (0215).

**Besluiten in `runtime/createMcpTransactions.ts`** staan in `docs/adr/`: een MCP-transactie beslist op haar uitkomst
en draait bij een fout terug (0240), de draftprimitieven (0241), taken in bulk aanmaken (0242) en de twee patchroutes
voor een taak (0243).

**De WBS-nummering van een geladen bestand** (`Project.wbsAutoNumber`): `docs/adr/0185-wbs-nummering-van-een-geladen-bestand.md`.

**Besluiten in `engine/scheduler/recordedDates.ts`** staan in `docs/adr/`: de vastlegging zegt alleen wat het bestand
zei (0330), het rekenresultaat uit de vastlegging (0331), de vastlegging terug in de taken (0332), de verschuiving op
de getoonde datums en de tellers (0333) en de bouwstenen voor de lezers (0334).

**Keuzes in de domeintypen in `src/types/`** (de typen hangen niet van `src/state/` af, kolomkoppen van de gebruiker gaan niet door `t()`, de eigen File System Access-typen): `docs/adr/0730-domeintypen-keuzes-die-verrassen.md`.
**Het oprollen van verzameltaken** na een solve (`rollupSummaryTasks` in `engine/scheduler/applyCpmResult.ts`, voortgang in
`summaryProgress.ts`): `docs/adr/0750-verzameltaken-oprollen.md`.

**Datums zoals opgeslagen verlaten rekent altijd door** (`useExitRecordedDates`, ook met Automatisch berekenen uit):
`docs/adr/0782-datums-zoals-opgeslagen-verlaten-rekent-altijd.md`.
**Keuzes in de slices** (`src/state/slices/`): acties die zelf herrekenen zetten toch `stale` voor één undo-stap
(`docs/adr/0800-slice-acties-die-zelf-herrekenen.md`), rekenen op de bevroren staat buiten de producer
(`0801-rekenen-buiten-de-immer-producer.md`), de baseline op de getoonde datums (`0802-baseline-op-de-getoonde-datums.md`),
Shift kiest precies het bereik (`0803-shift-selectie-kiest-precies-het-bereik.md`), extensies in de store
(`0804-extensies-in-de-store.md`) en geen automatische kolombreedtemeting na een afgewezen taakgridvoorkeur
(`0805-taakgridvoorkeuren-na-een-afgewezen-voorkeur.md`).

**De resources van een taak** (`task.resourceIds`): MSPDI, P6 XML en `.mpp` dragen dit veld niet; hun lezers bouwen het op uit de
toewijzingen (`reconstructResourceIds`). Daarom volgt het in de store dezelfde regel: de resources van de toewijzingen van de taak, in de
volgorde van `s.assignments`, elke resource één keer (`resourceIdsInOrder` in `types/resource.ts`). `assignmentMutations.ts`
zet het na elke toewijzingswijziging zo opnieuw, de rastertransactie (`assignmentPlan.ts`) en de extensiegrens
(`fromExtImportResult`) ook; die laat een toewijzing zonder bestaande taak of resource weg, want de writer schrijft haar niet. Een verplaatste toewijzing (`relocateAssignment`: de knop Verplaatsen, MCP en de fasevraag bij
slepen of inspringen) sluit achteraan aan bij de toewijzingen van haar nieuwe taak, zoals een nieuwe toewijzing. Zet
`resourceIds` nooit los van de toewijzingen; anders ziet de planner na opslaan en heropenen een andere volgorde.
Proef: `check-resource-volgorde.ts`.

**Zoeken op de basis van de Immer-producer** (`taskIndexById`, `taskAssignmentDrafts` in `immerDraft.ts`):
`docs/adr/0830-zoeken-op-de-basis-van-de-immer-producer.md`. **Datums zoals opgeslagen bij crashherstel**
(`restoredMode`, `restoredPayload` in `documentSlice.ts`): `docs/adr/0831-datums-zoals-opgeslagen-bij-crashherstel.md`. **De
remmen van Automatisch berekenen buiten de store** (`editHold.ts`, `failedSolveGate.ts`):
`docs/adr/0832-remmen-van-automatisch-berekenen-buiten-de-store.md`. **Een vers project heeft geen naam**
(`createDefaultProject`): `docs/adr/0833-een-vers-project-heeft-geen-naam.md`.

**Keuzes in de losse modules van `src/state/` (n–z)**: meldingen uit de store, weigeringen, samenvouwen en eenmalig per
document (0840), en de overige keuzes die verrassen, per functie (0841).
