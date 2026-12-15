# Definir uma restrição ou um prazo

Objetivo: registrar um acordo de data em uma tarefa, para que o planejamento o leve em conta ou mostre que você não está cumprindo-o.

## Quando você precisa disso

Os tijolos só são entregues em 21 de junho, por isso a alvenaria não pode começar antes: uma **restrição** *Não iniciar antes de*. A cobertura precisa estar fechada antes das férias coletivas da obra, e você quer ser avisado se isso não der certo: um **prazo**. A concretagem está fixada em um dia porque a usina de concreto garantiu essa data: *Deve iniciar em*. O que cada tipo faz no cálculo está em [Diálogo de tarefa e painel de propriedades](docs://ref-taak-eigenschappen).

## Passos

Você define uma restrição e um prazo no painel *Propriedades*.

1. Selecione a tarefa. Se não vir o painel *Propriedades*, ative-o em *Exibição › Painéis › Propriedades*.
2. Em *Restrição*, escolha o tipo, por exemplo *Não iniciar antes de (SNET)*.
3. Com todos os tipos, exceto *O mais cedo possível (ASAP)* e *O mais tarde possível (ALAP)*, aparece o campo *Data da restrição*. Digite a data nas três caixas de dia, mês e ano, por exemplo 21, 06 e 2027, e pressione Enter. O aplicativo passa sozinho para a próxima caixa assim que uma caixa estiver cheia. Depois que você escolhe o tipo, já aparece uma data: a da restrição anterior ou, se não houver, o início planejado original da tarefa. Ela pode ser diferente do início que o painel mostra, por isso digite sempre você mesmo a data que quer.
4. Se quiser fixar a tarefa na data, mesmo antes das predecessoras, escolha *Deve iniciar em (MSO)* ou *Deve terminar em (MFO)* e marque *Obrigatório (fixação de data)*. Isso é uma fixação rígida; use-a apenas para uma data que realmente esteja fixada.
5. Se também quiser um segundo limite, por exemplo uma tarefa que não pode iniciar antes de 14 de junho e precisa terminar até 17 de junho, escolha um tipo em *Restrição secundária* e preencha a *Data secundária*. Esse campo aparece com toda restrição que tenha data, exceto com uma fixação rígida. Com MSO e MFO, não é permitida uma restrição secundária: o aplicativo a marca em vermelho.
6. Para um prazo, preencha o campo *Prazo*, da mesma forma que a data da restrição. O prazo é independente da restrição: você pode definir as duas na mesma tarefa.
7. Pressione **Calcular** (F5), por exemplo por *Página Inicial › Agendamento › Calcular*. Até lá, a barra de status mostra *Desatualizado — recalcule (F5)*.

Os campos também estão na janela *Editar tarefa*, que você abre clicando com o botão direito na tarefa e escolhendo *Editar...*; você confirma com *Salvar*.

Na tabela, você trabalha com colunas. Clique no **+** no cabeçalho da tabela e, em *Restrições*, escolha as colunas *Tipo de restrição*, *Data da restrição* e *Prazo* (há também *Restrição rígida*, *Tipo da restrição secundária* e *Data da restrição secundária*). Clique em uma célula e pressione Enter, ou comece a digitar. Você escolhe o tipo em uma lista, que também abre com um duplo clique na célula; digite a data com traços, por exemplo 21-06-2027. *Restrição rígida* só pode ser alterada para MSO e MFO.

Se a tarefa tiver uma predecessora, há um atalho para *Não iniciar antes de*: basta digitar uma nova data de início no campo *Início* (no painel *Propriedades*, em *Editar tarefa* ou na tabela), ou mover a barra no Gantt. O aplicativo então a transforma sozinho em uma restrição *Não iniciar antes de (SNET)* e avisa você.

## Verificar o resultado

- No Gantt há um pequeno losango acima da barra, do lado do início para uma restrição de início e do lado do término para uma restrição de término: azul para SNET e FNET, violeta para SNLT, FNLT, MSO e MFO, vermelho se a restrição estiver violada. Uma fixação rígida tem um pino. Um prazo é uma seta para baixo na data do prazo: verde enquanto a tarefa for concluída no prazo, vermelha se estiver atrasada.
- Uma restrição violada ou um prazo perdido aparece no painel *Avisos* (*Planejamento › Agendamento › Painel de avisos*) e na barra de status. A *Folga total* da tarefa e das tarefas que a antecedem fica então negativa.
- Com um limite superior (*Não iniciar depois de*, *Não terminar depois de*) ou um prazo, a ausência de aviso significa que o planejamento cumpre a data.

## Remover uma restrição ou um prazo

Em *Restrição*, escolha de novo *O mais cedo possível (ASAP)*. Isso também remove a restrição secundária. Para remover um prazo, apague as três caixas e pressione Enter. Depois, pressione **Calcular**.

## Armadilhas e o que o aplicativo faz

**Uma restrição em uma fase.** Uma restrição ou um prazo em uma fase (tarefa de resumo) não tem efeito. Coloque-o na própria tarefa.

**Uma tarefa que já começou.** Se a tarefa tiver um início real ou progresso, ela mantém o início real. Uma *Não iniciar antes de* com data posterior não a move.

**Digitar uma data de início junto com outra restrição.** Se a tarefa tiver uma predecessora e já tiver outra restrição, por exemplo *O mais tarde possível (ALAP)*, o aplicativo não aplica a data de início digitada. Uma mensagem nomeia a restrição; altere-a se quiser mover o início.

**Uma data no final de semana.** Uma data em sábado, domingo ou dia não útil é tratada como dia útil: um limite inferior (*Não iniciar antes de*, *Não terminar antes de*) como o próximo dia útil, um limite superior (*Não iniciar depois de*, *Não terminar depois de*) como o dia útil anterior.

**Uma restrição secundária não permitida.** O aplicativo marca em vermelho uma combinação inválida, com o motivo, por exemplo *As restrições primária e secundária não podem limitar o mesmo lado.* Uma restrição secundária não é permitida com ASAP, ALAP, MSO, MFO e uma fixação rígida.

**Uma fixação rígida.** Na primeira vez que você a ativa, o aplicativo avisa que uma fixação rígida substitui as relações. A tarefa fica então na data, mesmo antes das predecessoras; essas predecessoras ficam com folga negativa.

**Nada muda depois de definir.** As restrições só funcionam depois de **Calcular**. Se um limite superior (*Não iniciar depois de*, *Não terminar depois de*) não tiver efeito sobre as barras, isso é normal: um limite superior não move nada; ele torna a folga negativa se a data não for cumprida.

## Veja também

- [Diálogo de tarefa e painel de propriedades](docs://ref-taak-eigenschappen): o que cada tipo faz e a explicação de fixação rígida, folga negativa e prazo.
- [Opções de cálculo e convenções](docs://ref-rekenopties-en-conventies): o que a folga negativa faz com o caminho crítico.
- [Adicionar relações](docs://howto-relaties-leggen): as relações ao lado das quais uma restrição fica.
- [Notificações e avisos](docs://ref-meldingen): os avisos para uma restrição violada ou um prazo perdido.
- [Refurbishment & Extension of a Family Home](examples://showcase-verbouwing-eengezinswoning.ifc): uma restrição de licença *Não iniciar antes de* em *Demolish existing extension* (14 de maio de 2027) e um prazo cumprido com bastante folga.
- [6 New Terraced Houses, De Akkers](examples://showcase-rijwoningen-de-akkers.ifc): um prazo propositalmente apertado em *Contractual project handover* (15 de julho de 2027): depois de calcular, o término fica em 17 de agosto e muitas tarefas têm folga negativa.
