# Atalhos de teclado

Todas as combinações de teclas do aplicativo, agrupadas como na janela *Atalhos de teclado*. As teclas são fixas: você não pode reatribuí-las. Como trabalhar com o mouse e os menus está nos guias passo a passo; aqui você consulta uma tecla.

## Como ler esta lista

**Mac.** Onde este artigo diz Ctrl, use Cmd (⌘) em um Mac. Alt é Option (⌥). Em um Mac, a janela *Atalhos de teclado* mostra os símbolos ⌥, ⇧ e ⌘ no lugar de Alt, Shift e Ctrl. Ctrl também funciona no aplicativo em um Mac.

**Combinação exata.** O aplicativo compara Ctrl, Shift e Alt exatamente. Ctrl+Alt+S, portanto, não faz nada: as teclas devem coincidir precisamente com a lista.

**Abrir a janela.** Pressione Ctrl+/ ou escolha *Configurações › Atalhos de teclado › Atalhos de teclado*. Ctrl+/ também fecha a janela novamente. A janela é somente leitura. Ela não mostra todas as teclas listadas aqui: das teclas da tabela, apenas as seis primeiras entradas, e não as teclas de caixa de diálogo na parte inferior deste artigo.

**Quando uma tecla não funciona.** Cada entrada indica suas restrições. Três regras valem quase em todos os casos:

- Em um campo de entrada, uma lista suspensa ou uma caixa de texto, o aplicativo não intercepta as teclas, então você pode simplesmente digitar. Exceções: F5, Ctrl+S, F11 e Esc durante a apresentação também funcionam em um campo. Se o foco estiver em uma lista suspensa fechada, as teclas com Ctrl também funcionam, por exemplo Ctrl+Z após uma escolha (não Ctrl+Delete e Ctrl+Backspace). Isso não vale em uma lista aberta nem em uma caixa de diálogo. No aplicativo instalado (desktop e a versão web no site) isso também vale para Ctrl+Shift+S, Ctrl+O e Ctrl+N.
- Enquanto uma caixa de diálogo ou outra janela estiver aberta, as teclas marcadas *Não em uma caixa de diálogo* abaixo não funcionam. Isso vale também para o tour, a caixa de boas-vindas e as perguntas que aguardam resposta, como a pergunta se deseja salvar suas alterações e a confirmação ao instalar uma extensão. A maioria dessas teclas também não funciona no modo de apresentação. Exceção: as teclas de edição Ctrl+C, Ctrl+V, Ctrl+Z, Ctrl+Y e Delete/Backspace funcionam durante a apresentação.
- As trocas de documento (Ctrl+1 a 9, Ctrl+N, Ctrl+O) também não funcionam enquanto *Arquivo › Configurações do projeto* tiver alterações que você ainda não confirmou com *Aplicar*. Descarte-as ou aplique-as antes.

## Arquivo

**F5** — *Calcular*: recalcula o planejamento, como o botão *Calcular* (*Página Inicial › Agendamento › Calcular*). Também funciona em um campo de entrada.

**Ctrl+S** — *Salvar*: salva o projeto. Também funciona em um campo de entrada.

**Ctrl+Shift+S** — *Salvar como*: pergunta onde o arquivo deve ser gravado. Em uma versão de desenvolvimento, não funciona em um campo de entrada.

**Ctrl+O** — *Abrir*: abre um arquivo, normalmente em uma nova aba. Não em uma caixa de diálogo e não com as configurações do projeto não aplicadas.

**Ctrl+N** — *Novo projeto*: abre a janela *Novo projeto*. Não em uma caixa de diálogo e não com as configurações do projeto não aplicadas.

O aplicativo instalado (desktop e a versão web no site) também bloqueia algumas teclas do navegador para que não atrapalhem: Ctrl+R e Ctrl+Shift+R (recarregar), F12, Ctrl+Shift+I e Ctrl+Shift+J (ferramentas do desenvolvedor), Ctrl+U (ver código-fonte) e Ctrl+G, Ctrl+F e Ctrl+L (localizar e barra de endereço). Ctrl+S, Ctrl+Shift+S, Ctrl+O, Ctrl+N e F5 vão para o próprio aplicativo.

## Editar

