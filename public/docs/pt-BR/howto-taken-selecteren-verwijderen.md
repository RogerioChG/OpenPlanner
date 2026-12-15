# Selecionar, excluir e desfazer tarefas

Objetivo: escolher tarefas, removê-las e desfazer um erro.

## Quando você precisa disso

Quase toda ação no planejamento funciona com as tarefas selecionadas: excluir, copiar, aumentar recuo, ativar ou desativar um marco. Você remove tarefas quando o serviço deixa de ser necessário ou quando o planejamento é revisado. E como o aplicativo não pede confirmação ao excluir, *Desfazer* é sua rede de segurança.

## Passos

### Selecionando tarefas

- **Uma tarefa.** Clique na linha da tabela de tarefas ou na barra no Gantt.
- **Mais tarefas.** Ctrl+clique (⌘+clique no Mac) adiciona uma tarefa à seleção ou a remove. Na tabela de tarefas, Shift+clique seleciona todas as tarefas desde a tarefa ativa até aquela em que você clicou.
- **Todas as tarefas visíveis.** Ctrl+A, com o foco na tabela de tarefas ou no Gantt. Tarefas ocultas por um filtro ficam de fora, e também as subtarefas de uma fase recolhida.
- **Uma caixa no Gantt.** Mantenha Ctrl pressionado e arraste sobre o fundo vazio: são selecionadas todas as tarefas nas linhas que a caixa toca, mesmo que a barra delas esteja ao lado dela: só conta a altura da caixa, não o eixo do tempo. Se você soltar o Ctrl somente depois do botão do mouse, elas são adicionadas à seleção existente; caso contrário, a substituem. Sem Ctrl, esse arraste rola a linha do tempo na configuração padrão.
- **Nada.** Esc, ou um clique no fundo vazio do Gantt.

Se você selecionar uma tarefa de resumo, as subtarefas dela não são selecionadas junto. Excluir e copiar, porém, as levam junto.

### Excluindo tarefas

Selecione as tarefas e escolha uma destas opções:

- *Página Inicial › Editar › Excluir*. O mesmo botão está na guia *Tabela*.
- Delete ou Backspace, se o foco não estiver na tabela de tarefas: por isso, clique antes em uma barra no Gantt.
- *Excluir* no menu do botão direito. Se a tarefa em que você clicou fizer parte da seleção, a ação vale para a seleção inteira; caso contrário, apenas para essa tarefa.
- A pequena lixeira no topo do painel *Propriedades* (dica *Excluir tarefa*). Ela exclui a tarefa que o painel mostra.

O aplicativo não pede confirmação. Se você excluir várias tarefas de uma vez, isso conta como uma única etapa para *Desfazer*.

O que desaparece junto com elas: todas as subtarefas de uma tarefa de resumo excluída, todas as relações de e para as tarefas excluídas e as atribuições de recursos delas. Se você excluir a última subtarefa de uma tarefa de resumo, ela permanece como uma tarefa comum. Se *EAP automática* estiver ativada, o aplicativo renumera a árvore. Depois disso, o planejamento fica desatualizado: pressione **Calcular** (F5), a menos que *Calcular automaticamente* esteja ativado.

### Dissolve: remover tarefas e manter a cadeia

*Dissolve* remove uma tarefa como Excluir faz, mas a cadeia permanece intacta: as predecessoras da tarefa são vinculadas diretamente às sucessoras. Assim, *Dissolver* em B, em A → B → C, resulta em A → C.

Selecione as tarefas e escolha *Página Inicial › Editar › Dissolver* (também na guia *Tabela*), ou *Dissolver (manter cadeia)* no menu do botão direito. O menu do botão direito segue a mesma regra de *Excluir*: se a tarefa em que você clicou fizer parte da seleção, a ação vale para a seleção inteira.

