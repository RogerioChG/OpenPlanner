# Adicionar tarefas e marcos

Objetivo: colocar uma nova tarefa ou um novo marco no seu planejamento, no lugar onde ele pertence.

## Quando você precisa disto

Você está montando um planejamento, um trabalho está sendo acrescentado ou você quer registrar um momento, como uma entrega ou uma inspeção.

Uma **tarefa** é um trabalho que leva tempo. Uma nova tarefa dura 5 dias úteis por padrão (o padrão do projeto também pode ser em horas). Um **marco** é um momento sem duração: 0 dias. Uma tarefa com subtarefas chama-se **tarefa de resumo**; na construção, costuma ser uma fase. A duração e as datas dela decorrem das subtarefas assim que você usa **Calcular** (F5).

## Passos

### Adicionar uma tarefa

1. Escolha *Página Inicial › Tarefas › Tarefa*. O mesmo botão está na aba *Tabela*.
2. O painel *Propriedades* abre e o campo *Nome* fica selecionado. Digite o nome e pressione Enter.

A nova tarefa se chama primeiro *Nova tarefa* e começa no início do projeto.

Se uma tarefa estiver selecionada, a nova tarefa vai logo abaixo dela, no mesmo nível. Se a tarefa selecionada for uma tarefa de resumo, a nova tarefa vai abaixo de toda essa fase, portanto depois das subtarefas dela. Se nada estiver selecionado, ela vai para o final da lista. A dica do botão informa qual dos dois casos acontecerá: *Nova tarefa logo abaixo da seleção* ou *Nova tarefa no final da lista*. Se você selecionar várias tarefas, é criada uma só nova tarefa, abaixo da mais baixa da seleção, como você a vê na tela.

### Rápido, uma após a outra, na tabela de tarefas

Abaixo da última tarefa na tabela de tarefas há sempre uma linha cinza *Nova tarefa*. Ela ainda não é uma tarefa: não está no Gantt nem no arquivo.

1. Clique em uma célula dessa linha, ou chegue até ela com a seta para baixo.
2. Digite o nome e pressione Enter. Agora ela é uma tarefa de verdade, no mesmo nível da tarefa acima. O cursor fica imediatamente na nova linha cinza abaixo.
3. Digite o próximo nome, e assim por diante.

Se você preencher apenas uma duração ou uma data na linha cinza, a tarefa se chama *Nova tarefa*. Se sair sem preencher nada, nada acontece: nenhuma tarefa e nenhum passo em *Desfazer*. Criar a tarefa e o primeiro valor formam juntos um único passo em *Desfazer*. A linha cinza só aparece quando a tabela de tarefas não está filtrada, agrupada ou classificada.

### Com o botão direito do mouse em espaço vazio

Clique com o botão direito em espaço vazio: na tabela de tarefas, abaixo da última tarefa, ou no Gantt, ao lado ou abaixo das barras. Escolha *Nova tarefa* ou *Adicionar marco*. A tarefa vai para o final da lista. No Gantt, ela começa na data onde você clicou. Na tabela de tarefas, a célula do nome abre logo para você digitar.

### Acima ou abaixo de uma tarefa específica

Clique com o botão direito na tarefa e escolha *Inserir acima* ou *Inserir abaixo*. O teclado também funciona: Insert adiciona acima da tarefa selecionada, Ctrl+I (⌘+I em um Mac) abaixo dela. Na tabela de tarefas, a célula do nome abre logo após Insert, pronta para digitar.

Com várias tarefas selecionadas, é criada uma nova tarefa: *Inserir acima* a coloca acima da tarefa selecionada mais alta, *Inserir abaixo* abaixo da mais baixa.

### Adicionar uma subtarefa

Clique com o botão direito na tarefa e escolha *Adicionar subtarefa*. A nova tarefa vai para o final das subtarefas dessa tarefa. Na tabela de tarefas ao lado do Gantt e na tabela, uma tarefa de resumo também tem um pequeno **+** depois do nome, que faz o mesmo.

### Adicionar um marco

1. Escolha *Página Inicial › Tarefas › Marco ▾* e depois *Marco*, *Marco de início*, *Marco de término* ou *Ponto de inspeção (obrigatório)*.
2. Digite o nome e pressione Enter. A colocação segue a mesma regra de *Tarefa*.

As quatro opções diferem assim:

- Um *Marco* comum tem o tipo *Automático*: o aplicativo deduz pelos vínculos se ele pertence ao início ou ao fim do dia, como faz o MS Project. Com uma predecessora, ele fica onde essa predecessora termina. Escolha este quando não souber qual tipo usar.
- Um *Marco de início* fica no início do dia, um *Marco de término* no final do dia. No Gantt, o losango fica à esquerda ou à direita da coluna do dia, respectivamente. Isso também importa para a sucessora. Suponha que um marco caia na terça-feira, 29 de setembro de 2026, e uma tarefa o siga com uma relação término-início: depois de um marco de início, essa tarefa começa na mesma terça-feira; depois de um marco de término, na quarta-feira, 30 de setembro.
- Um *Ponto de inspeção (obrigatório)* é um marco de término com a categoria de trabalho *Inspeção* e a marcação *Obrigatório (contratual)*.

### Transformar uma tarefa existente em marco

Clique com o botão direito na tarefa e escolha *Alternar marco*, ou marque *Marco* no painel *Propriedades*. O item do menu vale para toda a seleção. A duração passa a ser 0.

