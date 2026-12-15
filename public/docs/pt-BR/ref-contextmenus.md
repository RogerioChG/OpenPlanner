# Menus de clique com o botão direito

Quais menus o botão direito do mouse abre no Gantt e na tabela de tarefas, o que cada item faz e a quais tarefas ele se aplica. Os itens que também existem como botão ou atalho estão em [A faixa de opções, aba por aba](docs://ref-lint) e [Atalhos de teclado](docs://ref-sneltoetsen).

## Qual menu em cada lugar

Há quatro menus. Qual deles você obtém depende de onde clica:

- **Em uma barra de tarefa no Gantt** — o menu de tarefa, com *Iniciar relação a partir daqui* no topo.
- **Em uma tarefa na tabela de tarefas** — o mesmo menu de tarefa, sem esse item no topo. Vale para a tabela de tarefas à esquerda do Gantt e para a aba *Tabela*.
- **Em um cabeçalho de grupo na tabela de tarefas** — um pequeno menu para expandir e recolher grupos. Os cabeçalhos de grupo só aparecem quando você agrupa, por exemplo com o layout *Diagrama de recursos*.
- **Em espaço vazio** — no Gantt, ao lado ou abaixo das barras, e na tabela de tarefas, abaixo da última tarefa ou na linha cinza *Nova tarefa*. O menu tem *Nova tarefa*, *Adicionar marco* e *Colar*; no Gantt também *Redefinir zoom* e *Ajustar ao projeto*. Uma nova tarefa ou um novo marco vai para o fim da lista. No Gantt ele começa na data em que você clicou; na tabela de tarefas a célula do nome abre na hora para você digitar.

Na faixa de um cabeçalho de grupo no Gantt, o botão direito abre o menu de espaço vazio; o próprio cabeçalho de grupo só tem menu na tabela de tarefas. Um clique com o botão direito no cabeçalho da linha do tempo não faz nada. Os cabeçalhos das colunas da tabela de tarefas têm menu próprio, descrito em [Ajustar colunas da tabela](docs://howto-tabelkolommen-aanpassen).

**A quais tarefas um item se aplica?** Você clica em uma tarefa, mas a seleção define o escopo. Se a tarefa em que você clica faz parte da seleção, o item se aplica à seleção inteira. Se não fizer parte, aplica-se somente a essa tarefa. Com um clique com o botão direito em uma barra no Gantt ou em uma linha na tabela de tarefas, essa tarefa substitui a seleção se ela não fazia parte dela. Todo item que altera algo é uma etapa de *Desfazer*, também para uma seleção inteira.

## O menu de tarefa

Os itens estão nesta ordem. Uma linha entre grupos é um separador no menu.

**Iniciar relação a partir daqui** — só no Gantt, em uma barra. Ativa o modo de relação com esta tarefa selecionada; depois você arrasta até a sucessora. Veja [Adicionar relações](docs://howto-relaties-leggen).

**Remover a interrupção** e **Remover todas as interrupções** — só no Gantt, em uma barra com interrupções. *Remover a interrupção* só aparece se você clicar em uma pausa ou na parte seguinte a ela e a interrupção for editável; remove essa pausa apenas. *Remover todas as interrupções* remove todas, inclusive as interrupções de um arquivo de origem que você não pode editar. Veja [Dividir uma tarefa](docs://howto-taak-splitsen).

**Editar...** — abre a janela *Editar tarefa* para esta tarefa. Veja [Janela de tarefa e painel de propriedades](docs://ref-taak-eigenschappen).

**Inserir acima** e **Inserir abaixo** — insere uma nova tarefa acima da tarefa do topo ou abaixo da tarefa de baixo do escopo, no mesmo nível. Só funciona na visão de árvore pura, sem filtro, agrupamento ou ordenação; caso contrário o aplicativo recusa com uma mensagem. Veja [Adicionar tarefas e marcos](docs://howto-taken-en-mijlpalen-toevoegen).

**Adicionar subtarefa** — adiciona uma nova tarefa como subtarefa da tarefa em que você clicou, depois das subtarefas dela. Vale só para essa tarefa, não para a seleção inteira.

**Adicionar marco** — adiciona um marco como subtarefa da tarefa em que você clicou. Vale só para essa tarefa.

**Adicionar relação** — faz o mesmo que *Iniciar relação a partir daqui*: ativa o modo de relação com esta tarefa selecionada. Na tabela de tarefas o item fica desativado se o Gantt não estiver visível, com a dica *Disponível apenas quando o gráfico de Gantt está visível*.

**Atribuir predecessoras…** e **Atribuir sucessoras…** — selecionam esta tarefa e abrem o bloco *Dependências* no painel *Propriedades*, com um campo de pesquisa e a direção já escolhida. Ali você escolhe as outras tarefas, o tipo e a latência. Também funciona sem o Gantt visível. Veja [Criar relações](docs://howto-relaties-leggen).

**Aumentar recuo** e **Diminuir recuo** — movem as tarefas do escopo um nível mais fundo ou um nível mais acima na EAP. Esses dois só existem na visão de árvore pura. Veja [Ajustar a estrutura](docs://howto-structuur-aanpassen).

**Alternar marco** — transforma a tarefa em marco, ou de volta. O novo estado segue a tarefa em que você clicou e vale para o escopo inteiro: se ela for uma tarefa, todas as tarefas do escopo viram marcos. Uma tarefa de resumo e uma tarefa com atribuições não viram marco; o resto do escopo vira, e você recebe uma mensagem por motivo.

**Modo de agendamento ▸** — um submenu com *Agendar manualmente* e *Agendar automaticamente*, para o escopo inteiro. O estado atual da tarefa em que você clicou tem uma marca de seleção. Uma tarefa agendada manualmente mantém o início e o término atuais; uma tarefa de resumo e uma tarefa de intervalo (hammock) não viram manuais, o resto do escopo vira, e você recebe uma mensagem por motivo. Uma etapa de *Desfazer*. Veja [Agendar uma tarefa manualmente](docs://howto-handmatig-plannen).

**Atribuir calendário ▸** — um submenu com *Calendário do projeto* (a tarefa então não tem calendário próprio) e, abaixo, os calendários disponíveis. A escolha atual tem uma marca de seleção. Uma tarefa que já está nesse calendário não conta e não gera etapa extra de *Desfazer*. Veja [Criar e atribuir um calendário](docs://howto-kalender-maken-en-toewijzen).

**Progresso ▸** — um submenu com 0%, 25%, 50%, 75% e 100%. O valor atual tem uma marca de seleção. Uma tarefa de resumo não tem progresso próprio: se houver uma no escopo, as tarefas folhas recebem o percentual. Sem uma data de status, o aplicativo define como hoje, com uma mensagem. Uma tarefa planejada para começar só depois da data de status e que ainda não tem início real primeiro leva a uma pergunta sobre o início real; se você cancelar, nada muda. Veja [Atualizar o progresso](docs://howto-voortgang-bijwerken).

**Prioridade ▸** — um submenu com *Baixa* (100), *Normal* (500) e *Alta* (900), a prioridade de nivelamento da tarefa. O valor atual tem uma marca de seleção. Veja [Resolver sobrealocação](docs://howto-overbezetting-oplossen).

**Rastrear caminho** — mostra as predecessoras e as sucessoras desta tarefa. Se o rastreamento já estiver ativo, o item se chama *Parar rastreamento*. Veja [Rastrear um caminho](docs://howto-pad-traceren).

**Recolher**, **Expandir** e **Salvar ramo como modelo** — só para uma tarefa de resumo. *Recolher* e *Expandir* ficam sempre os dois, mesmo que a tarefa já esteja recolhida ou expandida, e valem para o escopo inteiro. *Salvar ramo como modelo* salva a tarefa com as subtarefas e as relações entre elas como modelo de EAP. Veja [Salvar e inserir modelos de EAP](docs://howto-wbs-sjablonen).

**Dissolve (keep chain)** — exclui as tarefas do escopo como *Excluir*, e liga cada predecessora término-início a cada sucessora, para que a cadeia permaneça intacta. Veja [Selecionar, excluir e desfazer tarefas](docs://howto-taken-selecteren-verwijderen).

**Excluir** — exclui as tarefas do escopo, com as subtarefas. Não há confirmação; você as recupera com Ctrl+Z, em uma etapa para o escopo inteiro. Veja [Selecionar, excluir e desfazer tarefas](docs://howto-taken-selecteren-verwijderen).

## O menu de um cabeçalho de grupo

Este menu só existe na tabela de tarefas, em um cabeçalho de grupo:

**Recolher grupo** ou **Expandir grupo** — recolhe ou expande só este grupo. O item mostra o que você pode fazer.

**Expandir tudo** e **Recolher tudo** — expandem ou recolhem todos os grupos de uma vez.

Você configura o agrupamento com um layout; veja [Criar e usar um layout](docs://howto-layouts-gebruiken).

## Veja também

- [Arrastar, mover a visão e ampliar no Gantt](docs://howto-gantt-bedienen): o que arrastar com os botões esquerdo e do meio do mouse faz.
- [A faixa de opções, aba por aba](docs://ref-lint): os botões que têm as mesmas ações.
- [Atalhos de teclado](docs://ref-sneltoetsen): as teclas que acompanham esses itens.