- Cada predecessora recebe uma relação com cada sucessora, sempre término-início sem latência. O tipo e a latência das relações antigas não contam.
- Uma relação em uma tarefa de resumo acima da tarefa também conta: com A → fase P e B → C, onde B está em P, *Dissolver* em B também resulta em A → C. Somente uma relação término-início na fase torna desnecessária uma nova relação com uma tarefa dentro dessa fase; com outro tipo, a relação término-início é adicionada.
- Uma relação externa (com uma tarefa de outro projeto) também conta: as sucessoras recebem a predecessora externa e as predecessoras recebem a sucessora externa, término-início sem latência, com a mesma data fixa. Se essa data estiver do lado errado da tarefa no outro projeto (por exemplo, com uma predecessora início-início), o aplicativo deixa essa relação de fora e informa isso.
- Se você usar *Dissolver* em tarefas vinculadas entre si, a cadeia passa por elas: *Dissolver* em B e C juntos, em A → B → C → D, resulta em A → D.
- Se já existir uma relação término-início entre predecessora e sucessora, ela permanece como está, com a latência. Uma relação de outro tipo também permanece; a nova término-início é adicionada ao lado dela.
- Se você usar *Dissolver* em uma tarefa de resumo, as subtarefas dela vão junto por padrão, assim como na exclusão. A fase conta como um bloco: cada predecessora de fora da fase (da própria fase ou de uma subtarefa) vai para cada sucessora fora da fase.
- Para manter as subtarefas, defina *Dissolver em uma tarefa de resumo* como *Somente a linha de resumo* nas configurações (grupo [Planejamento](settings://dissolveSummaryMode)). Assim, somente a tarefa de resumo é removida: as subtarefas sobem um nível, para o lugar dela. As relações próprias dela passam para a primeira e a última subtarefa (as que não têm predecessora ou sucessora dentro da fase), com o tipo e a latência delas.
- As atribuições das tarefas removidas vão junto com elas. *Dissolver* é uma etapa para *Desfazer*, também para uma seleção inteira. Depois disso, o planejamento fica desatualizado: pressione **Calcular** (F5).

Se uma nova relação criasse um ciclo ou vinculasse uma tarefa à sua própria tarefa de resumo, o aplicativo deixa essa única relação de fora. As tarefas são removidas mesmo assim, e uma notificação informa quais relações não foram criadas.

### Recolher e expandir

Uma tarefa de resumo tem um triângulo antes do nome na tabela de tarefas; clique nele para ocultar ou mostrar as subtarefas. Com *Exibição › Estrutura de tópicos › Recolher* e *Expandir*, você faz isso para as tarefas de resumo selecionadas, ou para todas se nada estiver selecionado. O menu do botão direito de uma tarefa de resumo também tem *Recolher* e *Expandir*. Em uma exibição agrupada, os botões atuam sobre os grupos.

Dois ou mais marcos diretamente um abaixo do outro, na mesma fase ou sozinhos, formam uma série. Uma tarefa comum entre eles quebra a série. O primeiro marco de uma série também tem um triângulo; clique nele e a série se torna uma única linha *Marcos (3)*. No Gantt, os losangos ficam então lado a lado nessa linha, cada um com seu nome, cortado antes do próximo losango; o nome completo está na dica. Na tabela, a linha mostra o marco mais cedo em *Início* e o último em *Término*. Um clique na linha da tabela seleciona a série inteira; um clique em um losango, somente aquele marco. Você pode arrastar um losango e desenhar uma relação a partir dele; se arrastar a linha na tabela, move a série inteira. Marcos no mesmo dia compartilham um losango com o número deles, por exemplo ◆2; a dica lista todos. Um clique nesse losango seleciona todos, e arrastar os move juntos. Para selecionar, arrastar ou vincular apenas um deles, ou para usar o menu do botão direito dele, expanda a série. *Recolher* e *Expandir* incluem a série. Com um filtro, agrupamento ou classificação, e na impressão e no PDF, as séries ficam expandidas.

O aplicativo guarda o recolher e o expandir por documento aberto. Isso não faz parte de *Desfazer* e não está no arquivo do projeto.

### Desfazer e refazer

- *Página Inicial › Editar › Desfazer* e *Refazer* (também na guia *Tabela*), as setas na barra de título, ou Ctrl+Z para desfazer e Ctrl+Y ou Ctrl+Shift+Z para refazer.
- Se você fizer algo novo depois de um *Desfazer*, o *Refazer* não está mais disponível.

*Desfazer* cobre alterações nos dados do projeto (tarefas, relações, recursos, calendários e similares) e a aplicação de um layout. Alterações nas colunas da tabela de tarefas também são etapas: adicionar, remover, mover, redimensionar, ajustar automaticamente, fixar e restaurar o layout de colunas para o padrão. Essas etapas de colunas pertencem à própria tabela de tarefas e valem para o aplicativo inteiro, não para um documento. O aplicativo guarda as últimas cem etapas por documento, menos em um projeto muito grande.

## Armadilhas e o que o aplicativo faz

**Excluir na tabela de tarefas não exclui uma tarefa.** Se o foco estiver na tabela de tarefas, Delete (ou Backspace) limpa o conteúdo das células selecionadas. Para uma célula obrigatória ou calculada, como o nome ou a duração, o aplicativo recusa e mostra uma mensagem abaixo da tabela de tarefas, para o nome, por exemplo, *Este valor é obrigatório e não pode ficar vazio.* Então nada é limpo, nem mesmo nas outras células selecionadas. Clique em uma barra no Gantt ou use *Excluir* (na guia *Tabela*, onde não há Gantt: *Tabela › Editar › Excluir* ou o menu do botão direito).

**Uma fase inteira sai de uma vez.** Se você excluir uma tarefa de resumo, as subtarefas, as relações e as atribuições dela vão junto. *Desfazer* (Ctrl+Z) traz tudo de volta, as relações e as atribuições também.

**O que não volta.** A seleção, o recolher e o expandir, e o botão *Limpar* na linha *Não disponível durante filtragem/agrupamento/classificação* não fazem parte de *Desfazer*. Se você pressionar Ctrl+Z depois de *Limpar*, portanto, você desfaz sua etapa anterior, não a limpeza.

**Remover uma tarefa da qual outras dependem.** As relações de e para essa tarefa também desaparecem. Tarefas que estavam presas apenas a ela se soltam e voltam a começar na sua própria data de início planejada depois de **Calcular**. Para manter a cadeia, escolha *Dissolver* (Dissolve) em vez de *Excluir*. Ou crie novas relações você mesmo; veja [Adicionando relações](docs://howto-relaties-leggen).

## Veja também

- [Adicionando tarefas e marcos](docs://howto-taken-en-mijlpalen-toevoegen): o contrário, e copiar tarefas.
- [Ajustando a estrutura](docs://howto-structuur-aanpassen): prenda uma tarefa a outra fase em vez de removê-la.
- [Arrastando, deslocando e ampliando no Gantt](docs://howto-gantt-bedienen): a caixa de seleção e os modos de rolagem.
- [Menus de clique com o botão direito](docs://ref-contextmenus): o que *Excluir* e os outros itens fazem com uma seleção.
