# Ajustar colunas da tabela

Objetivo: escolha quais colunas você vê na tabela de tarefas, em que ordem e com que largura.

## Quando você precisa disso

Na reunião você quer ver o prazo e a folga total ao lado de cada tarefa. O gerente de obra quer ver apenas o início e o término ao lado do nome. Ou uma coluna está tão estreita que o cabeçalho fica cortado. A tabela de tarefas é formada por colunas que você escolhe: há dezenas, de *Nome da tarefa* e *Duração* até *Prazo*, *Folga livre* e *Recursos atribuídos*.

Há duas tabelas de tarefas, cada uma com suas próprias colunas:

- A **tabela de tarefas ao lado do Gantt** fica à esquerda da linha do tempo, nas guias, entre outras, *Página Inicial*, *Planejamento* e *Exibição*. Por padrão tem *EAP*, *Nome da tarefa* e *Duração*, para sobrar espaço para a linha do tempo.
- A **tabela da guia Tabela** ocupa todo o espaço de trabalho. Por padrão tem *EAP*, *Nome da tarefa*, *Duração*, *Início*, *Término*, *Categoria de trabalho*, *Crítica*, *Folga total* e *Progresso*, além de uma coluna para cada código de atividade e campo personalizado do projeto.

Uma alteração em uma tabela não altera a outra.

## Passos

### Adicionar uma coluna

1. Clique no sinal de mais (**+**) à direita do cabeçalho da tabela. Na guia *Tabela* você também pode usar *Tabela › Colunas › Colunas…*. A janela *Escolher coluna* se abre.
2. Encontre a coluna. No topo, se você já escolheu colunas antes, está *Usadas recentemente*. Digite parte do nome em *Pesquisar*, por exemplo *prazo* para *Prazo*, ou abra uma categoria: *Tarefa*, *Planejamento*, *Restrições*, *Relações*, *Recursos*, *Progresso*, *Calculado*, *Linha de base*, *Personalizado* ou *Técnico*.
3. Clique na coluna. Ela vai para o fim da tabela e a janela se fecha.

Uma coluna que já está na tabela aparece em cinza e não pode ser escolhida.

### Remover uma coluna

Clique no sinal de menos no cabeçalho da coluna (*Remover: Prazo*). Ou clique com o botão direito no cabeçalho e escolha *Remover: Prazo*. Com Ctrl+Z você recupera a coluna, ou a escolhe de novo com o sinal de mais.

### Ajustar a largura

Arraste a borda à direita do cabeçalho da coluna para a esquerda ou para a direita. Clique duas vezes nessa borda, ou escolha *Ajustar automaticamente* no menu do cabeçalho (botão direito do mouse), para deixar a coluna larga o suficiente para o seu conteúdo, até no máximo 480 pixels. Se a borda tiver o foco, as setas do teclado alargam ou estreitam a coluna passo a passo.

Quer que o aplicativo faça isso por você? Então ative [Ajustar colunas automaticamente](settings://autoFitColumns) em *Configurações › Projeto › Configurações do aplicativo*, grupo *Espaço de trabalho*. Todas as colunas então se ajustam à largura dos seus valores, depois que você abre um projeto e após cada edição confirmada (não enquanto você digita). O cabeçalho da coluna não entra no cálculo: um cabeçalho longo fica cortado, como com as larguras padrão. Uma coluna que você mesmo arrasta mantém a sua largura. Clique duas vezes na borda dessa coluna para ela voltar a se ajustar automaticamente.

### Fixar colunas

Clique com o botão direito no cabeçalho e escolha *Fixar*. As colunas fixadas vão para a frente e ficam à esquerda quando você rola a tabela na horizontal. Isso funciona enquanto, juntas, não forem mais largas que a janela. *Desafixar* as devolve à linha.

### Mudar a ordem

Arraste um cabeçalho de coluna para outro lugar. Uma coluna fixada você move entre as colunas fixadas; uma coluna comum, entre as colunas comuns.

### Classificar por uma coluna

Clique em um cabeçalho de coluna para classificar as tarefas por essa coluna. O primeiro clique classifica em ordem crescente (▲), o segundo em ordem decrescente (▼) e o terceiro desliga a classificação de novo. Com Shift+clique você acrescenta uma coluna como o próximo nível de classificação; o número depois da seta mostra então o nível. O menu do cabeçalho (botão direito do mouse, ou Shift+F10 no teclado) também tem *Classificar em ordem crescente*, *Classificar em ordem decrescente* e *Limpar classificação nesta coluna*.

A árvore da EAP permanece no lugar dentro de cada fase: o aplicativo classifica as tarefas que pertencem à mesma fase. A classificação é a mesma de um layout, então você pode mantê-la com *Novo layout* no grupo *Layout*.

### Voltar ao padrão

Abra a janela *Escolher coluna* e clique em *Restaurar o padrão* na parte inferior. O botão fica cinza se as colunas já estiverem no padrão. Para a tabela da guia *Tabela*, uma coluna para cada código de atividade e campo personalizado do projeto também é adicionada, mesmo que você as tenha removido antes. Essas colunas pertencem ao projeto em que o código ou o campo está. Você pode ler sobre esses códigos e campos em [Códigos e campos personalizados](docs://howto-codes-en-velden).

## Problemas comuns e o que o aplicativo faz

**O cabeçalho fica cortado.** Uma coluna estreita corta o nome: por exemplo, *Folga total* fica em *Folg…*. Clique duas vezes na borda do cabeçalho para ajustar a coluna.

**Você ajusta a tabela errada.** As colunas da tabela de tarefas ao lado do Gantt e as da guia *Tabela* são separadas. Se você está em *Exibição* ou em *Página Inicial*, ajusta a tabela ao lado do Gantt. O sinal de mais da guia *Tabela* ajusta a tabela grande.

**Um layout devolve as colunas.** Se um layout tem a parte *Colunas* marcada, um clique no botão do layout devolve as colunas da tabela de tarefas ao lado do Gantt ao estado salvo. A tabela da guia *Tabela* não é alterada. Veja [Criar e usar um layout](docs://howto-layouts-gebruiken).

**As colunas ficam no seu dispositivo, não no projeto.** O aplicativo guarda a sua escolha de colunas para todos os seus projetos neste dispositivo e não a grava no arquivo do projeto. Também não deixa o projeto como "modificado". Você pode desfazer cada alteração de coluna com *Desfazer* (Ctrl+Z); os passos se chamam, por exemplo, *Adicionar a coluna Prazo* e *Redimensionar a coluna Nome da tarefa*.

**Uma coluna não classifica.** Só respondem a um clique as colunas com um campo que também se pode classificar em um layout, como EAP, nome, início, término, conclusão, folga, códigos de atividade, campos personalizados e recursos. Um cabeçalho que classifica mostra uma mão quando você passa o mouse sobre ele. A coluna *Duração* não classifica pelo cabeçalho: ela mostra horas ou dias, conforme a tarefa e a exibição, e um clique poderia dar uma ordem diferente da que você vê na coluna. Para classificar pela duração, use um layout, como descrito em [Criar e usar um layout](docs://howto-layouts-gebruiken).

## Veja também

- [Criar e usar um layout](docs://howto-layouts-gebruiken): colocar colunas em um botão junto com um filtro ou uma classificação.
- [Códigos e campos personalizados](docs://howto-codes-en-velden): criar as suas próprias colunas, que você pode escolher aqui.
- [Colunas da tabela](docs://ref-tabelkolommen): todas as colunas e o que elas mostram.
