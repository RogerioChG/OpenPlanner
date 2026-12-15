# Datas como registradas

Você abre um planejamento do Primavera ou do MS Project, e as datas são diferentes do que você viu nesse programa. A importação deu errado? Normalmente, não. Neste artigo você lê por que o aplicativo recalcula sozinho, quando ele mostra as datas do arquivo, o que fica vazio nesse caso e como você volta ao cálculo próprio. O exemplo no final acompanha duas tarefas por todo o ciclo.

Um arquivo de uma versão anterior do OpenPlanner é recalculado quando você o abre. Se tarefas se deslocarem, o aplicativo informa quantas tarefas têm início ou término diferente e o maior deslocamento. Desfazer restaura as datas registradas. Elas permanecem até você calcular ou editar o planejamento, inclusive quando o cálculo automático está ativado. Alterar apenas um nome mantém as datas registradas, também por meio do cliente MCP.

## O conceito

Um arquivo de planejamento contém dois tipos de dados. Primeiro a lógica: tarefas, durações, relações, calendários e restrições. Segundo, as datas que o próprio programa calculou a partir disso. Ao abrir, o OpenPlanner usa a lógica e calcula sozinho. Por isso, as datas no arquivo não são dados de entrada.

Se o cálculo próprio chegar a outras datas que as do arquivo, você não sabe qual lado está certo. O arquivo pode não ter a lógica que o programa usou. O programa também pode calcular de forma diferente do aplicativo em algum ponto. Por isso o aplicativo pode mostrar as datas **como registradas**: as datas que o outro programa gravou no arquivo. Assim você compara com o que viu nesse programa.

## Como o aplicativo lida com isso

### Qual perfil de cálculo o aplicativo usa

