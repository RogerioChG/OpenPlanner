# Formatos de importação e exportação

Por formato de arquivo: se você pode abrir, salvar e exportar, o que vai junto e o que fica de fora, e com qual perfil de cálculo ele é aberto. O motivo de tudo isso, com um exemplo com números, está em [Arquivos e formatos](docs://uitleg-bestanden).

## Visão geral

**Abrir** funciona por padrão com IFC, CSV, MS Project XML, Primavera P6 XML, `.mpp` e `.xer`. Se você usar *Arquivo › Abrir* com uma extensão desconhecida, o aplicativo tenta ler o arquivo como IFC.

**Salvar** grava IFC por padrão. Com acesso de gravação, o aplicativo pode atualizar o arquivo IFC que você abriu. No Firefox, salvar localmente baixa uma cópia. Um planejamento importado de CSV, XML, `.mpp` ou `.xer` recebe um novo arquivo IFC quando você escolhe *Salvar*.

**Exportar** funciona para IFC, MS Project XML, Primavera P6 XML, Primavera XER (`.xer`), CSV e uma planilha de progresso (Excel). Uma exportação não altera o seu projeto.

**Somente leitura** é o `.mpp`: o aplicativo pode abri-lo, mas não gravá-lo. O aplicativo pode abrir e exportar um `.xer`, mas *Salvar* nunca grava em um `.xer`.

**PDF** só vem de um relatório (veja [Tipos de relatório](docs://ref-rapporttypes)). O aplicativo não lê PDF.

**Onde.** Abrir: *Página Inicial › Arquivo › Abrir*, *Arquivo › Abrir* ou Ctrl+O. Exportar: *Página Inicial › Arquivo › Exportar* ou *Arquivo › Exportar*. Você lê uma planilha de progresso preenchida por meio de *Arquivo › Importar*, ou com o botão *Atualizar o progresso a partir de uma planilha* no grupo da faixa de opções *Progresso*, nas abas *Planejamento*, *Tabela* e *Relatório*.

**Perfil de cálculo na abertura.** Todo formato abre com um perfil de cálculo; o que ele é está em [Opções de cálculo e convenções](docs://ref-rekenopties-en-conventies). `.xer` e P6 XML abrem com *Primavera P6*, `.mpp` com *Microsoft Project*, e CSV e MS Project XML com *OpenPlanner*. O IFC mantém o perfil guardado no arquivo. Para `.xer`, P6 XML e `.mpp`, o aplicativo informa que o projeto é calculado desta forma. Dos formatos em *Exportar*, o IFC leva o perfil de cálculo e todas as opções de cálculo. Das opções de cálculo, o MS Project XML grava no máximo o limiar crítico; um `.xer` e um P6 XML gravam as configurações de planejamento do P6. Uma exportação reaberta para `.xer` ou P6 XML calcula como *Primavera P6*; uma exportação reaberta de CSV ou MS Project XML calcula como *OpenPlanner*.

## IFC

**Abrir** — sim, `.ifc`. O aplicativo lê IFC4 e IFC 4.3 (também ADD2). Um planejamento sem modelo de construção em outro esquema, como IFC2X3, também abre. Um arquivo IFC2X3 com modelo de construção não abre. No primeiro salvamento, você então escolhe um esquema que o aplicativo consegue gravar (veja [Escolher o esquema IFC](docs://howto-ifc-schema-kiezen)). Perfil de cálculo: o que estiver no arquivo.

**Salvar** — sim, no esquema IFC do projeto (IFC 4.3 ADD2 por padrão). Para um planejamento simples, *Salvar* grava de volta no arquivo se o aplicativo tiver acesso de gravação.

**Exportar** — sim, como *IFC*, no esquema IFC do projeto (padrão IFC 4.3 ADD2). Nome padrão: o nome do projeto com a extensão `.ifc`. Se o seu projeto estiver vinculado a uma biblioteca de recursos, a caixa de seleção *Salvar também o arquivo de biblioteca* fica abaixo dos cartões em *Arquivo › Exportar*. Marcada, o aplicativo pede um local para *projectname-bibliotheek.ifc* depois do projeto. A caixa não está na lista da aba *Página Inicial*.

**O que vai junto** — tudo o que pertence ao projeto: tarefas com estrutura, duração, datas e progresso; relações com latência; restrições e prazos; calendários; recursos e atribuições, incluindo a distribuição de horas; linhas de base; códigos de atividade e campos personalizados; notas; relações externas para outros projetos; interrupções; tipos de tarefa e categorias de trabalho personalizadas; as configurações do projeto, como a data de status, o modo de progresso, o perfil de cálculo e as opções de cálculo; o vínculo com uma biblioteca de recursos. Para um projeto de um `.xer`, o arquivo de origem original também vai junto. Uma categoria de trabalho personalizada é guardada como o tipo IFC `USERDEFINED`, com o nome no campo ObjectType, para que outros programas IFC leiam a tarefa normalmente; o aplicativo também mantém o id fixo da categoria de trabalho, então renomear não quebra o vínculo. Se alguém abrir o arquivo em outro computador, a categoria de trabalho aparece lá em *Deste projeto*, e não em *Minhas categorias de trabalho* dessa pessoa.

**Período do planejamento em outros programas IFC.** O plano de trabalho e o cronograma de trabalho contêm o início mais cedo mostrado de tarefa e o término mais tarde mostrado de tarefa, incluindo as fases. Uma tarefa iniciada conta a partir do seu início real; uma tarefa concluída, até o seu término real. Caso contrário, valem as datas calculadas, ou as datas de entrada antes do cálculo. Em *Dates as recorded*, vale o planejamento que estiver sendo mostrado no momento. Salvar não recalcula. As datas de início e término que você informou em *Configurações do projeto* são mantidas separadamente, mesmo quando vazias.

**O que não vai junto** — como você configurou a tela (zoom, posição da rolagem, tarefa selecionada, fases recolhidas, filtro e agrupamento escolhidos) e as configurações do aplicativo ([Configurações do aplicativo](docs://ref-instellingen)). A aba *IFC* é um editor com o texto IFC do seu projeto. *Gerar IFC* atualiza o texto, e *Copiar* o coloca na área de transferência. *Aplicar* substitui o conteúdo do projeto atual como uma única etapa de *Desfazer*. O vínculo com a biblioteca de recursos e o arquivo onde você salva são preservados. A edição continua *Não salvo* até você salvar.

## IFCX

**Abrir e salvar** — com a configuração experimental *Abrir e salvar IFCX* ativada, o aplicativo abre planejamentos `.ifcx` que ele mesmo gravou. Com acesso de gravação, *Salvar* atualiza o arquivo aberto. Quando você usa *Salvar como* localmente, ou *Salvar* sem um arquivo gravável, o navegador baixa uma cópia `.ifcx`. Veja [Abrir e salvar um arquivo](docs://howto-bestand-openen-en-opslaan) para a escolha do tipo de arquivo na caixa de salvar do aplicativo de desktop.

**O que vai junto** — com a configuração experimental *Abrir e salvar IFCX* ativada, o formato IFCX mantém tarefas, relações, calendários, recursos, atribuições e linhas de base, entre outros dados. Ao abrir, o planejamento mantém o perfil de cálculo e as opções salvos.

**O que fica de fora** — com a configuração experimental *Abrir e salvar IFCX* ativada, a conversão para IFCX mantém o planejamento. Se a origem contiver um modelo de construção ou dados de outros programas, o aplicativo pergunta se deve salvar somente o planejamento. Para um planejamento importado de XER, ele pergunta se deve continuar sem o arquivo de origem do P6. Uma biblioteca de recursos incorporada não está incluída no IFCX.

**Exportar** — com a configuração experimental *Abrir e salvar IFCX* ativada, o IFCX está disponível em *Arquivo › Salvar como* no aplicativo de desktop. A lista em *Exportar* inclui IFC.

## MS Project XML (MSPDI)

**Abrir** — sim. O aplicativo reconhece um arquivo `.xml` como MS Project XML pelo elemento raiz `Project` no namespace do MS Project (ou sem namespace). Perfil de cálculo: *OpenPlanner*. Após a abertura, o aplicativo informa em uma única mensagem o que não aproveitou; veja [Abrir um arquivo do MS Project (.mpp)](docs://howto-mpp-openen).

**Datas de tarefa ilegíveis.** Um valor como `NA` conta como data ausente. O restante do arquivo abre normalmente. Um início planejado ausente usa o início do projeto, ou, na falta dele, o início de tarefa legível mais cedo. Um término ausente segue as mesmas regras de um campo de data vazio. Uma data real ilegível, uma data de restrição, um prazo ou uma data no resultado de cálculo registrado não são importados como data.

**Salvar** — não. Um projeto assim não recebe alvo de gravação.

**Exportar** — sim, como *MS Project XML* (*Abre no Microsoft Project. Estrutura EAP completa.*). Nome padrão: o nome do projeto com `.xml`.

**O que vai junto** — tarefas com estrutura (nível e EAP), duração, datas e progresso; relações com latência, também em horas ou porcentagens; restrições, incluindo o prazo; calendários, incluindo os calendários de tarefa e de recurso; recursos e atribuições, incluindo a capacidade por período e a curva ou distribuição de horas; a data de status; o limiar crítico, como número inteiro de dias úteis, de 0 ou mais, ou 0 horas, com *Folga total ≤ limite*; a descrição de uma tarefa (como nota); o tipo de tarefa (como tipo de tarefa do MS Project); uma categoria de trabalho personalizada, em um campo livre (`ExtendedAttribute`) que o aplicativo lê de volta e que o MS Project pode ignorar. Para cada tarefa agendada manualmente, o aplicativo grava a marcação *Agendada manualmente* com as datas manuais da tarefa. Ao abrir o arquivo de novo no aplicativo, uma tarefa continua agendada manualmente somente se ainda não tiver começado, se o início e o término manuais forem datas válidas iguais ao início e ao término dela e, quando o arquivo as tiver, também ao início e ao término mais cedo (`EarlyStart`, `EarlyFinish`), e se cada período com trabalho na sua distribuição de horas não começar em um dia de calendário anterior ao da tarefa e, medido a partir do início da tarefa no seu calendário, mantiver um período maior que zero. Trabalho que desaparece nessa medição torna a tarefa automaticamente agendada. Das suas linhas de base, só a ativa vai junto, como linha de base 0. Uma tarefa em horas mantém a sua unidade, e um marco mantém o seu tipo (início, término ou automático).

**O que não vai junto** — notas (a lista de verificação de uma tarefa), relações externas para outros projetos, códigos de atividade e campos personalizados, uma segunda restrição, *Agendada manualmente* para uma tarefa que não cumpre essas condições (o aplicativo a lê de volta como agendada automaticamente e avisa antes da exportação), o atraso de nivelamento, o ponto de retomada e de parada de uma tarefa fora de sequência, as convenções *O trabalho restante é retomado após a duração decorrida* e *Não mover tarefas não iniciadas para a data de status* de um perfil do MS Project, e as outras opções de cálculo. Tarefas interrompidas sem distribuição de horas vão junto sem as suas interrupções. Se o calendário de uma tarefa tiver tempo de trabalho (dias úteis com início e término, faixas de trabalho ou tempo de trabalho limitado por data), a distribuição de horas dela vai junto como trabalho por dia: as mesmas horas nos mesmos dias que em *Carga de recursos*, inclusive o trabalho que cai ali em um dia útil proveniente de uma divisão ou depois do término da tarefa. Se a tarefa não tiver nenhum dia útil no seu calendário, ou tempo de trabalho insuficiente para colocar todo o trabalho em um dia (por exemplo, um calendário com tempo de trabalho limitado por data que termina antes do término da tarefa), esse trabalho não vai junto, e o aplicativo informa isso após a exportação. Um calendário sem nenhum tempo de trabalho calcula em dias úteis inteiros; nesse caso, a distribuição de horas vai junto por dia útil inteiro a partir do início da tarefa, e esse aviso não aparece.

**Feriados na abertura.** Um calendário derivado herda as exceções do seu calendário base. Um calendário com a sua própria semana de trabalho e sem exceções não recebe feriados. Somente um calendário simples, sem calendário base, semana de trabalho ou exceções, mantém os feriados padrão dos Países Baixos. Se faltarem feriados, a sua data de término pode ser diferente: veja [Gerar feriados e as férias da construção](docs://howto-feestdagen-genereren).

**O que muda no caminho** — uma restrição *Deve iniciar em (MSO)* ou *Deve terminar em (MFO)* sem a opção *Obrigatório (fixação de data)* vira *Não iniciar antes de (SNET)* ou *Não terminar antes de (FNET)*. Um hammock vira uma tarefa comum com datas calculadas. O MS Project XML guarda as horas por dia somente para o calendário do projeto. Outro calendário com as suas próprias horas por dia recebe o seu tempo de trabalho como horas por dia ao abrir o arquivo: 8 horas por dia com tempos de trabalho de 10 horas vira 10. Uma tarefa em dias, vinda do MS Project ou de uma versão mais antiga do aplicativo, então fica mais curta nesse calendário, por exemplo 4 dias em vez de 5. Um arquivo desta versão do aplicativo mantém os dias: uma tarefa de 5 dias continua com 5 dias. Uma duração restante e uma latência em dias também voltam exatamente: 2.5 dias com 1.5 dia restante continuam 2.5 dias com 1.5 dia restante.

## Arquivo MS Project (`.mpp`)

**Abrir** — sim, do MS Project 2010 ao 2021. Perfil de cálculo: *Microsoft Project*. O aplicativo somente lê o arquivo: ele nunca altera o seu `.mpp`. Um arquivo do MS Project 2007 ou anterior, e um arquivo protegido por senha, ele recusa com uma mensagem que aponta para a exportação XML do MS Project. Após a abertura, o aplicativo informa em uma única mensagem o que não aproveitou.

**Salvar** — não, e não há alvo de gravação: *Salvar* grava um novo arquivo IFC.

**Exportar** — não.

**O que vai junto** — tarefas com estrutura, duração e restrições; relações com latência; calendários; recursos e atribuições; progresso; um código EAP que você mesmo preencheu no MS Project. As datas e a folga que o próprio MS Project calculou também são lidas, para a visão *Dates as recorded*.

**O que não vai junto** — linhas de base, custos e taxas, notas, hiperlinks, os campos personalizados do MS Project, o vínculo de subprojetos e de tarefas externas, e o limiar crítico. Veja [Abrir um arquivo do MS Project (.mpp)](docs://howto-mpp-openen).

**Origem e licença** — o leitor de `.mpp` foi escrito para o Open Planner Studio e é derivado do código-fonte e do conhecimento estrutural do MPXJ (`github.com/joniles/mpxj`, Jon Iles et al.), uma biblioteca Java sob LGPL-2.1. As constantes de estrutura e de campos foram portadas para TypeScript. O próprio Open Planner Studio é de código aberto sob LGPL-3.0. O leitor de `.xer` não é derivado: o MPXJ foi consultado ali apenas como fonte de compreensão.

## Primavera P6 XML

**Abrir** — sim. O aplicativo reconhece um arquivo `.xml` como P6 XML pelo elemento raiz `APIBusinessObjects`. Perfil de cálculo: *Primavera P6*, com as configurações de planejamento do P6 do arquivo (`ScheduleOptions`), como em um `.xer`. Por isso, o mesmo planejamento calcula as mesmas datas no P6 XML e no `.xer`. Uma tarefa *Nível de esforço* vira um hammock.

**Datas de tarefa ilegíveis.** As mesmas regras valem para o XML do MS Project: uma data ilegível conta como ausente e não impede o arquivo de abrir.

**Vários projetos em um arquivo.** Cada projeto com tarefas abre em sua própria aba, com o nome *Nome do projeto (ID do projeto)*. O aplicativo ignora um projeto sem tarefas. A aba ativa é o projeto com mais tarefas. O aplicativo não traz uma relação para outro projeto, nem uma tarefa que não pertence a nenhum projeto. Depois de abrir, o aplicativo informa quantos projetos abriu.

**Feriados ao abrir.** As mesmas regras valem para o XML do MS Project: um calendário com semana de trabalho própria e sem exceções não recebe feriados.

**Linhas de base.** Um `<BaselineProject>` no arquivo vira uma linha de base do seu projeto. A linha de base que o P6 marca como ativa também fica ativa no aplicativo.

**Taxa de uma atribuição.** Se ainda há trabalho restante, a taxa restante (`RemainingUnitsPerTime`) vira a *Unid./dia*. Caso contrário, é a taxa planejada (`PlannedUnitsPerTime`). Para material, a taxa planejada permanece. O aplicativo não recalcula nada ao abrir o arquivo. Em uma exportação para P6 XML, ele grava a taxa planejada como `PlannedUnitsPerTime`. Ele grava a taxa restante como `RemainingUnitsPerTime` só quando a atribuição tem uma taxa planejada separada.

**Nenhuma tarefa legível.** Se o aplicativo não encontrar nenhuma tarefa que consiga ler, não abre aba. Ele informa isso, com o motivo quando ele é conhecido. Exemplos: tarefas sem `ObjectId`, ou nomes de colunas XER em um arquivo XML. Nesse caso, exporte o projeto do P6 de novo como P6 XML, ou abra-o como `.xer`.

**Salvar** — não.

**Exportar** — sim, como *Primavera P6 XML* (*Para o Oracle Primavera P6.*). Nome padrão: o nome do projeto com `.xml`, com o ID do projeto entre parênteses, se o projeto tiver um. Uma exportação do MS Project XML recebe o mesmo nome: dê nomes diferentes você mesmo.

**Nome do projeto e ID do projeto.** O aplicativo mantém o ID do projeto do P6 separado do nome do projeto, como com um `.xer`. *Configurações do projeto* mostra só o nome, por exemplo *Bid for Facility Extension*. A aba mostra *Bid for Facility Extension (OZB-05)*. Se você renomear o projeto para *Hall extension*, a aba se chama *Hall extension (OZB-05)*. Uma exportação para P6 XML grava *OZB-05* de volta como ID do projeto e *Hall extension* como nome. Assim o P6 reconhece o projeto. Um projeto de um `.xer` também leva consigo o seu ID do projeto. O ID do projeto permanece quando você salva o projeto como IFC. Parênteses no próprio nome, como em *New build (phase 2)*, permanecem no nome. Um projeto sem ID do projeto recebe na exportação um ID único próprio do aplicativo, começando com *OPS:*.

**O que vai junto** — estrutura EAP e tarefas com duração, datas e progresso; relações com latência; restrições (também uma segunda, como restrição flexível); calendários; recursos e atribuições; a data de status (como `DataDate`); as configurações de planejamento do P6 (como `ScheduleOptions`); uma tarefa hammock (como *Nível de esforço*); uma categoria de trabalho própria, em um campo próprio, `OPS Custom Task Type`, que o aplicativo lê de volta e que o P6 pode ignorar.

**O que não vai junto** — linhas de base e prazos; códigos de atividade, campos personalizados, notas e relações externas; opções de cálculo que o P6 não conhece, como nivelamento; os nomes de feriados. O P6 não tem nome por dia de folga: ao reabrir, um feriado se chama *Feriado* e uma exceção de trabalho *Exceção de trabalho*. Dias de folga consecutivos voltam como um único intervalo. O aplicativo encurta um nome ou código que é mais longo do que o P6 permite: um nome de tarefa para 120 caracteres, um ID de tarefa ou código EAP para 40, um nome de EAP ou de projeto para 100. Ele informa quantos nomes e códigos encurtou. O P6 não tem latência em porcentagem: o aplicativo a converte em uma latência fixa em tempo de trabalho, a partir da duração da predecessora. 50% de uma predecessora de 24 horas vira uma latência de 12 horas. Uma latência em dias corridos vira uma latência em tempo de trabalho no P6: 3 dias corridos viram 3 dias úteis. Quando você abre o arquivo de novo no aplicativo, voltam os 3 dias corridos. Uma duração, duração restante e latência em dias também voltam exatamente. Uma tarefa agendada manualmente vira uma tarefa comum com datas calculadas, e um atraso de nivelamento menor que um dia é descartado.

## Arquivo Primavera (`.xer`)

**Abrir** — sim. Perfil de cálculo: *Primavera P6*. O aplicativo nunca altera o seu arquivo. Ele abre uma aba por projeto com tarefas. Um arquivo sem tarefas ou com tabelas danificadas é recusado com uma mensagem.

**Salvar** — não, e não há destino de salvamento: *Salvar* grava um novo arquivo IFC, com o `.xer` original dentro.

**Exportar** — sim, como *Primavera P6 XER* (*Para o Oracle Primavera P6, como arquivo .xer.*). Nome padrão: o nome do projeto com `.xer`, com o ID do projeto entre parênteses, se o projeto tiver um. Se o projeto não tiver ID, o aplicativo grava o nome do projeto como ID do projeto (no máximo 40 caracteres). IDs de tarefas e códigos EAP são únicos no P6 e têm no máximo 40 caracteres; o aplicativo ajusta um código vazio, duplicado ou longo demais e informa quantos foram. Se você exportar um projeto de um `.xer` para CSV, MS Project XML ou P6 XML, o aplicativo informa que a informação da fonte XER se perde, mesmo que você tenha salvo o projeto como IFC antes. Para IFC, nada se perde.

**O que a exportação inclui** — a estrutura EAP; tarefas com duração, datas planejadas e reais, progresso e duas restrições; relações com latência; calendários com horários de trabalho, dias de folga e exceções de trabalho; recursos (mão de obra, equipamento e material) com taxa e disponibilidade; atribuições com taxa, trabalho e distribuição do trabalho; notas; a data de status; as configurações de planejamento do P6. As datas calculadas e a folga também estão no arquivo. O P6 as mostra até você calcular o projeto de novo no P6.

**O que a exportação não inclui** — linhas de base, prazos, códigos de atividade, campos personalizados, relações externas, descrições de tarefas, a marca de verificação de uma nota e os nomes de dias de folga. Uma relação com uma tarefa de resumo vira uma relação entre as tarefas abaixo dela. Uma latência percentual vira uma latência fixa, e uma latência em dias corridos vira uma latência em horas de trabalho. Uma pausa se perde. Se o aplicativo reconhece essas perdas, ele informa depois da exportação *A exportação XER foi salva. Isto não foi incluído, ou não exatamente:*, com uma linha por tipo. A maioria dos tipos mostra o número; uma linha sobre regras de planejamento ou detalhes do projeto não mostra nenhum. A mensagem lista apenas as perdas que o aplicativo reconhece.

**Caracteres.** O aplicativo grava o arquivo em Windows-1252, como o P6. Se um caractere não cabe, como *Ł*, ele grava o arquivo inteiro em UTF-8 e informa quantos caracteres são. Então confira o texto depois da importação no P6.

**Abrir de novo.** Um `.xer` do aplicativo abre de novo como *Primavera P6*. Uma tarefa em dias volta em dias, uma tarefa em horas em horas. Para isso, o aplicativo grava no arquivo seus próprios campos personalizados, como na exportação para P6 XML. Cada tarefa recebe *OPS_TaskDurationUnit* e, quando necessário, um campo para uma duração ou latência com fração. Se o projeto tiver um *Padrão do projeto* próprio para o tipo de tarefa, o projeto recebe *OPS_DefaultWorkRule*. Uma tarefa que herda o tipo de tarefa do projeto recebe *OPS_InheritedWorkRule*: depois de reabrir, ela herda de novo. Um recurso com *Unidades máx* fixas recebe *OPS_FlatCapacity*. Material com faixas na capacidade recebe *OPS_CapacitySteps*: o P6 conta a capacidade por hora, o aplicativo por dia. O P6 os mostra como campos personalizados comuns; o aplicativo não os mostra. Se você adicionar uma tarefa no P6, o aplicativo abre essa tarefa em horas, como toda tarefa do P6. As demais tarefas mantêm a sua unidade. O aplicativo lê os calendários como em todo arquivo do P6. Um calendário sem faixas de tempo de trabalho próprias recebe faixas de tempo de trabalho ao ser reaberto (planejamento por horas). Datas e folga podem então diferir; a mensagem depois da exportação informa quantos calendários isso afeta.

**Ainda não testado no próprio P6.** O aplicativo testa a exportação lendo-a de volta por conta própria. Uma importação no próprio Primavera P6 ainda não foi testada.

**O que vai junto** — a estrutura EAP e as tarefas com duração, datas, restrições e progresso; relações com latência; calendários; recursos com atribuições; códigos de atividade; campos personalizados (UDFs); notas; as configurações de planejamento do P6. Uma tarefa do tipo *Nível de esforço* vira um hammock. Um projeto de linha de base torna-se a linha de base ativa do projeto que se refere a ele. Uma relação entre dois projetos é mantida pelo aplicativo como dado de origem.

**Taxa de uma atribuição.** Se ainda há trabalho restante, a taxa restante (`remain_qty_per_hr`) vira a *Unid./dia*. Caso contrário, é a taxa planejada (`target_qty_per_hr`). O trabalho planejado, real e restante permanece como está no arquivo. Para material, a taxa planejada permanece.

**Um sábado ou domingo livre que não está no arquivo.** Algumas exportações do P6 movem um dia de final de semana livre dentro de um bloco de vários dias livres para a sexta-feira anterior ou a segunda-feira seguinte. Se o calendário trabalha no sábado ou no domingo, esse dia se tornaria indevidamente um dia útil. Se o aplicativo vê esse padrão em um bloco de pelo menos três dias livres, ele torna esse dia de final de semana livre afinal. No calendário o dia se chama *Exceção de calendário (reconstrução de final de semana)*, e conta na linha *N ocorrências de calendário.* da mensagem. Em um calendário que não trabalha no final de semana, nada muda.

**Folga até o término do projeto, sem data de término.** Está ativa a opção do P6 de calcular a folga até o término do projeto, mas o arquivo não tem data de término para o projeto e nenhuma tarefa tem data de término planejada? Então o aplicativo desativa a opção *Calcular a folga até a data de término do projeto*. Ele então calcula as datas mais tardias de volta a partir do maior término mais cedo. Isso conta na linha *N configurações de planejamento do P6 usaram alternativas seguras.*

**Tarefas concluídas na data de status.** Alguns arquivos não registram as datas reais de uma tarefa concluída, mas uma janela na data de status. Na visão *Datas como registradas*, essa tarefa é então uma barra estreita na data de status. Se o recálculo a coloca em outro lugar, ela conta no número de tarefas que a faixa indica. A convenção *Tarefa concluída na janela da data de status* calcula essa janela, e só com essa convenção uma tarefa concluída recebe uma folga real, pela opção de cálculo *Tarefa concluída: datas mais tarde a partir da data de status*. Esta convenção é uma aproximação: o aplicativo viu esse comportamento apenas na saída do P3, e o Primavera não o confirma em lugar nenhum. Por isso ela vem desligada em todos os perfis integrados, também em *Primavera P6*. Você a liga no bloco *Perfil de cálculo e opções*; o projeto então recebe um perfil personalizado. Veja [Opções de cálculo e convenções](docs://ref-rekenopties-en-conventies).

**Números com vírgula como separador decimal.** O P6 registra o separador decimal e o separador de milhares na tabela `CURRTYPE`. O aplicativo lê esses caracteres antes de converter durações, trabalho e folga. Se essa informação faltar, o aplicativo usa um ponto como separador decimal. Se o arquivo ainda contiver números com vírgula decimal, o aplicativo não abre nada. Assim, um planejamento com números lidos de forma errada nunca se abre.

**O que não vai junto** — um projeto sem tarefas, e uma relação entre dois projetos como relação real no seu planejamento. Veja [Abrir um arquivo do Primavera P6 (.xer)](docs://howto-xer-openen).

## CSV

**Abrir** — sim. O aplicativo lê `;` e `,` como separador. Ele reconhece os cabeçalhos de coluna em inglês e em holandês (por exemplo `Name` ou `Naam`, `Duration` ou `Duur`, `Predecessors` ou `Voorgangers`). As datas podem ser *aaaa-mm-dd*, *dd-mm-aaaa* ou *dd/mm/aaaa*. Você escreve uma predecessora como código EAP, tipo de relação e latência, por exemplo `1.2FS+2d`. Perfil de cálculo: *OpenPlanner*. O projeto se chama *CSV Import*. A coluna `Task Type` guarda a categoria de trabalho, não o tipo de tarefa; o aplicativo também lê os cabeçalhos `Werksoort` e `Work category`. Um `Task Type` que não é nenhum dos códigos fixos (como `CONSTRUCTION` ou `INSTALLATION`, que o próprio aplicativo grava) torna-se uma categoria de trabalho própria em *Deste projeto*, não em *Minhas categorias de trabalho*; com `OPS Custom Task Type ID`, o ID de uma categoria de trabalho própria é mantido.

Uma célula de data preenchida em formato não reconhecido impede a abertura de todo o CSV. O erro identifica a linha do CSV, o cabeçalho da coluna e o valor da célula; altere essa célula para um dos três formatos e abra o arquivo de novo. A contagem de linhas inclui o cabeçalho, ignora registros vazios e conta uma célula com quebras de linha como um registro. Isso vale para Start, Finish, Actual Start e Actual Finish. Datas ausentes ou vazias continuam permitidas: o início planejado recorre ao início de tarefa mais cedo informado (à data de hoje quando nenhum início é informado), e o término planejado é derivado do início e da duração, quando possível. Datas reais vazias seguem as regras usuais de progresso.

**Salvar** — não.

**Exportar** — sim, como *CSV* (*Exportação de tabela universal. Todas as tarefas com datas e durações.*), no cartão *CSV*. O separador e o separador decimal seguem a configuração regional do computador, independentemente do idioma do aplicativo: o holandês usa `;` e vírgula decimal (`6,5`); inglês (EUA) usa `,` e ponto decimal (`6.5`). O arquivo está em UTF-8 com BOM e tem cabeçalhos de coluna em inglês. A duração permanece em dias: 52 horas a 8 horas por dia são 6.5 dias.

**O que vai junto** — por tarefa, estas colunas: `OPS Task ID`, `WBS`, `Outline Level`, `Name`, `Duration (days)`, `Start`, `Finish`, `Predecessors`, `Task Type`, `OPS Custom Task Type ID`, `Status`, `Completion (%)`, `Actual Start`, `Actual Finish`, `Critical`, `Total Float` e `Description`. A coluna `Task Type` guarda a categoria de trabalho. A conclusão vem em porcentagens inteiras. Uma latência em horas recebe o sinal de hora do idioma do aplicativo: `1.2FS+2h` em inglês, `1.2FS+2u` em holandês. A abertura lê ambos. Uma latência fracionária usa sempre um ponto, por exemplo `1.2FS+1.5h`, porque a vírgula separa relações na lista de predecessoras. Use esse ponto também na digitação manual; `3FS+1,5` pode ser lido como duas predecessoras.

**O que não vai junto** — recursos, atribuições, calendários, restrições, prazos, linhas de base e a data de status. Se as datas estiverem na visão *Datas como registradas*, a exportação deixa `Critical` e `Total Float` vazios para tarefas cujo arquivo de origem não registrou isso.

## Planilha de progresso (Excel)

**Abrir** — sim, por *Arquivo › Importar* (*Atualizar o progresso a partir de uma planilha*) ou pelo botão de mesmo nome no grupo da faixa de opções *Progresso* nas guias *Planejamento*, *Tabela* e *Relatório*. O aplicativo lê apenas `.xlsx`, até 16 MB e 50.000 linhas. Um `.csv` não é lido; o aplicativo pede que você salve a planilha como `.xlsx`. Isso não abre um projeto: atualiza o progresso do seu projeto aberto. Veja [Importar progresso de uma planilha](docs://howto-voortgang-importeren).

**Salvar** — não.

**Exportar** — sim, como *Planilha de progresso (Excel)* (*Progresso (Excel)* na lista). Nome padrão: *nomedoprojeto-progresso*. O botão *Exportar planilha de progresso* no mesmo grupo da faixa de opções gera a planilha com um único clique. A planilha tem larguras de coluna fixas, campos bloqueados e verificação de datas.

**O que vai junto** — as colunas `OPS Task ID`, `WBS`, `Name`, `Start`, `Finish`, `Completion (%)`, `Actual Start` e `Actual Finish`. Ao ler a planilha, o aplicativo usa `Completion (%)`, `Actual Start` e `Actual Finish`; `Start` e `Finish` servem apenas para reconhecer o formato de data e não alteram o seu planejamento. O aplicativo vincula as linhas às tarefas pelo `OPS Task ID`, ou, na falta dele, por um código EAP único. A planilha também tem uma coluna oculta `OPS Export` com o estado no momento da exportação; o aplicativo a usa para comparar o que mudou desde então e nunca grava essa coluna em uma tarefa.

**O que não vai junto** — tudo o que está fora dessas colunas: duração, relações, recursos e o restante do seu planejamento. Uma tarefa de resumo não recebe progresso da planilha.

## PDF

**Abrir** — não.

**Salvar** — não.

**Exportar** — sim, a partir de um relatório: na guia *Relatório*, o botão *Exportar PDF*. O aplicativo não envia um relatório diretamente para a impressora; para imprimir, use o PDF. O conteúdo depende do tipo de relatório: veja [Tipos de relatório](docs://ref-rapporttypes) e [Criar e imprimir um relatório](docs://howto-rapport-maken-en-afdrukken).

## Veja também

- [Arquivos e formatos](docs://uitleg-bestanden): o que o aplicativo guarda em um arquivo e o que uma exportação deixa de fora, com um exemplo.
- [Abrir e salvar um arquivo](docs://howto-bestand-openen-en-opslaan): os passos.
- [Exportar](docs://howto-exporteren): escolher um formato e as mensagens após uma exportação.
- [Datas como gravadas](docs://uitleg-datums-zoals-opgeslagen): por que um arquivo aberto pode mostrar outras datas.
- [Opções de cálculo e convenções](docs://ref-rekenopties-en-conventies): os perfis de cálculo.
