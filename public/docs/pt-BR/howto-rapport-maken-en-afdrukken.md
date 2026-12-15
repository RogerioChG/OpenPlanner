# Criar e imprimir um relatório

Objetivo: escolher um relatório do seu planejamento, conferi-lo na visualização de impressão e salvá-lo como PDF, para que você possa entregá-lo ou imprimi-lo por conta própria.

## Quando você precisa disso

A sexta-feira é a reunião da obra. O cliente quer o planejamento no papel, o gerente de obra quer saber o que começa nas próximas semanas, e o encarregado quer uma folha só com as suas próprias tarefas. Você faz visões gerais como estas na aba *Relatório*. O aplicativo as calcula a partir do seu planejamento e as mostra primeiro numa visualização prévia. Depois, você as exporta para um PDF.

O aplicativo não envia um relatório para a impressora por conta própria. O resultado final é sempre um PDF. Você o imprime com o seu leitor de PDF ou o envia por e-mail.

## Passos

### 1. Abra a aba Relatório

Escolha *Relatório* na faixa de opções, ou pressione Ctrl+P. O Ctrl+P leva você a esta aba. Se você estiver digitando em um campo, se uma caixa de diálogo estiver aberta ou se o modo de apresentação estiver ativado, o Ctrl+P não funciona. No navegador, abre-se então a caixa de diálogo de impressão do navegador, e ela imprime a tela, não o relatório.

No menu arquivo, escolha *Arquivo › Imprimir › Abrir visualização de impressão*. O menu arquivo se fecha e a aba *Relatório* se abre. Depois, escolha o seu relatório e as configurações.

