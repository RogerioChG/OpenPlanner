# Arrastar, deslocar e aplicar zoom no Gantt

Objetivo: operar a linha do tempo com o mouse: mover uma barra ou ajustar a duração dela, deslocar a linha do tempo, selecionar tarefas com uma caixa e aplicar zoom para aproximar e afastar.

## Quando você precisa disso

Você vê no Gantt que a alvenaria precisa começar dois dias depois, ou que a concretagem leva um dia a mais, e quer fazer isso diretamente na barra. Ou você tem um projeto de meses e quer rolar rapidamente até o feriado dos construtores. O mouse tem alguns gestos para isso. Qual gesto faz o quê depende de onde você começa a arrastar e da sua configuração de rolagem.

## Passos

### Movendo uma barra

1. Pressione o meio de uma barra de tarefa e arraste na horizontal. Início e término se movem juntos, em dias inteiros; a duração continua a mesma.
2. Solte. A barra permanece no novo lugar. O planejamento fica então desatualizado: pressione *Calcular* (F5), ou deixe o aplicativo fazer isso sozinho se *Calcular automaticamente* estiver ativado.

Se a tarefa tiver uma predecessora, o aplicativo registra o novo início como a restrição *Não iniciar antes de (SNET)* e informa isso ao soltar. O motivo disso, e o que acontece com outra restrição, está em [Definir uma restrição ou um prazo](docs://howto-constraint-deadline-zetten). Se você arrastar de volta ao início original, a restrição original também volta.

Se você arrastar mais para cima ou para baixo do que para os lados, move a tarefa para outra linha e as datas permanecem. A direção que você escolhe nos primeiros pixels vale para todo o arrasto, assim um único gesto nunca altera datas e estrutura ao mesmo tempo. Veja [Ajustando a estrutura](docs://howto-structuur-aanpassen).

Você move um marco (o losango) da mesma forma: pressione o losango e arraste na horizontal. Ele continua sendo um marco sem duração. Um marco não tem bordas, por isso você não pode alterar sua duração. Onde o losango para depende do zoom e do lado do marco:

- Se você vê dias, o losango se move por dia útil. Se estava no final de um dia útil, volta a ficar no final, também em um dia mais curto. Se estava no início, fica no início. Se você soltar em um dia não útil, ele avança para o primeiro dia útil na direção em que arrastou.
- Se você vê horas, o losango se move por hora ou por quarto de hora, até o horário sob o mouse. Se esse horário estiver fora do tempo de trabalho, um marco do lado do término volta para o final do tempo de trabalho anterior. Um marco do lado do início vai para o começo do próximo tempo de trabalho.

Um marco de término fica do lado do término. No perfil de cálculo *OpenPlanner*, um marco sem predecessora e sem sucessora também fica do lado do término. Qualquer outro marco com predecessora fica do lado do início: o aplicativo registra a nova data como *SNET*, e essa restrição o mantém ali. Assim o losango permanece onde você soltou depois de *Calcular* (F5). Você não pode arrastar uma tarefa de resumo: as datas dela decorrem das tarefas abaixo.

### Ajustando a duração

1. Mova o mouse para a borda direita da barra. O cursor vira uma seta apontando para a esquerda e para a direita.
2. Arraste a borda. Enquanto arrasta, uma pequena etiqueta na cor de destaque do tema (laranja por padrão) mostra a duração que a tarefa receberia agora, por exemplo *4d*. Ela acompanha em tempo real, então você vê a nova duração antes de soltar. Na borda direita a etiqueta fica dentro da barra; na borda esquerda, logo à esquerda dela. A etiqueta mostra a duração do jeito que a coluna de duração a mostra.
3. Solte. A duração é aquela que a etiqueta mostrou.

A borda esquerda move o início e deixa o término; assim a tarefa fica mais curta ou mais longa na frente. Vale a mesma regra SNET de quando você move. Quando você arrasta o meio da barra, a etiqueta não aparece: a duração não muda.

A duração conta os dias úteis do calendário da tarefa. Sábados, domingos e outros dias não úteis não contam. Para uma tarefa em dias, o passo depende do zoom. Se você vê dias, a duração muda por dia útil, e a tarefa não fica menor que um dia útil. Se você vê horas, a duração muda por hora, ou por quarto de hora se *Mostrar quartos de hora com zoom bem aproximado* estiver ativado. Uma tarefa em dias pode então durar também parte de um dia: uma tarefa de 2 dias passa, por exemplo, a 0,5 dia, de segunda-feira das 07:00 às 11:00. A menor duração é um passo: 0,125 dia (07:00–08:00) por hora, ou 0,03125 dia (07:00–07:15) por quarto de hora. Para uma tarefa em horas, o aplicativo arredonda para o passo da linha do tempo sob o mouse: pelo menos uma hora, ou um quarto de hora se você aproximar o suficiente e *Mostrar quartos de hora com zoom bem aproximado* estiver ativado.

Um arrasto equivale a um passo em *Desfazer*, por mais longo que seja. Em uma barra dividida as bordas funcionam de outro modo; veja [Dividindo uma tarefa](docs://howto-taak-splitsen).

### Deslocando a linha do tempo

O que um arrasto sobre o fundo vazio faz depende do seu modo de rolagem. Você escolhe isso em *Configurações do aplicativo*, grupo *Linha do tempo*, em [Rolagem e zoom](settings://scrollMode):

- **Zoom + arrastar** (padrão): se você arrastar sobre o fundo vazio com o botão esquerdo do mouse, a linha do tempo acompanha o mouse, como um mapa. O cursor é uma mão. Sobre uma barra, o arrasto simplesmente inicia um gesto de barra.
- **Posição** e **Teclas**: o mesmo arrasto faz uma caixa de seleção. Você desloca a linha do tempo com a roda do mouse (veja [Configurações do aplicativo](docs://ref-instellingen)) ou com o botão do meio do mouse.

**O botão do meio do mouse** (a roda pressionada) desloca a linha do tempo em qualquer modo, e também se você começar sobre uma barra. Ele não funciona enquanto outro gesto está em andamento, como arrastar uma barra.

### Selecionando tarefas com uma caixa

Uma caixa seleciona todas as tarefas nas linhas que ela toca. Só a altura da caixa conta, não a escala temporal.

1. Comece sobre o fundo vazio. Com *Zoom + arrastar* você mantém Ctrl (⌘ no Mac) pressionado ao fazer isso; com *Posição* e *Teclas* isso não é necessário.
2. Arraste sobre as linhas que quer selecionar. A seleção ganha uma moldura.
3. Solte. Com Esc durante o arrasto você cancela a caixa e a seleção permanece como estava.

Mais sobre seleção está em [Selecionar, excluir e desfazer tarefas](docs://howto-taken-selecteren-verwijderen). Sobre o espaço vazio na própria tabela de tarefas, arrastar não faz nada.

### Aproximando e afastando o zoom

1. Use *Zoom +* e *Zoom -* (*Início › Zoom*), ou as teclas + e -. A roda do mouse também aplica zoom; quando depende do seu modo de rolagem (veja [Configurações do aplicativo](docs://ref-instellingen)).
2. Se quiser o projeto inteiro à vista, escolha *Exibição › Escala de tempo › Ajustar ao projeto* ou pressione Ctrl+0. *Redefinir* (na aba *Exibição*) ou a tecla 0 volta o zoom ao padrão.
3. No canto inferior direito da barra de status está o zoom em pixels por dia, por exemplo *Zoom: 15px/dia*.

Quanto mais você afasta o zoom, menos linhas de grade há. A partir de 8 pixels por dia há uma linha para cada dia, com uma linha mais grossa na fronteira da semana. Entre 2 e 8 pixels por dia resta apenas a fronteira da semana. Abaixo de 2 pixels por dia, no nível de ano, restam só as fronteiras dos meses. Caso contrário, a área do gráfico se tornaria um padrão de listras uniformes em que as barras desapareceriam. Os fins de semana e outros dias não úteis em cinza, e as áreas de semana coloridas alternadamente, permanecem em todos os níveis; elas carregam a estrutura semanal quando as linhas somem. No cabeçalho da linha do tempo, os números das semanas e dos dias só aparecem quando há espaço para eles, e a partir de 40 pixels por dia o dia da semana também aparece antes do número do dia.

O nome da tarefa é mostrado na barra se couber inteiro. Se não couber, por exemplo ao afastar o zoom, o nome completo aparece à direita da barra. Para uma tarefa de resumo, o nome sempre aparece à direita da barra, mesmo que coubesse.

### Vendo os detalhes de uma tarefa

Mantenha o mouse parado sobre uma barra. Aparece um pequeno cartão com o nome da tarefa, *EAP*, *Duração*, *Início*, *Término*, *Status*, *Crítica* e *Folga total*. Durante o arrasto, o deslocamento, uma caixa de seleção ou um menu do botão direito o cartão desaparece.

## Armadilhas e o que o aplicativo faz nesse caso

**O início não se move.** Se a tarefa tiver uma predecessora e uma restrição diferente de SNET, por exemplo *O mais tarde possível (ALAP)*, o aplicativo não aplica o início arrastado. Depois que você solta, o aplicativo informa qual restrição segura o início. Altere essa restrição para mover o início. A borda direita funciona, porque só altera a duração.

**O gesto faz outra coisa.** No modo de relação e no modo de divisão, os gestos sobre as barras fazem outra coisa; Esc interrompe esses modos. Se você mantiver Shift pressionado ao arrastar a partir de uma barra, cria uma relação em vez de mover a barra. Veja [Adicionando relações](docs://howto-relaties-leggen).

**No modo Posição ou Teclas o botão esquerdo do mouse não desloca.** Você então vê um cursor normal em vez de uma mão. Use a roda do mouse ou o botão do meio do mouse, ou mude o modo para *Zoom + arrastar*.

**Um clique em um intervalo de uma barra dividida** seleciona a tarefa e não inicia arrasto nem caixa.

## Veja também

- [Menus do botão direito](docs://ref-contextmenus): os menus de uma barra, de uma linha e de um cabeçalho de grupo.
- [Atalhos de teclado](docs://ref-sneltoetsen): as teclas para aplicar zoom e para cancelar um gesto.
- [Configurações do aplicativo](docs://ref-instellingen): o modo de rolagem e a escala temporal.
- [Definir uma restrição ou um prazo](docs://howto-constraint-deadline-zetten): por que um início movido se torna uma restrição.
