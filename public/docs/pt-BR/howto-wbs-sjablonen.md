# Salvar e inserir modelos de EAP

Objetivo: salvar uma fase com as suas subtarefas e as relações entre elas como modelo, e inseri-la novamente depois, no mesmo projeto ou em outro.

## Quando você precisa disto

Você planeja sempre o mesmo tipo de trabalho: cada casa tem uma fundação com escavação, armação, concretagem e cura. Em vez de criar essas tarefas repetidamente e vinculá-las umas às outras, salve a fase uma vez como **modelo**. Um modelo é um ramo da sua EAP: uma tarefa com tudo o que fica abaixo dela.

## Passos

### Salvar um ramo como modelo

1. Monte o ramo da forma como quer reutilizá-lo: uma tarefa de resumo com subtarefas e as relações entre elas.
2. Clique com o botão direito nessa tarefa de resumo e escolha *Salvar ramo como modelo*. Este item de menu só aparece em tarefas com subtarefas.

O aplicativo informa *Ramo salvo como modelo 'Foundation'*. O aplicativo não pede um nome: o modelo recebe o nome da tarefa de nível superior do ramo.

### Inserir um modelo

1. Selecione a tarefa sob a qual o modelo deve ficar, ou não selecione nada.
2. Escolha *Planejamento › Estrutura › Modelos*. A lista mostra o nome de cada modelo e, por exemplo, *4 tarefas, 2 relações*.
3. Clique no modelo.

Se uma tarefa estiver selecionada, o modelo entra como a última subtarefa dessa tarefa. Com isso, essa tarefa se torna uma tarefa de resumo. Se várias tarefas estiverem selecionadas, conta a que você clicou primeiro. Se nada estiver selecionado, o ramo vai para o final da lista, no nível superior. O ramo inserido fica selecionado depois.

Todas as tarefas inseridas ficam na data de início do projeto, e o planejamento fica desatualizado. Pressione **Calcular** (F5), por exemplo em *Página Inicial › Agendamento › Calcular*, e as datas seguem das relações. Inserir conta como uma única etapa para *Desfazer*. Salvar ou excluir um modelo não faz parte dessa etapa.

### Inserir um modelo industrial

A lista em *Planejamento › Estrutura › Modelos* começa com quatro modelos prontos em *Modelos industriais*. Os seus próprios modelos vêm depois, em *Meus modelos*.

- *Projeto EPC*: engenharia, suprimentos, construção e montagem, comissionamento e partida, e encerramento, do marco *Início do projeto* até *Entrega ao cliente*.
- *Parada de manutenção*: preparação, a parada da unidade com isolamento (LOTO), os trabalhos por grupo de equipamentos, testes e fechamento, e a partida até *Retorno à operação*.
- *Montagem eletromecânica*: mobilização, fundações e estruturas, equipamentos, tubulação com teste hidrostático, elétrica, instrumentação e acabamento, até *Completação mecânica*.
- *Elétrica e automação*: projeto, painéis e CCMs com o teste de aceitação em fábrica (FAT), infraestrutura, lançamento de cabos, instrumentação, programação de CLP e SCADA, e teste e energização com o teste de aceitação em campo (SAT).

Você insere um da mesma forma que um modelo seu. Cada pacote de trabalho tem uma duração típica em dias úteis, e os pacotes são vinculados por relações término-início ou início-início. Por isso, depois de **Calcular** (F5), você já vê um planejamento plausível; ajuste durações e relações ao seu projeto. Os nomes vêm no idioma da interface definido naquele momento. Um modelo industrial não tem lixeira: não é possível excluí-lo.

### Excluir um modelo

Abra *Planejamento › Estrutura › Modelos* e clique na pequena lixeira à direita do modelo (*Excluir modelo*). O aplicativo não pede confirmação.

### O que há em um modelo

Para cada tarefa, um modelo guarda o nome, a descrição, a categoria de trabalho, se é um marco e a duração em dias. Das relações, guarda as que ligam duas tarefas dentro do ramo, com tipo e latência. Uma latência em horas (`4h`) não é guardada e passa a valer 0. Uma latência em dias úteis, dias corridos ou percentual é guardada.

Todo o resto fica para trás: datas, progresso e datas reais, atribuições de recursos, códigos e campos personalizados (veja [Códigos e campos personalizados](docs://howto-codes-en-velden)), o calendário, restrições e prazos, a prioridade, uma categoria de trabalho personalizada, para um marco o tipo e a marcação *Obrigatório (contratual)*, e as relações com tarefas fora do ramo. Depois de inserir, preencha isso novamente: atribuições, códigos, calendário e restrições ficam vazios, e todas as tarefas começam na data de início do projeto.

Uma tarefa que estava em horas volta como tarefa em dias, com a duração convertida em uma fração de dia útil. Uma tarefa de 5 horas com dia útil de 8 horas passa a ser 0,625 dia.

## Armadilhas e o que o aplicativo faz

**Os modelos não pertencem ao projeto.** O aplicativo os guarda no armazenamento do aplicativo neste dispositivo, e não no arquivo do projeto. Um colega que abrir o seu arquivo não verá os seus modelos. Na versão para navegador, um modelo pertence àquele navegador. Por isso, se os seus modelos forem importantes, guarde-os também em outro lugar: coloque-os em um projeto que você salva como arquivo.

**O mesmo nome pode aparecer mais de uma vez.** Se você salvar o ramo duas vezes, a lista terá dois modelos com o mesmo nome. O aplicativo não sobrescreve nada.

**A duração da tarefa do topo não conta.** Uma tarefa de resumo recebe a sua duração das subtarefas, assim que você usa Calcular.

**Uma tarefa com atribuições de recursos como destino.** Se você selecionar uma tarefa com atribuições que ainda não tem subtarefas e inserir um modelo sob ela, o aplicativo recusa. A tarefa se tornaria uma tarefa de resumo, e isso não carrega atribuições. A tarefa do topo de um modelo já tem subtarefas, então as atribuições não teriam para onde ir. O aplicativo informa e não altera nada. Escolha então outra tarefa, ou nenhuma, como lugar. Um marco que recebe um modelo perde a marca de marco, com uma mensagem.

**Uma relação inválida no modelo.** Se uma relação do modelo não for permitida, por exemplo uma tarefa ligada à sua própria fase, ou se ela já existir, o aplicativo a ignora e informa quantas relações foram ignoradas.

## Veja também

- [Ajustar a estrutura](docs://howto-structuur-aanpassen): mover ou aumentar recuo do ramo inserido.
- [Criar relações](docs://howto-relaties-leggen): criar relações dentro de um ramo você mesmo antes de salvá-lo.
- [Por que uma tarefa se move](docs://uitleg-verschuivingen): o que acontece com o ramo inserido depois de Calcular.