Se você desligá-lo novamente, a tarefa continua sendo uma tarefa comum com duração 0: informe você mesmo uma duração.

### Outras formas

- Ctrl+M (⌘+M em um Mac) cria um marco comum (tipo *Automático*), usando a mesma rota de inserção da faixa de opções: abaixo da seleção na visualização em árvore, caso contrário no final. O novo marco fica selecionado e o painel *Propriedades* abre com o nome pronto para digitar.
- Marcos comuns criados pela faixa de opções, por Ctrl+M ou pelo menu do botão direito recebem a categoria de trabalho *Outro*. Ctrl+M e o menu do botão direito criam um marco do tipo *Automático*. Somente a escolha explícita de ponto de inspeção cria um marco obrigatório com a categoria de trabalho *Inspeção*.
- *Adicionar marco* no menu do botão direito de uma tarefa torna o marco uma subtarefa dessa tarefa, não uma tarefa irmã.

### Copiar uma tarefa ou um ramo inteiro

1. No Gantt, clique na barra da tarefa. Selecione mais tarefas com Ctrl+clique.
2. Pressione Ctrl+C (⌘+C em um Mac). O aplicativo copia a tarefa com todas as subtarefas, as relações entre as tarefas copiadas e as atribuições de recursos.
3. Se quiser, clique na barra da tarefa ao lado da qual a cópia deve ficar e pressione Ctrl+V (⌘+V).

A cópia tem o mesmo nome, as mesmas datas e o mesmo progresso. Ela entra como irmã da tarefa selecionada (com várias: a que você clicou primeiro), no final entre essas irmãs. Se nada estiver selecionado, ela vai para o final da lista. Depois, as tarefas copiadas ficam selecionadas, os códigos EAP (o número de cada tarefa na árvore, como 1.2; veja [Ajustando a estrutura](docs://howto-structuur-aanpassen)) são determinados novamente e o planejamento fica desatualizado.

A área de transferência é compartilhada por todo o aplicativo, então você também pode colar em outro documento. Isso também funciona a partir das colunas à esquerda do Gantt ou na *Tabela*: clique em uma célula da tarefa, pressione Ctrl+C, clique em uma célula no outro planejamento e pressione Ctrl+V. No mesmo planejamento, Ctrl+V nas colunas cola apenas os valores das células. O que não existe ali, como um calendário de tarefa, uma categoria de trabalho personalizada, um código de atividade ou um campo personalizado, o aplicativo limpa e informa.

### Depois

Uma nova tarefa ainda não altera as outras datas. A barra de status diz *Desatualizado — recalcule (F5)*. Pressione **Calcular** (F5), por exemplo por *Página Inicial › Agendamento › Calcular*.

## Armadilhas e o que o aplicativo faz

**Toda nova tarefa começa no início do projeto.** Sem relações, uma tarefa não espera por nada. Acrescente relações; veja [Adicionando relações](docs://howto-relaties-leggen).

**Filtragem, agrupamento ou classificação estão ativos.** A ordem que você vê então não é a ordem do planejamento. Com uma tarefa selecionada, *Tarefa* e *Marco ▾* adicionam a nova tarefa no final. Uma notificação vermelha diz então *A nova tarefa foi adicionada no final. Durante a filtragem, o agrupamento ou a classificação, o aplicativo não consegue colocá-la abaixo da sua seleção.* *Inserir acima* e *Inserir abaixo* são recusados, com o aviso *Não disponível durante filtragem/agrupamento/classificação*. O botão *Limpar* na notificação ou no aviso remove filtro, agrupamento e classificação de uma vez. Isso não faz parte de *Desfazer*: Ctrl+Z não os traz de volta.

**Uma subtarefa sob uma tarefa com atribuições de recursos.** A tarefa se torna uma tarefa de resumo, e uma tarefa de resumo não carrega atribuições por si mesma. O aplicativo move as atribuições para a nova subtarefa e informa isso. Se não for possível, por exemplo porque você escolheu *Adicionar marco* e um marco não pode ter atribuições, o aplicativo não adiciona nada e diz o motivo.

**Uma subtarefa sob um marco.** O marco se torna uma tarefa de resumo, e o aplicativo remove a marcação de marco, com uma mensagem.

**Marcar como marco uma tarefa de resumo ou uma tarefa com atribuições.** O aplicativo recusa e diz o motivo. Com atribuições: remova-as antes.

**Copiar na tabela de tarefas.** Na tabela de tarefas (e na aba *Tabela*), Ctrl+C copia apenas os valores das células selecionadas, como em uma planilha, e Ctrl+V cola nas células. Copiar tarefas, portanto, só funciona se você usar o Gantt: clique primeiro em uma barra.

## Veja também

- [Ajustando a estrutura](docs://howto-structuur-aanpassen): aumente o recuo, mova tarefas e mantenha os números EAP atualizados.
- [Adicionando relações](docs://howto-relaties-leggen): vincule tarefas entre si.
- [Selecionando, excluindo e desfazendo tarefas](docs://howto-taken-selecteren-verwijderen): remova uma tarefa novamente.
- [Diálogo de tarefa e painel de propriedades](docs://ref-taak-eigenschappen): todos os campos de uma tarefa.
- [Novo projeto e Configurações do projeto](docs://ref-projectinfo): começar com um modelo de fases.
- [Menus de botão direito](docs://ref-contextmenus): todos os itens do menu de uma tarefa.
