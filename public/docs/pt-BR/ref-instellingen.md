# Configurações do aplicativo

Todas as configurações do aplicativo: o que cada uma faz, seu valor inicial, o que muda e onde você a encontra. Para as opções de cálculo de um projeto (perfil de cálculo, definição de crítico), veja [Opções de cálculo e convenções](docs://ref-rekenopties-en-conventies): elas pertencem ao arquivo do projeto, não ao aplicativo.

## Onde encontrar e como funcionam

O painel de configurações está em três lugares, e em todos eles é o mesmo painel: a engrenagem no alto da janela, *Configurações › Projeto › Configurações do aplicativo* e *Arquivo › Configurações do aplicativo*. À esquerda estão os grupos *Aparência*, *Formatos*, *Linha do tempo*, *Espaço de trabalho*, *Planejamento*, *Avisos*, *Avançado* e *Sobre o aplicativo*. Para cada configuração abaixo, o nome do grupo abre as configurações exatamente nessa configuração.

**Busca.** Digite parte do nome, uma palavra da explicação ou um termo do MS Project ou do P6, como *Tipo de tarefa*, na barra de busca no alto. Você então vê as configurações correspondentes de todos os grupos, sob um título por grupo. Na janela, o cursor já está na barra de busca. / ou Ctrl+F o devolve para lá, e Esc limpa a busca. Uma configuração que não tem efeito no momento, como *Divisão da tela* fora do modo *Posição*, aparece esmaecida nos resultados da busca, com o motivo abaixo dela.

**Alterada e redefinida.** Quando uma configuração difere do seu valor inicial, aparece um ponto antes do nome dela, e um botão à direita redefine o valor inicial. O botão *Somente alterados* mostra apenas essas configurações; o número depois dele é quantas são. *Idioma* não conta: não há valor inicial para ele que valha para todos. Para *Tema*, o valor inicial é *Escuro*; quando o OpenPlanner roda incorporado em um site, é o tema desse site.

**Imagens.** Para algumas configurações, cada opção é uma imagem com o nome embaixo. Clique em uma imagem para escolher essa opção. A imagem mostra o que muda no aplicativo, por exemplo, onde vão as abas de documento ou como uma barra é desenhada em volta de uma pausa.

Uma mudança tem efeito imediatamente. Não há botão *Aplicar* nem botão *Cancelar*.

**Válidas para todo o aplicativo, não por projeto.** Todas as configurações deste artigo valem para todos os seus projetos e pertencem a este dispositivo. O aplicativo as guarda no armazenamento do aplicativo ou do seu navegador, não no arquivo do projeto. Quem abrir o seu arquivo, portanto, verá as próprias configurações. Um navegador cujo armazenamento você limpa volta aos valores iniciais.

## Aparência

**Tema** — a combinação de cores da interface. Escolha entre *Escuro*, *Claro* e *Alto contraste*. Padrão: *Escuro*. Efeito: as cores de toda a interface, incluindo o Gantt e o histograma. Onde: [Aparência](settings://theme).

**Seguir o tema do sistema** — deixa que a combinação de cores do seu sistema operacional decida. Padrão: desativado. Efeito: o aplicativo fica *Claro* ou *Escuro*, conforme o seu sistema; os três cartões de tema ficam então desativados. *Alto contraste* não segue o seu sistema: você o escolhe por conta própria. Se você desativar esta opção, o tema que estava na tela naquele momento permanece. Onde: [Aparência](settings://theme), em *Tema*.

**Idioma** — o idioma da interface. Padrão: o idioma do seu navegador ou sistema, se o aplicativo o conhecer; caso contrário, inglês. Efeito: todos os textos do aplicativo; os idiomas são ordenados pelo código curto. Árabe e persa espelham a interface da direita para a esquerda. O idioma dos artigos de Ajuda você define à parte, em *Idioma da documentação*, em *Arquivo › Ajuda*. Onde: [Aparência](settings://language).

**Fonte** — a fonte de toda a interface. Escolha entre *Padrão*, *Sistema*, *Serif* e *Monoespaçada*. Padrão: *Padrão*. Efeito: títulos e textos da janela, e o texto do Gantt e do histograma. Um aplicativo web não segue sozinho a fonte do seu sistema; por isso você a escolhe aqui. Onde: [Aparência](settings://fontFamily).

**Tamanho do texto** — escala da interface. Escolha entre 90%, 100%, 110% e 125%. Padrão: 100%. Efeito: o texto e o layout da faixa de opções, dos painéis e das caixas de diálogo ficam maiores ou menores, e a altura das linhas da tabela e do Gantt acompanha. Não há opção acima de 125%, porque os rótulos dos botões na faixa de opções então quebram em várias linhas. Onde: [Aparência](settings://fontScale).

## Formatos

**Formato de data** — como as datas aparecem no aplicativo. Escolha entre *dd/mm/aaaa*, *dd-mm-aaaa*, *mm-dd-aaaa* e *aaaa-mm-dd*. Padrão: *dd/mm/aaaa*. Efeito: as datas na tabela, nas caixas de diálogo, nos relatórios e na impressão, e a ordem das três caixas em um campo de data. Arquivos e cálculos não mudam: só a exibição. Onde: [Formatos](settings://dateNotation).

**Moeda** — como os valores aparecem no aplicativo. Escolha entre *Real brasileiro (R$)*, *Dólar americano (US$)* e *Euro (€)*. Padrão: *Real brasileiro (R$)*. Efeito: os custos nos relatórios, o cabeçalho da coluna de taxa dos recursos e a moeda em uma exportação para o XML do MS Project. Os valores em si não mudam: nada é convertido. Onde: [Formatos](settings://currency).

**Formato de hora** — como os horários aparecem no aplicativo. Escolha entre *24 horas (13:00)* e *12 horas (1:00 PM)*. Padrão: *24 horas (13:00)*. Efeito: as horas na janela de calendário, a data e a hora das tarefas horárias (tabela, divisões, mensagens) e a escala de *Hora* no Gantt. Em um campo de hora você pode digitar qualquer uma das formas: *13:00*, *1300*, *13*, *1:00 PM* ou *1 pm*. Meia-noite como final do dia é *24:00* ou *12:00 AM*. Arquivos e cálculos não mudam: continuam em 24 horas. Onde: [Formatos](settings://timeNotation).

**Marcadores de data** — se um marcador acompanha as datas em *Início* e *Concluir*: `A` para uma data real, `*` para uma data com restrição. Escolha entre *Automático*, *Sempre ativado* e *Desativado*. Padrão: *Automático*, que fica ativado para um projeto com o perfil de cálculo *Primavera P6* e desativado nos demais. Efeito: a tabela de tarefas, a tabela na aba *Tabela* e os relatórios de tabela (na tela e em PDF, com a legenda como nota de rodapé). Só a exibição muda: copiar, exportar e o arquivo mantêm apenas a data. Cada marcador explicado: [Marcadores de data](docs://ref-tabelkolommen#date-markers). Onde: [Formatos](settings://dateMarkers).

**Exibição da duração** — em qual unidade a duração de uma tarefa é mostrada. No perfil OPS as opções estão desativadas, com o motivo abaixo delas: cada tarefa mostra a própria unidade. Com P6 e MSP a escolha fica ativa. Escolha entre *Automática (unidade própria de cada tarefa)*, *Sempre dias* e *Sempre horas*. Padrão: *Automática (unidade própria de cada tarefa)*. Efeito: a duração e a duração restante na tabela de tarefas, no painel de propriedades, nos rótulos das barras do Gantt, na dica de ferramenta, na impressão e nos relatórios, e a latência das relações. Com *Automática*, uma tarefa em dias mostra dias e uma tarefa horária mostra horas. Com *Sempre dias* ou *Sempre horas*, tudo fica nessa única unidade: o aplicativo converte usando as horas por dia do calendário da tarefa, por exemplo `2.25d` para uma tarefa de 18 horas com 8 horas por dia, arredondado para duas casas decimais. As partes e as lacunas de uma tarefa dividida seguem a escolha somente para uma tarefa horária: com *Sempre dias* elas aparecem em dias. Uma tarefa que conta em dias sempre mostra as partes e as lacunas em dias úteis, no painel de propriedades e no Gantt, também com *Sempre horas*, porque cada dia útil é um passo da divisão, por mais longo que seja. Um valor que você digitar em um campo de divisão é arredondado para a hora ou o dia útil inteiro mais próximo da tarefa; uma interrupção maior que zero continua valendo pelo menos um passo, e `0` remove a interrupção. Uma latência é convertida usando as horas por dia do calendário que a opção de planejamento para latência escolhe, ou 24 horas para tempo decorrido. Só a exibição muda; a tarefa e a relação mantêm a própria unidade. Se você deixar uma latência exibida sem alterar, ou digitar o mesmo valor de outra forma, o valor armazenado permanece. Um campo vazio ou `0` sem sinal remove a latência, também quando ela aparece como `+0d` ou `-0d`. Os horários ao lado de uma data permanecem. Onde você vê e escolhe a unidade por tarefa está descrito em *Permitir planejamento misto em dias/horas*. Onde: [Formatos](settings://durationDisplay).

**Semana começa em** — o primeiro dia da semana. Escolha entre *Segunda-feira* e *Domingo*. Padrão: *Domingo*. Efeito: o layout da semana e os números das semanas na escala temporal do Gantt e nos relatórios (a impressão do Gantt), a ordem dos dias da semana na janela *Calendários*, a primeira coluna e os números de semana do calendário em um campo de data (veja [Informar uma data](docs://howto-datum-invoeren)), e o primeiro dia da semana em uma exportação para o XML do MS Project. Onde: [Formatos](settings://weekStartDay).

## Linha do tempo

**Mostrar somente dias úteis** — compacta o eixo da linha do tempo. Padrão: desativado. Efeito: fins de semana e feriados do calendário do projeto são pulados, então uma tarefa de 5 dias úteis tem exatamente 5 colunas de largura. Desativado, o Gantt mostra em cinza os dias não úteis do calendário do projeto, também sob uma tarefa com calendário próprio; um bloco de feriados com três dias de largura ou mais recebe o nome, por exemplo *Bouwvak (Noord)*. Ativado, esses dias cinzas e nomes desaparecem. Os atalhos para *Ir para hoje* e *Ajustar ao projeto* passam então a contar também em dias úteis. O relatório tem uma caixa de seleção própria com o mesmo nome, que é independente desta configuração. Onde: [Linha do tempo](settings://compressNonWorkdays).

**Mostrar quartos de hora com zoom muito aproximado** — uma escala temporal extra e mais fina. Padrão: desativado. Efeito: você pode aproximar mais o zoom e a escala de horas ganha uma linha extra de quartos de hora. Arrastar uma barra de hora pode então encaixar em quartos de hora em vez de horas inteiras. Onde: [Linha do tempo](settings://quarterHourZoom).

**Barras de tarefa nas interrupções** — se uma tarefa horária é desenhada em blocos. Escolha entre *Nunca dividir*, *Dividir ao selecionar* e *Sempre dividir*. Padrão: *Dividir ao selecionar*. Efeito: a barra de uma tarefa horária é então desenhada por faixa de trabalho em vez de uma única faixa contínua. *Dividir ao selecionar* faz isso só para a tarefa selecionada. Diz respeito apenas a tarefas horárias; uma tarefa realmente dividida (com *Dividir tarefa*) mostra a interrupção independentemente desta configuração. Onde: [Linha do tempo](settings://barSplitMode).

**Rolagem e zoom** — o que a roda do mouse faz sobre o Gantt. Escolha entre *Posição*, *Teclas* e *Zoom + arrastar*. Padrão: *Zoom + arrastar*. Efeito: com *Zoom + arrastar* a roda aproxima o zoom em torno do cursor, Shift+roda rola pelas linhas, você desloca a linha do tempo arrastando o fundo, e Ctrl+arrastar (Cmd em um Mac) desenha uma caixa de seleção. Com *Posição* a função da roda depende de onde está o seu cursor; Ctrl+roda sempre dá zoom e Shift+roda sempre rola na horizontal. Com *Teclas* você escolhe por conta própria qual tecla faz o quê. A escolha também vale para a segunda linha do tempo da vista dividida. Onde: [Linha do tempo](settings://scrollMode).

**Divisão da tela** — onde está o cursor para qual função. No grupo só aparece no modo *Posição*; uma busca o mostra esmaecido. Escolha entre *Esquerda/direita*, *Cima/baixo* e *Canto superior direito*. Padrão: *Esquerda/direita*. Efeito: com *Esquerda/direita* a roda rola na vertical sobre a metade esquerda e na horizontal sobre a metade direita. Com *Cima/baixo* a roda rola na horizontal sobre os 30% superiores (perto da escala temporal) e na vertical abaixo deles. Com *Canto superior direito* a roda rola na horizontal no quadrante superior direito e na vertical no restante. Onde: [Linha do tempo](settings://positionDivision).

**Roda do mouse por tecla** — qual tecla pertence a qual função da roda. No grupo só aparece no modo *Teclas*; uma busca o mostra esmaecido. Para cada função você escolhe entre *Rolar*, *Ctrl + roda* ou *Shift + roda*. Padrão: *Vertical* é *Rolar*, *Zoom* é *Ctrl + roda* e *Horizontal* é *Shift + roda*. Efeito: se você escolher uma tecla que já está em uso, ela troca com a função que a tinha. Onde: [Linha do tempo](settings://modifierMap).

## Espaço de trabalho

**Estilo de troca de documento** — como você alterna entre projetos abertos. Escolha entre *Abas horizontais*, *Abas verticais* e *Pílula*. Padrão: *Abas horizontais*. Efeito: *Abas horizontais* coloca uma barra de abas sob a faixa de opções; *Abas verticais*, uma barra de projetos à esquerda; *Pílula*, um pequeno botão de projeto na barra de título. Onde: [Espaço de trabalho](settings://documentChrome).

**Trocar abas com a roda do mouse** — se a roda do mouse sobre a faixa de opções (abas e botões) troca de aba. Padrão: ativado. Efeito: ativado faz a roda para baixo ir para a próxima aba e a roda para cima para a anterior. Desativado faz a roda não fazer nada ali. Onde: [Espaço de trabalho](settings://ribbonWheel). Veja [A faixa de opções, aba por aba](docs://ref-lint).

**Ajustar colunas automaticamente** — as larguras de coluna da tabela de tarefas acompanham o conteúdo. Padrão: desativado. Efeito: cada coluna ajusta a largura aos valores dessa coluna, depois de abrir e após cada edição confirmada. Um cabeçalho de coluna longo fica então cortado. Se você arrastar uma coluna você mesmo, ela mantém a sua largura até você dar um duplo clique na borda da coluna. Onde: [Espaço de trabalho](settings://autoFitColumns). Veja [Ajustar as colunas da tabela](docs://howto-tabelkolommen-aanpassen).

## Planejamento

**Ativar modo de construção** — valores iniciais voltados à construção para novos projetos. Padrão: ativado. Efeito: ativado dá a um novo projeto o calendário *Calendário Brasil*, com os feriados nacionais brasileiros, permite escolher um feriado da construção civil ao gerar feriados holandeses, oferece os modelos de fases *Construção residencial* e *Construção comercial / reforma* e dá às novas tarefas a categoria de trabalho *Construção*. Desativado dá o calendário *Calendário padrão* sem feriados, apenas o modelo *Vazio* e a categoria de trabalho *Outro*. Uma nova tarefa sob uma tarefa-mãe que tem categoria de trabalho herda primeiro essa categoria; *Construção* ou *Outro* se aplica depois disso. As tarefas e os calendários existentes não mudam. Onde: [Planejamento](settings://constructionMode).

**Calcular automaticamente** — recalcula o planejamento assim que ele fica desatualizado. Padrão: desativado. Efeito: desativado significa que você pressiona *Calcular* (F5) por conta própria. Ativado faz o aplicativo recalcular o planejamento em uma fração de segundo após uma mudança nas tarefas, nas relações ou no calendário. Durante um gesto de arrastar ou enquanto você digita em um campo, o aplicativo espera e calcula uma vez quando você terminar. Depois de um cálculo com falha, ele só calcula de novo quando você mudar algo. Onde: [Planejamento](settings://autoCalc).

**Usar tipos de tarefa** — os campos de tipo de tarefa e de trabalho no aplicativo. Padrão: desativado. Efeito: ativado mostra o campo *Tipo de tarefa* em uma tarefa e a coluna de trabalho para as atribuições, e torna disponível a coluna de tabela *Tipo de tarefa*. Desativado os oculta; duração e unidades permanecem e o trabalho acompanha. Um projeto que já contém dados de tipo de tarefa ou de trabalho, por exemplo de um arquivo `.mpp` ou `.xer`, sempre os mostra, mesmo com a configuração desativada. Onde: [Planejamento](settings://taskTypes). Veja [Escolher um tipo de tarefa](docs://howto-werkregel-kiezen).

**Permitir planejamento misto em dias/horas** — se você escolhe a unidade por tarefa. Padrão: ativado. Efeito: ativado mostra a lista *Unidade de duração* ao lado da duração de cada tarefa. Desativado oculta essa lista. Onde: [Planejamento](settings://mixedDayHour). Veja [Planejar uma tarefa em horas](docs://howto-taak-in-uren-plannen).

**Dissolve** em uma tarefa de resumo — o que *Dissolver* faz com uma tarefa de resumo. Escolha entre *A fase inteira, com as subtarefas* e *Somente a linha de resumo*. Padrão: *A fase inteira, com as subtarefas*. Efeito: a fase inteira remove a tarefa de resumo com todas as suas subtarefas, como *Excluir*, e vincula cada predecessora de fora da fase a cada sucessora de fora da fase. Somente a linha de resumo remove só a tarefa de resumo: as suas subtarefas sobem um nível, para o lugar dela, e as relações próprias dela passam para a primeira e a última subtarefa, com o tipo e a latência. Onde: [Planejamento](settings://dissolveSummaryMode). Veja [Selecionar, excluir e desfazer tarefas](docs://howto-taken-selecteren-verwijderen).

## Avisos

**Mostrar uma explicação após abrir** — uma caixa de seleção por formato: *Arquivo do Primavera (.xer)*, *Arquivo do MS Project (.mpp)*, *MS Project XML*, *Primavera P6 XML* e *Arquivo CSV*. Padrão: todas ativadas. Efeito: ativado mostra uma janela com uma breve explicação do formato depois que você abre esse tipo de arquivo: o que o aplicativo assumiu, o que não assumiu e como salvar e gravar de volta funciona. *Não mostrar novamente para …* nessa janela desmarca a caixa aqui; aqui você a reativa. Um arquivo IFC, um exemplo e um projeto que um cliente MCP ou uma extensão abre nunca recebem essa explicação. Onde: [Avisos](settings://formatNotices). Veja [Abrir e salvar um arquivo](docs://howto-bestand-openen-en-opslaan).

## Avançado

**Permitir conexão MCP** — permite que um cliente MCP trabalhe com o seu planejamento. Padrão: desativado. Efeito: ativado mostra a guia *MCP* com a ponte MCP, para que um cliente MCP possa trabalhar com o seu planejamento pelo Model Context Protocol. Desativado oculta a guia e para a ponte. Onde: [Avançado](settings://aiMode). Veja [Conectar um cliente MCP](docs://howto-ai-assistent-koppelen).

**Iniciar a ponte automaticamente** — inicia a ponte MCP quando o aplicativo começa. Só pode ser ativada quando *Permitir conexão MCP* estiver ativada. Padrão: desativado. Efeito: a ponte fica ativa logo de início, para que um cliente MCP possa se conectar sem que você abra antes a guia *MCP*. Isso só funciona no aplicativo de desktop, e apenas uma vez por início: se você desligar a ponte depois, ela não volta a iniciar sozinha. Onde: [Avançado](settings://aiAutostart).

**Ativar terminal de depuração** — um painel de registro para solução de problemas. Padrão: desativado. Efeito: ativado coloca um botão de terminal na barra de status, que mostra ou oculta o painel de registro. Desativado fecha o painel. Onde: [Avançado](settings://debugTerminal).

**Mostrar botões clássicos de exibição** — um recurso substituído, marcado como *Legado*. Padrão: desativado. Efeito: ativado coloca de volta um grupo *Exibição* na guia *Exibição*, com os botões separados *Colunas…*, *Filtro…*, *Agrupar…* e *Classificar…*. Eles foram substituídos pelo sinal de mais no cabeçalho da tabela, pelos botões de layout e pela janela de layout. Onde: [Avançado](settings://classicViewControls).

## Sobre

**Versão** — o número da versão do aplicativo, com dois botões. *Verificar atualizações* abre a janela de atualização. *Novidades* mostra as novidades da versão atual. Onde: [Sobre](settings://version).

Uma atualização detectada automaticamente aguarda até que as telas de boas-vindas e qualquer tutorial ativo sejam fechados. Você ainda pode verificar manualmente com o botão.

**Experimental** — clique várias vezes no número da versão durante 5 segundos para mostrar esta seção oculta em *Versão*. Cada recurso experimental tem um interruptor e fica desativado por padrão. O aplicativo lembra suas escolhas neste dispositivo. *Ocultar* oculta a seção e mantém as escolhas. Onde: [Sobre](settings://experimental).

**Abrir IFC com modelo de edifício** — na seção *Experimental*. Quando ativado, também abre arquivos IFC com um modelo de edifício ou dados de outros programas. Se esse arquivo tiver mais de 150 MB, ele abre com um aviso sem temporizador (não desaparece após 5 segundos, como uma informação comum): salvar pode falhar porque a memória acaba, e alterações recentes podem então se perder. Acima de 300 MB, esse arquivo não abre, com uma mensagem. Um planejamento sem modelo de edifício e sem dados de outros programas não recebe esse aviso, e um arquivo IFC2X3 sem modelo de edifício também não: ele abre como planejamento, com uma mensagem de que os dados de outros programas não são incluídos ao salvar. Salvar mantém o modelo de edifício: no aplicativo de desktop, *Salvar* grava sobre o próprio arquivo aberto se ele estiver na sua pasta pessoal. *Salvar como* grava em um nome novo, ou substitui outro arquivo existente na sua pasta pessoal da mesma maneira, quando você o escolhe e confirma na caixa de diálogo do seu computador, também quando esse arquivo contém um modelo de edifício ou dados de outro programa. Um planejamento sem modelo de edifício também pode fazer isso, e o Ctrl+S em um documento novo, sem arquivo, faz o mesmo. O aplicativo não substitui um arquivo que não consegue ler nem um arquivo com um segundo nome (um link). Logo antes de substituir, o aplicativo compara o arquivo com a versão que leu depois da sua escolha: se ele mudou, o salvamento para e o arquivo permanece como está. Se a versão que o aplicativo afastou se revelar diferente, o aplicativo a mantém como uma cópia separada ao lado do arquivo, com uma mensagem. Um arquivo legível que não é IFC conta como arquivo comum. O aplicativo de desktop sempre recusa um arquivo que está aberto em outra guia para *Salvar como* e *Exportar*, também para um planejamento sem modelo de edifício. *Exportar* → IFC de um planejamento com modelo de edifício substitui, no aplicativo de desktop, um arquivo existente que você escolher e confirmar na caixa de diálogo, da mesma maneira; seu planejamento e o destino de salvamento são mantidos. *Exportar* não substitui o arquivo próprio do planejamento: para isso use *Salvar*. Um planejamento sem modelo de edifício não exporta sobre um arquivo com modelo de edifício. Se você alterar esta configuração com um cliente MCP conectado, peça que ele atualize a lista de ferramentas ou conecte-se de novo; caso contrário, ele pode continuar usando a descrição antiga da exportação. Se outro programa alterou o arquivo nesse meio tempo, o salvamento para ou o aplicativo mantém essa versão como uma cópia separada ao lado do arquivo; só uma alteração exatamente no mesmo instante ainda pode se perder. Você pode salvar o seu próprio arquivo de planejamento sem conteúdo estrangeiro, mesmo quando não alterou nenhuma tarefa. O salvamento automático também funciona para esse arquivo, no seu próprio ritmo: após 30 segundos de repouso, e no máximo 5 minutos depois da sua primeira alteração (veja [Ativar o salvamento automático](docs://howto-automatisch-opslaan)). Se você abrir um arquivo IFC que já está aberto em uma guia, o aplicativo vai para essa guia; essa guia mantém o seu conteúdo. Se o arquivo mudou nesse meio tempo, uma faixa acima da guia informa isso. Se o aplicativo não souber qual versão a guia tem, o arquivo abre em uma nova guia (veja [Abrir e salvar um arquivo](docs://howto-bestand-openen-en-opslaan)). Se outro programa vinculou uma tarefa a elementos de construção, o painel *Propriedades* mostra quantos (veja [Caixa de diálogo da tarefa e painel de propriedades](docs://ref-taak-eigenschappen)).

**Abrir e salvar IFCX** — na seção *Experimental*, desativado por padrão. Quando ativado, você pode abrir planejamentos IFCX que o próprio aplicativo gravou. *Salvar* mantém o tipo de arquivo. No aplicativo de desktop, use *Arquivo › Salvar como* para escolher IFC ou IFCX. Veja [Abrir e salvar um arquivo](docs://howto-bestand-openen-en-opslaan).

**Iniciar tour** — o tour de introdução de novo. Efeito: fecha a janela *Configurações do aplicativo* e inicia o tour desde o primeiro passo. Onde: [Sobre](settings://tour).

**Estatísticas…** — quantas vezes o aplicativo foi baixado. Efeito: abre a janela *Estatísticas de downloads* com números públicos do GitHub Releases; nada é coletado de você. É um botão, não uma configuração. Onde: [Sobre](settings://stats). Na janela:

- *Downloads por sistema operacional* — por sistema, as colunas *Downloads*, *Instaladores* (o que uma pessoa baixa) e *Atualizações* (o que o atualizador do aplicativo busca), com um *Total*. No Linux não é possível separar os dois: o atualizador busca o mesmo arquivo `.deb`, `.rpm` ou `.AppImage` que as pessoas também baixam manualmente, então ali só o arquivo snap conta como instalador. Abaixo, *Verificações de atualização pelo aplicativo*: quantas vezes o atualizador de um aplicativo instalado buscou o arquivo de versão no GitHub para procurar uma nova versão. São verificações, não instalações.
- *Por versão* — os mesmos downloads por versão, com a data; primeiro as seis mais recentes, com *Mostrar todas as … versões* para as demais.
- *Fonte* — a data dos números (GitHub Releases, atualizado semanalmente) e *Atualizar agora*. O aplicativo mantém os números obtidos por meia hora. Se a obtenção falhar, a janela informa isso. Instalações pela Snap Store não passam pelo GitHub e não aparecem.

**Benchmark…** — mede o desempenho do motor de cálculo do planejamento. Efeito: abre uma janela em que um planejamento de teste de um tamanho escolhido é gerado e as fases principais são medidas. Seu projeto aberto não é alterado. É um botão, não uma configuração: não há nada a lembrar. Onde: [Sobre](settings://benchmark).

## Escolhas de exibição lembradas fora do painel

O aplicativo também mantém estas escolhas neste dispositivo, mas você as define no próprio item, não no painel de configurações.

**Sobreposição da linha de base** — a linha de base ativa como uma faixa estreita abaixo da barra de tarefa. Quais linhas de base também aparecem na faixa pertencem ao projeto, não a este dispositivo. Padrão: ativado. Onde: *Exibição › Linhas de base e progresso › Sobreposição da linha de base*.

**Linha de progresso** — a linha em zigue-zague do progresso na data de status. Padrão: ativado. Efeito: a linha só aparece quando o projeto tem uma data de status, e então substitui a linha da data de status separada. Onde: *Exibição › Linhas de base e progresso › Linha de progresso*.

**Linha da data de status** — uma linha pontilhada na data de status. Padrão: ativado. Efeito: se a linha de progresso estiver ativada, ela desenha a marcação por conta própria. Onde: *Exibição › Linhas de base e progresso › Linha da data de status*.

**Destaque de recurso** — uma faixa fina na cor do recurso abaixo da barra de tarefa. Padrão: desativado. Onde: *Exibição › Barras › Destaque de recurso*.

**Faixa de folga** — a folga como uma faixa atrás das barras não críticas; não para tarefas concluídas. Padrão: ativado. Onde: *Exibição › Barras › Faixa de folga*.

**Datas ao lado das barras** — um rótulo por barra com o nome e as datas (*nome | início a término*), no formato de data; dentro da barra se couber por completo, senão à direita dela. Padrão: desativado. Onde: *Exibição › Barras › Datas ao lado das barras*.

**Cores das barras** — do que depende a cor de uma barra. Escolha entre *Caminho crítico*, *Por tarefa — automático* e *Por categoria*. Padrão: *Caminho crítico*. Nele, as barras críticas são vermelhas por padrão, as quase críticas âmbar e as demais azuis. Efeito: o Gantt na tela. O relatório tem suas próprias cores de barra; só com *Como no modo de exibição* ele segue esta escolha. Onde: *Exibição › Barras › Cores das barras*.

**Histograma** — a faixa do histograma sob o Gantt. Padrão: desativado. Onde: *Recursos › Histograma › Histograma*, *Exibição › Painéis › Histograma* ou Ctrl+Shift+H. Você define a altura da faixa (padrão 160 pixels, entre 80 e 480) arrastando a borda dela.

**Minimapa** — um mapa geral da linha do tempo. Padrão: desativado. Onde: *Exibição › Apresentação › Minimapa*.

**Recolher a faixa de opções** — uma faixa de opções compacta. Padrão: desativado. Onde: o botão com seta no canto inferior direito da faixa de opções.

**Largura da tabela de tarefas** — padrão 350 pixels, entre 150 e 800. Você a define arrastando o divisor ao lado da tabela, ou com as setas esquerda e direita quando o divisor tiver foco.

**Largura do painel direito** — padrão 280 pixels, entre 200 e 900. Você a define arrastando a borda do painel.

**Altura de *Propriedades* e *Avisos* no painel direito** — padrão 240 e 220 pixels, entre 120 e 2000. *Propriedades* tem essa altura também quando a lista de recursos está aberta. Você define a altura com a alça de arrasto entre as seções. O aplicativo não lembra se as seções estão abertas ou fechadas.

**Também lembradas, descritas em outro lugar** — as colunas da tabela ([Ajustar colunas da tabela](docs://howto-tabelkolommen-aanpassen)), seus layouts ([Criar e usar um layout](docs://howto-layouts-gebruiken)), as opções de relatório ([Tipos de relatório](docs://ref-rapporttypes)), seus próprios modelos de perfil de cálculo ([Opções de cálculo e convenções](docs://ref-rekenopties-en-conventies)) e o *Idioma da documentação* da *Ajuda* (*Arquivo › Ajuda*) também são mantidos pelo aplicativo neste dispositivo, não no arquivo do projeto.

## Veja também

- [Opções de cálculo e convenções](docs://ref-rekenopties-en-conventies): as opções que pertencem a um projeto.
- [Planejar uma tarefa em horas](docs://howto-taak-in-uren-plannen): duração e o seletor de unidades.
- [Escolher um tipo de tarefa](docs://howto-werkregel-kiezen): o que *Usar tipos de tarefa* torna visível.
- [Atalhos de teclado](docs://ref-sneltoetsen): todas as teclas do aplicativo, inclusive as de zoom e rolagem.
