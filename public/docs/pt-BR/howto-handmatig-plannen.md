# Agendando uma tarefa manualmente

Objetivo: fixar uma tarefa em um ponto no tempo, para que relações, restrições e o calendário não a movam mais, e depois deixá-la ser agendada automaticamente novamente.

## Quando você precisa disso

O fornecedor das esquadrias prometeu uma semana fixa de entrega, ou o cliente quer uma reunião em um dia combinado. Essa tarefa precisa permanecer no lugar, mesmo quando o trabalho anterior atrasa. Uma tarefa **agendada manualmente** mantém seu início e seu término. As tarefas que aguardam por ela continuam sendo calculadas a partir das suas datas.

## Passos

1. Selecione a tarefa, ou várias tarefas de uma vez.
2. Defina-as como manuais por uma das rotas abaixo.
3. A tarefa mantém o início e o término que tinha naquele momento. Pressione **Calcular** (F5): a tarefa permanece onde está, mesmo quando uma predecessora agora termina mais tarde.

As rotas para *Manual*:

- Na faixa de opções: *Planejamento › Modo de agendamento › Manual*.
- Clique com o botão direito em uma tarefa na tabela de tarefas, no Gantt ou na tabela e escolha *Modo de agendamento › Agendar manualmente*. Isso se aplica ao mesmo escopo dos outros itens desse menu.
- Marque *Agendada manualmente* no painel *Propriedades* (uma tarefa).
- Ative a coluna *Agendada manualmente*, em *Planejamento*, na tabela. Uma célula vazia significa automático, também quando você cola.

Para voltar ao automático: escolha *Planejamento › Modo de agendamento › Automático*, ou *Modo de agendamento › Agendar automaticamente* no menu de contexto, ou desmarque a caixa. Depois de **Calcular**, a tarefa volta a seguir suas relações, restrições e seu calendário. O início dela permanece como ponto de partida, e a duração define o término.

Trocar a seleção conta como uma única etapa: *Desfazer* (Ctrl+Z) reverte todas as tarefas de uma vez.

No Gantt, uma tarefa agendada manualmente fica entre dois colchetes na cor do texto, na tela e na impressão. Em um marco, os colchetes envolvem o losango. Quando marcos do mesmo dia compartilham um losango, esse losango recebe colchetes assim que pelo menos um deles estiver agendado manualmente.

Exemplo: *Deliver window frames* segue *Shell construction* na segunda-feira, 8 de junho. Você a define como manual. Se *Shell construction* atrasar três dias úteis, *Deliver window frames* permanece em 8 de junho após **Calcular**. *Install window frames*, que aguarda a entrega, ainda começa depois de 8 de junho.

## Armadilhas e o que o aplicativo faz

**Uma tarefa de resumo ou hammock.** Elas seguem outras tarefas e não podem ser agendadas manualmente. Em *Propriedades*, a caixa de seleção fica desativada, com o motivo abaixo dela; na tabela, a célula fica somente leitura. Se uma delas estiver na sua seleção, o aplicativo ainda assim muda as outras tarefas e informa, por exemplo, *“Finishing” é uma tarefa de resumo e não pode ser agendada manualmente.* Defina as tarefas abaixo da fase como manuais. Uma tarefa de resumo que já estava agendada manualmente (de uma importação) pode ser definida como automática.

**Uma tarefa manual vira fase ou hammock.** Quando uma tarefa agendada manualmente recebe sua primeira subtarefa, ao adicioná-la ou aumentar recuo, o aplicativo a define como automática no mesmo passo: uma fase segue suas subtarefas. O aplicativo informa isso. Transformá-la em um hammock também desliga o agendamento manual. *Desfazer* restaura as duas coisas.

**Uma tarefa manual fica atrás da sua predecessora.** O aplicativo não a move, nem quando a predecessora agora termina depois de ela começar. Confira as datas após **Calcular**, ou defina a tarefa de volta como automática.

**Restrições não contam.** Uma restrição em uma tarefa agendada manualmente é mantida, mas só volta a valer quando você define a tarefa como automática.

**Exportação.** O arquivo de projeto (.opn) mantém a marcação. Um formato que não a conhece grava uma tarefa manual como uma tarefa comum, com as datas calculadas, e depois da exportação o aplicativo informa que os dados foram perdidos. Veja [Exportação](docs://howto-exporteren).

## Veja também

- [Adicionar relações](docs://howto-relaties-leggen): quais tarefas aguardam esta tarefa.
- [Definir uma restrição ou prazo](docs://howto-constraint-deadline-zetten): outra forma de fixar uma data, que participa do cálculo.
- [Menus do botão direito](docs://ref-contextmenus): qual é o escopo de um clique com o botão direito.
