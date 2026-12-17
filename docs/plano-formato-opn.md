# Plano: remover o IFC e salvar em `.opn` (SQLite por projeto)

Status: **em andamento**, 2026-12-17: F1 a F6 prontas; falta a F7 (limpeza). Decisão do usuário: o OpenPlanner não trabalha com construção civil nem com BIM.
O IFC sai por completo. Cada projeto passa a ser **um arquivo `.opn`**, que é um banco **SQLite** interno do projeto.

## 1. O que muda para quem usa

- **Salvar** (Ctrl+S, Salvar como, Salvar automático no arquivo) grava `projeto.opn`.
- **Abrir** aceita `.opn` e os formatos de troca que já existem: MS Project (`.mpp` só leitura, `.xml` MSPDI), Primavera
  (`.xer`, P6 XML) e CSV/Excel. O `.ifc` deixa de ser aceito (ver a decisão D1 sobre a transição).
- **Exportar** continua para MSPDI, P6, CSV, Excel e PDF. A exportação IFC e a aba IFC da faixa saem.
- Recuperação após falha, Recentes, Salvar automático e a biblioteca de recursos continuam funcionando, agora sobre o `.opn`.

## 2. Como o SQLite roda (web e desktop)

**Sim, na web é obrigatório usar WebAssembly.** O navegador não tem SQLite nativo. A escolha (feita na F1) é o
**sql.js 1.17.0** (MIT, SQLite 3.54 compilado para WASM), sempre o build de navegador
(`sql.js/dist/sql-wasm-browser.js` + `sql-wasm-browser.wasm`), nos três lugares. O build de navegador não depende de
`node:fs`; no Node o núcleo recebe os bytes do `.wasm` (`provideSqliteWasm({ wasmBinary })`) e no app recebe a URL do
arquivo (`provideSqliteWasm({ wasmUrl })`, via import `?url` do Vite). O sql.js foi preferido ao
`@sqlite.org/sqlite-wasm` porque o banco só vive na memória durante abrir/salvar e a API síncrona
(`new Database(bytes)`, `db.export()`) é exatamente o que esse modelo pede.

| Onde | Como |
|---|---|
| Web (Docker/nginx) | SQLite WASM, dentro de um Web Worker |
| Desktop (Tauri) | o mesmo SQLite WASM, dentro da webview, também num Worker |
| Headless (núcleo, API HTTP, servidor MCP em Node) | o mesmo SQLite WASM no Node |

Por que não usar o SQLite nativo do Rust (`rusqlite`/`tauri-plugin-sql`) no desktop:

- A web precisaria de outro caminho de código. Hoje a web e o desktop compartilham tudo, e isso dobraria o código e os testes.
- Cada comando Rust é superfície pública (regra "Rust é fino" do AGENTS.md).
- O gravador atômico de arquivos que já existe (arquivo temporário seguido de renomear, handle do navegador, download, site)
  serve sem mudança se o SQLite entregar bytes.

**Modelo de arquivo: o banco fica na memória e o arquivo é a unidade.**

- Abrir: ler os bytes do `.opn` e desserializar (`new SQL.Database(bytes)`) para um banco em memória. Ler as tabelas e montar o documento da store.
- Salvar: montar um banco novo a partir do documento e serializar (`db.export()`) em bytes. Os bytes vão pela
  camada `src/services/fileAccess/` que já existe (escrita atômica no desktop, File System Access na web, download como
  alternativa, site).
- Não se usa OPFS nem um banco "vivo" em disco: o documento continua sendo um estado da store (Zustand+Immer), com
  desfazer/refazer como hoje. O SQLite é o formato do arquivo, não um banco aberto durante a edição. Isso mantém
  desfazer, abas, recuperação e o cálculo de CPM exatamente como estão.
- Custo: grava o arquivo inteiro a cada salvamento. Para cronogramas (10 mil tarefas dão poucos MB) isso é aceitável, e o
  trabalho roda no Worker de salvamento, fora da thread da interface.
- Tamanho: o WASM tem cerca de 900 KB e é carregado sob demanda no primeiro abrir ou salvar, não no início do app.

**Segurança ao abrir um `.opn` de terceiros:**

- `trusted_schema=OFF` e `query_only=ON` na leitura; o sql.js não tem `load_extension`;
- só se leem as tabelas conhecidas;
- `PRAGMA quick_check` antes de ler;
- `application_id` e `user_version` são conferidos: um arquivo de versão mais nova é recusado com uma mensagem clara.