O aplicativo calcula com um **perfil de cálculo**: um conjunto de regras de cálculo (convenções) que decide, por exemplo, como trata o início planejado de uma tarefa e as restrições. Veja [Perfis de cálculo e convenções](docs://uitleg-rekenprofielen). Há três perfis integrados: *Primavera P6*, *Microsoft Project* e *OpenPlanner*. Um `.xer` abre com *Primavera P6* e um `.mpp` com *Microsoft Project*. CSV, XML do MS Project e XML do Primavera P6 abrem com *OpenPlanner*. O perfil de um projeto está em *Arquivo › Configurações do projeto*, em *Perfil de cálculo e opções*. Um arquivo IFC do aplicativo mantém o seu perfil.

### Quando o aplicativo compara

Ao abrir, o aplicativo registra o que o arquivo dizia e compara isso com o próprio resultado. Ele faz isso para:

- um arquivo Primavera (`.xer`) e XML do Primavera P6;
- XML do MS Project e arquivos do MS Project (`.mpp`);
- um arquivo IFC de outro programa, para as tarefas cujos inícios mais cedo estão no arquivo;
- um arquivo IFC do próprio aplicativo que registrou a sua origem. Abaixo você lê quando isso acontece.

O aplicativo nunca compara um arquivo CSV: a data de início em um CSV é um dado de entrada, não o resultado de um cálculo. Um arquivo IFC do próprio aplicativo sem origem registrada também não é comparado.

Se nenhuma tarefa difere, você não nota nada. Se pelo menos uma tarefa difere em um arquivo que você está importando agora, o aplicativo ativa a visualização imediatamente.

Com um arquivo Primavera, o aplicativo calcula com o perfil de cálculo *Primavera P6*. Isso mantém o início planejado do arquivo como início mais cedo. Uma tarefa que, no arquivo, está mais tarde do que as relações exigem, mas que também está planejada ali, permanece onde está: então não há diferença.

### O que você vê

Abaixo da faixa de opções há uma barra: *Você está vendo as datas como estão registradas no arquivo; recalcular deslocaria 4 tarefas.* Com uma origem Primavera (um `.xer` ou XML do Primavera P6) ela diz *Você está vendo o cronograma como o Primavera o registrou; recalcular deslocaria 1 tarefa.* À direita da barra está o botão *Recalcular*. A barra não tem botão de fechar.

Há também uma mensagem: *12 tarefas mostram as datas como foram registradas no arquivo (sem recálculo).* Só com um `.xer` ela diz *12 tarefas mostram as datas como foram registradas pelo Primavera (sem recálculo).* Esse número conta toda tarefa para a qual o arquivo registrou datas, inclusive as que não diferem. O número de tarefas que diferem após o recálculo está na barra. Toda tarefa para a qual o arquivo registrou datas mostra um bloco laranja no painel *Propriedades*, logo acima de *Início*: *Você está vendo as datas que o Primavera salvou, e não o cálculo do aplicativo.* Com outra origem diz *Você está vendo as datas que estavam no arquivo, e não o cálculo do aplicativo.* Uma segunda linha diz o que acontece com essa tarefa ao recalcular: *Ao recalcular, esta tarefa muda.* ou *Ao recalcular, esta tarefa continua igual.* O Gantt, a tabela de tarefas e a barra de status mostram as datas do arquivo.

### Tarefas iniciadas ou concluídas

Uma tarefa concluída fica nos dias em que realmente aconteceu: do início real até o término real. Uma tarefa em andamento começa no dia em que realmente começou. Ela termina no término calculado. Isso vale nesta visualização, após o recálculo e com qualquer perfil de cálculo, como no Primavera e no MS Project.

Para uma tarefa assim, o arquivo costuma registrar outros inícios mais cedo. O Primavera coloca o início mais cedo de uma tarefa em andamento ou concluída na data de status. Você vê essas datas nas colunas *Início mais cedo* e *Término mais cedo*, e não em *Início* e *Término*. Uma tarefa concluída, portanto, nunca conta como diferença. Uma tarefa em andamento só conta quando o término difere.

Para uma tarefa que já começou, você não pode mais digitar o início. Na tabela de tarefas, no painel *Propriedades* e em *Editar tarefa*, o início fica somente leitura. Para uma tarefa concluída, isso vale também para o término na tabela de tarefas. Altere o *Início real* ou o *Término real* pelo progresso. No Gantt, a barra dessa tarefa não se move; então você recebe uma mensagem.

### O que fica vazio nesta visualização

Nesta visualização o aplicativo não calcula nada. Ele só mostra o que o arquivo registrou. Assim, você só vê folga e caminho crítico se o arquivo os contiver. Se o arquivo não registrar tarefas críticas, a barra de status informa 0 tarefas críticas. Isso não diz nada sobre o caminho crítico no próprio programa. O que só surge de um cálculo não existe nesta visualização: quais relações determinam o planejamento, restrições violadas, tarefas fora de sequência e tarefas quase críticas.

Se o arquivo não registrar tudo para uma tarefa, o bloco laranja no painel *Propriedades* ganha uma terceira linha, por exemplo *O Primavera não salvou tudo para esta tarefa. Faltando: Free float.* Com outra origem diz *O arquivo não contém tudo para esta tarefa.* As duas primeiras linhas permanecem: assim, para essa tarefa você também vê que as datas vêm do arquivo e se a tarefa muda ao recalcular. Os valores ausentes têm os mesmos nomes das colunas da tabela de tarefas. Em uma exportação CSV, as colunas *Crítica* e *Folga total* ficam vazias para essa tarefa, em vez de um zero inventado.

### Sair da visualização

Você sai da visualização de duas formas:

- Clique em *Recalcular* na barra, ou escolha *Calcular* (F5). O aplicativo calcula com as próprias regras.
- Altere algo que possa mudar as datas, como a duração de uma tarefa ou uma nova tarefa. O aplicativo sai da visualização e recalcula imediatamente, mesmo que *Calcular automaticamente* esteja desligado. Alterar um nome, uma descrição, uma categoria de trabalho ou um tipo de tarefa não faz isso: a visualização continua ativa.

Uma alteração de calendário na biblioteca de recursos mantém a visualização ativa e as datas do arquivo no lugar, mas atualiza o número na barra.

Depois de sair, não há botão para voltar à visualização. Ctrl+Z a traz de volta, logo após o recálculo ou logo após uma edição desse tipo. Caso contrário, você pode abrir o arquivo de origem novamente. Com um `.xer`, abrir um arquivo IFC que você salvou após recalcular, mas sem editar, também ativa a visualização outra vez.

### Recuperação após falha

Se você recuperar um projeto após uma falha que estava na visualização, a visualização continua ativa. Se a visualização estava desligada, o aplicativo esquece as datas do arquivo. O projeto que estava ativo mostra a mesma barra de antes. Um projeto em outra aba mostra a barra sem número: *Você está vendo as datas como estão registradas no arquivo. Nenhum recálculo foi feito.* Veja [Recuperar após uma falha](docs://howto-herstellen-na-een-crash).

### Salvar e reabrir

Se você salvar enquanto usa a visualização, o aplicativo grava as datas exibidas no arquivo IFC, junto com o formato de origem. Se você abrir esse arquivo IFC depois, a visualização volta a ficar ativa, sem nova mensagem. Isso também vale se você mudou algo na visualização que não afeta as datas, como um nome. O aplicativo abre o arquivo do jeito que você o deixou.

Se você salvar depois de sair da visualização, ao recalcular ou por uma edição que possa mudar as datas, o arquivo guarda o cálculo do próprio aplicativo. Ao reabrir, você vê esse cálculo, sem barra e sem bloco no painel *Propriedades*. Há uma exceção: um `.xer` que você apenas recalculou e não editou (veja acima). O seu planejamento editado passa a ser o planejamento; as datas antigas do programa de origem não pertencem mais a ele. Se ainda quiser vê-las, abra novamente o arquivo de origem.

## Exemplo prático: a ampliação

Suponha que você abra um arquivo Primavera *Uitbouw* (ampliação) com duas tarefas, em um calendário sem feriados. Em 2027, 6 de maio é a Ascensão e 17 de maio é a Segunda-feira de Pentecostes: com feriados no calendário, as datas saem diferentes. *Fundering storten* (concretagem da fundação) leva 5 dias úteis, *Metselwerk* (alvenaria) leva 10 dias úteis, e Metselwerk segue Fundering com uma relação término-início. O arquivo registra que Fundering vai de segunda-feira, 3 de maio, a sexta-feira, 7 de maio de 2027, e Metselwerk de segunda-feira, 17 de maio, a sexta-feira, 28 de maio de 2027: uma semana depois do início mais cedo que a relação permite. O início planejado de Metselwerk no arquivo é segunda-feira, 10 de maio de 2027.

Logo após abrir, você vê as datas do arquivo. A barra de status diz *Término: 28-05-2027* e *Caminho crítico: 2 tarefas, 20 dias úteis*. A barra informa que 1 tarefa difere ao recalcular. As duas tarefas mostram o bloco laranja *Você está vendo as datas que o Primavera salvou, e não o cálculo do aplicativo.* Abaixo dele, Metselwerk diz *Ao recalcular, esta tarefa muda.* e Fundering diz *Ao recalcular, esta tarefa continua igual.*

Ao clicar em *Recalcular*, Fundering continua de 3 a 7 de maio. Metselwerk agora começa na segunda-feira, 10 de maio, o dia útil seguinte ao término de Fundering, e termina na sexta-feira, 21 de maio. O planejamento termina em 21 de maio de 2027 e tem 15 dias úteis em vez de 20. O caminho crítico é formado pelas mesmas 2 tarefas.

E se for diferente?

- Se Metselwerk também estiver planejada para segunda-feira, 17 de maio, no arquivo, o perfil de cálculo *Primavera P6* mantém esse início. O cálculo termina de 17 a 28 de maio, não há diferença e a visualização não é ativada.
- Você adiciona uma tarefa na visualização: o mesmo recálculo. Metselwerk passa para 10 a 21 de maio.
- Você salva na visualização e abre o arquivo IFC novamente, sem editar: Metselwerk volta para 17 a 28 de maio.
- Você recalcula, salva sem editar mais e abre o arquivo IFC novamente: a visualização volta a ficar ativa e Metselwerk está de 17 a 28 de maio.
- Você só altera o nome de Metselwerk na visualização, salva e abre de novo: a visualização volta a ficar ativa e Metselwerk está de 17 a 28 de maio.
- Você adiciona uma tarefa na visualização, salva e abre de novo: o aplicativo esquece as datas do arquivo. Metselwerk fica de 10 a 21 de maio, sem barra e sem bloco.
- Fundering já está concluída no arquivo: ela realmente começou em 3 de maio e realmente terminou em 7 de maio. O arquivo registra a data de status como o início mais cedo dela. A barra de Fundering continua em 3 a 7 de maio, na visualização e após o recálculo. Fundering não conta como diferença.

## Consequências e mal-entendidos

**Uma diferença não é um erro de importação.** O aplicativo calcula com as próprias regras: com um `.xer` e XML do Primavera P6 com o perfil de cálculo *Primavera P6*, com um `.mpp` com *Microsoft Project*, com CSV e XML do MS Project com *OpenPlanner*. Por que as datas do programa de origem saíram diferentes pode estar no arquivo ou no programa. A visualização mostra *que* elas diferem.

**A visualização não é um resultado de cálculo.** O aplicativo não calculou as datas. Não as adote simplesmente como resultado do seu próprio planejamento.

**Salvar na visualização mantém as datas do programa de origem.** O arquivo IFC então guarda o que o programa de origem dizia, e não o que o aplicativo calcularia.

**Após uma edição que pode mudar as datas, as datas do arquivo não voltam.** Se você saiu da visualização por uma edição assim, só vê o cálculo próprio do aplicativo após salvar e reabrir. Alterar um nome não conta: a visualização então continua ativa (veja *Salvar e reabrir*). Abra o arquivo de origem novamente se quiser ver as datas do programa de origem.

## Veja também

- [Arquivos e formatos](docs://uitleg-bestanden): o que o aplicativo guarda em um arquivo e o que uma importação ou exportação transporta.
- [Abrir um arquivo Primavera P6 (.xer)](docs://howto-xer-openen): as etapas e mensagens para um arquivo `.xer`.
- [Abrir um arquivo do MS Project (.mpp)](docs://howto-mpp-openen): as etapas e mensagens para um arquivo `.mpp`.
- [Recuperar após uma falha](docs://howto-herstellen-na-een-crash): o que acontece com este projeto após uma falha.
- [Opções de cálculo e convenções](docs://ref-rekenopties-en-conventies): como o aplicativo calcula a folga e a criticidade quando de fato calcula.
