# Códigos e campos personalizados

Objetivo: vincular às suas tarefas as suas próprias classificações (códigos de atividade, como *Local*) e os seus próprios campos (como *Empreiteira*).

## Quando você precisa disso

Além dos dados fixos de uma tarefa (nome, duração, relações, …), você pode acrescentar dados próprios. Se quiser classificar tarefas por ala norte e ala sul, por disciplina, ou acompanhar qual empreiteira executa uma tarefa, você registra isso por conta própria. Há duas formas, e a diferença importa.

Um **código de atividade** é uma classificação com uma lista de seleção fixa. Você cria um **tipo de código** (por exemplo *Local*) com **valores** (*N* para a ala norte, *Z* para a ala sul). Uma tarefa recebe no máximo um valor por tipo de código.

Um **campo personalizado** (em *Campos personalizados* na janela) é um campo de entrada livre com um tipo: *Texto*, *Número*, *Número inteiro*, *Custo*, *Data* ou *Sim/não*. O campo pode ter um valor diferente em cada tarefa.

## Passos

### Definir códigos e campos

1. Escolha *Planejamento › Estrutura › Códigos e campos*.
2. **Criar um tipo de código.** Em *Novo tipo de código (ex.: Local)*, digite o nome e pressione Enter, ou clique em *Adicionar tipo de código*.
3. **Adicionar valores.** Abaixo do tipo de código, clique em *Adicionar valor*. O aplicativo coloca ali um código provisório, como *V1*. Altere-o na caixa *Código* (curto, como você digitaria: *N*), preencha uma *Descrição* se necessário (*Ala norte*) e escolha uma *Cor*. Uma alteração conta assim que você sai da caixa ou pressiona Enter. A ordem dos valores também é a ordem da lista suspensa em uma tarefa. Mova um valor com as setas ↑ e ↓ no fim da linha; o valor nas tarefas não muda.
4. **Criar um campo personalizado.** Em *Novo campo (ex.: Empreiteira)*, digite o nome, escolha o tipo e clique em *Adicionar campo* (ou pressione Enter).

A janela não tem botão OK: cada alteração é aplicada de imediato. Depois não é possível alterar o tipo de um campo, apenas o nome. Se quiser outro tipo, crie um novo campo.

### Preencher um código ou campo em uma tarefa

Há dois lugares.

- **No painel *Propriedades*** (ou na janela que você abre com F2). Na parte inferior fica o bloco *Códigos e campos*: uma lista de seleção por tipo de código, um campo de entrada por campo. O bloco só aparece quando existe pelo menos um tipo de código ou campo.
- **Como coluna na tabela de tarefas.** Clique no **+** à direita do cabeçalho da tabela (*Adicionar coluna*) e, em *Personalizado*, escolha o tipo de código ou o campo. A célula de um tipo de código é uma lista de seleção, como *Códigos e campos* no painel: clique duas vezes na célula, pressione Enter ou comece a digitar, e escolha um valor. A lista mostra os valores na ordem da janela; *—* limpa a célula. Digite uma letra e a lista salta para o primeiro valor que começa com ela. Se colar um código que não existe, aparece a mensagem *Escolha um valor deste código de atividade.*

### Usar os códigos e campos

Você pode usar um tipo de código ou campo personalizado para filtrar, agrupar e classificar. Configure isso com um layout: *Exibição › Layout › Novo layout*. Na janela, marque as partes que deseja capturar. Com *Salvar* você obtém um botão em *Exibição › Layout* que pode clicar novamente depois; com *Aplicar sem salvar* você apenas coloca na tela agora. Ao agrupar, as tarefas sem valor ficam em *(nenhum)*.

Para a cor das barras, escolha *Exibição › Barras › Cores das barras*, depois *Por categoria* e o tipo de código. Cada barra recebe então a *Cor* do seu valor.

## Armadilhas e o que o aplicativo faz

**Excluir remove os valores das tarefas.** Se você excluir um tipo de código, um valor ou um campo com a lixeira, o aplicativo não pede confirmação, e os valores em todas as tarefas desaparecem junto. Um agrupamento ou uma classificação por esse tipo de código ou campo também deixa de valer. *Desfazer* (Ctrl+Z, feche a janela antes) restaura o tipo de código, o valor ou o campo e os valores preenchidos, mas não o agrupamento nem a classificação: configure-os novamente.

**Dois valores com o mesmo código.** *Adicionar valor* continua a numeração a partir da quantidade de valores existentes. Se você excluir um e adicionar outro, um código pode, portanto, aparecer duas vezes. Se colar esse código em uma célula de coluna, o aplicativo recusa com *Este valor do código de atividade ocorre mais de uma vez. Escolha-o na lista.* Dê a cada valor um código próprio.

**Os modelos não levam códigos e campos junto.** Veja [Salvar e inserir modelos de EAP](docs://howto-wbs-sjablonen). Se você colar tarefas em outro documento, o aplicativo apaga os códigos e campos que não existem ali e avisa você.

**Um campo de data não acompanha.** Se você mover o projeto inteiro, os campos personalizados preenchidos do tipo *Data* permanecem na mesma data. O aplicativo avisa sobre isso na pré-visualização.

## Veja também

- [Ajustar a estrutura](docs://howto-structuur-aanpassen): a árvore da EAP, a outra forma de organizar as tarefas.
- [Mover um projeto](docs://howto-project-verplaatsen): o que acontece com as datas quando você move o projeto.
- [Criar e usar um layout](docs://howto-layouts-gebruiken): agrupar e filtrar por um código ou campo personalizado.
- [Ajustar colunas da tabela](docs://howto-tabelkolommen-aanpassen): mostrar um código ou campo personalizado como coluna.
- [6 New Terraced Houses, De Akkers](examples://showcase-rijwoningen-de-akkers.ifc): os códigos de atividade *Casa* e *Disciplina*, o campo personalizado *Estimativa de custo* e as anotações (abertas e concluídas).