## 3. O formato `.opn`

- `PRAGMA application_id = 0x4F504E31` (`OPN1`): identifica o arquivo como OpenPlanner.
- `PRAGMA user_version = <versão do esquema>`: as migrações de versões antigas rodam ao abrir.
- A tabela `meta` guarda o formato (`openplanner`), a versão do esquema, a versão do app que gravou e a data de gravação.
- Como ficou na F1 (`src/services/opn/opnSchema.ts`): uma linha por objeto, com o objeto inteiro em JSON numa coluna
  `data` (validada por `json_valid`) e algumas colunas virtuais para consulta (`name`, `wbs_code`, datas, `task_id`…):
  - `project` (uma linha), `document` (chave → JSON: linha de base ativa, modelo de minutos, metadados de XER e afins);
  - `calendars` (papel `project` ou `resource`), `tasks`, `relations`, `resources`, `assignments`;
  - `activity_code_types`, `custom_fields`, `task_types`, `baselines`.
- **Garantia do compilador:** cada campo de `DocumentPayload` está em `OPN_FILE_KEYS` (vai para o arquivo) ou em
  `OPN_SESSION_KEYS` (só sessão) em `src/services/opn/opnDocument.ts`; um campo novo sem essa decisão é erro de
  compilação. `opnDocumentOf` (`src/state/opnDocumentOf.ts`) monta o documento a gravar.
- O código novo fica em módulos próprios do fork: `src/services/opn/` (esquema, leitor, gravador, migrações, carregador do WASM).

## 4. O que sai junto com o IFC

