---
paths:
  - "src-tauri/**"
  - "src/services/**"
  - "src/App.tsx"
  - "src/state/pendingQuestion.ts"
---

<!-- Verplaatst uit CLAUDE.md (2026-09): laadt alleen wanneer Claude een bestand leest dat op `paths` past. De naam `tauri-ifc` blijft voor bestaande verwijzingen; IFC bestaat sinds F6 niet meer. -->

# Tauri-schil, bestands-I/O en het `.opn`-formaat

Tauri 2-desktopapp (Rust-schil + React 19). De browserbuild is een echte productie-uitrol (`live.yml`) en doet zijn eigen bestands-I/O (File System Access API op Chromium, anders een download) en herstel na een crash (IndexedDB). **De in-app updater en de MCP-bridge zijn alleen Tauri.** De splitsing loopt via een runtimecheck:

```ts
const isTauri = () => '__TAURI_INTERNALS__' in window;
```

Code die `@tauri-apps/*` raakt, importeert dynamisch binnen een `isTauri()`-tak; een import bovenaan breekt de webbuild.

## De Rust-backend is dun: bestands-I/O loopt via de JS-plugins, niet via `invoke`

De `invoke_handler` in `src-tauri/src/main.rs` telt precies vier commands: `install_kind` (uit `src-tauri/src/commands/mod.rs`), `open_backup_folder` (uit `src-tauri/src/commands/open_backup_folder.rs`, #1245, ADR 0508: opent `<appDataDir>/ai-backups` in de bestandsbeheerder via `tauri-plugin-opener`, want plugin-shell `open` staat alleen weblinks toe; geen padargument, de webview krijgt de opener-commands niet vergund) plus `mcp_bridge_start`/`mcp_bridge_stop` (uit `src-tauri/src/mcp_bridge.rs`, zie `.claude/rules/mcp.md`). `install_kind` wordt aangeroepen vanuit `src/services/updater/updaterService.ts` om het installatietype (appimage/snap/aur/deb/native) te detecteren en de updater te poorten. (The unused `read_file`/`write_file` commands were removed for finding K6a: everything in the `invoke_handler` is reachable via `window.__TAURI_INTERNALS__.invoke(...)`, extension code included, and those two did no path validation and bypassed the `plugin-fs` scope. Houd die lat aan: elk nieuw command is publiek oppervlak.) Naast de commands registreert `main.rs` de plugin zonder commands, `ops-process-info`: een initialisatiescript dat het proces-id als alleen-lezen `window.__OPS_PROCESS__.pid` zet, voor de ontdekkingsbestanden van de MCP-plugin (`docs/mcp-ontdekking.md`). Bestanden op de opdrachtregel (de eerste start, en een tweede start via de single-instance-callback met diens werkmap; #1091) houdt `src-tauri/src/launch_files.rs` vast tot de webview het event `ops:open-files-ready` stuurt, en stuurt ze dan als event `ops:open-files`; `src/state/launchFiles.ts` opent ze via de route van slepen en neerzetten. Geen command, geen verruiming van de fs-scope (buiten `$HOME` faalt het lezen, knownbug 2030). Op Linux zet `src-tauri/src/desktop_integration.rs` bij elke start uit een AppImage (env `APPIMAGE`) een menu-item (`~/.local/share/applications/io.github.rogeriochg.openplanner.desktop`) en het logo (hicolor 256x256) neer; geen command, alleen een thread vanuit `main`. Een `.desktop`-bestand zonder de markering `X-OpenPlannerStudio-AppImage=true` blijft staan; `OPS_NO_DESKTOP_INTEGRATION` schakelt het uit. Ook alleen op Linux geeft `linux_window_shadow` in `main.rs` (vanuit `setup`) het randloze venster (`"decorations": false`) een schaduw: GTK krijgt zijn client-side decoraties terug met een verborgen titelbalk (`set_no_show_all`), dus de titelbalk van de webview blijft de enige. Toon die widget nooit: een getoonde widget krijgt van GTK 3 minstens 1 px hoogte boven de webview, ook gemaximaliseerd, en vangt dan de klikken op de bovenste rij van de vensterknoppen. De schaduw vraagt op X11 een compositor; zonder compositor valt GTK terug op `solid-csd` (effen rand, geen schaduw). Dat moet gebeuren voordat het venster voor het eerst zichtbaar wordt; het werkt alleen omdat het start verborgen (#895). Toon het venster dus niet eerder, en verander `decorations` niet zonder deze functie mee te nemen. De crate `gtk` (0.18, alleen Linux) is dezelfde die tauri/wry al meebrengt. All real file I/O funnels through `src/services/fileAccess/` — a runtime-dispatched abstraction (`index.ts` kiest Tauri↔web met een `FileRef`-model) met een Tauri-backend (`plugin-fs` + `plugin-dialog`), een web-backend (File System Access API + download-fallback) en een site-backend (`siteBackend.ts`, `FileRef` van de soort `site`: opslag via de pagina die de tool host, contract `window.openaecHost` in `siteHost.ts`; alleen in de browser, zie `docs/platformbouw.md`): `fileSlice` (open/save/export), `src/services/recovery/recoveryStore.ts` (auto-save) en `ReportPanel.tsx` (rapport-export) draaien er allemaal op; handle-backed recente-bestanden via `fileAccess/recentFiles.ts`. Schrijven over een bestand van de gebruiker (Opslaan, Opslaan als, automatisch opslaan, export, MCP `planner_export_opn`) loopt in Tauri via `writeUserFileTauri`/`writeUserTextFileTauri` uit `fileAccess/atomicWrite.ts` (`replaceUserFile`): plugin-fs truncate't het doel vóór het schrijft, dus die route maakt per save een korte, zelfstandige basename `save-<id>.ops-save.tmp` in dezelfde map exclusief aan (onafhankelijk van de lengte van de doelnaam) met de inhoud erin, in één `writeFile`/`writeTextFile` met `createNew: true` en de modus (één open bestand in Rust, dus ook een 0444-origineel blijft zoals nu vervangbaar), en hernoemt pas daarna. Alleen de schrijffout van plugin-fs ná een geslaagde aanmaak (`failed to write bytes to file at path:`, `WRITE_AFTER_CREATE_ERROR`) geeft eigendom (`OwnFileWriteError`); elke andere fout ruimt niets op. **Bytes gaan naar Tauri nooit in een object**: alleen een kale `Uint8Array` als hele payload (`writeFile`/`writeTextFile`) gaat als rauwe body; een `Uint8Array` in een object (zoals `FileHandle.write` met `{ rid, data }`) maakt Tauri met `Array.from` tot JSON, één getal per byte, synchroon op de hoofdthread (tauri 2.12.3 `process-ipc-message-fn.js`; in V8 ongeveer 274 ms per MiB). De opties van `writeFile` gaan als JSON in de kop `options`; sinds plugin-fs 2.6.0 faalt de aanroep vóór het openen als die onleesbaar zijn (2.7.1 `parse_write_file_options`; daarvóór vielen ze stil terug op aanmaken en afkappen), en de Node-adapter `tests/planning/nodeFileIpc.ts` doet dat na. Valt Tauri terug op `postMessage`, dan wordt ook de rauwe body weer JSON; dat is alleen in de echte app te zien (knownbug 1790). Het oude vaste `<doel>.ops-save.tmp` blijft met rust. Een mislukte aanmaak geeft geen eigendom voor cleanup; een botsing geeft een fout zonder directe terugval. Buiten de fs-scope, bij een geweigerde rename en bij een gelinkt doel blijft direct schrijven de bestaande terugval, met de foutveiligheid van die directe write. Buiten de scope valt sinds plugin-fs 2.7.0 ook een map in `$HOME` die via een symbolische link buiten `$HOME` uitkomt: de scope toetst het echte pad (bij een nieuw pad de echte bovenliggende map), dus het halffabricaat ernaast wordt geweigerd; het via de dialoog gekozen bestand zelf blijft toegestaan (Tauri neemt ook zijn echte vorm op), dus Opslaan schrijft daar direct. Alleen eigen halffabricaten worden opgeruimd; cleanup kan mislukken. Dit biedt geen padlock tegen latere link-/directorywissels. Bestaande Unix-modebits worden als aanmaakmode meegegeven, maar de proces-umask kan ze beperken; exact modebehoud wordt niet gegarandeerd; de alleen-lezen-doelkwestie van knownbug 162 blijft apart. Follow that pattern — breid `fileAccess` uit, geen nieuwe Rust-command — when adding file operations. All `.opn` reading/writing, scheduling, and rendering are TypeScript; Rust is just the shell. De commandloze plugin `persisted-scope` staat na `fs` en bewaart de via de kiezer verleende toegang over herstarts, voor Recent. Naast `$HOME` mogen alleen `read_dir`, `open` en `read_file` (scope per opdracht) in de lettertypemappen van het systeem (`/usr/share/fonts`, `/usr/local/share/fonts`, `/System/Library/Fonts`, `/Library/Fonts`, `C:/Windows/Fonts`), voor het eigen rapportlettertype (`src/services/pdf/systemFonts.ts`, #770). Schrijf scopepaden altijd met `/`, ook voor Windows: Tauri bouwt een opdrachtscope bij elke aanroep opnieuw, en één patroon dat op een platform ongeldig is (zoals `C:\\Windows\\Fonts\\**` op Linux en macOS) laat die opdracht daar voor elk pad weigeren (`check-tauri-capability-scopes.ts`). `open` kan daar ook met `write: true`; dan beschermt alleen het besturingssysteem die mappen. Enabled plugins: `fs`, `persisted-scope`, `dialog`, `shell`, `store`, `os`, `updater`, `process`, `clipboard-manager`, `opener` (alleen vanuit Rust via `open_backup_folder`; de webview krijgt geen opener-capability); app id `io.github.rogeriochg.openplanner`. `tauri-plugin-fs` staat op 2.7.1 (ondergrens in `Cargo.toml`; `@tauri-apps/plugin-fs` op dezelfde versie) en `tauri-plugin-persisted-scope` op 2.4.3; een verhoging van plugin-fs raakt de nabootsing in `nodeFileIpc.ts`.

Opslaan als in Tauri (`pickSavePathTauri` in `fileAccess/tauriBackend.ts`) laat de eindnaam zelf door het
opslagvenster gaan. Het venster geeft toestemming voor het pad dat het teruggeeft (plugin-dialog `save`: `allow_file`,
dat `persisted-scope` voor Recent bewaart) en stelt de overschrijfvraag voor dat pad (GTK
`set_do_overwrite_confirmation`). Op Linux komt een getypte naam zonder extensie terug (`kopie`) en plakt de app de
extensie erachter; voor `kopie.opn` gaf het venster dan geen toestemming (buiten `$HOME` volgt `forbidden path`, en
sinds plugin-fs 2.7.x ook in een map in `$HOME` die via een link buiten `$HOME` uitkomt, want de scope toetst het echte
pad) en geen overschrijfvraag. Daarom toetst de app de aangevulde naam met plugin-fs `exists`, dat eerst de scope toetst: een
scopeweigering of een bestaande naam opent het venster nog eens met de volledige naam ingevuld; komt er weer een naam
zonder extensie terug, dan herhaalt die stap. In het gewone geval (binnen de scope, naam vrij) blijft het één venster.
Windows (`SetDefaultExtension`) en macOS (`setAllowedFileTypes`) vullen de extensie in het venster zelf aan.
Proef: `check-save-dialog-extension.ts`, per scoperegel van plugin-fs (2.5.0 en 2.7.1); het nagebootste venster geeft
het pad vrij zoals tauri `allow_file` dat doet: zoals gegeven en met `canonicalize_parent`.

### De webviewgegevens en de backupmap (capabilities)

Het verbod op de webviewgegevens komt van twee kanten. `fs:default` van plugin-fs 2.7.1 verbiedt per beschermde map
`map/**` en op Linux de bestanden `cookies` en `hsts-storage.sqlite` (`deny-webview-data.toml`, werkzaam sinds 2.5.2);
de capabilities `webviewgegevens-linux.json` en `webviewgegevens-windows.json` (per platform via `platforms`) voegen toe
wat upstream niet dekt: de map zelf (`fs:scope`, want `map/**` matcht `map` niet en `rename`/`remove` van plugin-fs
toetsen alleen de opgegeven paden) en `rename`/`remove` van `$APPLOCALDATA` zelf (`fs:allow-rename` en
`fs:allow-remove` met `deny`). Zet daar geen regel die `fs:default` al levert. `mkdir`, `read_dir`, lezen en schrijven
in `$APPLOCALDATA` blijven, zodat het herstel na een crash werkt; verbied dus nooit heel `$APPLOCALDATA` (op Linux
dezelfde map als `$APPDATA`, met het herstel, `mcp/`, `ops-test/` en de bibliotheek). Linux: de mappen en bestanden
van WebKitGTK; Windows `EBWebView`; macOS geen (WKWebView krijgt geen gegevensmap). Buiten de grens: op Windows een map
bóven de app-datamap hernoemen of verwijderen (knownbug 1775), en een bestand met een punt vooraan in een beschermde
map dat de gebruiker zelf in een bestandsdialoog kiest (knownbug 1776).

`backupmap.json` (#1245) zet op alle platforms een deny op `fs:allow-rename`/`fs:allow-remove` voor `$APPDATA/ai-backups`
zelf en `$APPDATA` zelf, zodat de webview de backupmap niet kan vervangen tussen de controle van `open_backup_folder` en
het openen; wat eronder ligt blijft toegestaan. Rust-tests: `cargo test launch_files` en `open_backup_folder` in
`rust-tests.yml` (Linux, macOS, Windows).

Besluiten van `src/services/fileAccess/`: `docs/adr/0810-bestandsidentiteit-en-gelinkte-doelen-op-de-desktop.md`
(`compareFilePaths`, `missingTarget`, gelinkte doelen in `replaceUserFile`) en
`docs/adr/0811-weigeringen-van-de-browser-bij-bestandstoegang.md` (`webBackend.ts`).

## `.opn` is het eigen formaat (fork, F1 tot en met F6 van `docs/plano-formato-opn.md`)

Eén SQLite-bestand per project, gelezen en geschreven met sql.js (WASM) in `src/services/opn/`: `writeOpn`
(`opnWriter.ts`), `readOpn` en `isOpnBytes` (`opnReader.ts`), het schema in `opnSchema.ts` (`OPN_APPLICATION_ID`,
`OPN_SCHEMA_VERSION`; de tabellen `meta`, `project`, `document` en per rijsoort een tabel met een JSON-kolom). Een
leesfout is een `OpnError` met een vaste `code` (`not-opn`, `newer-version`, `corrupt`, `sqlite-unavailable`). De app
levert de WASM via `appSqliteWasm.ts` (`provideSqliteWasm`); de headless kern bedt hem in. IFC en IFCX zijn weg (F6):
er is geen `src/services/ifc/` meer, geen formaatflag en geen JSON-projectformaat. De resourcebibliotheek is een
eigen `.opnlib` (`src/services/library/libraryOpn.ts`). CSV, MSPDI, P6 XML, `.mpp` en XER blijven adapters
(`formatRegistry.ts`); alleen `.opn` kan een opslagdoel zijn (`canBeSaveTarget`).

Welk documentveld in het bestand komt, staat op één plek: `OPN_FILE_KEYS` en `OPN_SESSION_KEYS` in
`opnDocument.ts`. Elk veld van `DocumentPayload` staat in een van beide, anders volgt een compilefout. `opnDocumentOf`
(`src/state/opnDocumentOf.ts`) bouwt het bestand uit precies `OPN_FILE_KEYS`; nieuwe projectdata moet daar dus in,
naast `DOCUMENT_FIELDS` (regel `state`). De app schrijft via `opnBytesOf` (`src/state/opnSave.ts`) in één Worker
(`opnWorkerClient.ts`, tijdslimiet `OPN_WORKER_TIMEOUT_MS`); een inhoudsfout blijft een fout, een transportfout zet de
worker af en schrijft op de hoofdthread met `writeOpn`. Opslaan, Opslaan als, Automatisch opslaan naar het bestand,
de MCP-backup en de herstelmomentopname gebruiken dezelfde bytes. Proef: `check-opn-formato.ts`.

Elke schrijfactie naar een projectbestand loopt onder `runProjectFileWrite` (`fileAccess/writeCoordinator.ts`);
Automatisch opslaan naar het bestand via `runAutoSaveTickWrite`. `RefuseBeforePlace` is de laatste toets vlak vóór
het plaatsen (de rename in Tauri, het sluiten van een bestaande handle, de site); hij weigert als de inhoud van het
document intussen verving (regel `state`).
Opslaan als en exporteren weigeren het bestand van een ander open tabblad (`documentTargetCheck`/`exportTargetCheck`
in `fileSlice/shared.ts`, knownbug 1907).

### Losse services direct in `src/services/`

Besluiten: `docs/adr/0760-fetch-met-een-tijdslimiet.md` (`fetchWithTimeout.ts`),
`0761-ingelezen-taken-boom-en-restduur.md` (`importNormalize.ts`) en `0762-xer-bronarchief-eerst-valideren.md`
(`xerSourceArchive.ts`). De kleuren van eigen werksoorten (`taskTypes/`): `docs/adr/1161-kleuren-van-eigen-werksoorten.md`.

### De ingebouwde benchmark (`benchmark/`)

Besluiten: `docs/adr/1130-benchmark-keuzes-die-verrassen.md` (`generateProject.ts`, `runner.ts`).

### MSPDI-beschikbaarheid en CSV-export (`msproject/`, `csv/`)

Besluiten: `docs/adr/0970-mspdi-beschikbaarheid-en-kritiek-drempel.md` (`mspdiAvailability.ts`,
`mspdiCriticalSlackLimit.ts`) en `0074-keuzes-van-de-exportroute.md` (`csvWriter.ts`).

### Gedeelde helpers binnen een dag (`subdayIo.ts`)

Besluiten van de helpers voor de MSPDI-, P6 XML-, XER- en `.mpp`-adapters (de ADR's noemen ook de oude IFC-adapter) en het kalendervenster:
`docs/adr/0320-uurkalender-herkennen-de-gedeelde-afwijkingsregel.md`, `0321-uurkalender-promotie-en-bandregister.md`,
`0322-kloktijd-en-duur-als-tekst-in-de-adapters.md`, `0323-werkdag-en-uren-per-dag-uit-werkblokken.md`,
`0324-werkdagen-wisselen-in-een-uurkalender.md`, `0325-soort-mijlpaal-op-een-blokgrens.md` en
`0326-kalender-en-duur-van-een-taak-bij-het-schrijven.md`.

### De P6 XML-writer (`p6/p6xmlWriter.ts`)

Besluiten van de writer van P6 XML: `docs/adr/0360-p6xml-schrijven-indeling-objectids-en-volgorde.md`,
`0361-p6xml-schrijven-eigen-ops-velden.md`, `0362-p6xml-schrijven-kalenders.md`,
`0363-p6xml-schrijven-duur-rest-en-lag.md`, `0364-p6xml-schrijven-voortgang-type-duursoort-en-datums.md`,
`0365-p6xml-schrijven-resources-toewijzingen-en-curves.md`, `0366-p6xml-schrijven-project-naam-id-en-rekenopties.md`,
`0367-p6xml-schrijven-wat-niet-meegaat.md` en `1040-p6xml-schemavolgorde-lengtegrenzen-en-constrainttabel.md`. De lezer staat in de regel `xer`.

### De MSPDI-writer (`msproject/mspdiWriter.ts`)

Besluit: `docs/adr/1080-mspdi-schrijven-wat-niet-meegaat-en-de-boom.md`. De OPS-velden en de maat van duur, rest en
lag staan bij de lezer (regel `mpp`, ADR 0250 en 0251).
