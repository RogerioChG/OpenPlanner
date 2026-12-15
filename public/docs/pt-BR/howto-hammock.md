# Criando um hammock

Objetivo: criar uma tarefa que não conhece a própria duração, mas que vai do início de uma tarefa até o término de outra, como a montagem do canteiro, a supervisão ou o aluguel de um contêiner de canteiro.

## Quando você precisa disto

O contêiner de canteiro fica no lugar enquanto a obra durar, desde a primeira fundação até a entrega. Se você der a essa tarefa uma duração fixa de 13 dias úteis, ela não acompanha quando a alvenaria atrasa, e o planejamento deixa de estar correto. Um **hammock** (também chamado *level of effort*) acompanha a tarefa à qual você o prende: o início vem de uma relação de início, o término vem de uma relação de término, e a duração é a diferença entre os dois.

## Passos

1. Crie a tarefa, por exemplo *Site cabin*, ou selecione uma tarefa existente. Um marco e uma tarefa de resumo (fase) não podem ser um hammock; no painel *Propriedades* e em *Editar tarefa* a caixa de seleção não aparece para essa tarefa, e na coluna da tabela ela não pode ser alterada.
2. Marque *Hammock (duração derivada)* no painel *Propriedades*, em *Editar tarefa* (clique com o botão direito na tarefa, *Editar...*) ou na coluna da tabela *Hammock (duração derivada)* em *Planejamento*. O campo *Duração* então não pode mais ser editado.
3. Adicione uma relação da tarefa com a qual o hammock começa até o hammock, do tipo **SS** (o hammock começa junto com essa tarefa) ou **FS** (o hammock começa depois dessa tarefa). Para isso, selecione o hammock, clique em *Adicionar relação* em *Dependências*, deixe a direção em *Predecessora*, escolha a tarefa e escolha o tipo. Os passos estão em [Adicionando relações](docs://howto-relaties-leggen).
4. Adicione uma relação da tarefa com a qual o hammock termina até o hammock, do tipo **FF** (o hammock termina junto com essa tarefa) ou **SF**.
5. Veja no painel *Propriedades*, em *Hammock (duração derivada)*: ali você vê *Driver de início* com a tarefa e o tipo, e *Driver de término* com a tarefa e o tipo. Um driver é a tarefa de onde o hammock tira seu início ou seu término.
6. Pressione **Calcular** (F5), por exemplo por *Página Inicial › Agendamento › Calcular*. O hammock agora vai do início do driver de início até o término do driver de término, e *Duração* mostra a duração derivada.

No Gantt, um hammock é uma barra fina verde-azulada com um gancho em cada extremidade. O nome aparece depois da barra. Clique nela para selecionar a tarefa. Perto da borda direita, o nome se desloca para a esquerda para continuar legível.

Exemplo: *Site cabin* recebe SS de *Groundwork* (segunda-feira, 7 de junho de 2027) e FF de *Roofing* (concluída na quarta-feira, 23 de junho). Depois de **Calcular**, o hammock vai de segunda-feira, 7, até quarta-feira, 23 de junho: 13 dias úteis. Se a alvenaria atrasar 2 dias úteis, o término de *Roofing* passa para sexta-feira, 25 de junho, e o hammock cresce junto para 15 dias úteis.

## O que o aplicativo faz com um hammock

- O hammock nunca é crítico e não tem folga. Ele também não restringe as tarefas de onde tira início e término: elas não recebem datas mais tardias por causa do hammock.
- Uma latência conta. Com SS e latência `1d`, o hammock começa um dia útil depois do driver de início; com FF e latência `2d`, termina dois dias úteis depois do driver de término.

## Armadilhas e o que o aplicativo faz

**Sem driver de término.** Se o hammock não tiver uma relação FF ou SF, o aplicativo não consegue derivar o término. O painel *Propriedades* mostra *Sem driver de término (FF/SF) — o intervalo volta a ter comprimento zero.* e o painel *Avisos* mostra *Hammock sem driver de término (sem predecessora FF/SF): a duração volta a zero*. O hammock então começa e termina no mesmo dia. Adicione uma relação FF ou SF.

**Um hammock que termina depois da última tarefa.** Se o hammock continuar até depois da última tarefa, por exemplo com FF e latência de 2 dias úteis, a data de término do projeto se desloca junto. As tarefas que você realmente executa então recebem folga; nenhuma delas é mais crítica.

**Tarefas que esperam por um hammock.** Se você adicionar uma relação do hammock para outra tarefa, essa tarefa só começa depois do término do hammock. Toda a cadeia antes do hammock, inclusive as tarefas de onde ele tira início e término, então recebe folga e deixa de ser crítica, porque o hammock não devolve pressão. Por isso, não deixe tarefas esperarem por um hammock; prenda essas tarefas ao driver de término do hammock.

**Digitar uma duração.** O campo *Duração* de um hammock é derivado e não pode ser editado. Uma duração digitada antes de marcar a caixa não conta mais.

## Veja também

- [Adicionando relações](docs://howto-relaties-leggen): os passos para adicionar uma relação do tipo SS ou FF.
- [Opções de cálculo e convenções](docs://ref-rekenopties-en-conventies): o que significa crítico e como a folga funciona.
- [De Vaart Apartment Complex](examples://showcase-appartementencomplex.ifc): contém o hammock *Structural works tower A (LOE)*.
