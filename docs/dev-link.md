# Dev-link: een projectbestand openen met één link

Gereedschap voor de controle van nieuwe onderdelen, geen functie voor gebruikers. Het werkt alleen in de
browser op de dev-server (`npm run dev`), niet in Tauri-dev.

```
http://<host>:<poort>/?open=tests/fixtures/planningen/plan-03.opn&theme=dark
```

- `open=<pad>` opent een bestand uit de repo; het pad begint bij de root. Meestal is dat een van de
  testplanningen in `tests/fixtures/planningen/`. `..`, een absoluut pad en een backslash worden geweigerd. Codeer
  bijzondere tekens in de URL (`%20` voor een spatie).
- `progressSheet=<pad>` werkt samen met `open=`: na het openen start de voortgangsimport met dat blad al
  ingelezen, zonder bestandskiezer.
- `source=<pad>` maakt het bronbestand van een externe relatie leesbaar in de browser (ook meer dan één
  keer). Een koppeling waarvan het bronpad dezelfde bestandsnaam heeft, leest dat repobestand. Zo werkt de
  controle op een nieuwe versie van een bron (de balk onder het lint) ook op de dev-server, en ook
  *Bron vernieuwen*. De versie is de `Last-Modified` van de dev-server: sla het repobestand opnieuw op
  (of `touch` het) en keer terug naar het venster, dan ziet de app een nieuwe versie. Voorbeeld:
  `?open=qa/balk/Aannemer.opn&source=qa/balk/Installateur.opn`.
- `theme=light|dark|high-contrast` zet het thema voor deze sessie. De bewaarde voorkeur (`ops-theme`) blijft staan:
  een gewone herlaad zonder `theme=` toont weer het eigen thema. Kies je in de app zelf een thema, dan
  bewaart de app die keuze zoals altijd. `theme=` werkt ook zonder `open=`.
- `tab=<tab>` opent die tab van het lint, bijv. `tab=planning` of `tab=beeld`. Werkt ook zonder `open=`.
- `help=<artikel-id>` opent Backstage › Help op dat artikel, met of zonder `open=`. Een anker zet je
  erachter als `%23<anker>`, bijv. `?help=howto-ai-assistent-koppelen%23snel-laat-claude-het-regelen`.
  Het welkomstvenster van een nieuwe browser gaat dan voor deze keer dicht; het blijft niet als gezien
  bewaard.
- `mcp=connect` opent de tab *MCP* met het venster *Verbindingsgegevens*, met of zonder `open=`. De
  MCP-koppeling staat dan alleen voor deze paginalading aan; de instelling blijft zoals hij was. Ook hier
  gaat het welkomstvenster voor deze keer dicht.
- `flag=<id>` zet een feature flag aan voor deze paginalading, bijv. `flag=demo-topbar-animation`. Meer flags
  scheid je met een komma. De bewaarde keuze (`ops-featureFlags`) blijft staan; een onbekende id valt stil
  weg. Voorbeeld: `?open=tests/fixtures/planningen/plan-03.opn&flag=demo-topbar-animation&theme=light`.

## Hoe het werkt

Na de herstelkeuze haalt de app het bestand op en geeft het aan `openOpenedFile`. Dat is dezelfde stap
als Bestand › Openen na de bestandskiezer: formaatherkenning, bestandsnaam, meldingen, tabblad. Het
bestand komt binnen zoals in een browser zonder bestandshandle (Firefox/Safari): er is geen opslagdoel,
dus Opslaan vraagt om een plek. Een onbekend pad of een fout bij het inlezen geeft de gewone melding
"openen mislukt", met het pad erbij.

`source=` vervangt vóór het openen twee acties in de store, `parseExternalSource` en `externalSourceVersion`,
zoals de tests in `tests/planning/` dat ook doen. Een ander bronpad gaat naar de gewone actie.

Code: `src/utils/devOpenLink.ts` (ophalen en openen), het effect in `src/App.tsx`, de effecten in
`src/components/dialogs/ProgressImportDialog.tsx` en `src/components/ribbon/ai/AiConnectionGroup.tsx`, en
`devSessionTheme` in `src/utils/settingsStore.ts`.

## Waar testbestanden staan

In `tests/fixtures/planningen/`: neutrale testplanningen (de app levert geen voorbeeldprojecten meer). De Vite-dev-server
serveert elk bestand onder de projectroot, dus die map is er zonder extra instelling. Een build neemt hem niet mee:
`vite build` kopieert alleen `public/` en wat de code importeert. Een eigen testbestand
mag ook elders in de repo staan; zet er geen klantdata in, want de repo is openbaar.

## Niet in een productiebouw

Alle ingangen staan achter `import.meta.env.DEV` en `!isTauri()`. De app laadt `devOpenLink`
alleen met een dynamische import vanuit die tak, in `App.tsx`, `ProgressImportDialog.tsx` en
`AiConnectionGroup.tsx`. `tests/planning/check-dev-open-link.ts` bewijst dat de
takken in een productiebouw wegvallen (esbuild-minify met `DEV=false`, zoals Vite), met een tegenproef in
dev. Hij bewijst ook dat `?theme=` met de Tauri-marker niets doet.