**Ctrl+C** — *Copiar*: copia as tarefas selecionadas. Somente com uma seleção. Não em uma caixa de diálogo. Não em *Arquivo*, não nas abas *Relatório* e *IFC* e não enquanto o painel de recursos completo estiver aberto. Na tabela de tarefas, Ctrl+C copia as células selecionadas e também as tarefas dessas células, para que você possa colá-las em outro planejamento.

**Ctrl+V** — *Colar*: cola as tarefas copiadas. Não em uma caixa de diálogo. Não em *Arquivo*, não nas abas *Relatório* e *IFC* e não enquanto o painel de recursos completo estiver aberto, porque a lista de tarefas não está visível ali. Na tabela de tarefas, cola as células. Se você copiou na tabela de tarefas de outro planejamento, cola essas tarefas.

**Ctrl+Z** — *Desfazer*. Não em uma caixa de diálogo: feche a janela antes.

**Ctrl+Y** ou **Ctrl+Shift+Z** — *Refazer*: repete o que você desfez. Não em uma caixa de diálogo.

**Delete** ou **Backspace** — *Excluir*: exclui as tarefas selecionadas. Somente com uma seleção. Não em uma caixa de diálogo. Não em *Arquivo*, não nas abas *Relatório* e *IFC* e não enquanto o painel de recursos completo estiver aberto, porque a lista de tarefas não está visível ali. Em uma célula da tabela de tarefas, Delete e Backspace apenas limpam o conteúdo da célula (veja *Tabela*).

**F2** — *Editar...*: abre a caixa de diálogo da primeira tarefa selecionada. Somente com uma seleção. Não em uma caixa de diálogo. Em uma célula da tabela de tarefas, F2 começa a editar a célula.

**Ctrl+A** — *Selecionar tudo*: seleciona todas as tarefas. Não em uma caixa de diálogo.

