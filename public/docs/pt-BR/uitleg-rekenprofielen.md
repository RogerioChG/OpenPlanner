# Perfis de cálculo e convenções

O mesmo planejamento pode produzir datas diferentes, dependendo das regras de cálculo que você aplica. Este artigo explica por que o Primavera P6 e o Microsoft Project calculam de forma diferente em alguns pontos, como o OpenPlanner registra essa diferença em um **perfil de cálculo** e como um perfil se diferencia das opções de cálculo que você define para cada projeto. Um exemplo prático com uma pequena rede mostra o efeito disso nas datas.

## O conceito

Tarefas, relações e um calendário determinam a maior parte de um planejamento, mas não tudo. O que acontece com o trabalho que ainda não começou quando você define uma data de status? Onde começa o trabalho restante de uma tarefa que já está em andamento? Qual é a folga livre de uma tarefa quando um prazo é perdido? A rede não diz nada sobre isso. Um pacote de planejamento precisa escolher uma regra para cada caso. O aplicativo conhece vários pontos em que a regra do Primavera P6 e a do Microsoft Project são diferentes.

O aplicativo chama essa escolha de **convenção**. Um **perfil de cálculo** é o conjunto de convenções que pertence a um pacote. O aplicativo tem três:

- *OpenPlanner*: o perfil com o qual um novo projeto é calculado. Nenhuma convenção está ativa.
- *Primavera P6*: as convenções que o aplicativo conhece do P6.
- *Microsoft Project*: as convenções que o aplicativo conhece do Microsoft Project.

Portanto, o perfil diz como um pacote calcula. O que você quer para o seu projeto não faz parte dele. Isso são as **opções de cálculo**: escolhas como quão pouca folga torna uma tarefa crítica, ou em qual calendário uma latência conta. Você define essas opções para cada projeto.

## Como o aplicativo calcula

### Convenções e opções de cálculo

Uma convenção é um interruptor: ligado ou desligado. O perfil decide quais interruptores estão ligados. Uma opção de cálculo é uma escolha que você faz. Você vê a diferença no próprio aplicativo, no bloco *Perfil de cálculo e opções*:

