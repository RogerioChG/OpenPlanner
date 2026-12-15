# Por que uma tarefa é deslocada

Você altera a duração da alvenaria e pressiona F5. O planejamento é recalculado imediatamente, e o canto inferior direito mostra *4 tarefas deslocadas*, com *Término do projeto 3 dias úteis mais tarde* logo abaixo. Este artigo explica o que essa mensagem conta, como a lista *Tarefas deslocadas* estabelece o motivo de cada tarefa e o que *Desfazer* restaura.

## O conceito

Uma tarefa foi **deslocada** quando o término dela após o cálculo difere do término anterior. O aplicativo conta apenas tarefas comuns e marcos. Uma tarefa de resumo não conta, porque as datas dela decorrem das tarefas abaixo.

O **motivo** indica o que determina o término agora. Ele vem do próprio cálculo: o aplicativo registra, por tarefa, o que fixou as datas dela. Se o motivo não for certo, a lista mostra *Motivo não identificado*. Não apresentamos uma suposição como fato.

## Como o aplicativo calcula

F5 e o botão *Calcular* recalculam imediatamente. Em seguida você vê a mensagem, com os botões *Por quê?* e *Desfazer*. Se nada foi deslocado, nenhuma mensagem aparece. Com *Calcular automaticamente* ativado também não há mensagem, porque o aplicativo então recalcula após cada edição.

*Por quê?* abre o painel *Tarefas deslocadas* na coluna da direita. O painel também fica em *Exibição* → *Painéis*, então você ainda pode ler a lista depois que a mensagem sumir. Clicar em uma linha mostra a tarefa no Gantt.

A lista usa estes motivos:

- *Predecessora*: uma relação determina o início. Você vê o nome da predecessora. Se várias predecessoras determinam o início em conjunto, é mostrado o número.
- *Calendário*: o início permaneceu o mesmo ou foi deslocado por causa do calendário, e o calendário da tarefa mudou desde o cálculo anterior.
- *Data fixa*: uma restrição determina a data (veja [Definir uma restrição ou prazo](docs://howto-constraint-deadline-zetten)).
- *Data de status*: a tarefa não pode ser executada antes da data de status.
- *Recurso*: um atraso de nivelamento determina o início, ou a duração mudou por meio de outra atribuição.
- *Duração própria alterada*: o início permaneceu o mesmo e a duração mudou.
- *Data de início própria* e *Início do projeto*: nenhuma predecessora determina a tarefa.
- *Progresso*: as datas reais ou a duração restante determinam o término.

Para *Calendário* e *Duração própria alterada*, o aplicativo compara com o estado do cálculo anterior. Esse estado vem da lista de edições. Se ela não contiver nada, por exemplo depois de abrir um arquivo, o motivo não pode ser identificado.

## Exemplo

A tarefa A leva 5 dias úteis, e a tarefa B segue com uma relação término-início. B termina na sexta-feira, 19 de junho. Você aumenta A em 3 dias úteis e pressiona F5. A mensagem conta B como deslocada. A lista mostra para B: *Término 19-06-2026 → 24-06-2026* e *Predecessora: A*.

## Consequências e equívocos

- *Desfazer* na mensagem restaura as datas de antes do cálculo, em um único passo. Sua edição permanece, e o planejamento volta a ser considerado desatualizado. O botão desaparece assim que você alterar qualquer outra coisa no planejamento.
- Ctrl+Z após F5 funciona de outra forma: desfaz sua última edição, junto com o cálculo feito depois dela.
- A lista é um instantâneo do último cálculo. Edições posteriores não a alteram.
- Com o nivelamento você vê a prévia antes, por isso esta mensagem não é necessária ali (veja [Resolver sobrealocação](docs://howto-overbezetting-oplossen)).
- O motivo indica o que determina a data agora. Nem sempre é a primeira causa: em uma cadeia, cada tarefa indica a sua própria predecessora. Clique na lista para seguir a cadeia.