**Ctrl+F2** — *Vincular as tarefas selecionadas em cadeia*: cria uma relação término-início sem latência entre cada tarefa selecionada e a seguinte, na ordem da lista na tela. Somente com pelo menos duas tarefas selecionadas, todas visíveis. Não em uma caixa de diálogo. Não em *Arquivo*, não nas abas *Relatório* e *IFC* e não enquanto o painel de recursos completo estiver aberto, porque a lista de tarefas não está visível ali. Veja [Criando relações](docs://howto-relaties-leggen).

**Esc** — *Limpar seleção*: limpa a seleção e ao mesmo tempo desliga o modo de relação, o modo de divisão e o rastreamento de caminho, e fecha a caixa de diálogo da tarefa e a visão geral do projeto. Durante a apresentação, Esc só fecha a apresentação (veja *Exibição*). Em um campo de entrada, Esc não faz nada disso.

## Estrutura

**Alt+Shift+→** ou **Alt+→** — *Aumentar recuo*: torna as tarefas selecionadas um nível mais profundo na EAP. Somente com uma seleção, não em uma caixa de diálogo.

**Alt+Shift+←** ou **Alt+←** — *Diminuir recuo*: sobe as tarefas selecionadas um nível. Somente com uma seleção, não em uma caixa de diálogo.

Aumentar recuo, diminuir recuo e inserir acima ou abaixo de uma tarefa selecionada funcionam apenas na visão de árvore simples: sem filtro, agrupamento ou classificação. Em qualquer outra visão, o aplicativo recusa com uma mensagem, porque a ordem exibida então não é a ordem do projeto. Inserir sem seleção funciona em todas as visões.

**Insert** — *Inserir acima*: insere uma nova tarefa acima da tarefa selecionada mais alta, no mesmo nível. Sem seleção, a tarefa vai para o final, em todas as visões. Não em uma caixa de diálogo.

**Ctrl+I** — *Inserir abaixo*: insere uma nova tarefa abaixo da tarefa selecionada mais baixa, no mesmo nível. Sem seleção, a tarefa vai para o final. Não em uma caixa de diálogo.

**Ctrl+M** — *Adicionar marco*: adiciona um novo marco no final da lista, mesmo que você tenha uma tarefa selecionada. Não em uma caixa de diálogo.

**Alt+↑** — *Mover tarefa para cima*: move a primeira tarefa selecionada uma posição para cima dentro do seu nível. Somente com uma seleção, não em uma caixa de diálogo.

**Alt+↓** — *Mover tarefa para baixo*: o mesmo, uma posição para baixo.

## Exibição

**F11** — *Apresentação*: liga ou desliga o modo de apresentação. O aplicativo também pede à janela a tela cheia. Também funciona em um campo de entrada. No navegador, F11 não inicia a apresentação: o próprio navegador coloca a janela em tela cheia e o aplicativo permanece como está. F11 interrompe uma apresentação em execução no navegador.

**Esc** (durante a apresentação) — *Sair da apresentação*. Também funciona em um campo de entrada. Isso tem precedência sobre *Limpar seleção*.

**Ctrl+=** — *Aumentar zoom*: aumenta o zoom da linha do tempo em um passo fixo. Não em um campo de entrada.

**Ctrl+-** — *Diminuir zoom*: diminui o zoom em um passo fixo.

**+** ou **=** — *Aumentar zoom*: aumenta o zoom em 10% ao redor do meio da área do Gantt. Não em um campo de entrada, e somente quando a linha do tempo do Gantt está visível (portanto, não nas abas *Tabela*, *IFC* e *Relatório*).

**-** — *Diminuir zoom*: diminui o zoom em 10%. Mesmas restrições.

**0** — *Redefinir zoom*: volta o zoom ao padrão e rola para o início. Mesmas restrições.

**Ctrl+0** — *Ajustar ao projeto*: ajusta o zoom para que o projeto inteiro caiba na tela. Mesmas restrições.

**Ctrl+/** — *Mostrar atalhos*: abre e fecha a janela *Atalhos de teclado*. Também funciona quando outra caixa de diálogo está aberta, mas não durante o tour e a caixa de boas-vindas.

**Ctrl+Shift+H** — *Histograma*: liga ou desliga o histograma, como o botão *Histograma* (*Recursos › Histograma › Histograma* ou *Exibição › Painéis › Histograma*). O aplicativo lembra sua escolha.

**Ctrl+Shift+L** — *Painel de avisos*: liga ou desliga o painel de avisos, como o botão *Painel de avisos* (*Exibição › Painéis › Painel de avisos* ou *Planejamento › Agendamento › Painel de avisos*).

## Navegação

**Ctrl+P** — *Ir para a aba Relatório*: leva você à aba *Relatório*. Portanto, não é um comando de impressão. Não em uma caixa de diálogo.

**F1** — *Abrir ajuda*: abre *Arquivo › Ajuda*. Não em um campo de entrada e não em uma caixa de diálogo. Em uma janela, use o ponto de interrogação no canto superior direito: ele abre a Ajuda no artigo sobre essa janela (veja [A faixa de opções, aba por aba](docs://ref-lint), em *Ajuda*).

**Ctrl+1** até **Ctrl+9** — *Alternar documento*: vai para o primeiro até o nono documento aberto. Se esse documento não existir, nada acontece. Não em uma caixa de diálogo e não com as configurações do projeto não aplicadas.

**Ctrl+Home** — *Ir para a data de status ou para hoje*: rola a linha do tempo para que uma data fique à esquerda da visão. Essa é a data de status, se você tiver definido uma; caso contrário, hoje. Zoom e o início da linha do tempo permanecem como estavam. Se uma célula da tabela de tarefas tiver o foco, Ctrl+Home vai para a primeira célula da tabela (veja *Tabela*).

## Tabela

Essas teclas funcionam na tabela de tarefas (na aba *Tabela* e na tabela à esquerda do Gantt) quando uma célula tem o foco. A janela *Atalhos de teclado* mostra as seis primeiras entradas; as demais não aparecem nela.

**Tab** e **Shift+Tab** — *Próxima célula/célula anterior*: vai para a célula seguinte ou anterior, e no fim de uma linha para a próxima linha. Na última célula (Tab) ou na primeira (Shift+Tab), o foco sai da tabela.

**Enter** ou **F2** — *Editar célula*: abre o editor da célula. Se a célula for somente leitura, a tabela mostra uma mensagem.

**Uma letra, um dígito ou outro caractere** — *Digitar substitui o conteúdo da célula*: começa a editar e substitui o conteúdo pelo que você digitar.

**Insert** — *Inserir acima*: insere uma tarefa acima da linha ativa.

**Delete** ou **Backspace** — *Limpar conteúdo da célula*: limpa o conteúdo das células selecionadas, não a própria tarefa. A janela *Atalhos de teclado* lista apenas Delete.

**Esc** — *Limpar seleção*: move o foco para a tabela como um todo, para que o próximo Tab saia dela, e também limpa a seleção como descrito acima.

**Teclas de seta** — vão para a célula acima, abaixo, à esquerda ou à direita. Adicione Shift para estender a seleção.

**Home** e **End** — para a primeira ou última coluna da linha. Com Ctrl acrescentado, para a primeira célula da primeira linha e a última célula da última linha. Adicione Shift para estender a seleção.

**Page Up** e **Page Down** — uma altura de tela para cima ou para baixo. Adicione Shift para estender a seleção.

**Enter** (durante a edição) — confirma a entrada e vai para a mesma coluna na linha seguinte. Shift+Enter vai para a linha anterior.

**Esc** (durante a edição) — cancela a edição sem manter a entrada.

A tabela de recursos tem tratamento próprio de teclas entre os campos de entrada; isso não está nesta lista.

## Campo de data e calendário

Estas teclas não estão na janela *Atalhos de teclado*. Elas funcionam em todo campo de data e em uma célula de data da tabela que você estiver editando. Veja [Inserindo uma data](docs://howto-datum-invoeren).

**Alt+↓** (em um campo de data) — abre o calendário. Assim, em um campo de data, Alt+↓ não move uma tarefa.

**Seta esquerda e seta direita** (no calendário) — um dia para trás ou para a frente; ao contrário em um idioma que se lê da direita para a esquerda.

**Seta para cima e seta para baixo** (no calendário) — uma semana para trás ou para a frente.

**Home** e **End** (no calendário) — o primeiro ou último dia da semana.

**Page Up** e **Page Down** (no calendário) — um mês para trás ou para a frente. Com Shift, um ano.

**Enter** ou **espaço** (no calendário) — escolhe o dia. Em uma caixa de diálogo, Enter então não confirma a caixa de diálogo.

**Esc** (no calendário) — fecha o calendário sem escolha. A caixa de diálogo ou a célula ao redor permanece aberta.

**Tab** e **Shift+Tab** (no calendário) — percorrem os botões do calendário e o dia.

## Caixas de diálogo e outras janelas

Estas teclas não estão na janela *Atalhos de teclado*.

**Esc** — fecha a caixa de diálogo mais alta (cancela). Também em *Arquivo* (Backstage), Esc fecha a tela, a menos que uma caixa de diálogo ou uma lista suspensa aberta esteja por cima.

**Enter** — confirma a caixa de diálogo mais alta, como o botão principal, nas caixas de diálogo que o suportam. Enter não faz isso em uma caixa de texto com várias linhas, em uma lista suspensa aberta nem durante a entrada IME.

**Esc** durante um gesto no Gantt — cancela uma caixa de seleção (a seleção permanece como estava) e um gesto de divisão (uma divisão já feita é desfeita).

**Enter** e **Esc** no seletor de tipo de relação — Enter confirma, Esc cancela.

**Seta esquerda e seta direita** na divisória entre a tabela de tarefas e a linha do tempo — movem a divisória 10 pixels por vez, 40 com Shift. A divisória deve ter o foco do teclado.

**Seta para cima e seta para baixo** na lista de recursos do histograma — escolhem o recurso anterior ou o seguinte. O campo do histograma deve ter o foco.

## Veja também

- [Fazendo e imprimindo um relatório](docs://howto-rapport-maken-en-afdrukken): por que Ctrl+P não abre uma janela de impressão.
- [Dividindo uma tarefa](docs://howto-taak-splitsen): o gesto de divisão que Esc cancela.
- [Apresentando em uma tela grande](docs://howto-presentatie): F11 e Esc na prática.
- [Ativando o salvamento automático](docs://howto-automatisch-opslaan): salvar com Ctrl+S junto ao salvamento automático.
- [Arrastar, deslocar e dar zoom no Gantt](docs://howto-gantt-bedienen): os gestos do mouse junto às teclas.
