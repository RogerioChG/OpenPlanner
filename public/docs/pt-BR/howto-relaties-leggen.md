# Adicionando relações

Objetivo: vincular tarefas entre si, para que uma tarefa só comece quando o trabalho anterior a ela terminar, e adicionar um tempo de espera (latência) entre elas, quando necessário.

## Quando você precisa disso

Sem relações, o aplicativo não sabe que o pedreiro só pode começar depois que a fundação for concretada. Todas as tarefas então começam no início do projeto, e a data de término não significa nada. Uma **relação** registra essa ordem. A primeira tarefa é a **predecessora**, a segunda é a **sucessora**.

Você adiciona relações ao montar um planejamento, quando uma tarefa é incluída ou quando duas atividades acabam se revelando dependentes uma da outra. Uma **latência** é um tempo de espera entre duas tarefas, como o concreto que precisa curar ou um contrapiso que precisa secar.

A relação padrão é **FS** (Término-Início): a sucessora só pode começar depois que a predecessora terminar. O aplicativo também conhece SS, FF e SF, que ligam um início ou um término a um início ou um término; com SS (Início-Início), por exemplo, o reboco só pode começar depois que as instalações prediais tiverem começado.

Uma relação é um limite inferior: a sucessora pode começar mais tarde, nunca mais cedo. Sem latência, o aplicativo calcula assim. Com FS, a sucessora começa no primeiro dia útil após o término da predecessora; com SS, no dia de início da predecessora. Com FF, a sucessora termina no dia de término da predecessora; com SF, no dia de início dela; o aplicativo então conta para trás pela duração da sucessora. Se uma tarefa tiver várias predecessoras, vale a data mais tardia.

Não tem certeza de qual tipo você precisa? Abaixo da escolha do tipo, uma frase com os nomes reais das tarefas explica, por exemplo: *Metselwerk só começa depois que Fundering terminar.* Escolha outro tipo e a frase muda com ele. Você a vê na janela *Tipo de relação*, no bloco *Dependências* e nas colunas *Predecessoras* ou *Sucessoras*.

## Passos

Há quatro maneiras de adicionar uma relação. Elas criam a mesma relação; escolha a que melhor se adapta à sua situação.

### Vinculando tarefas selecionadas

Útil quando você trabalha na tabela de tarefas ou quer colocar uma série de tarefas em sequência de uma só vez.

1. Verifique se a tabela de tarefas mostra as tarefas na ordem da cadeia: a predecessora acima da sucessora.
2. Clique na primeira tarefa, mantenha Ctrl pressionado (⌘ em um Mac) e clique nas outras tarefas. Tarefas listadas uma abaixo da outra também podem ser selecionadas com Shift.
3. Pressione Ctrl+F2 (⌘+F2 em um Mac) ou escolha *Página Inicial › Tarefas › Vincular ▾ › Vincular tarefas selecionadas*. O mesmo botão também está em *Planejamento › Relações*.

O aplicativo cria uma relação Término-Início sem latência entre cada tarefa e a seguinte, na ordem da lista na sua tela: a primeira vira a predecessora da próxima, esta a predecessora da seguinte, e assim por diante. A ordem em que você clica não importa. Você as vê como setas no Gantt e na coluna *Predecessoras*; uma notificação só aparece se o aplicativo recusar uma relação. Se uma das relações já existir, o aplicativo informa isso e adiciona as outras mesmo assim. Um *Desfazer* remove todas. O botão funciona a partir de duas tarefas selecionadas.

### Desenhando uma relação no Gantt

Útil quando você adiciona muitas relações em sequência.

1. Escolha *Página Inicial › Tarefas › Vincular ▾ › Desenhar relação*. Acima do planejamento aparece o aviso *Modo de vínculo: arraste de uma barra para outra no Gantt para criar uma relação. Esc para sair.*
2. Pressione a barra da predecessora e arraste até a barra da sucessora. Uma linha tracejada com uma seta acompanha o seu movimento.
3. Solte o botão. Aparece uma pequena janela *Tipo de relação* com o tipo (FS por padrão) e uma caixa para a latência.
4. Altere o tipo ou a latência, se necessário, e pressione Enter ou clique fora dela. A relação é criada.
5. Adicione a próxima logo em seguida: o modo permanece ativo. Você para com Esc, com o botão *Parar* no aviso ou escolhendo *Desenhar relação* novamente.

Se você pressionar Esc na janela *Tipo de relação*, nada é registrado. Para uma única relação você não precisa ativar o modo: mantenha Shift pressionado enquanto arrasta de barra em barra. *Iniciar relação a partir daqui* no menu de clique com o botão direito em uma barra ativa o modo de vínculo; o arrasto você ainda faz por conta própria. Na aba *Tabela*, sem o Gantt, *Desenhar relação* fica desativado.