- **Convenções** ficam em *Convenções deste perfil*, agrupadas por assunto, por exemplo *Progresso e trabalho concluído*, *Relações e latência* e *Folga e datas mais tarde*. Essa parte começa recolhida. O título mostra quantas convenções existem e, se o perfil se desviar, o rótulo *alterado: 1*. Clique no título para expandi-la. Com um perfil integrado, cada linha tem um rótulo *LIGADO* ou *DESLIGADO*. Esses valores são apenas informativos e não podem ser alterados. Com um perfil personalizado, cada linha tem uma caixa de seleção, com o valor base depois dela (*base: ligado* ou *base: desligado*). Se a sua escolha for diferente disso, a linha se destaca e aparece *voltar à base*. O ícone i depois de uma linha mostra a explicação dessa convenção. Aponte para ele com o mouse, chegue até ele com Tab ou toque nele. Leia essa explicação primeiro se quiser alterar uma convenção. Se uma convenção funcionar apenas com planejamento por horas ou apenas em tarefas de um arquivo .xer, um rótulo azul ao lado dela informa isso: *apenas com planejamento por horas* ou *apenas tarefas de .xer*. O planejamento por horas se aplica ao calendário usado pela regra: um calendário com faixas de trabalho ou uma duração de tarefa em horas. Definir *Calendário da latência* como *24 horas* dá à latência apenas precisão de horas. Uma convenção que também usa o calendário da tarefa ou do progresso ainda exige planejamento por horas nele. A explicação também cita as outras condições, como uma data de status e convenções necessárias. Um rótulo *LIGADO* significa, portanto, que a regra está habilitada, não que cada tarefa atenda a todas as suas condições.
- **Opções de cálculo** ficam em *Opções de cálculo deste projeto*: entre outras, *Definição de crítico*, *Cálculo da folga*, *Tarefas com extremidade aberta críticas*, *Marcar quase crítico* e *Calendário da latência*. Elas dizem o que você quer para este projeto, não como um pacote calcula. O que elas fazem está explicado em [Opções de cálculo e convenções](docs://ref-rekenopties-en-conventies).

Um exemplo de cada. "Uma tarefa é crítica se a sua folga total for 0 ou menor" é uma opção de cálculo: você pode definir o limite como 4, e então tudo com 4 dias úteis de folga ou menos será crítico. "O trabalho que ainda não começou é movido para a data de status" é uma convenção: o OpenPlanner e o Primavera P6 fazem isso, o Microsoft Project não.

O perfil e as opções de cálculo pertencem ao arquivo do projeto, não ao aplicativo. Se você salvar o projeto, eles viajam com ele. Dois projetos no mesmo aplicativo podem, portanto, calcular com perfis diferentes. Um projeto sem perfil calcula como OpenPlanner.

A parte inferior pode mostrar *Configurações do arquivo de origem*: opções de cálculo somente leitura armazenadas com este projeto. O bloco aparece quando pelo menos uma dessas opções está presente, mesmo que esteja desligada. Ao abrir um arquivo .xer, o aplicativo as obtém do arquivo de origem; o arquivo de projeto (.opn) as mantém. O bloco sozinho não comprova uma importação de XER. As opções só têm efeito quando as suas condições são atendidas. Você não pode alterá-las aqui; o botão de configurações padrão e outro perfil as deixam como estão. Escolher apenas *Primavera P6* não acrescenta essas opções de origem.

### Onde você escolhe o perfil

Para um novo projeto, o perfil fica na janela *Novo projeto*, que você abre em *Página Inicial › Arquivo › Novo*. Lá, *Perfil de cálculo* é uma lista suspensa. Se você escolher um perfil ali, o aplicativo substitui as opções de cálculo que você já havia preenchido pelos padrões desse perfil; só as configurações de um arquivo de origem permanecem. Com *Primavera P6*, *Cálculo da folga* passa a ser *Folga de término*. Com *Microsoft Project* e *OpenPlanner*, cada opção de cálculo fica no padrão, portanto *Cálculo da folga* é *Automático (padrão)*. Com uma data de status, é assim também que o próprio Microsoft Project calcula: uma tarefa iniciada recebe a folga de término, e cada outra tarefa recebe a menor entre a folga de início e a folga de término.

Para um projeto existente, você escolhe o perfil em *Configurações › Projeto › Configurações do projeto*, no bloco *Perfil de cálculo e opções*, na lista suspensa *Perfil de cálculo*. Também é possível chegar ao mesmo lugar por *Arquivo › Configurações do projeto*. Trocar de perfil aqui altera apenas as convenções. Suas opções de cálculo permanecem como estão. Se as suas opções de cálculo forem diferentes do padrão do perfil, um bloco laranja acima das opções informa isso. Isso costuma ser proposital, por exemplo porque as opções vêm do arquivo aberto. Se você quiser o padrão mesmo assim, escolha *Usar as configurações padrão do …* nesse bloco. O X oculta o bloco para este arquivo aberto.

Até você pressionar *Aplicar*, uma alteração existe apenas no formulário. Com *Aplicar*, o aplicativo recalcula o planejamento imediatamente, mesmo que *Calcular automaticamente* esteja desligado. Se tarefas foram deslocadas, ele informa quantas, por exemplo *Após aplicar, 4 tarefas foram deslocadas.* A troca inteira conta como um único passo para *Desfazer*. Se você pressionar *Desfazer* ou *Refazer* enquanto *Configurações do projeto* estiver aberto, o bloco acompanha o estado do projeto. Se você já tiver alterado algo no bloco por conta própria, a sua escolha permanece e um bloco amarelo informa que *Aplicar* restaura essa escolha.

Os três perfis integrados não podem ser alterados. Para outras convenções, você cria um perfil personalizado; você também pode guardá-lo como modelo para outros projetos neste aplicativo. O projeto sempre carrega sua própria cópia: se você alterar o modelo depois, o projeto não muda com ele. Os passos estão em [Escolher ou montar um perfil de cálculo](docs://howto-rekenprofiel-kiezen).

### Quando o aplicativo escolhe um perfil sozinho

Ao abrir um arquivo, o aplicativo sugere um perfil com base no formato:

- Um arquivo .mpp (Microsoft Project) abre com o perfil *Microsoft Project*.
- Um arquivo .xer (Primavera P6) e um arquivo no formato *Primavera P6 XML* abrem com o perfil *Primavera P6*, com as configurações de planejamento do P6 do arquivo.
- Um arquivo no formato *MS Project XML* ou *CSV (separado por ponto e vírgula)* abre com *OpenPlanner*, sem mensagem de perfil.
- O seu próprio arquivo de projeto (.opn) abre com o perfil nele armazenado.

Para um arquivo .mpp ou .xer, o aplicativo informa o perfil: *Este projeto é calculado como Microsoft Project. Altere em Arquivo → Informações do projeto → Perfil de cálculo e opções.* O botão *Abrir perfil de cálculo* na mensagem leva você diretamente a *Configurações do projeto*. Para um arquivo .xer, essa linha é o primeiro detalhe da mensagem de abertura do arquivo. Mais sobre a mensagem está em [Abrir um arquivo do Primavera P6 (.xer)](docs://howto-xer-openen) e [Abrir um arquivo do Microsoft Project (.mpp)](docs://howto-mpp-openen).

Para um arquivo .mpp, o aplicativo apenas define o perfil. As opções de cálculo ficam vazias, como em um novo projeto com o perfil *Microsoft Project*: *Cálculo da folga* é *Automático (padrão)*. Um arquivo .mpp aberto e um novo projeto com *Microsoft Project* calculam a folga, portanto, do mesmo modo.

## Exemplo prático: uma rede, três perfis

O exemplo é uma pequena rede. O calendário tem uma semana útil de segunda a sexta-feira e nenhum dia de folga nessas semanas. O modo de progresso é Lógica retida (o padrão). O projeto começa na segunda-feira, 7 de junho de 2027. Todas as tarefas estão em dias úteis.

- *Pour foundation*: 5 dias úteis, planejada a partir de segunda-feira, 7 de junho.
- *Lay walls*: 5 dias úteis, após *Pour foundation* (término-início).
- *Order window frames*: 3 dias úteis, sem predecessora, planejada a partir de segunda-feira, 7 de junho.
- *Fit roof*: 2 dias úteis, após *Lay walls* e após *Order window frames*. O término desta tarefa é a entrega.

Os números foram calculados com o motor de cálculo do aplicativo. Você os lê no painel *Propriedades*, em *Resultado CPM*.

**Sem data de status e sem progresso, os três perfis calculam esta rede da mesma forma.** *Pour foundation* vai de segunda-feira, 7, a sexta-feira, 11 de junho; *Lay walls* de segunda-feira, 14, a sexta-feira, 18 de junho, e *Fit roof* em segunda-feira, 21, e terça-feira, 22 de junho. A entrega é terça-feira, 22 de junho. *Order window frames* (de segunda-feira, 7, a quarta-feira, 9 de junho) tem 7 dias úteis de folga total.

Agora você registra o status. A data de status é quarta-feira, 9 de junho. A fundação começou na segunda-feira, 7 de junho e está em 60%. O trabalho restante é, portanto, de 2 dias úteis (5 × 40%). *Order window frames* ainda não começou. Como informar o progresso e a data de status está em [Atualizar o progresso](docs://howto-voortgang-bijwerken). Aqui a questão é o que o perfil faz com isso.

### OpenPlanner

O trabalho restante da fundação começa na data de status: quarta-feira, 9, e quinta-feira, 10 de junho. O início mais cedo continua sendo o início real, segunda-feira, 7 de junho. O término mais cedo é quinta-feira, 10 de junho. *Lay walls* vai de sexta-feira, 11, a quinta-feira, 17 de junho, e *Fit roof* em sexta-feira, 18, e segunda-feira, 21 de junho.

*Order window frames* estava planejada para segunda-feira, 7 de junho, mas ainda não começou. Trabalho que ainda não começou não pode estar no passado. Por isso, o aplicativo a move para a data de status: de quarta-feira, 9, a sexta-feira, 11 de junho, com 4 dias úteis de folga total. A entrega é segunda-feira, 21 de junho.

### Primavera P6

Tudo é igual ao do OpenPlanner, exceto um ponto: o início mais cedo de *Pour foundation* é quarta-feira, 9 de junho. Esse é o início do trabalho restante, não o início real. Isso é feito pela convenção *Tarefa em andamento: início mais cedo = início do trabalho restante*, no grupo *Progresso e trabalho concluído*. O término e a folga não mudam por causa disso. A entrega é segunda-feira, 21 de junho.

### Microsoft Project

Aqui as datas diferem. Duas convenções do grupo *Progresso como no Microsoft Project* causam isso.

*Não mover tarefas não iniciadas para a data de status*: *Order window frames* permanece de segunda-feira, 7, a quarta-feira, 9 de junho, embora isso esteja parcialmente antes da data de status. A folga total é de 7 dias úteis.

*O trabalho restante é retomado após a duração decorrida*: o trabalho restante não começa antes da data de status, nem antes do início real mais a duração já decorrida. Com 60% de 5 dias úteis, 3 dias úteis já estão feitos. Segunda-feira, 7 de junho, mais 3 dias úteis é quinta-feira, 10 de junho. Isso é depois da data de status, então o trabalho restante vai de quinta-feira, 10, a sexta-feira, 11 de junho. *Lay walls* vai de segunda-feira, 14, a sexta-feira, 18 de junho, e *Fit roof* em segunda-feira, 21, e terça-feira, 22 de junho. A entrega é terça-feira, 22 de junho: um dia útil depois dos outros dois perfis.

### E se

**A fundação está em 20% em vez de 60%.** O trabalho restante é então de 4 dias úteis. Com os três perfis, a fundação termina na segunda-feira, 14 de junho, e a entrega é quarta-feira, 23 de junho. A convenção do Microsoft Project para o trabalho restante não faz diferença aqui: segunda-feira, 7 de junho, mais 1 dia útil decorrido é terça-feira, 8 de junho, e isso é antes da data de status. Uma convenção desse tipo é um limite inferior que só pode tornar o trabalho restante mais tarde. *Order window frames* e o início mais cedo no Primavera P6 ainda diferem, como acima. No Microsoft Project, *Order window frames* tem então 8 dias úteis de folga total.

**Você define apenas uma data de status e não informa progresso.** No OpenPlanner e no Primavera P6, toda a rede se desloca para quarta-feira, 9 de junho. A fundação então vai de quarta-feira, 9, a terça-feira, 15 de junho, e a entrega passa para quinta-feira, 24 de junho: dois dias úteis depois do que sem data de status. No Microsoft Project tudo permanece onde estava, e a entrega é terça-feira, 22 de junho.

**Você monta um perfil sozinho.** No OpenPlanner, crie um perfil personalizado com *Novo perfil*, *Cópia de OpenPlanner*, e deixe ligada nele apenas *Não mover tarefas não iniciadas para a data de status*. Com o progresso de 60%, a fundação então mantém as datas do OpenPlanner (término quinta-feira, 10 de junho, entrega segunda-feira, 21 de junho). *Order window frames* permanece de segunda-feira, 7, a quarta-feira, 9 de junho, com 6 dias úteis de folga total. Portanto, um perfil é um conjunto de interruptores separados, e você pode alterá-los um a um.

**Uma opção de cálculo em vez de uma convenção.** Se você definir *Definição de crítico* (*Folga total ≤ limite*) com um *Limite (dias úteis)* de 4 no OpenPlanner, *Order window frames* se torna crítica, porque a folga total dela é exatamente 4. Nenhuma data muda. Uma opção de cálculo é a sua escolha para o projeto e é independente do perfil.

**Um prazo perdido.** Dê a *Fit roof* um prazo de sexta-feira, 18 de junho. No OpenPlanner, a folga total de *Fit roof* passa a ser de −1 dia útil, e a folga livre também é −1. No Primavera P6, a folga total continua −1, mas a folga livre passa a ser 0. É isso que faz a convenção *Folga livre nunca negativa*, no grupo *Folga e datas mais tarde*. No Microsoft Project ambas são −2, porque a entrega cai um dia depois ali. Como um prazo funciona está em [Caixa de diálogo da tarefa e painel de propriedades](docs://ref-taak-eigenschappen).

## Consequências e mal-entendidos

**"O perfil é uma configuração do aplicativo."** Não. O perfil e as opções de cálculo pertencem ao projeto e viajam no arquivo. Somente os modelos que você guarda pertencem ao aplicativo, e um projeto sempre mantém a própria cópia.

**"Se eu exportar, meu perfil vai junto."** O arquivo de projeto (.opn) mantém o perfil. Se você exportar para *MS Project XML* ou *CSV*, o perfil não está no arquivo. Uma exportação para *Primavera P6 XML* ou `.xer` leva as configurações de planejamento do P6 e reabre como *Primavera P6*. Entre as opções de cálculo, a exportação para MS Project XML grava no máximo o limiar crítico, em dias inteiros. Depois da exportação, o aplicativo informa o que se perde, também para um projeto que você mesmo criou. Um limite crítico em horas (exceto 0 horas) recebe uma mensagem própria: *Ao exportar para MS Project XML, o limite crítico em horas é perdido: o MS Project só tem um limite em dias inteiros.* O arquivo então abre como OpenPlanner, sem mensagem de perfil. Tome como exemplo o perfil Microsoft Project com 60 % de progresso. Se você exportá-lo para *MS Project XML* e abri-lo de novo, o aplicativo mostra primeiro as datas do arquivo, com a entrega na terça-feira, 22 de junho. Se deixar o aplicativo recalcular sozinho, isso passa a ser segunda-feira, 21 de junho. O que mais uma exportação perde está em [Arquivos e formatos](docs://uitleg-bestanden).

**"O perfil Primavera P6 dá o mesmo resultado que o P6."** O aplicativo não pode garantir isso. O perfil ativa as convenções que o aplicativo conhece do P6, e elas não são todas as configurações do P6. Além de Lógica retida e Substituição do progresso, o P6 tem um terceiro modo de progresso, Datas reais. O aplicativo não o conhece: um arquivo .xer desses é calculado como Lógica retida, e a mensagem de abertura informa isso, por exemplo como *1 configuração de planejamento do P6 usou uma alternativa segura.* Algumas convenções do perfil Primavera P6 também só funcionam em tarefas que vêm de um arquivo .xer, como *LOE não iniciada usa a janela-alvo* e *Manter exatas as datas reais*. As explicações delas citam essa condição junto com os outros requisitos. Em tarefas que você mesmo cria, essas convenções não fazem nada; o perfil sozinho não dá a uma tarefa a procedência XER. A proveniência preservada continua valendo quando você salva um projeto XER como arquivo de projeto (.opn) e o reabre.

**"O modo de progresso faz parte do perfil."** Não. Lógica retida ou Substituição do progresso é uma escolha separada para cada projeto. Você a define à parte do perfil, veja [Escolher o modo de progresso](docs://howto-voortgangsmodus-kiezen). Uma convenção do Primavera P6, *Substituição do progresso ignora uma sucessora iniciada também no lado mais tarde*, só faz algo com Substituição do progresso.

**"Vou simplesmente trocar de perfil para ver o que acontece."** Você pode, porque *Aplicar* é um único passo que se desfaz com *Desfazer*: perfil e datas voltam juntos. Mas as datas podem mudar de fato. No exemplo, trocar de OpenPlanner para Microsoft Project move todas as 4 tarefas. A mensagem as conta para você. Confira o planejamento depois, antes de continuar. Se o aplicativo ainda mostrar as datas do arquivo depois de abrir um .xer ou .mpp, a troca de perfil deixa essa visão e o aplicativo calcula por conta própria. Como isso funciona está em [Datas como registradas](docs://uitleg-datums-zoals-opgeslagen).

**O exemplo mostra quatro convenções, e a lista no aplicativo é mais longa.** Cada linha do bloco tem a própria explicação. Leia-a primeiro. Veja também o grupo *Apenas perfis personalizados*: essas convenções estão desligadas em todos os perfis integrados, inclusive no Primavera P6. Só um perfil personalizado pode ativá-las: crie um com *Novo perfil*.

## Veja também

- [Escolher ou criar um perfil de cálculo](docs://howto-rekenprofiel-kiezen): escolher, trocar ou criar um perfil.
- [Escolher o modo de progresso](docs://howto-voortgangsmodus-kiezen): escolher Lógica retida ou Substituição do progresso.
- [Arquivos e formatos](docs://uitleg-bestanden): o que uma exportação leva e o que não leva.
- [Exportar](docs://howto-exporteren): exportar um projeto.
- [Atualizar o progresso](docs://howto-voortgang-bijwerken): informar a porcentagem, o início real e a data de status.
- [Datas como registradas](docs://uitleg-datums-zoals-opgeslagen): por que as datas importadas podem diferir do que o aplicativo calcula por conta própria.
- [Opções de cálculo e convenções](docs://ref-rekenopties-en-conventies): todas as convenções e opções de cálculo em uma única lista.
