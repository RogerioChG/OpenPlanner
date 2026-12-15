# Gerenciando recursos

Objetivo: criar, editar e excluir recursos (pessoas, máquinas e materiais) no seu projeto, para que você possa atribuí-los a tarefas.

## Quando você precisa disso

Antes de colocar um pedreiro ou um guindaste em uma tarefa, essa pessoa ou máquina precisa existir como recurso. O recurso registra quanto dele existe e em quais dias trabalha. Com isso, o aplicativo calcula se você pede demais dele em um dia. Você edita um recurso quando a equipe muda, por exemplo quando um segundo pedreiro entra.

Dois termos. **Unidades máx.** é a capacidade por dia útil: 1 é uma pessoa ou máquina, 2 são duas delas. Uma **atribuição** é um recurso em uma tarefa (veja [Atribuindo recursos com uma curva](docs://howto-resource-toewijzen)).

## Passos

### Criando um recurso

1. Escolha *Recursos › Gerenciar › Novo recurso*. O painel de recursos ocupa a área de trabalho e uma linha vazia aparece no fim da tabela. Você também pode abrir o painel com *Recursos › Gerenciar › Recursos* e depois escolher *Novo recurso no projeto*.
2. Digite o nome, por exemplo *Bricklayer*.
3. Escolha o *Tipo*: *Mão de obra* (o padrão), *Equipamento*, *Material*, *Subempreiteiro*, *Equipe* ou *Custo*. Um recurso de custo só carrega um valor fixo por atribuição; veja [Atribuindo um valor fixo](docs://howto-vast-bedrag-toekennen).
4. Preencha os demais campos, se necessário. Tudo tem um padrão: *Unidades máx* é 1 e *Calendário* é *Calendário do projeto*. *Taxa/hora* está vazio. Você só pode preencher *Unidade* para o tipo *Material*, por exemplo m³.
5. Pressione Enter ou clique fora da linha. O recurso aparece na tabela. Com Enter, uma linha vazia abre logo abaixo para o próximo. Pressione Esc quando terminar.

A linha só se torna um recurso quando tem um nome. Com Esc, ou clicando fora sem um nome, o aplicativo não cria nada. A ordem em que você preenche as informações não importa: você pode escolher primeiro o tipo e depois digitar o nome.

### Editando um recurso

Edite os campos na linha. O aplicativo salva o nome, a taxa e a unidade quando você sai do campo, e os demais campos imediatamente.

- *Unidades máx* só é aceito pelo aplicativo se o valor for maior que 0. Com 0 ou menos, o campo recebe uma borda vermelha e volta ao valor anterior.
- *Calendário* define em quais dias o recurso trabalha. Escolha *Calendário do projeto* ou um calendário próprio. Com *+ Calendário de recurso* você cria um novo, e o lápis (*Editar…*) abre o calendário escolhido. Se uma tarefa trabalha em um dia em que o recurso está de folga segundo o calendário dele, esse dia conta como sobrealocado. Como criar um calendário de recurso está descrito em [Configurando um calendário de recurso](docs://howto-resourcekalender-instellen).
- *Taxa/hora* e *Total*: *Total* são as horas carregadas desse recurso multiplicadas pela taxa. Um gesseiro carregado por 32 horas com taxa de 50 por hora chega a 1.600,00. No fim da tabela está a soma de todos os recursos.
- *Equipe* agrupa um recurso sob um recurso do tipo *Equipe*. É apenas um agrupamento: o aplicativo não soma a capacidade nem a carga dos membros na equipe.
- A amostra colorida à esquerda é a cor do recurso. Serve apenas para exibição e não tem efeito no planejamento.

### Capacidade que muda com o tempo

Seu segundo pedreiro só chega no dia 19 de julho? Clique na seta ao lado de *Unidades máx*. Em *Capacidade escalonada no tempo*, escolha *Adicionar etapa*. Cada etapa tem uma data (*A partir de*) e um número (*Unidades máx*). A partir dessa data, vale esse número. Sem etapas, vale sempre o valor fixo.

Uma nova etapa começa com a data de hoje e 1 unidade. Altere as duas coisas, porque senão uma capacidade de 1 vale a partir de hoje.

### Excluindo um recurso

1. Clique na lixeira na linha.
2. Se o recurso tiver atribuições, o aplicativo pede confirmação, por exemplo *'Bricklayer' tem 4 atribuição(ões) — excluir?* Clique no visto para excluir ou no X para cancelar. Sem atribuições, o recurso desaparece na hora.

As atribuições do recurso são removidas junto com ele. Se uma tarefa tiver um tipo de tarefa diferente de *Duração e unidades fixas*, o aplicativo divide o trabalho do recurso removido entre os recursos restantes. Conforme o tipo de tarefa, isso altera as unidades deles ou a duração da tarefa. Se a duração mudar, o planejamento fica desatualizado.

Você pode desfazer a criação, a edição e a exclusão com *Desfazer* (Ctrl+Z).

### A pequena visão geral na coluna lateral

*Recursos › Gerenciar › Painel de recursos lateral* coloca uma visão compacta na coluna da direita, ao lado de *Propriedades*. Ali você vê o nome e a cor de cada recurso e um sinal de aviso (*Superalocado*) ao lado de um recurso sobrealocado. Ali você só pode alterar *Unidades máx*. Se você selecionar uma ou mais tarefas, a visão mostra apenas os recursos dessas tarefas.

## Armadilhas e o que o aplicativo faz então

**Só os tipos *Material* e *Custo* fazem diferença no cálculo.** Mão de obra, Equipamento, Subempreiteiro e Equipe são tratados da mesma forma. Custo não conta em lugar nenhum: nem para a duração, a carga, o histograma ou o nivelamento. Material não conta para a duração de uma tarefa e não é nivelado. No histograma, a linha *Todos os recursos* também não conta material.

**Sem nome, sem recurso.** Uma linha vazia desaparece sem deixar rastro.

**Uma nova etapa na capacidade.** Se você esquecer de alterar a data e o número, a capacidade fica em 1 a partir de hoje.

**Remover um recurso que você ainda precisa.** Se você o remover por engano, pressione Ctrl+Z imediatamente. As atribuições também voltam.

## Veja também

- [Atribuindo recursos com uma curva](docs://howto-resource-toewijzen): colocar um recurso em uma tarefa.
- [Configurando um calendário de recurso](docs://howto-resourcekalender-instellen): definir os dias de trabalho de um recurso.
- [Resolvendo a sobrealocação](docs://howto-overbezetting-oplossen): o que fazer quando um recurso tem trabalho demais em um dia.
- [Painel de recursos](docs://ref-resourcepaneel): todos os campos e botões do painel de recursos.
