# Consumeervoorbeeld: `@openaec/open-planner-core`

Een extern programma dat alleen het gebouwde pakket gebruikt. (fork) Ele lê um projeto `.opn` do OpenPlanner,
calcula como o app e mostra o resumo; com `--out` grava o `.opn` recalculado.

```bash
npm run build:core                 # in de root van de repo → dist-core/
cd headless/consumer-example
npm install                        # installeert dist-core als pakket
node index.mjs ../../tests/fixtures/planningen/plan-01.opn
node index.mjs ../../tests/fixtures/planningen/plan-01.opn --json --out /tmp/recalculado.opn
node index.mjs /tmp/recalculado.opn --json
```

(fork) Um arquivo que não é um `.opn` do OpenPlanner (também um IFC) termina com `INVALID_INPUT` e código de saída 1.

`npm run verify:core-package` doet hetzelfde automatisch, maar dan met `npm pack` en een install
in een tijdelijke map. Uitleg: [docs/headless-kern.md](../../docs/headless-kern.md).
