# Ferramentas MCP (planner_*)

Todas as ferramentas que um cliente MCP pode chamar pela ponte, por grupo, com o que fazem e o que recusam. Todas começam com `planner_`. O aviso de conexão na janela *Detalhes de conexão* mostra o número atual, e o cliente MCP recebe a lista completa, com descrições, da própria ponte (`tools/list`). Como ativá-la está em [Conectar um cliente MCP](docs://howto-ai-assistent-koppelen).

## Como ler esta lista

**Leitura** significa: a ferramenta não altera nada. Isso funciona também durante *Pausar* e *Somente leitura*. Uma caixa de diálogo aberta, porém, a bloqueia (veja *Quando uma ferramenta é recusada* abaixo). Uma ferramenta de leitura sempre devolve datas atuais: se o planejamento estiver desatualizado, ela recalcula primeiro, também durante *Pausar* e *Somente leitura*, pois esses modos impedem alterações, não que o planejamento seja recalculado na leitura. Ao recalcular dessa forma, a ferramenta não acrescenta nenhum passo de *Desfazer* e não marca o projeto como alterado, porque mexe apenas em campos calculados. Se você estiver no meio de uma edição (arrastando uma barra, digitando em um campo), ela não recalcula; o cliente MCP então recebe as datas de antes da sua edição, com um aviso de que estão desatualizadas. Se o projeto estiver no modo de exibição *Datas como registradas*, ela não recalcula; o cliente MCP então recebe as datas registradas, com um aviso de que não foram recalculadas.

**Alteração** significa: a ferramenta altera o seu projeto. Ela é recusada durante *Pausar*, *Somente leitura* e quando uma caixa de diálogo está aberta. Isso vale também para as ferramentas sem indicação abaixo (`planner_undo`, `planner_redo`, as ferramentas de arquivo e as de documento, exceto `planner_list_documents`). Cada alteração é um passo no seu histórico de desfazer. Se os dados do projeto mudarem, o aplicativo recalcula o planejamento depois, por conta própria; você não precisa pressionar *Calcular*. Isso também vale no modo de exibição *Datas como registradas*. Antes da primeira alteração em cada documento, o aplicativo grava um backup, se o *Backup automático* estiver ativado.

**Em lote** significa: uma chamada pode conter vários itens. Um item inválido é então recusado com um motivo, e os itens válidos permanecem. A resposta indica os itens recusados.

## Leitura: planejamento

- `planner_get_project_info` (leitura) — dados do projeto e indicadores principais: o número de tarefas, relações, recursos e marcos, a data de status, o término e a duração do projeto, se o planejamento está desatualizado, o perfil de cálculo e um resumo dos calendários. Se o projeto tiver relações externas, também o número delas e, por projeto de origem, quantas relações existem e quantas não encontram a tarefa de origem. Uma boa primeira chamada.
- `planner_get_project_overview` (leitura) — toda a árvore da EAP em uma única resposta: por id de tarefa, EAP, nome, duração, datas mais cedo, progresso, se é crítica e as relações de saída com o id da relação.
- `planner_list_tasks` (leitura) — tarefas com filtros (críticas, status, janela de datas, tarefas sem relações, tarefas com ou sem relações externas) e paginação. Uma relação externa conta como relação, também quando está na fase acima.
- `planner_get_task` (leitura) — uma tarefa em detalhe: datas, folga, progresso, restrições, prazo, calendário, atribuições, predecessoras e sucessoras, interrupções e as relações externas: as relações próprias da tarefa e as da fase acima, com a âncora e a origem. Para um arquivo IFC com modelo de construção (configuração experimental ativada), também os elementos de construção vinculados, como no painel *Propriedades*: quantos são, quantos deles não estão no arquivo e, por vínculo, a entrada ou a saída com o GlobalId.
- `planner_get_critical_path` (leitura) — as tarefas críticas com a respectiva folga total, e as relações que determinam o caminho. Opcionalmente por página (`limit`, `offset`).
- `planner_list_resources` (leitura) — recursos com capacidade, taxa, calendário, equipe, disponibilidade e um resumo das suas atribuições. Se um recurso vier de uma biblioteca, mostra quais campos estão fixos.
- `planner_get_resource_histogram` (leitura) — carga em relação à capacidade por recurso, por dia, semana ou mês (semana por padrão). Sem janela e sem recursos, devolve um resumo por recurso; com janela ou recursos, devolve a série completa e as tarefas que causam uma sobrealocação.
- `planner_get_calendars` (leitura) — todos os calendários com a definição completa e quantas tarefas e recursos os usam.

## Leitura: linhas de base e variação

- `planner_list_baselines` (leitura) — as linhas de base salvas e qual está ativa.
- `planner_compare_baseline` (leitura) — o planejamento atual em comparação com a linha de base ativa: apenas as tarefas que diferem e a diferença no término do projeto, em dias úteis do calendário atual do projeto. Opcionalmente por página (`limit`, `offset`). Sem linha de base ativa, ela recusa.
- `planner_analyze_delay` (leitura) — análise de atraso em relação à linha de base ativa: a diferença na entrega e as tarefas críticas que se deslocaram. Opcionalmente por página (`limit`, `offset`). Sem linha de base ativa, ela recusa.

## Tarefas e estrutura

- `planner_add_tasks` (alteração, em lote) — cria tarefas, inclusive uma EAP aninhada em uma só chamada. Cada tarefa recebe um nome temporário próprio (`tmp-…`), para que um filho possa se referir ao pai. Sem duração, uma tarefa recebe 5 dias úteis. Um marco tem duração 0. Todas as tarefas de uma chamada dão certo juntas ou falham juntas.
- `planner_update_tasks` (alteração, em lote) — altera campos de tarefas existentes: nome, descrição, duração com unidade (dias ou horas), tipo de duração, categoria de trabalho, marco, obrigatória, prioridade, restrição, prazo, calendário e tipo de tarefa. Também os campos de progresso: % concluída, início real e término real. Qualquer outra chave é recusada com um motivo. O progresso exige uma data de status do projeto: sem ela, a ferramenta recusa o progresso por tarefa. Se uma tarefa sem início real tiver um início planejado depois da data de status, o cliente MCP precisa informar `actualStart`.
- `planner_delete_tasks` (alteração) — exclui tarefas, inclusive toda a subárvore, relações e atribuições. A resposta indica exatamente o que foi excluído junto com elas.
- `planner_move_task` (alteração) — coloca uma tarefa sob outro pai, em uma posição. Uma referência circular, ou colocar uma tarefa sob si mesma, é recusada.
- `planner_set_task_splits` (alteração) — define as interrupções de uma tarefa: após quantos dias úteis (ou horas úteis) de trabalho, e quantos dias úteis (ou horas úteis) de interrupção. Uma lista vazia remove todas as interrupções. Veja [Dividir uma tarefa](docs://howto-taak-splitsen).

## Relações

- `planner_add_dependencies` (alteração, em lote) — cria relações com um tipo (`FS`, `SS`, `FF`, `SF` ou a forma longa) e latência, por exemplo `+2d`.
- `planner_update_dependencies` (alteração, em lote) — altera o tipo, a latência, a predecessora ou a sucessora de uma relação existente, pelo id da relação. Isso é um único passo, em vez de excluir e criar de novo.
- `planner_remove_dependencies` (alteração, em lote) — exclui relações pelo id da relação.
- `planner_refresh_external_links` (alteração) — atualiza as âncoras das relações externas a partir dos seus arquivos de origem, como *Atualizar todas as relações externas* no aplicativo. A ferramenta lê cada arquivo de origem uma única vez, sem abri-lo como documento, e define todas as novas âncoras em uma etapa. Apenas origens dentro da sua pasta pessoal. Uma relação sem caminho é atualizada somente quando o mesmo projeto de origem é lido por meio de outra relação. A resposta informa, para cada arquivo de origem, se ele foi lido e quais âncoras mudaram. Veja [Relações externas com outro projeto](docs://howto-externe-relaties).

## Projeto e calendários

- `planner_update_project` (alteração) — nome, descrição, autor, empresa, data de início, data de término, data de status, modo de progresso e o padrão do projeto para o tipo de tarefa. A data de início é a âncora das novas tarefas. Se o cliente MCP a definir depois, apenas as tarefas soltas se deslocam (sem predecessora e sem restrição que defina um limite inferior, como *Não iniciar antes de*), e a resposta informa quantas como `anchorsClamped`; o restante do planejamento permanece no lugar. Veja [Novo projeto e Configurações do projeto](docs://ref-projectinfo). A data de status não é um rótulo, mas a data de referência do cálculo: em um planejamento sem progresso, tudo se desloca junto. Ela é a sua data de referência: um cliente MCP só deve defini-la a seu pedido, e apenas quando houver progresso real a registrar. A descrição da ferramenta e a habilidade *progress-update* também dizem isso. O aplicativo não impõe essa regra: a ferramenta define qualquer data de status válida que o cliente MCP envie. A data de término é apenas metadado. Se o cliente MCP definir o padrão do projeto como *Trabalho fixo*, as tarefas que seguem o padrão passam a ser tarefas em horas: uma tarefa de 5 dias úteis passa a ter 40 horas, e as datas permanecem as mesmas. A resposta lista essas tarefas em `hourMeasureTaskIds`.
- `planner_move_project` (alteração) — desloca todo o planejamento existente para uma nova data de início. Os calendários não se deslocam junto, por isso o término pode saltar um número de dias diferente do início. As linhas de base permanecem, a menos que o cliente MCP peça explicitamente que elas também se desloquem. Veja [Mover um projeto](docs://howto-project-verplaatsen).
- `planner_update_calendar` (alteração, em lote) — altera ou cria calendários: dias úteis, horas úteis, pausa, faixas de horário, feriados (gerar para um país e uma região, ou informar literalmente) e exceções de trabalho. Gerar para um calendário existente cobre o ano anterior ao início do projeto até o ano seguinte à data de término mais tardia entre a informada e a calculada. Sem nenhuma dessas datas de término conhecida, e sempre ao criar um calendário, o período vai até três anos após o ano de início. A ferramenta não pode mudar qual calendário é o calendário do projeto.

## Recursos e unidades

- `planner_manage_resources` (alteração, em lote) — cria, altera ou exclui recursos: nome, tipo (mão de obra, equipamento, material, subcontratado, equipe ou custo), descrição, unidades máximas, custo por hora, unidade, calendário, equipe e disponibilidade ao longo do tempo. Ela recusa excluir um recurso que tenha atribuições, até que o cliente MCP confirme explicitamente. Para um recurso vindo de uma biblioteca, nome, tipo, descrição, taxa horária e unidade ficam fixos.
- `planner_manage_assignments` (alteração, em lote) — adiciona, altera, transfere ou remove atribuições: unidades por dia útil, curva e trabalho restante, ou, para um recurso de custo, apenas um valor fixo (`costAmount`). Somente em uma tarefa folha (um marco aceita apenas um recurso de custo), e o mesmo recurso apenas uma vez por tarefa. O efeito de uma alteração de unidades sobre a duração depende do tipo de tarefa, como em [Escolher um tipo de tarefa](docs://howto-werkregel-kiezen).
- `planner_level_resources` (alteração) — nivela a sobrealocação. Por padrão, dentro da folga, de modo que a data de término permaneça; com `constrainToFloat: false`, o término pode mudar. Com uma simulação, o cliente MCP recebe primeiro uma prévia sem alterar nada. Ela ignora material. Veja [Resolver a sobrealocação](docs://howto-overbezetting-oplossen).
- `planner_clear_leveling` (alteração) — remove todos os atrasos de nivelamento.

## Gerenciar linhas de base

- `planner_save_baseline` (alteração) — salva o planejamento atual como linha de base e a torna ativa imediatamente. Antes, recalcula as datas desatualizadas. Não pode ser usado em um roteiro.
- `planner_activate_baseline` (alteração) — torna uma linha de base ativa, ou nenhuma.
- `planner_rename_baseline` (alteração) — renomeia uma linha de base.
- `planner_delete_baseline` (alteração) — exclui uma linha de base. Se ela era a ativa, a última linha de base restante passa a ser a ativa, ou nenhuma, se não restar nenhuma.

## Desfazer

- `planner_undo` e `planner_redo` — desfaz ou refaz um passo no documento ativo. O histórico é o mesmo que o seu. A resposta informa se algo foi realmente revertido.

## Documentos e arquivos

- `planner_list_documents` (leitura) — todos os documentos abertos, com título, se estão ativos e modificados, o número de tarefas, o início do projeto e o término calculado.
- `planner_new_document` — um documento novo e vazio em uma aba própria, sem a janela *Novo projeto*.
- `planner_duplicate_document` — copia o documento ativo para uma nova aba, para um cenário hipotético ou uma variante de licitação. A cópia é independente e não tem caminho de arquivo. Ela aparece como não salva. Não há ferramenta para fechar um documento: você fecha uma variante por conta própria.
- `planner_switch_document` — torna outro documento ativo. Também serve para confirmar, depois de você trocar de aba, em qual documento o cliente MCP está trabalhando.
- `planner_import_schedule` — abre um arquivo de planejamento do disco como documento: `.opn` (arquivo de projeto do OpenPlanner), `.ifc`, `.xml` (Primavera P6 ou MS Project, reconhecido pelo conteúdo), `.csv`, `.xer` e `.mpp` (MS Project de 2010 a 2021). Nada é mesclado com o planejamento atual. O arquivo abre na aba ativa, se ela estiver vazia e sem alterações; caso contrário, em uma nova aba. Um CSV não tem calendário, por isso as datas podem deslocar-se. Somente dentro da sua pasta pessoal. Após uma importação de CSV, XML ou `.mpp`, o documento não tem destino de salvamento; somente um IFC assume o seu caminho. Um IFC de uma versão anterior do aplicativo é convertido para cálculo em minutos ao abrir, como no aplicativo. Se tarefas receberem um início ou término diferente, a resposta informa o número de tarefas e o maior deslocamento.
- `planner_export_opn` — grava o documento ativo como arquivo de projeto `.opn` do OpenPlanner (SQLite). Somente dentro da sua pasta pessoal, o nome precisa terminar em `.opn`, e um arquivo existente só é sobrescrito a pedido explícito e apenas se ele mesmo for um arquivo `.opn`. O projeto continua não salvo: uma exportação não equivale a *Salvar*.
- `planner_export_ifc` — grava o documento ativo como arquivo IFC, no esquema IFC do projeto (padrão IFC 4.3 ADD2). Somente dentro da sua pasta pessoal, e um arquivo existente só é sobrescrito a pedido explícito. Se o documento foi aberto em um esquema que o aplicativo não consegue gravar (como IFC2X3), a ferramenta recusa gravar sobre esse arquivo, inclusive uma variante de maiúsculas e minúsculas no nome ou um link para o mesmo arquivo. Se a ferramenta não conseguir determinar que um destino existente é outro arquivo, ela também recusa. Isso vale também para o Windows, onde a camada de arquivos não fornece um ID de arquivo. Escolha um novo nome de arquivo ou salve você mesmo no aplicativo e responda à pergunta sobre o esquema. O projeto continua não salvo: uma exportação não equivale a *Salvar*. A exportação não altera o destino de salvamento do documento nem a pergunta de esquema em aberto.

## Guia e proveniência da fonte

- `planner_get_planning_guide` (leitura) — o guia em inglês para clientes MCP (princípios de planejamento, com as ferramentas para cada princípio), as duas habilidades *goed-plannen* (montar um planejamento) e *progress-update* (atualizar o progresso), ou tudo. Escolha com `part`: `guide`, `skill` (as duas habilidades) ou `both`; `both` por padrão. Devolve, para cada habilidade, os lugares onde ela pertence e os endereços de download. O parâmetro `language` ainda é aceito para clientes MCP mais antigos, mas o texto é sempre em inglês. Não altera o planejamento.
- `planner_inspect_xer_provenance` (leitura) — inspeciona a semântica de origem retida de um arquivo Primavera P6 aberto (`.xer`): o que o arquivo continha, com contagens da importação e diagnósticos. Campos de texto livre do arquivo ficam invisíveis por padrão; o cliente MCP precisa pedi-los explicitamente. Nomes de recursos também ficam ocultos por padrão, pois um recurso P6 geralmente é uma pessoa; os códigos de recurso continuam visíveis. O cliente MCP deve pedir a sua permissão antes de solicitar os nomes, pois eles então são enviados ao provedor de IA. Não pode ser usado em um roteiro.

## O roteiro

- `planner_batch` — executa um roteiro de no máximo 100 passos como uma única alteração: um passo de desfazer, um recálculo, um backup. Se um passo falhar de forma estrutural, todo o roteiro é revertido, e a resposta informa, passo a passo, o que foi executado, o que falhou e o que não foi alcançado. Uma recusa de um item dentro de um passo em lote não é falha estrutural: esse item fica de fora e o restante é executado. Um erro com o código `CYCLE` reverte todo o roteiro. As recusas aparecem no início da resposta, em `rejections`. Os nomes temporários (`tmp-…`) de `planner_add_tasks` valem nos passos seguintes. Não são permitidos como passo: o próprio `planner_batch`, desfazer e refazer, as ferramentas de documento e de arquivo, `planner_save_baseline`, `planner_get_planning_guide` e `planner_inspect_xer_provenance`. Um roteiro não é uma linguagem de programação: não há variáveis, condições nem laços.

## Quando uma ferramenta é recusada

O cliente MCP recebe então uma resposta com um código de erro e uma explicação.

- `PAUSED` — *Pausar* está ativado.
- `READ_ONLY` — *Somente leitura* está ativado.
- `DIALOG_OPEN` — uma caixa de diálogo está aberta. Isso vale também para leitura, exceto para `planner_get_planning_guide`. A resposta indica o que está aberto pelo nome interno, por exemplo `showTaskDialog`.
- `DOC_DRIFT` — você trocou de aba enquanto o cliente MCP trabalhava. Ele precisa confirmar com `planner_switch_document` em qual documento trabalha.
- `VALIDATION` — os argumentos não correspondem ao esquema, ou a alteração solicitada não é permitida. A resposta quase sempre indica o campo incorreto e, com frequência, o que é permitido, como os valores válidos.
- `NOT_FOUND` — um id ou documento não existe.
- `CYCLE` — a alteração criaria uma referência circular. Tudo naquela chamada é revertido.
- `SCOPE` — o caminho do arquivo está fora da sua pasta de usuário.
- `BACKUP_FAILED` — o backup feito antes da alteração falhou; a alteração não foi realizada.
- `INTERNAL` — um erro inesperado ao executar uma ferramenta, por exemplo uma operação de arquivo que falhou. A resposta traz a mensagem de erro original.
- `STALE_PRECONDITION` — faz parte do contrato da ponte, mas nenhuma das ferramentas atuais retorna este código.

A ponte trata as solicitações estritamente uma de cada vez. Uma solicitação que ficou na fila por mais de 110 segundos não é mais executada pelo aplicativo: o cliente já recebeu um tempo limite e executá-la alteraria as coisas duas vezes em uma nova tentativa. Uma chamada que dura mais de 120 segundos recebe um tempo limite da ponte.

## O que o cliente MCP não pode definir

Por tarefa, o cliente MCP não consegue definir manualmente: hammock, agendamento manual, uma segunda restrição, notas, cor, códigos de atividade, campos personalizados, relações externas e um atraso de nivelamento. O aplicativo calcula sozinho o código da EAP. No nível do projeto, não é possível alterar o perfil de cálculo nem as opções de cálculo. Configurações, tema, idioma, extensões e atualizações estão fora de alcance, assim como a biblioteca de recursos. Também não há relatórios, layouts, filtros nem exibição. A biblioteca de recursos vale para todos os seus projetos e fica fora de *Desfazer*; por isso o cliente MCP não pode alterá-la.

## O que o aplicativo armazena

- **O token** fica neste computador, nas configurações salvas do aplicativo. Ele tem 64 caracteres e é aleatório. *Novo token* o substitui.
- **A porta** é 3877 por padrão e só pode ser alterada enquanto a ponte estiver parada.
- **O painel de atividade** guarda as últimas 500 chamadas, somente enquanto o aplicativo estiver aberto. Argumentos e respostas são cortados após 20 kB por campo. *Limpar* esvazia a lista.
- **Os backups** ficam na pasta `ai-backups` na pasta de dados do aplicativo; *Abrir pasta de backups* leva você até ela. Eles recebem o nome `<project name>-<timestamp>.ifc`. Um arquivo de projeto salvo tem uma única pasta para todas as sessões; um documento que você nunca salvou recebe uma pasta própria por sessão. É feito um backup por documento sempre que você inicia a ponte, além dos backups que você mesmo faz com *Fazer backup agora*.
- **A limpeza** acontece automaticamente, por pasta. Dos últimos 7 dias, todos são mantidos, até 20; o que a sessão em execução criou fica sempre. Depois disso, permanece um backup por semana com até 30 dias de idade, um por mês com até um ano e, depois, um por ano. Os backups de um documento que você nunca salvou desaparecem por completo após um ano. Arquivos na pasta que não pertencem ao aplicativo são deixados intactos.

## Veja também

- [Conectar um cliente MCP](docs://howto-ai-assistent-koppelen): inicie a ponte, conecte-se e instale a habilidade.
- [Configurações do aplicativo](docs://ref-instellingen): as duas chaves MCP.
- [Notificações e avisos](docs://ref-meldingen): o ponto MCP na barra de status.