### Adicionando uma relação no painel de propriedades

Útil quando você está olhando para uma tarefa e quer adicionar as predecessoras ou sucessoras dela.

1. Clique com o botão direito na tarefa, na tabela de tarefas ou na sua barra, e escolha *Atribuir predecessoras…* ou *Atribuir sucessoras…*. As mesmas duas opções estão em *Página Inicial › Tarefas › Vincular ▾* quando uma tarefa está selecionada. O painel *Propriedades* abre, o bloco *Dependências* rola até a vista e a direção já está definida. Continue no passo 4.
2. Ou: selecione a tarefa e clique em *Adicionar relação* no bloco *Dependências* do painel *Propriedades*. Se você não vir o painel, ative-o com *Exibição › Painéis › Propriedades*.
3. Deixe a direção em *Predecessora* se a outra tarefa vem antes, ou escolha *Sucessora*.
4. Digite parte do nome da outra tarefa. Escolha a certa com as setas do teclado e Enter, ou clique nela.
5. Escolha o tipo (FS por padrão) e preencha uma latência, se necessário.
6. Pressione Enter ou clique no visto (*Criar relação*).

As relações da tarefa são então listadas em *Dependências*, em duas listas separadas: predecessoras e sucessoras. Cada linha mostra o número EAP da outra tarefa, o tipo e a latência.

**Várias de uma vez.** No passo 4 você pode marcar mais tarefas. Clique em uma tarefa da lista e ela recebe um visto, enquanto a lista continua aberta; clique de novo para remover o visto. Com o teclado, Enter marca a tarefa; depois digite uma nova busca para a próxima. As tarefas escolhidas aparecem como etiquetas abaixo da lista, com um X para remover uma delas. Tipo, latência e direção valem para todas as tarefas escolhidas, e o botão de confirmação passa a se chamar, por exemplo, *Adicionar 2 predecessoras*. Um *Desfazer* remove todas. Se uma das relações for recusada, por exemplo porque já existe, o aplicativo informa isso; as outras são adicionadas mesmo assim, e a recusada permanece marcada.

### Digitando relações na coluna Predecessoras

Útil quando você trabalha rápido com o teclado e conhece os números EAP.

1. Clique no **+** à direita do cabeçalho da tabela de tarefas (*Adicionar coluna*) e, em *Relações*, escolha a coluna *Predecessoras*. A coluna *Sucessoras* funciona da mesma forma.
2. Na coluna *Predecessoras*, clique na célula da sucessora.
3. Digite o número EAP da predecessora e o tipo, por exemplo `2.6 FS`; você pode omitir o espaço (`2.6FS`). Coloque a latência logo depois: `2.6 FS+1d`. Separe várias predecessoras com ponto e vírgula ou vírgula: `3.1 FS; 3.2 SS+2d`.
4. Pressione Enter.

O que você digita substitui a célula inteira. Se já houver predecessoras nela, digite-as também (veja as armadilhas). Se você pressionar Enter ou F2 na célula em vez de digitar, abre-se um campo que mantém as relações existentes: você busca uma tarefa pelo número EAP ou pelo nome e escolhe o tipo e a latência de cada relação.

### Definindo ou alterando a latência

Você digita uma latência na caixa ao lado do tipo, em qualquer uma das formas acima. Você altera uma latência existente em *Dependências*: clique na caixa da latência, digite o novo valor e pressione Enter.

- `3` ou `3d`: 3 dias úteis. Um final de semana não conta. O aplicativo mostra `+3d`.
- `3ed`: 3 dias corridos. O final de semana conta. Esta é a unidade para algo que segue em andamento sem que se trabalhe nele, como concreto que também cura no sábado e no domingo.
- `-1`: uma latência negativa (avanço). A sucessora pode começar um dia antes, e as tarefas se sobrepõem.
- `4h`: 4 horas de trabalho; o aplicativo mostra como `+4h`. O aplicativo conta exatamente no horário de trabalho, também depois de uma tarefa em dias. Se a predecessora termina na sexta-feira às 16:00, a sucessora começa na segunda-feira às 11:00.
- `1.5`: um dia e meio útil. Uma latência em dias pode ser fracionada.
- `50%`: metade da duração da predecessora. O aplicativo recalcula isso a cada cálculo, exato ao minuto.

