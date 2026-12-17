# Colunas da tabela

A tabela de tarefas tem 87 colunas fixas, mais uma coluna por código de atividade e por campo personalizado do projeto e oito colunas por linha de base. Este artigo diz, para cada coluna, o que ela mostra, se você pode editá-la e em que forma o valor é escrito. Como escolher e organizar as colunas está em [Personalizar colunas da tabela](docs://howto-tabelkolommen-aanpassen).

## Onde você escolhe as colunas

A tabela de tarefas ao lado do Gantt e a tabela na aba *Tabela* têm, cada uma, sua própria escolha de colunas. O sinal de mais à direita do cabeçalho abre o seletor de colunas (título da janela *Escolher coluna*); na aba *Tabela* você também pode usar *Tabela › Colunas › Colunas…*. O seletor lista as colunas por categoria: *Tarefa*, *Planejamento*, *Restrições*, *Relações*, *Recursos*, *Progresso*, *Calculado*, *Linha de base*, *Personalizado* e *Técnico*. Você pesquisa pelo nome, e *Usadas recentemente* fica no topo. *Restaurar o padrão* restaura as colunas padrão.

Por padrão, a tabela ao lado do Gantt mostra *EAP*, *Nome da tarefa* e *Duração*. A tabela na aba *Tabela* mostra *EAP*, *Nome da tarefa*, *Duração*, *Início*, *Término*, *Categoria de trabalho*, *Crítica*, *Folga total* e *Progresso*, mais uma coluna por código de atividade e campo personalizado do projeto.

## Como os valores são lidos e editados

- **Colunas calculadas** — as colunas da categoria *Calculado* e várias outras são somente leitura: elas vêm do cálculo. Se você tentar editar uma célula somente leitura, o aplicativo mostra *Esta coluna calculada não pode ser editada.* Esse texto é a mensagem geral para toda célula somente leitura, também quando a coluna não é calculada. Se estiverem desatualizadas porque você alterou algo, *desatualizado* aparece ao lado delas até você pressionar *Calcular*.
- **Datas** — aparecem na notação que você escolheu em *Configurações do aplicativo*, grupo *Formatos*, em [Formato de data](settings://dateNotation).
- **Durações e folga** — uma duração aparece na unidade da tarefa (`5d`, `12h`), ou conforme a [Exibição da duração](settings://durationDisplay) no mesmo grupo (*Automática (unidade própria de cada tarefa)*, *Sempre dias* ou *Sempre horas*). A folga aparece em dias úteis, com duas casas decimais e com o separador decimal do seu idioma.
- **Sim/Não** — um valor sim/não aparece como *Sim* ou *Não*; um valor vazio como um travessão (—).
- **Edição** — digite ou escolha um valor. Um valor inválido é recusado com um motivo abaixo da célula, por exemplo *Digite uma duração válida, como 5d ou 8h.* ou *Digite uma porcentagem entre 0 e 100.* Colar um bloco de células funciona célula por célula; células somente leitura são ignoradas e o aplicativo informa quantas.

## Marcadores de data

Com os [Marcadores de data](settings://dateMarkers) ativados, um pequeno marcador cinza acompanha uma data em *Início* e *Término*, como no Primavera P6:

- `A` — uma data real, informada como progresso. Depois de *Início* para uma tarefa iniciada, depois de *Término* para uma tarefa concluída.
- `*` — a data tem uma restrição. *Não iniciar antes de*, *Não iniciar depois de* e *Deve iniciar em* colocam o marcador depois de *Início*; *Não terminar antes de*, *Não terminar depois de* e *Deve terminar em* colocam o marcador depois de *Término*. O mesmo vale para a restrição secundária. *O mais cedo possível* e *O mais tarde possível* não têm data nem marcador. Um marco sem duração tem um único momento: uma restrição do outro lado também marca a data que não tem restrição própria; assim, só com *Deve terminar em*, o marcador acompanha as duas datas.

Uma data real tem prioridade: uma tarefa iniciada com *Deve iniciar em* mostra `A` depois de *Início*. Uma tarefa de resumo, um hammock e uma tarefa agendada manualmente não recebem marcador de restrição, porque as datas delas não decorrem da restrição.

Aponte para o marcador e uma dica explica o que ele significa, por exemplo *Início real, informado como progresso* ou *Restrição nesta data: Não iniciar antes de (SNET), 12-03-2027*. A dica do cabeçalho da coluna dá a legenda: `A = actual date · * = constraint`. Os mesmos marcadores aparecem nas colunas *Início* e *Término* (e *Término previsto*) dos relatórios de tabela, na tela e no PDF, com a legenda como nota de rodapé abaixo do relatório.

O marcador não faz parte da data: a cópia (também uma seleção em um relatório de tabela), a exportação para CSV ou Excel, o editor de célula e o assistente de IA veem só a data. *Ajustar colunas automaticamente* conta o marcador na largura da coluna. O Gantt não muda.

O padrão é *Automático*: ativado para um projeto com o perfil de cálculo *Primavera P6* (um arquivo P6 importado recebe esse perfil), desativado nos demais casos. Escolha *Sempre ativado* ou *Desativado* para fixá-lo.

## Tarefa

- **Nome da tarefa** — o nome da tarefa. Editável; obrigatório. Uma tarefa de resumo aparece em negrito, com um leve tom de fundo na célula do nome; um marco aparece em negrito na cor de marco (da mesma família de cores do marco no Gantt). Uma tarefa comum permanece como está. Isso é apenas formatação: selecionar, arrastar e editar funcionam da mesma forma.
- **Descrição** — a descrição. Editável; texto livre.
- **EAP** — o código EAP. Editável e obrigatório, mas somente leitura enquanto *EAP automática* estiver ativada.
- **Categoria de trabalho** — a categoria de trabalho (*Construção*, *Instalação*, *Demolição*, *Logística*, *Inspeção*, *Mudança*, *Reforma*, *Manutenção* ou *Outro*). Editável com uma lista.
- **Categoria de trabalho personalizada** — a categoria de trabalho personalizada do projeto, ou um travessão. Editável com uma lista das categorias de trabalho personalizadas do projeto.
- **Cor** — a cor guardada da tarefa, como um código de cor, por exemplo `#1a73e8`. Editável com um seletor de cores. Ela é guardada no arquivo de projeto (.opn), mas nenhuma barra ou relatório a usa; você define as cores das barras em *Exibição › Barras › Cores das barras*.
- **Notas** — as notas, como `✓ texto; ○ texto`. Editável enquanto houver no máximo uma nota (você então edita o texto dela); com mais notas, somente leitura.

## Planejamento

- **Marco** — se a tarefa é um marco. Editável. Ativá-lo torna a duração 0; o aplicativo recusa isso para uma tarefa de resumo e para uma tarefa com atribuições.
- **Tipo de marco** — *Marco de início* ou *Marco de término*, ou um travessão para automático. Só editável em um marco.
- **Marco obrigatório** — a marcação *Obrigatório (contratual)*. Só editável em um marco.
- **Prioridade de nivelamento** — um número inteiro de 0 a 1000, padrão 500. Editável. 1000 fixa a tarefa para o nivelamento (*Do Not Level* no MS Project).
- **Lacunas de divisão** — o número de interrupções, como `Lacunas de divisão: 2`, ou um travessão. Somente leitura; você as edita no painel *Propriedades*.
- **Tipo de tarefa** — o tipo de tarefa; vazio é o padrão do projeto. Editável com uma lista, mas vazio e somente leitura em um marco, tarefa de resumo ou hammock. Só fica visível no seletor quando os tipos de tarefa estão visíveis (*Usar tipos de tarefa*, ou o arquivo traz tipos de tarefa).
- **Hammock (duração derivada)** — se a tarefa é um hammock. Editável, exceto em um marco ou tarefa de resumo.
- **Agendada manualmente** — se a tarefa é agendada manualmente. Editável: ativada mantém a tarefa no início e no término atuais. Somente leitura em uma tarefa de resumo ou hammock, com o motivo. Veja [Agendar uma tarefa manualmente](docs://howto-handmatig-plannen).
- **Calendário** — o nome do calendário da tarefa. Sem calendário próprio, a célula mostra *Calendário do projeto* seguido do nome. Abra a célula e escolha um calendário pelo nome; escolha *Calendário do projeto* para voltar a seguir o calendário do projeto. O valor armazenado e a cópia/colagem continuam usando o id do calendário, assim nomes idênticos não se confundem. Um id desconhecido continua visível como alternativa de contingência e pode ser substituído por uma escolha válida.
- **Tipo de duração** — *Tempo de trabalho* (a duração conta em dias úteis ou em horas do horário de trabalho do calendário) ou *Tempo decorrido* (a duração conta em tempo contínuo do relógio, sem calendário). Editável.
- **Unidade da duração** — *Dias* ou *Horas*. Editável, exceto em uma tarefa de resumo, hammock ou marco; a troca só funciona se a conversão for exata.
- **Duração** — a duração da tarefa, na unidade da tarefa ou conforme *Exibição da duração* (*Configurações do aplicativo*, grupo *Formatos*). Editável: digite `5d`, `12h` ou `1h 30m`; também um número na unidade da tarefa. Somente leitura em uma tarefa de resumo, um hammock e um marco com duração 0.
- **Início** — o início exibido, a mesma data da barra do Gantt. Para uma tarefa que começou, é o início real. Editável. Uma tarefa com predecessora à qual você dá um novo início recebe a restrição *Não iniciar antes de (SNET)* nessa data. Somente leitura em uma tarefa de resumo ou hammock, a menos que seja agendada manualmente, e em uma tarefa que já começou (*Esta tarefa já começou; seu início é o início real. Altere-o pelo progresso.*).
- **Término** — o término exibido. Para uma tarefa concluída, é o término real. Editável: um novo término vira uma nova duração. O aplicativo recusa isso para um marco, uma tarefa em tempo decorrido e uma tarefa com interrupções, e um término anterior ao início (*O término é anterior ao início.*). Somente leitura em uma tarefa de resumo ou hammock, a menos que seja agendada manualmente, e em uma tarefa concluída (*Esta tarefa está concluída; seu término é o término real. Altere-o pelo progresso.*).
- **Início agendado** — o ponto de ancoragem do agendamento a partir do qual o cálculo começa (não necessariamente o início exibido). Editável; tem o mesmo efeito de digitar em *Início*.
- **Término agendado** — o término informado. Só editável em uma tarefa agendada manualmente; caso contrário, o aplicativo diz *O término agendado só se aplica a uma tarefa agendada manualmente. Altere o término pela coluna Término ou pela duração.*

## Restrições

- **Tipo de restrição** — o tipo da restrição, de *O mais cedo possível (ASAP)* a *Deve terminar em (MFO)*. Editável; uma tarefa sem restrição mostra *ASAP*.
- **Data da restrição** — a data da restrição. Editável.
- **Restrição rígida** — a marcação *Obrigatório (fixação de data)*. Só editável em *MSO* e *MFO*.
- **Tipo de restrição secundária** — o tipo do segundo limite, ou um travessão. Editável; a tabela oferece todos os tipos, mas uma combinação não permitida é recusada: deve ser *SNET*, *FNET*, *SNLT* ou *FNLT*, a restrição principal deve ser um limite (não *ASAP*, *ALAP*, *MSO*, *MFO* ou uma restrição rígida), e os dois devem limitar lados opostos (um limite inferior *SNET*/*FNET* com um limite superior *SNLT*/*FNLT*, ou o contrário).
- **Data da restrição secundária** — a data do segundo limite. Editável.
- **Prazo** — a data-alvo do término. Editável.

## Relações

- **Predecessoras** — as predecessoras, como `EAP tipo±latência`, separadas por `; `, por exemplo `1.2 FS+2d`. Editável digitando no mesmo formato. Você não adiciona uma relação externa aqui, mas em *Planejamento › Relações › Vincular › Adicionar relação externa…*.
- **Sucessoras** — as sucessoras, na mesma forma. Editável.
- **Determinante** — as relações que determinam a data desta tarefa, como `← 1.2` (predecessora) ou `→ 1.4` (sucessora). Uma relação é determinante se impede a tarefa de começar mais cedo; em caso de empate, há várias. Determinante diz respeito a datas, não à duração: uma predecessora curta também pode ser determinante, por exemplo por meio de uma latência longa. Relações externas não recebem marcação. *Desconhecido* significa que nenhum cálculo está disponível, inclusive em *Datas como registradas*. Depois de um cálculo bem-sucedido, `—` significa que nenhuma das relações desta tarefa é determinante. Em *Predecessoras* e *Sucessoras*, um ponto de interrogação mostra a situação desconhecida e um raio mostra uma relação determinante; sem ícone, a relação interna foi calculada e não é determinante. Aponte para a referência da tarefa para ver uma explicação. Somente leitura; depois de uma alteração, os resultados anteriores permanecem, desatualizados até *Calcular*.
- **Folga livre** (na categoria *Relações*) — a folga livre por relação, como `← 1.2: 3d`. Não é a mesma coluna que *Folga livre* em *Calculado*, que mostra a folga da própria tarefa. Somente leitura.
- **Avisos** — avisos por relação, por exemplo *Fora de sequência* ou *Não incluída no cálculo*. Somente leitura. Veja [Notificações e avisos](docs://ref-meldingen).

## Recursos

- **Recursos atribuídos** — os nomes dos recursos atribuídos, separados por vírgulas. Editável: adicionar um nome atribui o recurso com 1 unidade por dia; remover um nome remove a atribuição. Somente leitura em um marco ou tarefa de resumo.
- **Unidades de atribuição por dia** — as unidades por recurso, como `Nome: 1; Nome: 0.5`, com no máximo duas casas decimais. O valor armazenado continua exato. Editável em uma tarefa com atribuições.
- **Unidades previstas por dia** — a taxa prevista por recurso, como `Name: 1.11`, com no máximo duas casas decimais, como *Unidades de atribuição por dia*. Só para uma atribuição do Primavera P6 com uma taxa restante diferente; *Unidades de atribuição por dia* então mostra a taxa restante. Somente leitura.
- **Curva de atribuição** — a curva por recurso, como `Nome: Uniforme`. Editável em uma tarefa com atribuições.
- **Início da janela de trabalho** e **Término da janela de trabalho** — a janela de trabalho por recurso, de um arquivo importado, como `Nome: data`. Somente leitura.
- **Trabalho previsto (horas)** e **Trabalho real (horas)** — o trabalho previsto e real por recurso em horas, como `Nome: 617.14`, com no máximo duas casas decimais, de um arquivo importado. Somente leitura.
- **Trabalho restante (horas)** — o trabalho restante por recurso em horas, como `Nome: 6` ou `Nome: 26.67`: o trabalho guardado, senão duração restante × unidades. Editável em uma tarefa com atribuições à qual um tipo de tarefa se aplica, com vírgula ou ponto como separador decimal. Só fica visível no seletor quando os tipos de tarefa estão visíveis. Um ⚠ amarelo na célula significa que o trabalho guardado difere de unidades × duração restante, como o ⚠ em *Trabalho (rest.)* no painel da tarefa.

## Progresso

- **Situação** — *Não iniciada*, *Em andamento* ou *Concluída*. Editável, exceto em uma tarefa de resumo.
- **Progresso** — a porcentagem, como `40%`. Editável com um número de 0 a 100, exceto em uma tarefa de resumo.
- **Início real** — a data em que a tarefa começou. Editável, exceto em uma tarefa de resumo.
- **Término real** — a data em que a tarefa foi concluída. Editável, exceto em uma tarefa de resumo.
- **Duração real** — a duração real, como um número. Editável, exceto em uma tarefa de resumo.
- **Restante** — a duração restante, na unidade da tarefa. Editável, exceto em uma tarefa de resumo.
- **Data de retomada** e **Data de parada** — a retomada e a parada de uma tarefa em andamento de um arquivo do MS Project ou do Primavera. Somente leitura.

As colunas de progresso seguem as regras de progresso do aplicativo: uma data real posterior à data de status é recusada. Em uma tarefa de resumo, o aplicativo diz *O progresso de uma tarefa de resumo é derivado de suas subtarefas e não pode ser alterado aqui.*

## Calculado

Todas as colunas desta categoria são somente leitura.

- **Atraso de nivelamento** — quantos dias úteis, no calendário da tarefa, o nivelamento faz a tarefa começar mais tarde do que suas relações exigem; um traço se nenhum nivelamento tiver sido aplicado. O atraso é salvo com o arquivo do projeto e conta em *Calcular* (F5) como tempo de espera antes do início; as tarefas seguintes se movem junto pelas suas relações.
- **Início mais cedo** e **Término mais cedo** — as datas mais cedo do cálculo. Para uma tarefa que já começou, podem diferir de *Início* e *Término*: o perfil de cálculo *Primavera P6* coloca o início mais cedo de uma tarefa em andamento ou concluída na data de status. O maior término mais cedo de todas as tarefas é a data de término do projeto.
- **Início mais tarde** e **Término mais tarde** — as datas mais tardias em que a tarefa ainda pode começar ou terminar sem atrasar o projeto. O aplicativo calcula de volta a partir da data de término do projeto, ou da data de término definida se *Calcular a folga até a data de término do projeto* estiver ativado. Se uma tarefa tiver várias sucessoras, conta a sucessora que impõe a data tardia mais cedo. Com FS e sem latência, é a sucessora que precisa começar primeiro. Uma restrição ou um prazo mais restritivo vem antes disso.
- **Folga livre** — os dias úteis em que a tarefa pode atrasar sem atrasar uma sucessora.
- **Folga total** — os dias úteis em que a tarefa pode atrasar sem atrasar o término do projeto. O aplicativo conta dias úteis do calendário da tarefa; um final de semana ou feriado não conta. Negativa se uma restrição ou um prazo não puder ser cumprido.
- **Crítica** — *Sim* se a tarefa estiver no caminho crítico.
- **Folga interferente** — folga total menos folga livre.
- **Quase crítica** — *Sim* para uma tarefa quase crítica. Só é preenchida se *Marcar quase crítico* estiver ativado (*Configurações do projeto*, bloco *Perfil de cálculo e opções*); caso contrário, um traço.
- **Caminho de folga** — o número do caminho de folga, 1 para o mais crítico. Só é preenchido se *Múltiplos caminhos de folga* estiver ativado; caso contrário, um traço.
- **Dias de calendário** — o número de dias corridos desde o dia em *Início* até o dia em *Término*, inclusive, como número inteiro, por exemplo `12`. Finais de semana e feriados contam. O aplicativo conta os dois dias: início e término no mesmo dia dão 1. Uma tarefa de 10 dias úteis, de segunda-feira, 2 de novembro, a sexta-feira, 13 de novembro de 2026, tem 12 dias de calendário. Um marco sem duração dá 0. O mesmo vale para qualquer tarefa sem extensão, cujo término não seja posterior ao início, como uma tarefa com duração 0 ou uma fase que contém apenas um marco: tal tarefa é um momento e não conta dia algum. Para uma tarefa de resumo, conta o intervalo de suas filhas. Sem início ou término, aparece um traço. Copiar dá o mesmo número. Esta coluna é apenas uma contagem. *Duração* conta em tempo de trabalho do calendário. O tipo de duração *Tempo decorrido* muda a forma como o aplicativo calcula a tarefa; esta coluna não altera nada no cálculo.
- **Origem das datas registradas** — enquanto o aplicativo mostrar as datas do arquivo: *Parcialmente não registrado* em uma tarefa para a qual o arquivo não contém tudo. Só é visível no seletor nessa visualização. Em um eixo não registrado, *Não registrado* aparece nas colunas de datas tardias e de folga.

Consulte [Opções de cálculo e convenções](docs://ref-rekenopties-en-conventies).

## Linha de base

Para cada linha de base do projeto são adicionadas colunas, com o nome da linha de base antes do nome da coluna (`<baseline> — Início programado`). Elas são somente leitura. Uma tarefa que não está na linha de base mostra um traço com a dica *Não existe nesta linha de base*.

- **Início programado**, **Término programado** e **Duração** — o início, o término e a duração como a linha de base os registrou.
- **Variação de início** e **Variação de término** — o número de dias úteis entre a linha de base e o início ou término exibido, no calendário do projeto; positivo se a tarefa estiver mais tarde.
- **Variação de duração** — a duração atual menos a duração na linha de base, em dias úteis. O progresso não muda a duração planejada: uma tarefa planejada para 2 dias úteis que levou 3 tem variação de término de +1 e variação de duração de 0.

## Personalizado

- **Código de atividade** — uma coluna por código de atividade, com o nome do código. Mostra o código do valor escolhido. Editável: você digita o código ou o escolhe nas sugestões; um código desconhecido é recusado, e se um código ocorrer mais de uma vez o aplicativo pede que você o escolha na lista.
- **Campo personalizado** — uma coluna por campo personalizado, com seu nome. A entrada se ajusta ao tipo: texto, número, inteiro, custo, data ou sim/não. Editável.

Estas colunas pertencem ao projeto em que está o código ou o campo. Consulte [Códigos e campos personalizados](docs://howto-codes-en-velden).

## Técnico

Todas as colunas desta categoria são somente leitura. Elas mostram dados que o aplicativo armazena, mas não exibe em uma coluna comum, por exemplo para verificar uma importação.

- **ID da tarefa** — o ID interno da tarefa.
- **ID da tarefa pai** e **IDs das tarefas filhas** — os IDs da tarefa pai e das tarefas filhas.
- **IDs dos recursos** — os IDs dos recursos da tarefa.
- **ID da atribuição**, **ID da tarefa da atribuição** e **ID do recurso da atribuição** — os IDs das atribuições, tarefas e recursos desta tarefa.
- **Duração (minutos)** e **Restante (minutos)** — a duração e a duração restante em minutos; só é preenchida em uma tarefa em horas.
- **Atraso de nivelamento (minutos)** e **Atraso de nivelamento decorrido** — o atraso de nivelamento do MS Project em minutos, e se ele conta em tempo de relógio.
- **Tipo de tarefa do MS Project (importação)** e **Orientada pelo esforço** — o tipo de tarefa e o indicador de orientada pelo esforço como o MS Project os tinha.
- **Procedência Primavera P6** — os campos de origem de um arquivo Primavera, como `key: value`.
- **Tarefa de resumo explícita** — se a tarefa é um resumo explícito sem subtarefas (de um arquivo Primavera).
- **Piso de término por fase de tempo**, **Âncora de início por fase de tempo**, **Segmentos de duração por fase de tempo** e **Contornos por fase de tempo** — a distribuição por hora de um arquivo MS Project, como datas e contagens.
- **Dados de código de atividade**, **Dados de campo personalizado** e **Dados de nota** — o número de atribuições de códigos, de campos personalizados e de notas.
- **Dados de relação interna** e **Dados de relação externa** — o número de relações internas e externas.
- De cada linha de base, **Marco** e **Tipo de marco** também estão aqui, como a linha de base os registrou.
