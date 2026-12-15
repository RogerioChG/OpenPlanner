# Tipos de relatório

Todo relatório da aba *Relatório*, com as opções que lhe pertencem: o que fazem, o valor inicial, o que muda no relatório e onde você as encontra. Como criar um relatório e salvá-lo como PDF está em [Criar e imprimir um relatório](docs://howto-rapport-maken-en-afdrukken).

## Como funciona a janela do relatório

Abra a aba *Relatório* (ou pressione Ctrl+P). No gráfico de Gantt, à esquerda fica uma barra lateral com a lista *Tipo de relatório*, cinco etapas e, embaixo, o botão *Exportar PDF*; à direita fica o papel. Nos outros relatórios, à esquerda fica a coluna *Relatório* com a lista *Tipo de relatório*, o bloco *Resumo* com as contagens, o bloco *Opções do relatório* e, embaixo, o botão *Exportar PDF*; à direita fica o relatório. O que você vê na tela vai para o PDF.

**Tipo de relatório** — qual relatório você vê. Escolha entre onze relatórios. Padrão: *Gráfico de Gantt*. Onde: *Relatório*, no alto da barra lateral ou da coluna *Relatório*.

**Exportar PDF** — gera o PDF. Efeito: o resultado é só um PDF; o aplicativo não envia nada para a impressora. Se o planejamento estiver desatualizado, o aplicativo calcula primeiro. Se o cálculo der erro, por exemplo por causa de um laço nas relações, o botão não gera arquivo e mostra o erro. Onde: *Relatório*, na parte inferior da barra lateral ou da coluna *Relatório*.

**Guardado.** O aplicativo guarda todas as opções do relatório neste dispositivo, para todos os seus projetos. Elas não pertencem ao arquivo do projeto. Só o campo *Nome da empresa no cabeçalho* do gráfico de Gantt não é guardado.

**Planejamento atual.** Os relatórios usam o último cálculo. Se o planejamento mudou desde então, os relatórios de tabela mostram no alto *O cronograma mudou desde o último cálculo — pressione Calcular (F5) para obter os valores atuais.* Se nada nunca foi calculado, aparece *Ainda não calculado — pressione Calcular (F5) para obter datas e folgas.* Se o projeto estiver na visualização *Datas como registradas*, os relatórios mostram as datas do arquivo de origem e uma faixa avisa isso.

**Abreviações.** *du* são dias úteis. *TF* é folga total, *FF* folga livre.

**Duração e restante.** As colunas *Rest* e *Duração* mostram a duração na medida da tarefa, como na tabela. No perfil OPS, uma tarefa em dias aparece em d (*2.5d*) e uma tarefa horária em h (*40h*). Nos perfis P6 e MSP, *Duração* e *Rest* seguem a opção *Exibição da duração*, assim como a latência no relatório *Saúde do cronograma*. Uma tarefa de resumo na EAP mostra dias úteis.

## Papel e orientação

**Papel:** — o tamanho do papel do PDF. Escolha entre quatro grupos, cada tamanho com as suas dimensões: ISO A (A4, A3, A2, A1), ISO B (B4 250 × 353 mm, B3 353 × 500 mm), US (ANSI) (Letter 8.5 × 11 in, Legal 8.5 × 14 in, Tabloid (ANSI B) 11 × 17 in, ANSI C 17 × 22 in, ANSI D 22 × 34 in, ANSI E 34 × 44 in) e US architectural (ARCH) (Arch A 9 × 12 in, Arch B 12 × 18 in, Arch C 18 × 24 in, Arch D 24 × 36 in, Arch E 36 × 48 in). Padrão: A3. Um tamanho que esta versão não conhece (por exemplo, de uma versão mais nova) vira A3. Efeito: as páginas são montadas para esse tamanho. Há uma escolha para todos os relatórios: o que você escolhe para um relatório vale também para os outros. Em A4 retrato, uma tabela larga fica pequena, porque a tabela é ajustada à largura da página. Onde: a etapa *Página* (gráfico de Gantt) ou *Opções do relatório* (os relatórios de tabela).

**Orientação:** — paisagem ou retrato. Escolha entre *Paisagem* e *Retrato*. Padrão: *Paisagem*. Efeito: como em *Papel:*. Onde: o mesmo lugar de *Papel:*.

**Fonte:** — a fonte de todo o texto do relatório. Escolha entre *Inter (padrão)*, *Liberation Sans (como Arial)*, *Carlito (como Calibri)*, *Liberation Serif (como Times New Roman)* e *Liberation Mono (monoespaçada)*, além da sua própria fonte e *Outra fonte*…. Padrão: Inter. Efeito: a tela e o PDF usam essa fonte, e o PDF a contém, por isso imprime igual em qualquer computador. As fontes ao lado da Inter têm as mesmas larguras de caractere da fonte entre parênteses; Liberation Mono as da Courier New. Você escolhe a sua própria fonte com *Outra fonte…*: deste computador ou de um arquivo; o aplicativo guarda uma cópia neste dispositivo. Um caractere que a fonte escolhida não tem vem da Inter. Como em *Papel:*, há uma escolha para todos os relatórios; o aplicativo a guarda neste dispositivo e não no arquivo do projeto. Onde: o mesmo lugar de *Papel:*.

## Gráfico de Gantt

O planejamento como gráfico de barras, com uma tabela à esquerda e uma linha do tempo à direita, em mais páginas se necessário. À direita fica o papel com cabeçalho da página, tabela, linha do tempo e legenda; o papel é o mesmo do PDF. As opções estão em cinco etapas na barra lateral. Como trabalhar com elas está em [O gráfico de Gantt](docs://howto-rapport-maken-en-afdrukken#the-gantt-chart). Abaixo estão as opções por etapa.

### Tarefas e agrupamento

**Quais tarefas** — quais linhas vão para o papel. Escolha entre *Todas as tarefas*, *Como no modo de exibição* e um layout. Padrão: *Todas as tarefas*. Efeito: *Todas as tarefas* dá a árvore inteira de tarefas. *Como no modo de exibição* pega o filtro, o agrupamento, a ordenação, os grupos recolhidos, as colunas e as cores das barras do seu gráfico de Gantt. Um layout define as linhas com o filtro, o agrupamento e a ordenação dele; o seu gráfico de Gantt não muda.

**Período personalizado** — o intervalo de tempo no papel, para cada escolha em *Quais tarefas*. Padrão: desligado, então toda a duração do projeto. Efeito: ligado mostra *A partir de* e *Até*, começando no primeiro início e no último término do planejamento. Então só as tarefas que tocam o período ficam no papel, e o eixo de tempo vai exatamente pelo período; uma barra ou linha de relação que passa dele é cortada na borda. Uma fase fica enquanto uma das suas tarefas cair nela. Abaixo aparece quantas tarefas caem fora do período. Se nada cair no período, aparece *Nenhuma tarefa no período personalizado — escolha outras datas ou desative Período personalizado.* Veja [Escolher o período do relatório](docs://howto-rapportageperiode-kiezen).

**Por recurso** — só com um layout que agrupa por recurso, como o *Diagrama de recursos* integrado. Cada recurso tem a sua própria faixa, com as suas tarefas abaixo, por início. O bloco conta *Recursos:*, *Atribuições:* e *Sem recurso:* (com um período, também *Fora do período:*). As linhas de relação ficam então desligadas, porque uma tarefa pode aparecer em mais de uma faixa, e *Caminho crítico* continua ligado. Com estas quatro opções:

- **Cada recurso em uma nova página** — Padrão: desligado. Efeito: cada recurso começa em uma nova página, para você entregar uma folha por equipe ou funcionário.
- **Incluir tarefas sem recurso** — Padrão: desligado. Efeito: as tarefas sem recurso vêm como a última faixa, para ver o que ainda não tem ninguém.
- **Agrupar por tipo de recurso** — Padrão: desligado. Efeito: primeiro uma faixa por tipo de recurso (mão de obra, equipe, subempreiteiro, equipamento, material), e dentro dela por recurso.
- **Mostrar unidades/dia e curva** — Padrão: ligado. Efeito: as colunas *Unid./d* e *Curva* depois do nome da tarefa. Se houver pouco espaço para a linha do tempo, o relatório deixa essas colunas de fora e diz *As colunas Unid./d e Curva foram omitidas: …*.

### Colunas

**Colunas** — as colunas da tabela, da mesma lista da tabela do aplicativo. Padrão: EAP, Nome da tarefa, Duração, Início, Término e Conclusão. O nome da tarefa é obrigatório. Com *Copiar colunas de* você pega as colunas da aba Tabela ou da tabela ao lado do Gantt.

**Nome da tarefa** — *Truncar* ou *Completo*. Padrão: *Truncar*. Efeito: *Truncar* corta os nomes na *Largura da coluna de nome*; *Completo* deixa a coluna crescer com o nome mais longo.

### Barras e linha do tempo

**Nomes das tarefas ao lado das barras** — Padrão: ligado. Efeito: o nome da tarefa ao lado da barra.

**Datas ao lado das barras** — Padrão: desligado. Efeito: um rótulo por barra com o nome e as datas (*nome | início até término*), com o mesmo texto de data das colunas Início e Término; um marco recebe uma data, só ao lado do nome completo. Nada vai à esquerda da barra. Se o rótulo inteiro couber dentro da barra, ele vai para lá: o nome à esquerda, as datas à direita. Se a barra passar da janela de tempo, conta a parte no papel; se ela atravessar várias folhas, o rótulo precisa caber em uma folha. O nome e as datas precisam ficar cada um em uma única cor da barra: não atravessando a fronteira do progresso, uma mudança de cor ou uma pausa em uma barra dividida. Cada um recebe a cor de texto que se lê sobre aquela cor, assim na parte concluída vale a cor de texto do trabalho concluído. Uma tarefa hammock nunca leva o rótulo dentro da barra. Caso contrário, o rótulo inteiro vai à direita da barra, na mesma folha. Se não couber ali, só o nome aparece, também na mesma folha, cortado com … se necessário; o nome nunca é encurtado para abrir espaço para as datas. Separado do botão *Datas ao lado das barras* na tela.

**Progresso na barra** — Padrão: ligado. Efeito: a parte concluída, escura na barra. Uma tarefa concluída não recebe faixa de folga.

**Mostrar folga** — Padrão: ligado. Efeito: a folga como uma faixa atrás das barras não críticas.

**Mostrar sobreposição da linha de base** — Padrão: desligado. Efeito: uma barra fina na cor da linha de base abaixo da barra da tarefa, só para as tarefas que estão na linha de base ativa.

**Cores das barras** — do que depende a cor de uma barra. Escolha entre *Caminho crítico*, *Por tarefa — automático* e *Por categoria*, com uma lista *Campo de categoria* para *Por categoria*. Padrão: *Caminho crítico*. Efeito: só o relatório; o seu gráfico de Gantt não muda. Com *Como no modo de exibição*, as cores das barras seguem a sua tela. Se o campo escolhido não existir neste projeto, aparece *Este campo não existe neste projeto. A categoria de trabalho está sendo usada temporariamente.*

**Dependências** — Padrão: ligado. Efeito: desenha as linhas de relação entre as barras.

**Caminho crítico** — Padrão: ligado. Efeito: controla só as linhas de relação vermelhas entre duas tarefas críticas e a linha da legenda. As próprias barras seguem *Cores das barras*.

**Linha de status** — Escolha entre *Nenhuma*, *Linha da data de status* e *Linha de progresso*. Padrão: *Nenhuma*. Efeito: *Linha da data de status* desenha uma linha na data de status; *Linha de progresso* desenha a linha em zigue-zague que se curva por tarefa em direção ao seu progresso. Se o projeto não tiver data de status, aparece *Defina primeiro uma data de status*, com *Definir como hoje* e um campo de data.

**Fins de semana** — Padrão: ligado. Efeito: sombreia fins de semana e feriados na linha do tempo, desde que a escala deixe os dias distinguíveis.

**Mostrar só dias úteis** — Padrão: desligado. Efeito: fins de semana e feriados são pulados no eixo de tempo deste relatório. Separado da mesma opção do gráfico de Gantt na tela.

### Página

**Papel**, **Orientação** e **Fonte** — veja *Papel e orientação* acima.

**Tamanho da fonte** — tamanho do texto e da tabela. Escolha entre 90%, 100%, 110% e 125%. Padrão: 100%. Efeito: com uma fonte maior, texto, linhas e tabela crescem e a linha do tempo perde largura.

**Ajuste** — *Ajustar à largura* ou *Escala fixa*. Padrão: *Ajustar à largura*. Efeito: *Ajustar à largura* encaixa a linha do tempo inteira na largura da folha; com *Linha do tempo na horizontal* (1 a 8 páginas) você a espalha por mais folhas lado a lado. *Escala fixa* dá a cada dia uma *Largura por dia* fixa.

### Cabeçalho e rodapé

**Nome da empresa no cabeçalho** — Padrão: a empresa das configurações do projeto. Efeito: só o cabeçalho do relatório; o que você digitar sobre ele não é guardado.

**Autor (do projeto)** — somente leitura.

**Repetir cabeçalho em cada página** — Padrão: ligado. Efeito: ligado coloca o cabeçalho da página em todas as páginas; desligado, só na primeira.

**Repetir rodapé em cada página** — Padrão: ligado. Efeito: ligado coloca o rodapé (nome do projeto, data de impressão e legenda) em todas as páginas; desligado, só na última.

**Legenda** — Padrão: ligado. Efeito: a legenda no rodapé.

## Visão geral dos marcos

Todos os marcos do projeto em uma tabela. *Opções do relatório* mostra só *Papel:*, *Orientação:* e *Fonte:*. O bloco *Resumo* conta *Marcos*, *Obrigatórios* e *Atrasados*. As colunas são *EAP*, *Nome*, *Tipo* (*Automático*, *Início* ou *Término*), *Data*, *Restrição/prazo*, *Folga*, *Obrigatório* e *Status*. O status é *Atrasado* se a restrição for violada, o prazo for perdido ou a folga total for negativa; caso contrário *Crítico* se o marco for crítico segundo a definição de crítico do projeto; caso contrário *No prazo*. Sem marcos, aparece *Não há marcos neste projeto.*

## Variação

O planejamento atual ao lado da linha de base ativa, para tarefas-folha. *Opções do relatório* mostra só *Papel:*, *Orientação:* e *Fonte:*. O bloco *Resumo* conta *Tarefas*, *Mais tarde* e *Mais cedo* e mostra *Término do projeto: +3 dias úteis* (a diferença em dias úteis entre o término da linha de base e o término atual). As colunas são *EAP*, *Nome*, *Início da linha de base*, *Término da linha de base*, *Início atual*, *Término atual*, *Δ início (du)*, *Δ término (du)* e *Status*. O status segue o término: *Mais tarde* se o término for posterior ao da linha de base, *Mais cedo* se for anterior, caso contrário *No prazo*. *Nova* é uma tarefa que não está na linha de base, *Excluída* uma tarefa que está na linha de base mas não está mais no planejamento. Sem linha de base ativa, aparece *Sem linha de base ativa — salve uma linha de base ou defina uma como ativa.*

## Visão de curto prazo

O que roda ou começa no período: a lista para a reunião semanal. Opções em *Opções do relatório*.

**Período do relatório:** — a janela do relatório. Padrão: *Próximo mês*. Efeito: o relatório contém as atividades não concluídas que tocam o período, mesmo que se estendam por todo o período, além das atividades atrasadas de antes do dia de referência, desde que o término do período não seja anterior ao dia de referência.

**Quase crítico ≤ (du):** — o limiar para *Quase crítico*. Número de 0 a 60. Padrão: 5. Efeito: uma tarefa com mais de 0 e no máximo esse número de dias úteis de folga total conta como quase crítica. Com 0, conta apenas o que a opção de cálculo do projeto *Marcar quase crítico* marca.

O bloco *Resumo* conta *Atividades*, *Atrasadas*, *Em andamento*, *Deveria ter começado*, *Começando*, *Crítica* e *Quase crítico*. O status por linha, sempre em relação ao dia de referência: *Atrasada* (não concluída e o término é antes do dia de referência), *Deveria ter começado* (não iniciada, mas o início era antes do dia de referência), *Em andamento*, *Começando* (ainda não iniciada, começa na janela). As colunas são *EAP*, *Nome*, *Início*, *Término*, *Rest*, *Concl*, *FT (du)* (TF), *Crítica*, *Recursos* e *Status*.

## Críticas e quase críticas

As tarefas que determinam o término do projeto e as que estão quase nessa condição. Opção em *Opções do relatório*.

**Quase crítica ≤ (du):** — Padrão: 5. Número de 0 a 60. Efeito e significado como na *Previsão*. O subtítulo indica o limite escolhido.

O relatório contém as tarefas não concluídas que são críticas (segundo o planejamento e a definição de crítica do projeto) ou quase críticas, ordenadas por caminho de folga, depois por folga total e depois por início. O bloco *Resumo* conta *Crítica*, *Quase crítico*, *Cadeias críticas* e *Tarefas folha*. As colunas são *EAP*, *Nome*, *Início*, *Término*, *Rest*, *FT (du)*, *FL (du)*, *Caminho* e *Status*. A coluna *Caminho* mostra o caminho de folga se a opção de cálculo *Múltiplos caminhos de folga* estiver ativada; caso contrário, um traço.

## Relatório de progresso

Onde o projeto está na data de status. Opções em *Opções do relatório*.

**Período do relatório:** — Padrão: *Mês passado*. Efeito: *Concluídas no período anterior* conta dentro do período. *Começam no próximo período* olha à frente a partir da data de status, até *Previsão até*; com um período *Último*, tão à frente quanto o período olha para trás.

**Quase crítica ≤ (du):** — Padrão: 5. Como na previsão.

O bloco *Resumo* mostra *Data de status*, *Período*, *Previsão até*, *Término da linha de base*, *Término previsto*, *Δ término (du)*, *Planejado* (com *(linha de base)* ou *(cronograma atual)*), *Real*, e as contagens *Concluída*, *Em andamento*, *Não iniciada*, *Atrasada* e *Crítica*. Planejado e real são ponderados pela duração das tarefas. O planejado mede uma tarefa contra a linha de base ativa se ela estiver nela; caso contrário, contra o planejamento atual. Mostra *(linha de base)* assim que pelo menos uma tarefa ponderada vier da linha de base; caso contrário, *(cronograma atual)*. As seções são *Concluídas no período anterior*, *Em andamento*, *Começam no próximo período*, *Atrasadas* e *Atividades críticas em aberto*; uma tarefa pode estar em mais de uma seção. Cada seção tem as mesmas colunas: *EAP*, *Nome*, *Término da linha de base*, *Término previsto*, *Concl*, *Rest*, *FT (du)*, *Crítica* e *Status*. O status por linha é *Concluída*, *Em andamento*, *Não iniciada*, *Deveria ter começado* ou *Deveria ter terminado*.

## Curva de progresso

Onde o projeto está, em uma única folha: quatro indicadores, uma curva S do progresso e as tarefas em risco. Opções em *Opções do relatório*, ao lado de *Papel:*, *Orientação:* e *Fonte:*.

**Ponderação:** — *Dias úteis* ou *Custo*. Padrão: *Dias úteis*. Efeito: define quanto cada tarefa conta em *Concluída* e na curva S.

- *Dias úteis* — cada tarefa conta pela sua duração em dias úteis.
- *Custo* — cada tarefa conta pelo seu custo. Esse é o mesmo custo da coluna *Total* da tabela de recursos: o custo por hora de um recurso vezes as horas em que ele trabalha na tarefa, mais o valor de um recurso de custo. Os custos de um hammock também contam. Uma tarefa sem custo não conta. O custo de mão de obra segue o trabalho ao longo do tempo, inclusive uma distribuição de horas ajustada: se um recurso trabalha o dobro na primeira metade de uma tarefa, a maior parte do custo também cai ali. Os custos seguem as horas que o aplicativo lança na tarefa, por dia, como a tabela de recursos as lança; dentro de um dia, distribuem-se uniformemente pelo tempo de trabalho da tarefa. O que um dia útil mais curto causa depende de como a tarefa conta a sua duração. Se a tarefa tem duração em dias e a convenção *Duração em dias úteis* está ativada (o padrão no OpenPlanner), cada dia útil conta como um dia inteiro: um dia útil mais curto recebe a mesma parcela do custo que um normal. Se a tarefa tem duração em horas, ou se essa convenção está desativada, um dia útil mais curto tem menos trabalho e, portanto, carrega menos custo. Durante uma pausa em que o aplicativo não lança trabalho na tarefa, o custo não sobe; uma tarefa marcada como concluída lança o seu trabalho também em uma pausa registrada (veja *Real*). A quantidade de um recurso de custo é distribuída uniformemente pelo trabalho da tarefa; para um marco, o valor inteiro conta no momento do marco. Ao salvar uma linha de base, o aplicativo também guarda essa distribuição de custo por tarefa. A linha planejada segue essa distribuição salva: mudanças posteriores no planejamento, como uma pausa ou marcar uma tarefa como concluída, não a alteram. Uma tarefa incluída depois da linha de base não conta nessa linha. 100% permanece o custo total atual; se os custos mudaram desde a linha de base, a linha planejada termina acima ou abaixo de 100%. Se a linha de base não tem distribuição de custo salva (uma linha de base anterior a essa funcionalidade, uma linha de base de um arquivo importado do MS Project ou P6, ou uma linha de base de quando o projeto ainda não tinha custos), a linha planejada é uma estimativa: por tarefa com datas de linha de base, o custo atual distribuído uniformemente pelo tempo de trabalho entre o início e o término da linha de base, contado do modo como a tarefa conta a sua duração (em horas ou em dias úteis); um marco conta o seu valor no momento salvo. Uma tarefa incluída depois da linha de base também não conta aqui. A legenda então diz *Planejado (linha de base, estimativa)* e uma nota de rodapé explica isso; salve a linha de base de novo para obter uma linha exata. Para *Real*, uma tarefa ganha a parte do seu custo que corresponde ao seu % concluída informado; isso é uma estimativa. No topo está escrito *Ponderado pelo custo*, *Visão geral* mostra *Custo total*, e é acrescentado um indicador *Custo agregado (estimativa)*: o valor ganho, com o valor planejado na data de status abaixo. Os valores não têm moeda, porque um projeto não tem moeda. Se o projeto não tem custos, um aviso informa isso e o relatório não desenha curva. Um custo por hora negativo (um crédito, como um desconto) conta com o seu sinal, exatamente como na tabela de recursos: duas atribuições de oito horas a 10 e −2 custam 64 juntas, e 64 é então 100%. Uma tarefa pode, portanto, custar zero ou menos no total; então ela conta para baixo. Uma curva pode, portanto, subir acima de 100% por um tempo, ou cair; o eixo se estende para caber, com passos maiores quando a curva fica muito acima de 100%. Se todos os custos somam zero ou menos, não existe um 100% utilizável: um aviso informa o total e o relatório não desenha curva. Se os créditos quase anulam os custos, o pequeno total restante é o 100%. Se esse total está tão perto de zero que não pode ser distinguido de arredondamento no cálculo, um aviso informa o total e o relatório não desenha curva.

O bloco *Visão geral* mostra *Data de status*, *Término da linha de base*, *Término previsto* e *Δ término (du)*. Abaixo dele estão quatro indicadores:

- *Concluída* — o progresso real, ponderado como diz *Ponderação:*. Abaixo está o progresso planejado na data de status. Sem linha de base, o *planejado* vem do planejamento atual e é seguido de *(cronograma atual)*. O número fica vermelho quando você está atrás do plano.
- *Atrasado* — tarefas abertas que já deveriam ter começado ou terminado segundo o planejamento, ou que terminam depois da linha de base. Abaixo está quantas delas são críticas.
- *Folga negativa* — tarefas abertas com folga total abaixo de zero. Abaixo está a maior folga negativa.
- *Próximo marco* — o primeiro marco aberto, com a sua data e em quantos dias corridos. Se o marco for anterior à data de status, mostra há quantos dias, em vermelho.

A curva S mostra o progresso acumulado de 0 a 100%, ponderado como diz *Ponderação:*. Com *Custo*, o valor que é 100% é mostrado abaixo da curva:

- *Planejado (linha de base)* — tracejada: progresso segundo a linha de base ativa. Sem linha de base não há linha planejada.
- *Real* — contínua, até a data de status. O aplicativo não guarda o progresso por semana. A linha é, portanto, uma estimativa: por tarefa, o progresso segue uniformemente do início real até a conclusão atual. Com *Custo*, a linha se chama *Real (estimativa)* e a conclusão segue o trabalho como o aplicativo o lança na tarefa, como na tabela de recursos: durante uma pausa a linha fica plana. Uma tarefa marcada como concluída lança o seu trabalho em todo o seu intervalo real, também em uma pausa registrada, então, para essa tarefa, a linha pode subir durante essa pausa. Cada conclusão ganha a parcela de custo que a distribuição de custo da tarefa lhe dá.
- *Faixa-alvo: das datas mais cedo às datas mais tarde* — a área entre o progresso se cada tarefa seguir as suas datas mais cedo, e o progresso se cada tarefa seguir as suas datas mais tarde. Se *Real* estiver abaixo da faixa, você está atrás do que ainda é possível sem atraso. Se o projeto tem créditos e você pondera pelo custo, a faixa se chama *Faixa-alvo: custo nas datas mais cedo e nas datas mais tarde*. Ela então mostra dois cenários de custo: todas as tarefas nas suas datas mais cedo, e todas as tarefas nas suas datas mais tarde. Um planejamento sem atraso pode então ficar fora dela, por exemplo quando um crédito cai cedo e o trabalho cai tarde. *Real* abaixo da faixa então não significa necessariamente que você está atrasado; uma nota de rodapé abaixo da curva diz isso. Se o planejamento não foi calculado, não há faixa, e aparece uma linha *Datas mais cedo*.
- *Data de status* — uma linha vertical.

A tabela *Tarefas em risco: em atraso ou com folga negativa* lista as tarefas abertas de *Atrasado* e *Folga negativa*, com a menor folga primeiro. As colunas são *EAP*, *Nome*, *Término da linha de base*, *Término previsto*, *Δ término (du)*, *FT (du)*, *Crítica* e *Atrasado*.

## Saúde do planejamento

Uma verificação do próprio planejamento quanto a erros e valores incomuns, com a avaliação DCMA de 14 pontos no topo. Opções em *Opções do relatório*.

**Folga alta > (du):** — Número de 1 a 365. Padrão: 44. Efeito: uma tarefa não concluída com folga total maior que esse valor cai em *Folga alta*.

**Duração longa > (du):** — Número de 1 a 365. Padrão: 44. Efeito: uma tarefa não concluída, que não seja marco, com duração maior cai em *Duração longa*.

**Latência > (du):** — Número de 0 a 365. Padrão: 10. Efeito: uma relação com mais latência cai em *Latência longa*. Uma latência negativa (avanço) é sempre informada.

**Quase crítica ≤ (du):** — Número de 0 a 60. Padrão: 5. Efeito: determina a verificação *Quase crítico*.

A seção *Avaliação DCMA de 14 pontos* vem primeiro. Ela segue os quatorze testes da US Defense Contract Management Agency, com as fórmulas e os limites do seu *EVMS Program Analysis Pamphlet* (DCMA-EA PAM 200.1, outubro de 2012). Para cada ponto você vê *Quantidade*, *De* (o total sobre o qual se contou), *Valor*, *Limite*, *Resultado* e *Detalhe*. O resultado é *Aprovado*, *Sinalizado* ou *n/a*; para n/a o motivo está no detalhe. Um sinalizado não é uma falha: o manual o chama de motivo para olhar mais a fundo. Os limites em *Opções do relatório* não se aplicam a essa seção; ela sempre usa os limites do manual.

Ela conta tarefas folha não concluídas, sem marcos e hammocks, e as relações que chegam a essas tarefas. A nota acima do relatório traz os dois números. Os quatorze pontos:

- *Lógica*: tarefas sem predecessora ou sucessora. Limite: no máximo 5%.
- *Avanços*: relações com latência negativa. Limite: nenhum.
- *Latências*: relações com latência positiva, por menor que seja. Limite: no máximo 5%.
- *Tipos de relação*: a parcela de relações FS. Limite: pelo menos 90%.
- *Restrições rígidas*: tarefas com uma restrição obrigatória ou um MSO, MFO, SNLT ou FNLT. Limite: no máximo 5%.
- *Folga alta*: tarefas com mais de 44 dias úteis de folga total. Limite: no máximo 5%. Precisa de um cálculo.
- *Folga negativa*: tarefas com folga total abaixo de 0. Limite: nenhum. Precisa de um cálculo.
- *Duração alta*: tarefas mais longas que 44 dias úteis. Conta a duração da linha de base se a tarefa estiver na linha de base ativa; caso contrário, a duração atual. Limite: no máximo 5%.
- *Datas inválidas*: um início real ou término real posterior à data de status, ou um início previsto ou término previsto anterior à data de status. Limite: nenhum. Precisa de uma data de status.
- *Recursos*: tarefas sem recurso. Limite: nenhum. Somente se o projeto usa recursos; caso contrário, n/a.
- *Tarefas não cumpridas*: entre as tarefas que a linha de base diz que deveriam estar concluídas até a data de status, a parcela que termina mais tarde ou está prevista para mais tarde. Limite: no máximo 5%. Precisa de uma data de status e de uma linha de base ativa.
- *Teste do caminho crítico*: o aplicativo estende uma tarefa crítica em 100 dias úteis e recalcula, em uma cópia, sem alterar o projeto. O teste passa se a última tarefa do projeto então não terminar antes dessa tarefa. Ele testa a tarefa crítica não concluída com o início mais cedo; o detalhe nomeia a tarefa e quantos dias úteis o término se deslocou. Na visualização *Datas como registradas* este teste é n/a (*não calculado*): o teste calcula, e o relatório então mostra as datas do arquivo de origem. Pressione Calcular (F5) e o teste roda de novo.
- *CPLI*: (comprimento do caminho crítico + folga) / comprimento do caminho crítico. O comprimento conta os dias úteis da data de status até o término da última tarefa; a folga é a diferença com o término de linha de base dessa tarefa, ou a folga calculada se a tarefa não estiver na linha de base. Limite: pelo menos 0,95. Precisa de uma data de status.
- *BEI* (índice de execução da linha de base): o número de tarefas concluídas na data de status, dividido pelo número que a linha de base diz que deveria estar concluído até então, mais as tarefas sem linha de base. Limite: pelo menos 0,95. Precisa de uma data de status e de uma linha de base ativa.

Dois pontos diferem do manual porque o aplicativo não tem o conceito: *Duração alta* conta cada tarefa não concluída, já que o manual a limita ao período detalhado de planejamento (planejamento em ondas sucessivas), e *Recursos* olha apenas para recursos atribuídos, não para custos. O manual não dá número para o teste do caminho crítico; os 100 dias úteis são escolha do aplicativo.

As verificações estão nesta ordem, com a sua gravidade. Erro: *Folga negativa*, *Prazo não cumprido*, *Restrição violada* e *Progresso inconsistente* (início ou término real posterior à data de status, início ou término previsto anterior à data de status, 100% sem término real, término real mas não 100%, progresso sem início real). Aviso: *Sem predecessora (início aberto)* e *Sem sucessora (término aberto)* (não marcos), *Duração longa*, *Antecipação (latência negativa)*, *Restrição rígida* (uma restrição obrigatória ou um MSO, MFO, SNLT ou FNLT), *Progresso fora de sequência* e *Tarefa não cumprida (em relação à linha de base)*. Informação: *Quase crítico*, *Folga alta*, *Latência longa*, *Relação diferente de FS* e *Sem recurso* (somente se o projeto usa recursos). O relatório olha apenas para tarefas folha que não são hammocks. O bloco *Resumo* conta *Sinalizações DCMA*, *Erros*, *Avisos*, *Informações*, *Tarefas folha* e *Relações*; abaixo da seção DCMA estão uma seção *Visão geral* (por verificação, a gravidade e a quantidade) e uma seção *Constatações* (cada tarefa ou relação). Sem cálculo, faltam as verificações que precisam de folga.

## Carga de recursos

Por recurso, por semana ou por mês, o necessário contra o disponível. Opções em *Opções do relatório*.

**Período do relatório:** — Padrão: *Duração do projeto*. Efeito: cada semana ou mês que toca o período é incluído por inteiro. Assim, uma linha mostra o mesmo número que o histograma.

**Agregação:** — Escolha entre *Semanal* e *Mensal*. Padrão: *Semanal*. Efeito: uma linha por semana do calendário (coluna *Semana de*, com a segunda-feira) ou por mês do calendário (coluna *Mês*).

**Somente períodos superalocados** — Padrão: desligado. Efeito: ligado mostra apenas as semanas ou os meses com pelo menos um dia superalocado.

As colunas são *Recurso*, *Tipo*, *Semana de* ou *Mês*, *Necessário*, *Disponível*, *Variação* (disponível menos necessário; negativo é uma falta), *Pico/dia* e *Superalocado*. *Necessário* é a soma dos dias-unidade. Entram apenas semanas ou meses com demanda. O bloco *Resumo* conta *Recursos*, *Semanas* ou *Meses*, *Semanas superalocadas* ou *Meses superalocados* e *Recursos superalocados*.

## Atribuições de recursos

Por recurso, as atividades às quais ele está vinculado: o que esta equipe ou este guindaste está fazendo? Opções em *Opções do relatório*.

**Período do relatório:** — Padrão: *Duração do projeto*. Efeito: com um período, entram apenas as atribuições de atividades que tocam o período, mais o trabalho atrasado de antes do dia de referência. *Duração do projeto* não filtra por data.

**Incluir tarefas concluídas** — Padrão: desligado. Efeito: ligado inclui também as atribuições de atividades concluídas.

As linhas são por recurso e, dentro de um recurso, por início. O bloco *Resumo* conta *Recursos*, *Atribuições* e *Tarefas sem recurso*. As colunas são *Recurso*, *Tipo*, *EAP*, *Nome*, *Início*, *Término*, *Rest.*, *Unid./dia*, *Concl.*, *Crítica* e *Status*. *Recurso* e *Tipo* aparecem só na primeira linha de um recurso. O status de cada linha é o mesmo do Relatório de progresso: *Concluída*, *Em andamento*, *Não iniciada*, *Deveria ter começado* ou *Deveria ter terminado*.

## Resumo da EAP

O planejamento agregado por elemento da EAP: a visão gerencial. Opções em *Opções do relatório*.

**Nível:** — até qual nível a EAP é mostrada. Escolha entre *EAP completa* e os níveis 1 a 8. Padrão: nível 2. Efeito: o subtítulo diz *Até o nível 2*.

**Mostrar atividades** — Padrão: desligado. Efeito: ligado mostra também as próprias tarefas-folha abaixo de cada elemento.

As colunas incluem *EAP*, *Nome*, *Início*, *Término*, *Início da linha de base*, *Término da linha de base*, *Duração*, *Concl.*, *Δ término (du)*, *FT mín*, *Ativ.* (número de atividades), *Crít.*, *Ativo* e *Concluído*. Início e término de uma tarefa de resumo vêm do último cálculo. O progresso é ponderado pela duração sobre as tarefas-folha. *FT mín* (TF) e as contagens referem-se às tarefas-folha abaixo. O bloco *Resumo* conta *Elementos da EAP* e *Atividades*.

## Tarefas nos relatórios de tabela

Cinco relatórios de tabela podem mostrar parte das tarefas: *Previsão (look-ahead)*, *Crítico e quase crítico*, Relatório de progresso, *Atribuições de recursos* e *Resumo da EAP*. Em *Opções do relatório* há a lista *Tarefas:*. Cada relatório lembra a sua própria escolha.

**Todas as tarefas** — Padrão. Efeito: o relatório considera todo o planejamento, como antes.

**Como no modo de exibição** — Efeito: o relatório usa o filtro do seu gráfico Gantt atual. Sem filtro na tela, nada muda.

**Layout: …** — um layout com filtro, de *Gerenciar layouts* ou um já incluído. Efeito: o relatório usa o filtro desse layout; o seu gráfico Gantt não muda. Se você excluir o layout ou remover o filtro dele, o relatório volta a mostrar todas as tarefas, com um aviso. Enquanto os seus layouts ainda estão sendo lidos, o relatório espera e você ainda não pode criar um PDF. Se a leitura falhar, continua assim: escolha *Todas as tarefas* ou outra fonte.

O filtro escolhe as atividades do mesmo modo que a tela: as tarefas-folha que correspondem ao filtro, com as respectivas tarefas de resumo acima. No topo do relatório, e no PDF, aparece então, por exemplo, *12 de 40 atividades, filtradas como no modo de exibição.* Elementos da EAP vazios não entram nessa contagem; hammocks só em *Atribuições de recursos*, que mostra as atribuições delas. As contagens e o bloco *Visão geral* cobrem apenas essas atividades. No Relatório de progresso, *Término da linha de base* e *Término previsto* são então o último término das atividades escolhidas, e não do projeto. Em *Crítico e quase crítico*, *Cadeias críticas* conta apenas as cadeias que passam pelas atividades escolhidas. No *Resumo da EAP*, o início, o término, a duração e o progresso de um elemento que não mostra todas as suas atividades são calculados sobre as atividades mostradas; um hammock mostrado conta para início, término e duração, não para progresso. O período *Duração do projeto* continua sendo o planejamento inteiro.

*Saúde do cronograma*, *Curva de progresso* e *Carga de recursos* sempre consideram o planejamento inteiro: a verificação DCMA, a curva e a carga de um recurso só fazem sentido para o conjunto.

## Período do relatório

Quatro relatórios de tabela trabalham com um *Período do relatório:*: *Previsão (look-ahead)*, Relatório de progresso, *Carga de recursos* e *Atribuições de recursos*. Cada relatório lembra o seu próprio período. Abaixo da lista estão *A partir de* e *Até*, com as datas que a escolha produz. O gráfico Gantt, também com o layout Diagrama de recursos, não tem lista, mas a caixa de seleção *Período personalizado* (veja acima).

**Dia de referência.** Um período com *Próximo* ou *Último* conta a partir da data de status do projeto, ou de hoje se não houver data de status. Então os relatórios de tabela mostram *Nenhuma data de status definida — o relatório usa a data de hoje (…).* Se você alterar a data de status, a janela acompanha. Os dois dias entram no período.

**Próxima semana, Próximas 2 semanas, Próximas 4 semanas, Próximas 6 semanas, Próximas 8 semanas, Próximas 12 semanas** — a partir do dia de referência, com 7 dias por semana. Com data de status quinta-feira, 20 de maio, *Próxima semana* vai de 20 a 26 de maio e *Próximas 4 semanas* de 20 de maio a 16 de junho.

**Última semana, Últimas 2 semanas, Últimas 4 semanas, Últimas 6 semanas, Últimas 8 semanas, Últimas 12 semanas** — as mesmas seis, mas contadas para trás: 7 dias por semana, até o dia de referência. *Últimas 2 semanas* vai de 7 a 20 de maio, com 20 de maio como dia de referência.

**Próximo mês, Mês passado** — um mês do calendário para a frente ou para trás, até um dia antes da mesma data no outro mês. *Próximo mês* vai até 19 de junho, com 20 de maio como dia de referência; *Mês passado* vai de 21 de abril a 20 de maio.

**Duração do projeto** — do primeiro início ao último término do planejamento.

**Personalizado** — o seu próprio período. Efeito: *A partir de* e *Até* viram dois campos de data. Eles começam com as datas da escolha que você acabou de fazer. A data de término não pode ser anterior à data de início (*A data de término é anterior à data de início.*) e os dois campos precisam estar preenchidos (*Preencha as duas datas.*). Se a entrada não estiver correta, o relatório continua no último período válido.

## Veja também

- [Criar e imprimir um relatório](docs://howto-rapport-maken-en-afdrukken): todo o caminho, do tipo de relatório ao PDF.
- [Escolher o período do relatório](docs://howto-rapportageperiode-kiezen): passos e exemplos.
- [Opções de cálculo e convenções](docs://ref-rekenopties-en-conventies): o que significam crítico e quase crítico.
- [Atualizar o progresso](docs://howto-voortgang-bijwerken): a data de status e a linha de base com que os relatórios trabalham.
- [Resolver a sobrealocação](docs://howto-overbezetting-oplossen): o que fazer com as semanas superalocadas da Carga de recursos.
- [Formatos de importação e exportação](docs://ref-import-exportformaten): o PDF ao lado dos outros formatos.
- [De Vaart Apartment Complex](examples://showcase-appartementencomplex.ifc): duas linhas de base com progresso e uma data de status, para analisar o relatório de variação.