Com FS, a latência conta a partir do término da predecessora; com SS, a partir do início dela; e com FF, a partir do término. Uma latência em tempo de trabalho conta no calendário que *Calendário da latência* escolher, por padrão o da predecessora (veja [Opções de cálculo e convenções](docs://ref-rekenopties-en-conventies)).

Exemplo: o concreto da fundação precisa curar antes que o pedreiro possa trabalhar sobre ele, então *Pour foundation → Foundation brickwork* recebe uma relação FS com latência `3`. Se a concretagem for na sexta-feira, 18 de junho de 2027, a alvenaria começa depois de **Calcular** na quinta-feira, 24 de junho: segunda a quarta são tempo de espera. Com `3ed`, o final de semana conta e a alvenaria começa na terça-feira, 22 de junho.

### Finalmente: recalcular

Uma nova relação ainda não move nenhuma barra; a barra de status diz *Desatualizado — recalcule (F5)*. Pressione **Calcular** (F5), por exemplo por *Página Inicial › Agendamento › Calcular*. Só então as sucessoras recebem as novas datas. Se quiser que o aplicativo faça isso por você, ative [Calcular automaticamente](settings://autoCalc) em *Configurações › Projeto › Configurações do aplicativo*, grupo *Planejamento*.

## Armadilhas e o que o aplicativo faz

**A cadeia segue a lista.** *Vincular tarefas selecionadas* vincula de cima para baixo, como a lista está agora, também quando você a ordena ou agrupa. Se uma tarefa posterior deve ser a predecessora, ordene de outra forma, ou escolha *Atribuir predecessoras…* ou *Atribuir sucessoras…* no menu do botão direito. Ao agrupar por recurso, uma tarefa aparece sob cada equipe. Se uma tarefa selecionada então aparecer tanto acima quanto abaixo de outra tarefa selecionada, a ordem não é fixa e nada é vinculado; em vez disso você recebe uma mensagem. O mesmo vale para dois marcos selecionados em uma série de marcos recolhida: expanda a série primeiro. Se as tarefas devem começar ao mesmo tempo, escolha *Iniciar juntas* no mesmo menu: a tarefa selecionada mais acima vira a referência e cada uma das outras recebe uma relação início-início sem latência. *Concluir juntas* faz o mesmo com uma relação término-término, para que terminem ao mesmo tempo.

**Digitar na coluna apaga o que estava ali.** Se a célula contém `3.4 FS; 3.2 FS` e você digita apenas `3.2 FS`, a relação com 3.4 desaparece, sem aviso. Digite todas as predecessoras, use Enter ou F2 para acrescentar a elas, ou desfaça com Ctrl+Z.

**Um ciclo.** Se você adicionar uma relação que leva de volta a uma tarefa anterior na cadeia, o planejamento nunca poderia começar. O aplicativo recusa essa relação: *Esta relação criaria um ciclo no planejamento (…) e não foi criada*, com as tarefas do ciclo entre parênteses. Primeiro exclua a relação que fecha o ciclo.

**Uma tarefa em relação à sua própria fase.** Uma relação entre uma tarefa e a tarefa de resumo sob a qual ela está não é possível. O aplicativo informa *Não é permitida uma relação entre uma tarefa e sua própria tarefa de resumo ancestral (pai ou avô).*

**Uma relação sobre uma fase.** Para o cálculo, o aplicativo coloca essa relação em cada tarefa da fase. Se a fase é a predecessora com FS ou FF, a sucessora espera pela tarefa da fase que termina por último. Com SS ou SF, ela espera pela tarefa que começa por último, não pelo início da fase. Se você quer que a sucessora siga o início da fase, coloque a relação na tarefa da fase que começa primeiro. Se a fase é a sucessora, cada tarefa da fase precisa atender à relação por si mesma. Com FF ou SF, isso vale também para uma tarefa que poderia ter sido feita bem antes. É melhor colocar essa relação na tarefa da fase que termina por último. Se você mover uma tarefa para dentro ou para fora da fase, as relações que se aplicam a essa tarefa também mudam.

**Duplicata.** Se a relação já existir, o aplicativo informa *Essa relação já existe* e nada muda.

**Mensagens mais curtas na coluna.** A coluna *Predecessoras* dá as mesmas recusas com um texto mais curto abaixo da célula: *Esta alteração criaria um ciclo no planejamento.*, *Esta relação já existe.* ou *Uma tarefa não pode ter uma relação com sua própria tarefa de resumo.* Se você digitar apenas um número EAP, como `3.1`, falta o tipo e a célula mostra *Use, por exemplo, 1.2 FS+2d.* A célula permanece aberta; corrija a entrada ou pressione Esc para cancelar.

**Latência ilegível.** Uma entrada ilegível, como uma palavra, não é salva: a caixa volta ao valor anterior. Uma fração é legível: `1.5` é um dia e meio útil, e o aplicativo não arredonda.

## Veja também

- [Rastrear um caminho](docs://howto-pad-traceren): trazer para a vista a cadeia de predecessoras e sucessoras.
- [Caixa de diálogo de tarefa e painel de propriedades](docs://ref-taak-eigenschappen): os campos de relações e latência no painel e na caixa de diálogo.