Para o gráfico de Gantt, à esquerda há uma barra lateral com a lista *Tipo de relatório* e cinco passos. À direita fica a folha. Para isso, leia [O gráfico de Gantt](docs://howto-rapport-maken-en-afdrukken#the-gantt-chart) mais abaixo. Para os outros relatórios, à esquerda fica a coluna *Relatório* com a lista *Tipo de relatório*, um resumo e as configurações. À direita fica o relatório.

### 2. Escolha o tipo de relatório

A lista *Tipo de relatório* tem onze relatórios. Escolha aquele que responde à sua pergunta.

- *Gráfico de Gantt*: o planejamento como gráfico de barras, para o planejamento comum que se distribui impresso. Se você quiser uma faixa por recurso, para "o que a equipe X está fazendo?", escolha o layout *Diagrama de recursos* na etapa *Tarefas e agrupamento*.
- *Visão geral de marcos*: todos os marcos com data e situação.
- *Variação*: o planejamento atual ao lado da linha de base ativa. Para "quanto já atrasamos?".
- *Previsão (look-ahead)*: o que está em andamento ou começa no período seguinte. A lista para a reunião semanal.
- *Crítico e quase crítico*: as tarefas sem folga ou com quase nenhuma folga.
- *Relatório de progresso*: em que ponto o projeto está na data de status, o dia em que você mede o progresso.
- *Curva de progresso*: indicadores-chave e uma curva em S do progresso planejado e do progresso real.
- *Saúde do cronograma*: uma verificação do próprio planejamento quanto a erros e valores fora do comum.
- *Carga de recursos*: por recurso e por semana ou mês, o que é exigido em comparação com o que está disponível.
- *Atribuições de recursos*: por recurso, as tarefas às quais ele está atribuído.
- *Resumo da EAP*: o planejamento consolidado por nível da EAP, para a gestão.

### 3. Certifique-se de que o planejamento está atualizado

O aplicativo não calcula por conta própria. Se você alterou tarefas, relações ou calendários desde o último cálculo, pressione **Calcular** (F5). As tabelas do relatório avisam você mesmas, no topo do relatório: *O cronograma mudou desde o último cálculo — pressione Calcular (F5) para obter os valores atuais.* Ou, se ele nunca foi calculado: *Ainda não calculado — pressione Calcular (F5) para obter datas e folgas.*

A aba *Relatório* não tem faixa de opções e, portanto, não tem botão Calcular, mas o F5 funciona aqui também. *Exportar PDF* também calcula primeiro por conta própria se o planejamento estiver desatualizado, de modo que o PDF nunca fica atrás do seu planejamento.

### 4. Ajuste o relatório

Você ajusta o gráfico de Gantt nos cinco passos da barra lateral; veja [O gráfico de Gantt](docs://howto-rapport-maken-en-afdrukken#the-gantt-chart). Previsão (look-ahead), Crítico e quase crítico, Relatório de progresso, Curva de progresso, Saúde do cronograma, Carga de recursos, Atribuições de recursos e Resumo da EAP têm *Papel:*, *Orientação:* e *Fonte:*, além de um bloco *Opções do relatório* com as escolhas desse relatório. Previsão (look-ahead), Crítico e quase crítico, Relatório de progresso, Atribuições de recursos e Resumo da EAP também têm *Tarefas:*: *Todas as tarefas*, *Como no modo de exibição* (o filtro da sua tela) ou um layout com filtro. No topo do relatório, então, consta quantas tarefas o filtro mostra. A Visão geral de marcos e a Variação não têm escolhas próprias. Para o período de um relatório, veja [Escolher o período de relatório](docs://howto-rapportageperiode-kiezen).

- *Papel:* e *Orientação:* determinam a folha. Por padrão, isso é A3 paisagem, o que é prático para um planejamento de obra, mas nem toda impressora imprime A3. Se você tem uma impressora A4, escolha A4 agora: o aplicativo então diagrama as páginas para A4, em vez de você ter de reduzi-las depois. Se você imprime em papel americano, escolha Letter ou Tabloid, por exemplo.
- *Fonte:* escolhe a fonte de todos os relatórios: *Inter* (padrão), *Liberation Sans* (como Arial), *Carlito* (como Calibri), *Liberation Serif* (como Times New Roman) ou *Liberation Mono* (monoespaçada, como Courier New). Em uma fonte monoespaçada, todos os caracteres têm a mesma largura, então códigos e números ficam alinhados. A escolha vale para todos os relatórios, como o papel.
- *Outra fonte…* na parte de baixo dessa lista abre uma janela para a sua própria fonte; veja [Usar a sua própria fonte](docs://howto-rapport-maken-en-afdrukken#use-your-own-font).

### 5. Confira o relatório

No gráfico de Gantt você vê a folha com o cabeçalho da página, a tabela, a linha do tempo e a legenda. A folha na tela é igual ao PDF: as mesmas páginas, e nomes e datas são cortados no mesmo lugar.

### 6. Exporte para PDF

Clique em **Exportar PDF** na parte de baixo da coluna da esquerda. O botão exporta o relatório selecionado com as suas configurações atuais para PDF. O nome de arquivo sugerido é o nome do projeto seguido do tipo de relatório; para o gráfico de Gantt, por exemplo, *Extension house-schedule.pdf*. A parte do relatório segue o idioma da interface: um relatório de progresso recebe `-progress.pdf` em inglês e `-voortgang.pdf` em holandês. O nome do projeto permanece o mesmo; arquivos já salvos não são renomeados.

- No aplicativo de desktop, e em um navegador que tenha uma caixa de diálogo para salvar arquivos, você escolhe onde o PDF é gravado. Se você fechar essa caixa de diálogo sem salvar, nada acontece.
- Em um navegador sem essa caixa de diálogo, o navegador coloca o PDF na sua pasta de downloads.

### 7. Imprima o PDF

Abra o PDF no seu leitor de PDF e imprima por lá. Se você imprimir um PDF A3 em uma impressora A4, a caixa de diálogo de impressão terá de reduzir as páginas. Por isso, defina antes o tamanho do papel no passo 4.

## O gráfico de Gantt

Os outros relatórios são escolhidos pelo nome na lista *Tipo de relatório* no topo; eles abrem a aba como descrito acima. O Diagrama de recursos não é um relatório próprio: é um layout na etapa *Tarefas e agrupamento*. Um Diagrama de recursos escolhido antes abre como o gráfico de Gantt com esse layout.

À esquerda há uma barra lateral com cinco etapas, na ordem do papel: *Tarefas e agrupamento*, *Colunas*, *Barras e linha do tempo*, *Página* e *Cabeçalho e rodapé*. Embaixo ficam o nome do arquivo e o botão *Exportar PDF*. O botão à direita da lista recolhe a barra lateral; recolhida, ele mostra outro ícone e a expande de novo. Uma etapa fica aberta. Uma etapa fechada mostra brevemente o que você escolheu. Um ponto laranja no número significa que a etapa difere do padrão. Uma mensagem aparece logo abaixo da escolha que a causa; uma etapa aberta com mensagem tem um sinal de aviso ao lado do título. Na primeira visita a etapa 1 fica aberta; depois, abre-se a etapa usada por último. O número de páginas aparece acima do papel; se as folhas também ficarem lado a lado, indica quantas na horizontal e na vertical, por exemplo *12 páginas: 6 lado a lado, 2 na vertical*.

- **Tarefas e agrupamento: todas as tarefas, o modo de exibição ou um layout.** Na etapa *Tarefas e agrupamento* você escolhe quais linhas vão para o papel. *Todas as tarefas* dá a árvore inteira de tarefas. *Como no modo de exibição* usa o filtro, o agrupamento, a ordenação e os grupos recolhidos do seu gráfico de Gantt atual, e também as colunas da tabela ao lado do Gantt. Essas colunas acompanham a tabela ao vivo; a etapa *Colunas* as mostra, mas você as altera na própria tabela. As cores das barras também seguem a sua tela. As colunas e as cores de barra próprias do relatório são mantidas e voltam a valer assim que você escolhe *Todas as tarefas* ou um layout. Em *Layouts* estão os mesmos layouts da faixa de opções, com o mesmo nome e ícone: o *Diagrama de recursos* embutido, seus próprios layouts e seus filtros salvos. Um layout se aplica somente ao relatório; o seu gráfico de Gantt não muda. O relatório acompanha o layout: se você o alterar depois, o papel muda junto. Se você o excluir, o relatório mostra de novo todas as tarefas, com uma mensagem.
- **O que um layout traz.** O filtro, o agrupamento e a ordenação definem as linhas. Eles acompanham o layout ao vivo. Uma parte que o layout não tem continua como em *Todas as tarefas*. O relatório só assume colunas e opções de barra quando você clica em um botão. O ícone i ao lado do título *Layouts* resume isso. Se o layout tiver colunas ou opções de barra diferentes das do relatório, um aviso abaixo da escolha oferece *Aplicar colunas* e *Aplicar opções de barra*. As opções de barra são *Dependências*, a linha de base, a folga, a linha de status e as cores das barras. Depois de um clique desses, *Desfazer* aparece acima do papel. Ele restaura só essa parte; o layout continua escolhido. Se você então aplicar também a outra parte, um clique em *Desfazer* restaura as duas. Outra escolha em *Tarefas e agrupamento*, com o mouse ou com as setas do teclado, nunca altera suas colunas e opções de barra. Um clique na escolha que já está selecionada não faz nada. A escala temporal de um layout não conta: você escolhe a escala em *Página*. Se o filtro do layout usar um campo que não existe neste projeto, por exemplo um campo personalizado excluído, aparece um aviso abaixo da escolha. O filtro permanece como está; altere-o em *Gerenciar layouts*.
- **Período personalizado: escolher o intervalo você mesmo.** Por padrão o papel mostra toda a duração do projeto. Abaixo da escolha das linhas está a caixa de seleção *Período personalizado*. Se você a marcar, aparecem *De* e *Até*, preenchidos com o primeiro início e o último término do planejamento; preencha suas próprias datas. Depois, só as tarefas que tocam o período ficam no papel, e a linha do tempo vai exatamente do primeiro ao último dia. Uma barra que ultrapassa o período é cortada na borda; as linhas de relação também. Uma fase permanece enquanto uma de suas tarefas cair no período. Abaixo das datas, diz quantas tarefas ficam fora do período. Se você desmarcar a caixa, o planejamento inteiro volta ao papel. Uma etapa fechada nomeia o período, e o PDF o usa. Mais em [Escolher o período do relatório](docs://howto-rapportageperiode-kiezen).
- **Por recurso.** Se o layout agrupar por recurso, como o *Diagrama de recursos*, cada recurso ganha sua própria faixa, mesmo quando dois recursos têm o mesmo nome. Uma tarefa com dois recursos aparece sob as duas faixas. Em *Por recurso* você escolhe *Cada recurso em uma nova página*, *Incluir tarefas sem recurso*, *Agrupar por tipo de recurso* e *Mostrar unidades/dia e curva*; abaixo disso aparece quantos recursos e atribuições existem. As linhas de relação ficam então desligadas, porque uma tarefa aparece em mais de uma faixa. Sua escolha própria para *Dependências* é mantida e volta a valer com outra escolha. *Caminho crítico* continua ligado: se as barras forem coloridas pelo caminho crítico, o caminho crítico está na legenda. A cor das barras você sempre escolhe em *Cores das barras*. Com *Mostrar unidades/dia e curva*, as colunas *Unid./d* e *Curva* seguem o nome da tarefa. Elas não estão na etapa *Colunas*; um clique nessa coluna no papel leva você a esta caixa de seleção.
- **Barras e linha do tempo.** Na etapa *Barras e linha do tempo* você escolhe, entre outras coisas, as cores das barras, as linhas de relação, a folga, a linha de base e uma *Linha de status*: uma linha de data de status ou uma linha de progresso.
- **Página.** Na etapa *Página* você escolhe o *Papel*, a orientação, a *Fonte*, o tamanho da fonte e a escala da linha do tempo. Uma fonte maior deixa menos espaço para a linha do tempo.
- **Clique no papel.** Passe o mouse sobre a folha: a parte sob o mouse acende e o nome dela aparece acima da folha, por exemplo *Colunas · Início*. Ao clicar, abre-se a etapa dessa parte. Um clique em uma coluna destaca essa coluna na etapa *Colunas*.
- **Colunas.** *Adicionar coluna* abre a mesma janela da tabela. Digite parte do nome ou abra uma categoria, e clique na coluna. A janela fecha e a coluna fica no final da lista. Arraste uma coluna pelos pontinhos, ou use Alt com a seta para cima ou para baixo. Em *Copiar colunas de* há dois botões. *Aba Tabela* copia as colunas da aba Tabela, *Tabela ao lado do Gantt* as da tabela de tarefas ao lado do Gantt. As duas tabelas podem ter colunas diferentes. Depois de um clique desses, *Desfazer* aparece acima do papel. O nome da tarefa é obrigatório: o X dela está desativado. Com *Truncar* você define a largura da coluna de nome em milímetros no papel. Se você escolheu *Como no modo de exibição* em *Tarefas e agrupamento*, as colunas seguem a tabela ao lado do Gantt e não é possível adicioná-las, movê-las ou removê-las aqui.
- **Folha inteira e Largura.** No canto superior direito você escolhe como o papel se ajusta. *Folha inteira* (padrão) mostra uma folha inteira. *Largura* preenche a largura da janela com uma folha. Se a linha do tempo ocupar mais páginas lado a lado, *Linha inteira* coloca as folhas de uma linha lado a lado. Com − e + ou Ctrl+rolagem você aplica zoom; a porcentagem é relativa ao tamanho real do papel. A tecla 0 restaura *Folha inteira*. *Folha inteira* vai para o topo da folha que estava mais visível. Depois de uma mudança de papel ou de orientação, a folha 1 volta ao topo.
- **Ajustar à largura ou Escala fixa.** Na etapa *Página*, *Ajustar à largura* encaixa toda a linha do tempo na largura da folha. *Escala fixa* dá a cada dia uma largura fixa. O aplicativo a mostra em milímetros por dia, ou por semana, mês ou ano quando um dia fica mais estreito que 1 mm, com, abaixo, quanto tempo cabe em uma página, por exemplo *≈ 3 meses por página*. A escala fixa começa exatamente na largura por dia que você tinha há pouco, também quando ela é menor que um décimo de milímetro. Assim o número de páginas não dá saltos.
- **Restaurar o padrão e Desfazer.** No cabeçalho da etapa aberta fica o botão *Restaurar o padrão* (a seta que volta). Ele restaura só essa etapa. Em uma janela pequena, o botão fica no cabeçalho da janela. Então *Desfazer* aparece acima do papel; uma janela pequena continua aberta. Ele restaura exatamente o que *Restaurar o padrão* alterou; em *Cabeçalho e rodapé*, também o nome da empresa. O que você escolheu em outra etapa depois disso permanece.
- **Linha de status sem data de status.** Se você escolher uma *Linha de status* em *Barras e linha do tempo* enquanto o projeto não tem data de status, *Definir como hoje* define a data de status como hoje. Ou escolha uma data. O aplicativo então recalcula de imediato, como F5.
- **Recolher a barra lateral.** Com o botão ao lado da lista ou com `Ctrl+\` você recolhe a barra lateral para um trilho estreito com as etapas. Um clique em uma etapa ou no papel abre essa etapa como uma pequena janela. Arraste a janela pelo cabeçalho se ela cobrir algo; ela permanece ao lado do trilho e acima do botão *Exportar PDF*. Embaixo à esquerda fica então o botão *Exportar PDF*. O papel fica livre desse botão: se uma folha chegar ao canto dele, o papel para acima dele.
- **Exportar.** *Exportar PDF* fica na parte inferior da barra lateral. O papel na tela é igual ao PDF: as mesmas páginas, e nomes e datas são truncados no mesmo ponto.
- **Planejamento não recalculado.** Se você alterar algo no planejamento sem F5 (e *Calcular automaticamente* estiver desligado), o papel ainda mostra o último cálculo. Acima do papel aparece então *O cronograma não foi recalculado. O PDF o recalcula primeiro.* Assim o PDF tem as novas datas e o papel ainda não. Clique em *Recalcular agora* (faz o mesmo que F5); depois disso o papel é igual ao PDF de novo.

## Usar sua própria fonte

1. Em *Fonte:*, escolha *Outra fonte…* no final da lista.
2. Escolha uma fonte da lista deste computador, ou clique em *Escolher arquivo…* e escolha um arquivo de fonte (.ttf ou .ttc). Se você escolher o arquivo regular e o negrito juntos, o relatório usa os dois.
3. A fonte agora está na lista como *Nome (fonte própria)*, e o relatório a usa.

O aplicativo guarda uma cópia neste dispositivo e coloca a fonte no PDF. Quem abrir o PDF vê o mesmo, mesmo sem essa fonte. Há uma fonte própria por vez; uma nova escolha substitui a anterior.

**Onde a lista do computador funciona.** Sempre no aplicativo de desktop. No navegador, só no Chrome e no Edge, depois que você dá permissão ao navegador. Em outros navegadores, escolha um arquivo de fonte.

**Nem toda fonte funciona.** Uma fonte que não pode ir para um PDF, uma fonte variável e uma fonte com contornos PostScript (muitos arquivos .otf) estão na lista com o motivo, e não podem ser escolhidas.

**Sem estilo negrito.** Se a fonte não tiver estilo negrito, o texto em negrito usa o estilo regular. O aplicativo avisa uma vez.

**A fonte sumiu.** Se a cópia neste dispositivo tiver sumido, por exemplo porque o armazenamento do navegador foi limpo, o relatório volta a usar Inter. O aplicativo avisa uma vez.

## Armadilhas e o que o aplicativo faz

**Ctrl+P abre Relatório.** Ctrl+P leva você à aba Relatório; não inicia uma exportação. Você exporta com *Exportar PDF*. Não há um comando de impressão separado no aplicativo: o caminho para o papel passa pelo PDF. Se Ctrl+P não funcionar (veja o passo 1), abre-se a caixa de diálogo de impressão do navegador, que imprime a tela, não o relatório.

**Nome da empresa: o que for digitado por cima não é mantido.** O campo *Nome da empresa no cabeçalho* na etapa *Cabeçalho e rodapé* começa com a empresa das configurações do projeto. O que você digitar por cima dele não é mantido. Não é possível digitar o autor aqui. Você altera os dois em *Configurações › Projeto › Configurações do projeto*, nos campos *Cliente/organização* e *Autor*, e confirma com *Aplicar*.

**Cores das barras: só para o relatório.** O relatório tem suas próprias *Cores das barras*, na etapa *Barras e linha do tempo*. Por padrão as barras são coloridas pelo caminho crítico, também quando sua tela tem outra escolha. O seu gráfico de Gantt na tela não muda. Se você escolheu *Como no modo de exibição* em *Tarefas e agrupamento*, as cores das barras seguem a sua tela.

**A variação sem linha de base.** Uma linha de base é uma cópia salva do seu planejamento com a qual você se compara depois; como salvar uma está em [Salvar e gerenciar uma linha de base](docs://howto-baseline-opslaan-en-beheren). Se você não tiver uma linha de base ativa, em vez de uma comparação aparece *Sem linha de base ativa — salve uma linha de base ou defina uma como ativa.*

**Linha de status sem data de status.** Se você escolher uma *Linha de status* enquanto o projeto não tem data de status, o relatório avisa com *Defina primeiro uma data de status* e não desenha linha. Defina a data de status com *Definir como hoje* ou escolha uma data, ou defina-a em *Planejamento › Linhas de base e progresso › Data de status*.

**O planejamento tem um laço.** Se o planejamento tiver um laço, a exportação não gera arquivo e o aplicativo mostra o erro.

**O papel vale para todos os relatórios.** Há uma única escolha de *Papel:* e *Orientação:*, compartilhada por todos os relatórios. A Visão geral de marcos e a Variação não têm escolha de papel própria: usam o que você definiu em outro relatório, A3 paisagem por padrão. Por isso escolha o papel primeiro em um relatório que o oferece, por exemplo o gráfico de Gantt, e depois volte.

**As configurações valem para todos os projetos.** Papel, fonte, tamanho da fonte, período e as demais escolhas são lembrados pelo aplicativo neste dispositivo, para todos os seus projetos. Elas não fazem parte do arquivo do projeto.

## Veja também

- [Escolher o período do relatório](docs://howto-rapportageperiode-kiezen): um relatório de próximas semanas ou de progresso sobre um certo trecho de tempo.
- [Criar e usar um layout](docs://howto-layouts-gebruiken): primeiro filtre ou agrupe, depois imprima com *Como no modo de exibição* ou com um layout.
- [Salvar e gerenciar uma linha de base](docs://howto-baseline-opslaan-en-beheren): a cópia com a qual a Variação se compara.
- [Resolver a sobrealocação](docs://howto-overbezetting-oplossen): o que fazer quando a Carga de recursos mostra semanas sobrecarregadas.
- [Opções de cálculo e convenções](docs://ref-rekenopties-en-conventies): por que uma tarefa é crítica ou quase crítica.
- [Tipos de relatório](docs://ref-rapporttypes): todos os tipos de relatório e suas opções.