| Área | Hoje | Depois |
|---|---|---|
| `src/services/ifc/` | ~34 mil linhas: leitor/gravador STEP, conteúdo de terceiros (#804), IFCX, Worker de merge, codificação de texto, GlobalIds | removido |
| Testes | ~134 arquivos `check-*ifc*`, cerca de 59 mil linhas, mais os pins de paridade com o original (`main-pariteit.json`, `headless/server/main-reference.json`, `oude-tags/`, `tests/fixtures/ifc*`) | removidos; entram testes de ida e volta do `.opn` |
| Flags | `ifcForeignContent`, `ifcx` (e a flag provisória `opn`) | removidas |
| Interface | aba IFC da faixa e editor IFC, pergunta do esquema IFC, pergunta "só o planejamento", aviso de modelo de construção | removidas |
| Rust | comando `place_file_exclusive`, só usado pelo merge IFC | removido (ficam quatro comandos) |
| Salvar | merge byte a byte, substituição do próprio arquivo com registro de recuperação, Worker de merge | só o gravador atômico comum |
| Recuperação | snapshots em texto IFC, cópias da fonte IFC | snapshots em bytes `.opn` |
| Biblioteca de recursos | arquivo de pool em IFC (`libraryIfc.ts`) | `.opnlib` (também SQLite) |
| Relações entre projetos | leem outros `.ifc` | leem outros `.opn` |
| MCP / headless | `planner_export_ifc`, `openIfc`/`toIfc`, API HTTP com IFC | `planner_export_opn`, `openOpn`/`toOpn`, API HTTP com `.opn` |
| Tutoriais e benchmark | etapas em `.ifc` | etapas em `.opn` |
| Documentação | AGENTS.md (grande parte), regra `tauri-ifc`, `docs/ifc-round-trip.md`, `docs/ifcx-profiel.md`, guias de ajuda | reescritos para o `.opn` (os dois docs IFC apagados) |

Os adaptadores MS Project, P6 e CSV não dependem do IFC e ficam.

## 5. Fases (PRs pequenos; o `main` fica sempre utilizável)

1. **F1, núcleo `.opn`, sem interface.**
   - Esquema, gravador, leitor, migração v1 e o carregador do WASM para Worker e Node.
   - Teste de ida e volta: as 24 planilhas de `tests/fixtures/planningen/` (lidas pelo leitor IFC atual, uma última vez) → `.opn` → reabrir → mesmo cronograma e mesmas datas depois do F5.
   - Esse teste também gera os `.opn` de teste que substituem os `.ifc`.
   - **Pronta em 2026-12-17** (sql.js 1.17.0, build de navegador).
2. **F2, abrir e salvar no app, atrás de uma flag `opn`.**
   - Registro de formatos, filtros dos diálogos (`.opn` primeiro), Ctrl+S, Salvar como, Salvar automático no arquivo.
   - Recentes, arrastar e soltar, arquivos da linha de comando, site e o link `?open=` de desenvolvimento.
   - Um projeto novo salva em `.opn`.
   - **Pronta em 2026-12-17.** Como ficou:
     - a flag `opn` (Configurações → Sobre → Experimental) liga a leitura de `.opn` em todas as rotas de abrir
       (`readOptionsFor`, arquivos da linha de comando, link de desenvolvimento) e a escolha de `.opn` para alvos novos;
     - com a flag ligada, Ctrl+S de um projeto sem alvo e todo Salvar como gravam `.opn` (o nome proposto troca a
       extensão); um documento lido de `.opn`, ou cujo alvo termina em `.opn`, sempre grava `.opn`, com a flag ligada ou não;
     - o salvamento `.opn` é uma rota própria e simples em `fileSlice/saveFlow.ts` (`state/opnSave.ts`), sem a máquina
       de conteúdo estrangeiro, merge e Worker do IFC; reaproveita a trava de escrita, o estado de salvamento,
       `commitSavedDocument`, Recentes, o site e os diálogos; o Salvar automático no arquivo também grava `.opn`;
     - no app o WASM vem por `?url` do Vite (`services/opn/appSqliteWasm.ts`, chamado no `main.tsx`);
     - um `.opn` danificado dá `opn.open.invalid`; um `.opn` de versão mais nova dá `opn.open.newer`;
     - prova: `tests/planning/check-opn-formato.ts` (94 verificações, incluindo as rotas do app) e uma ida e volta no
       Chromium real pelo servidor de desenvolvimento (plan-03, 57 tarefas).
   - Fica para depois: o nome na pergunta de fechar ainda sugere `.ifc` (cosmético) e o guia de ajuda, que entra quando
     a flag virar padrão (F7).
3. **F3, recuperação e Worker de salvamento sobre bytes `.opn`.**
   - **Pronta em 2026-12-17.** Como ficou:
     - o formato da recuperação segue o formato de salvar: um documento que salva em `.opn` (`savesAsOpn`: um `.opn`,
       um alvo que termina em `.opn`, ou com a flag um projeto sem alvo) ganha uma cópia de recuperação `.opn`; um documento IFC
       continua com a cópia de recuperação IFC de antes (`recoverySourceDocument` marca `opnSnapshot`, `recoveryDelta.ts` escolhe);
       se o formato muda sem mudar o conteúdo, a próxima rodada regrava a cópia de recuperação;
     - a cópia de recuperação `.opn` vai como texto base64 com o prefixo `OPN-SNAPSHOT;base64,` no mesmo lugar do texto IFC
       (`services/recovery/recoveryOpnSnapshot.ts`), sem mudar o manifesto, os nomes, a limpeza nem o IndexedDB;
       na F6, quando só existir `.opn`, o armazenamento pode passar a bytes de verdade;
     - ao restaurar, `readRecoveryEntry` reconhece o prefixo e lê com `readOpn`; o documento volta como `.opn`, com o
       caminho, o site e a marca de alteração do manifesto; uma cópia de recuperação IFC segue em `readRecoveryDocument` como antes;
     - Salvar como `.opn` de um IFC com modelo de construção tira a fonte IFC do documento (`ifcSource` e referências
       IFCX), como o Salvar como IFCX; antes disso o Salvar automático ainda tratava o documento como modelo;
     - o `.opn` é gravado num Worker próprio (`services/opn/opn.worker.ts`, cliente `opnWorkerClient.ts`) para Ctrl+S,
       Salvar como, Salvar automático e recuperação; se o Worker falhar ou não responder em 60 s, a gravação passa à
       thread principal pelo resto da sessão; um erro de conteúdo continua sendo erro;
     - prova: `check-opn-formato.ts` (105 verificações: recuperação de um `.opn`, de um `.ifc` e de um projeto novo,
       o Worker e a queda para a thread principal, o modelo salvo como `.opn`) e uma rodada no Chromium real pelo
       servidor de desenvolvimento (Worker criado e vivo depois de gravar, cópia de recuperação restaurada com as 57 tarefas).
   - Limites conhecidos: uma importação XER leva o arquivo-fonte XER inteiro dentro de cada cópia de recuperação `.opn` (a IFC
     guarda só uma referência); o build de produção do Worker ainda não foi provado (só o servidor de desenvolvimento).
4. **F4, o resto do app:** biblioteca `.opnlib`, relações entre projetos e benchmark.
   - **Pronta em 2026-12-17.** Como ficou, tudo atrás da flag `opn`:
     - biblioteca de recursos: um arquivo `.opnlib` por biblioteca (D3), SQLite com `application_id` próprio
       (`OPL1`), tabelas `meta`, `pool`, `calendars` e `resources` (`services/library/libraryOpn.ts`); o tipo do
       recurso vai direto, sem a marca de custo do IFC; Arquivo → Exportar biblioteca e a exportação com biblioteca
       gravam `.opnlib`, e Importar biblioteca aceita `.opnlib` e `.ifc`; sem a flag tudo continua IFC;
     - relações entre projetos: a pasta de projetos dependentes lê `.opn` (como bytes) além de `.ifc`; as simulações
       "como será salvo" (`tightAnchorsIfSaved`, a fonte externa de um documento aberto) passam pelo `.opn` quando o
       documento é `.opn` (`importAsSaved` em `state/dependentCandidates.ts`); o link `?source=` de desenvolvimento
       lê `.opn`; as fontes externas já liam `.opn` desde a F2;
     - benchmark: com a flag mede gravar e ler `.opn` (fases `opnWrite` e `opnRead`) em vez de IFC;
     - prova: `check-opn-formato.ts` (118 verificações: exportar e reler a biblioteca com um recurso de custo, a
       biblioteca sem a flag, a pasta de dependentes com e sem a flag, "como será salvo" por formato e o benchmark);
       `check-dependent-projects.ts` passou a contar as quatro rotas que perguntam pelos âncoras (duas `.opn`, duas IFC).
   - As etapas dos tutoriais foram para a F6: elas chegam pela extensão de tutoriais como texto IFC
     (`openExampleFromString` da API de extensão), e trocar isso muda o contrato das extensões.
   - Não verificado: a exportação e a importação da biblioteca no navegador real e no desktop.
5. **F5, MCP e headless:** ferramentas `planner_*`, núcleo, API HTTP, servidor MCP, pacote do Claude Desktop, guia e skills dos agentes.
   - Dividida em duas partes. **F5a (pronta, 2026-12-17): o MCP do app, o servidor MCP headless e o pacote do Claude
     Desktop.**
     - nova ferramenta `planner_export_opn` (43 ferramentas agora): grava o documento ativo como `.opn` dentro da pasta
       pessoal; o nome precisa terminar em `.opn`; um arquivo existente só é substituído com `overwrite: true` e só se já
       for `.opn`; o documento não muda (destino e estado "não salvo" ficam). Usa o novo ponto de extensão `McpFileFs.writeUserBytes`
       (app: `writeUserFileTauri`; headless: a gravação atômica de `nodeFs.ts`);
     - `planner_import_schedule` lê `.opn` (formato `OPN`); no headless o `.opn` não passa mais pela rota de IFC;
     - o servidor headless liga a flag `opn` e leva o SQLite embutido (`sql-wasm-browser.wasm` em base64 no módulo
       virtual de `build-mcp-server.mjs`, entregue com `provideSqliteWasm`);
     - o seletor do Claude Desktop (`proxy.ts`) aceita `planner_export_opn` e `planner_export_ifc` como gravação
       (`EXPORT_TOOLS`) e os textos sugerem `~/plan.opn`;
     - guia de referência das ferramentas (nl, en, pt-BR); o guia e as skills dos agentes não citavam exportação;
     - prova: `cases-headless-server.ts` (o servidor construído, fora do repositório, grava, recusa e relê o `.opn`;
       a lista de ferramentas que mudam ganhou `planner_export_opn`), `cases-mcpb.ts` (gravar `.opn` libera a troca
       para o app), `cases-doc-file.ts`, `cases-toolregistry.ts`, `cases-agent-texts.ts`, `cases-schemavalidatie.ts`;
     - ainda IFC: o backup do MCP (`backupService.ts`) continua gravando IFC; vai junto com a F6.
   - **F5b (pronta, 2026-12-17): o núcleo e a API HTTP.**
     - núcleo (`src/core/`, mudança de contrato): `openOpn(bytes)` e `PlannerDocument.toOpn()`, códigos
       `OPN_READ_FAILED`/`OPN_WRITE_FAILED`; `build:core` embute o WASM do SQLite em base64 (define
       `__OPS_CORE_SQLITE_WASM__`, pacote ~4,4 MB); `opnDocumentOf` saiu de `opnSave.ts` para o módulo folha
       `src/state/opnDocumentOf.ts`, para o núcleo não puxar o app;
     - API HTTP (`headless/server/`): aceita `.opn` no corpo (detectado pelo cabeçalho SQLite; tipos
       `application/vnd.openplanner.opn`, `application/vnd.sqlite3`, `application/x-sqlite3`, `application/octet-stream`)
       e devolve `.opn` com `?output=opn`; `openapi.yaml`, smoke, `server-test.mjs` e `docs/headless-api.md` atualizados;
     - exemplo consumidor e `verify:core-package` leem e gravam `.opn`; `check-headless-core.ts` testa a ida e volta
       do `.opn` e os erros;
     - na F6 saíram `openIfc`/`toIfc` do núcleo, a API HTTP passou a aceitar só `.opn` e o pino
       `headless/server/main-reference.json` (com `main-reference.mjs` e o corpus do smoke) foi apagado: o smoke confere
       o `.opn` direto, e um corpo IFC dá `400 INVALID_INPUT`.
6. **F6, remoção do IFC (sem importador, ver D1).**
   - **Pronta em 2026-12-17.** Como ficou:
     - `src/services/ifc/**` saiu inteiro: leitor e gravador IFC, IFCX, a gramática STEP, o merge de conteúdo
       estrangeiro e o Worker de salvamento do IFC;
     - as flags `ifcForeignContent`, `ifcx` e `opn` saíram; o `.opn` é sempre o formato (sobra só a flag de demonstração);
     - os campos do documento `ifcSource`, `foreignSourceMark`, `knownTargetFingerprint`, `fileFormat`,
       `ifcxReferences`, `ifcGlobalIds`, `ifcLiteralCalendarIds` e `ifcUnreadableJson` saíram, e também `Project.ifcSchema`;
     - interface: a aba `ifc` da faixa, a pergunta do esquema, a pergunta "só o planejamento", a pergunta de mudanças
       estrangeiras, o aviso "mudou no disco", `sourceScan` e a regra de uma aba por arquivo saíram;
     - Rust: o comando `place_file_exclusive` saiu; ficam quatro (`install_kind`, `mcp_bridge_start`,
       `mcp_bridge_stop`, `open_backup_folder`);
     - MCP: `planner_export_ifc` saiu (42 ferramentas); `planner_export_opn` grava `.opn` e o backup do MCP é `.opn`;
     - núcleo headless: `openOpn`/`toOpn`/`schedule`; a API HTTP aceita só `.opn`;
     - recuperação: a cópia é sempre `.opn`; o manifesto lê as versões 1 a 6 e grava a 5; os nomes dos arquivos de
       recuperação ainda terminam em `.ifc` e o campo do manifesto ainda se chama `ifc`;
     - biblioteca de recursos só em `.opnlib`; os tutoriais abrem um asset `.opn` por `openBundledProject`
       (`openExampleFromBytes`, antes `openExampleFromString` com texto IFC);
     - documentação: `docs/ifc-round-trip.md` e `docs/ifcx-profiel.md` apagados.
7. **F7, limpeza:**
   - AGENTS.md e `.claude/rules/`: reescritos para o `.opn` junto com a F6 (a regra `tauri-ifc` manteve o nome);
   - as portas de verificação (`verify:docs`, `verify:store-boundaries`, `verify:conventions`, `verify:core-package`);
   - as entradas IFC do `knownbugs.md`.
   - (A flag `opn` já saiu na F6.)

Estimativa honesta: é a maior mudança do fork até agora, com várias sessões de trabalho. F1 e F2 já entregam o `.opn`
funcionando no app; F6 é a parte de apagar.

## 6. Decisões pendentes

- **D1, decidida em 2026-12-17: sem importador.** Os `.ifc` deixam de abrir; o usuário refaz os projetos que tinha em IFC
  (como o Michelin). Na F6 o leitor IFC sai junto com o resto.
- **D2. Sincronização com o projeto original.** Remover o IFC torna inviável trazer do original as mudanças de salvar,
  recuperação, MCP e núcleo headless: essas áreas passam a ser só do fork. A memória do projeto registrava "manter
  sincronizado com o original"; essa decisão muda isso para essas áreas.
  **Decidida em 2026-12-17 (usuário):** o projeto original serve só como fonte de melhorias para o fork. Traz-se dele o
  que interessar, nunca se contribui de volta, e o fork não precisa responder como o `main` original (por isso a
  referência da API HTTP passou a ser fixada a partir do próprio fork).
- **D3, decidida em 2026-12-17: `.opnlib`.** Um arquivo SQLite `.opnlib` por biblioteca de recursos, separado do `.opn`.
- **D4. Dados do app** (configurações, Recentes, biblioteca local) continuam em `localStorage`/IndexedDB/JSON (proposta)
  ou também vão para um SQLite do app. "SQLite por projeto" cobre o arquivo do projeto, não estes.

## 7. Referência: ProjectLibre

O ProjectLibre é uma fonte de ideias, só de funcionalidade e interface. A licença dele é CPAL-1.0, então nenhum código
vem de lá para o fork (LGPL-3.0).

- **Formato:** o arquivo nativo do ProjectLibre (`.pod`) é um binário próprio, ilegível fora dele, e a troca com outros
  programas é pelo XML do MS Project. É o motivo para o `.opn` ter um esquema SQLite documentado, que qualquer
  ferramenta lê (DB Browser, Python, Excel via ODBC), e para manter o MSPDI como formato de troca.
- **Ideias de funcionalidade para avaliar depois do `.opn`:**
  - diagrama de rede (PERT);
  - gráfico da EAP (WBS chart) e da estrutura de recursos (RBS);
  - visões "uso da tarefa" e "uso do recurso" (tabela tempo × HH);
  - valor agregado (EVA: VP, VA, CR, IDC, IDP);
  - várias linhas de base comparáveis.

## 8. Futuro: importar `.pod` (ProjectLibre)

Pedido do usuário em 2026-12-17. Só leitura (importar), depois que o `.opn` estiver pronto. Não é um formato de gravação.

**O que se sabe do formato:**
- O `.pod` antigo (herdado do OpenProj) é, segundo fontes de terceiros, objetos Java serializados: não dá para ler fora da JVM de forma confiável.
- Desde a versão 1.5.5 do ProjectLibre, cada arquivo salvo leva **duas cópias**: o `.pod` binário e um **XML do MS Project (MSPDI)** embutido no mesmo arquivo. O próprio ProjectLibre lê o XML quando a parte binária falha.
- O MPXJ (biblioteca Java, LGPL) também lê arquivos `.pod` a partir da versão 1.5.5. Só serve de referência, já que não há Java no app.

**Plano:**
1. **Investigação:** juntar alguns `.pod` reais (feitos no ProjectLibre atual e em versões antigas), descobrir o contêiner e onde fica o XML embutido. O leitor de ProjectLibre do MPXJ é a referência de código.
2. **Leitor `.pod`** em `src/services/pod/`:
   - reconhecer o arquivo pelo conteúdo, não pela extensão (`.pod` também é usado por outros formatos);
   - extrair o XML MSPDI embutido e passá-lo ao leitor MSPDI que já existe (`src/services/msproject/`).
   - Assim calendários, tarefas, relações, recursos e linhas de base vêm pelo caminho que já é testado.
3. **Registro de formato:** `.pod` em Abrir, arrastar e `planner_import_schedule`. Salvar grava `.opn`, nunca `.pod`.
4. **Recusa clara** para `.pod` sem XML embutido (anterior à 1.5.5 ou do OpenProj): mensagem pedindo para abrir no ProjectLibre e exportar em XML do MS Project.
5. **Teste:** um `.pod` real aberto e salvo como `.opn`, com as mesmas tarefas, datas e recursos que o XML exportado pelo próprio ProjectLibre.

Fontes: [ProjectLibre, "New significant release"](https://www.projectlibre.com/node/135) (armazenamento duplo `.pod` + XML),
[changelog do MPXJ](https://www.github.com/MarkAtwood/mpxj/blob/master/CHANGELOG.md) (leitura de POD a partir da 1.5.5),
[filext.com, POD](https://filext.com/file-extension/POD) (serialização Java, não confirmada).
