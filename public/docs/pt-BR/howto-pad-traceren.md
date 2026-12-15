# Rastrear um caminho

Objetivo: tornar visível a cadeia de tarefas antes ou depois de uma tarefa, para que você veja o que define a data dela e o que se desloca junto se ela atrasar.

## Quando você precisa disso

O telhado só começa daqui a três semanas e você quer saber qual tarefa define essa data. Ou o pedreiro atrasa uma semana e você quer ver quais tarefas depois dele se deslocam junto. Em um planejamento com dezenas de relações, não dá para ver isso apenas pelas linhas. Com o **rastreamento de caminho**, o aplicativo colore todas as **predecessoras** (tarefas que vêm antes da tarefa escolhida, diretamente ou por meio de outras tarefas) e as **sucessoras** (tarefas que vêm depois dela) e deixa o restante esmaecido.

## Passos

1. Selecione a tarefa cujo caminho você quer ver, na tabela de tarefas ou na sua barra no Gantt. Se você selecionar várias tarefas, o aplicativo rastreia a partir da tarefa que você selecionou primeiro.
2. Escolha *Planejamento › Rastreamento de caminho › Predecessoras* para tudo que vem antes da tarefa, ou *Planejamento › Rastreamento de caminho › Sucessoras* para tudo que vem depois dela. Os dois botões podem estar ativos ao mesmo tempo. Os mesmos dois botões estão na aba *Tabela*, no grupo *Rastreamento de caminho*.
3. Se você quiser as duas direções de uma vez, clique com o botão direito na tarefa, no Gantt ou na tabela de tarefas, e escolha *Rastrear caminho*.
4. Veja o resultado no Gantt e na tabela de tarefas. Como interpretá-lo está explicado abaixo.
5. Você para clicando de novo no botão ativo, clicando com o botão direito em uma tarefa e escolhendo *Parar rastreamento*, ou com Esc. Esc também limpa a seleção.

Se você selecionar outra tarefa durante o rastreamento, o caminho acompanha a nova seleção.

Se você quiser percorrer o caminho passo a passo, por exemplo de volta pelo caminho crítico, use as setas ao lado do título *Dependências* no painel *Propriedades*. A seta da esquerda vai para a predecessora da relação determinante, a da direita para a sucessora que a tarefa determina, e o caminho acompanha. Você também pode clicar no código EAP de uma predecessora ou sucessora para ir até essa tarefa. As próprias relações aparecem em duas listas separadas: as predecessoras e as sucessoras da tarefa selecionada, cada uma com seu próprio título (lado a lado em um painel largo, uma embaixo da outra em um painel estreito).

## Como ler o resultado

- As predecessoras são douradas e as sucessoras roxas. No Gantt as barras mudam de cor; na tabela de tarefas aparece uma faixa à esquerda da linha: contínua para predecessoras, tracejada para sucessoras. A tarefa escolhida tem um contorno.
- Uma cor mais escura, na tabela de tarefas uma faixa mais grossa com texto em negrito, marca a cadeia de relações determinantes: as relações que realmente definem as datas. O que isso significa está explicado em [Colunas da tabela](docs://ref-tabelkolommen).
- Todas as tarefas fora do caminho ficam esmaecidas. As linhas de relação que não pertencem ao caminho ficam mais claras e pontilhadas.

## Armadilhas e o que o aplicativo faz

**Nenhuma tarefa selecionada.** Sem tarefa selecionada não há o que rastrear: o botão fica ativo, mas nada muda na tela. Selecione primeiro uma tarefa.

**Nenhum destaque na cadeia determinante.** O destaque vem do último cálculo. Se o planejamento ainda não foi calculado, o cálculo dá erro ou **Datas como registradas** está ativo, as informações sobre a relação determinante não estão disponíveis. O aplicativo então colore todas as predecessoras e sucessoras com a mesma intensidade; isso não mostra quais relações são determinantes. O painel da tarefa mostra um ponto de interrogação com uma explicação ao lado de cada relação. Pressione **Calcular** (F5), por exemplo em *Página Inicial › Agendamento › Calcular*, e olhe o caminho de novo. Isso sai de **Datas como registradas** e pode alterar as datas. Depois de uma alteração, o destaque continua com o cálculo anterior enquanto a barra de status mostrar *Desatualizado — recalcule (F5)*.

**Uma relação em uma fase.** O rastreamento segue as relações como você as definiu. Uma relação de ou para uma fase (tarefa de resumo) liga a própria fase. Para o cálculo ela vale para todas as tarefas daquela fase, mas o caminho não continua para as tarefas dentro dela. Se você rastrear uma tarefa dentro de uma fase que está ligada a outra tarefa por uma relação na própria fase, você não verá essa relação. Nesse caso, selecione a própria fase.

**Apenas a direção escolhida.** Se apenas *Predecessoras* estiver ativo, você não vê o que vem depois da tarefa, e vice-versa.

## Veja também

- [Colunas da tabela](docs://ref-tabelkolommen): por que uma relação determinante define a data e como o aplicativo calcula a data de início de uma tarefa.
- [Opções de cálculo e convenções](docs://ref-rekenopties-en-conventies): qual cadeia define o término do projeto.
- [Adicionar relações](docs://howto-relaties-leggen): como adicionar uma relação se você sentir falta de uma ligação no caminho.
