# Abrir e salvar um arquivo

Objetivo: abrir um projeto a partir de um arquivo e manter suas alterações.

## Quando você precisa disso

Você começa o dia com o projeto de ontem, recebe um arquivo de um colega ou de outro pacote, ou quer capturar um estado intermediário antes de mudar algo grande. O que o aplicativo guarda em um arquivo é explicado em [Arquivos e formatos](docs://uitleg-bestanden).

## Passos

### Abrir um arquivo

1. Escolha *Página Inicial › Arquivo › Abrir*, ou *Arquivo › Abrir*, ou pressione Ctrl+O (⌘+O no Mac). O grupo *Arquivo* também está na aba *Tabela*.
2. Escolha o arquivo. Você abre um arquivo por vez. No desktop e em navegadores com acesso a arquivos, como o Chrome e o Edge, a janela mostra uma lista de tipos de arquivo: *Todos os compatíveis*, *Arquivos IFC*, *Arquivos CSV*, *Arquivos XML*, *Arquivos MS Project* e *Arquivos XER do Primavera*.
3. O projeto abre em uma nova aba. Se a aba atual ainda estava vazia e sem alterações, o projeto abre nela.
4. Para CSV, XML do MS Project, XML do Primavera P6, `.mpp` e `.xer`, por padrão aparece uma janela com uma breve explicação desse formato. Um bloco verde diz o que o aplicativo assumiu, um bloco âmbar diz o que não foi incluído ou só foi incluído em parte, e um bloco azul diz como funcionam o salvamento e a gravação de volta. *Saiba mais* abre o guia desse formato. Clique em *Entendi* para fechar a janela. Antes, marque *Não mostrar novamente para …* se não quiser mais ver essa explicação para esse formato. Você a reativa nas configurações do aplicativo, no grupo [Avisos](settings://formatNotices).

Ao abrir um arquivo IFC, a aba mostra o nome do arquivo sem a extensão. Em uma importação, ela mostra o nome do projeto e, se disponível, o código do projeto no P6.

Se a configuração experimental *Abrir IFC com modelo de edificação* estiver ativa (veja [Configurações do aplicativo](docs://ref-instellingen)) e você abrir um arquivo IFC que já está aberto em uma aba, nenhuma segunda aba aparece: o aplicativo vai para essa aba. Essa aba mantém o conteúdo dela, inclusive alterações que você ainda não salvou. Se o arquivo tiver mudado desde que essa aba o abriu ou salvou, por exemplo porque um colega salvou uma nova versão, um aviso aparece acima dessa aba: *kantoor.ifc foi alterado fora desta aba. Esta aba ainda mostra a versão anterior. Feche esta aba e abra o arquivo novamente para ver a nova versão.* O aviso pertence a essa aba e permanece até você salvar a aba, exportá-la como IFC sobre o mesmo arquivo ou fechá-la. Se a aba tiver alterações não salvas que você quer manter, escolha *Salvar como* primeiro, para que elas vão para um novo arquivo. O aplicativo nunca carrega uma nova versão por conta própria. Se o aplicativo não souber qual versão a aba tem, por exemplo porque você a abriu com a configuração desligada, o arquivo abre em uma nova aba; só um duplo clique então vai para a aba aberta, como sempre, sem mensagem. No aplicativo desktop, o aplicativo reconhece o mesmo arquivo apenas pelo texto exato do caminho: por meio de um atalho ou de um caminho escrito de outra forma, ele ganha uma aba própria. No navegador, o aplicativo precisa reconhecer o arquivo a tempo; se não conseguir, o arquivo abre em uma nova aba. O mesmo vale para arrastar, *Recentes* e duplo clique. Um arquivo em outro formato, como `.csv` ou `.xer`, abre de novo em uma aba própria. Também um arquivo do seu computador em navegadores que só baixam, como o Firefox, abre em uma aba própria. Se a configuração estiver desligada, um arquivo IFC que já está aberto também abre em uma nova aba; só um duplo clique então vai para a aba aberta, sem mensagem.

O aplicativo abre `.ifc`, `.csv`, `.xml` (XML do MS Project ou XML do Primavera P6), `.mpp` e `.xer`. Para os dois últimos há passos separados em [Abrir um arquivo do MS Project (.mpp)](docs://howto-mpp-openen) e [Abrir um arquivo do Primavera P6 (.xer)](docs://howto-xer-openen).

Com a configuração experimental *Abrir e salvar IFCX* ativa (veja [Configurações do aplicativo](docs://ref-instellingen)), o aplicativo também abre cronogramas `.ifcx` que ele mesmo gravou. Uma janela de seleção de arquivos com lista de tipos passa a listar também *Arquivos IFCX*. Se o aplicativo recusar abrir o arquivo, veja [Avisos e alertas](docs://ref-meldingen) para o motivo. Se o cronograma `.ifcx` já estiver aberto em uma aba, o aplicativo reconhece que é o mesmo arquivo e conhece a versão que essa aba tem; nenhuma segunda aba aparece: o aplicativo vai para essa aba, também por *Recentes* e quando você arrasta o arquivo, e também quando *Abrir IFC com modelo de edificação* está desligada. Essa aba mantém o conteúdo dela. Se o arquivo tiver sido alterado fora dessa aba nesse meio tempo, o mesmo aviso que para um arquivo IFC aparece acima dela, e a aba continua mostrando a versão anterior. Para ver a nova versão, feche essa aba e abra o arquivo de novo; antes, guarde as alterações não salvas com *Salvar como* em um novo arquivo. O reconhecimento do arquivo tem os mesmos limites descritos acima para IFC: exatamente o mesmo texto de caminho no aplicativo desktop, e reconhecimento a tempo no navegador. Se o aplicativo não reconhecer o arquivo, como um arquivo do seu computador em navegadores que só baixam (Firefox), ele abre em uma nova aba.

### Arrastar um arquivo para o aplicativo

1. Arraste um ou mais arquivos do seu gerenciador de arquivos ou do Finder para a janela do aplicativo.
2. Enquanto você arrasta, uma camada cinza cobre a janela, com *Solte para abrir* e *Arquivo de projeto ou importação*.
3. Solte o botão do mouse. O aplicativo abre os arquivos na ordem em que você os arrastou. Com a configuração experimental *Abrir IFC com modelo de edificação* ativa, o aplicativo vai para a aba aberta se reconhecer o arquivo IFC e conhecer a versão que essa aba tem. O mesmo vale para um cronograma `.ifcx`, também com essa configuração desligada: se o aplicativo reconhecer o arquivo e conhecer a versão que a aba aberta tem, ele vai para lá. Em navegadores que só baixam, como o Firefox, o aplicativo não reconhece um arquivo arrastado do seu computador; ele então abre em uma nova aba. O último arquivo fica então como aba ativa. Se a aba atual estava vazia e sem alterações, o primeiro arquivo abre nela.
4. Se um arquivo mostrar a explicação do seu formato, o próximo arquivo só abre depois que você fechar essa explicação com *Entendi*. Assim cada arquivo recebe a própria explicação.

Um projeto com alterações permanece na própria aba; arrastar não substitui nada. Um arquivo IFC arrastado então funciona como um arquivo aberto: *Salvar* grava nele, exceto em navegadores que só baixam, como o Firefox.

Um arquivo em um formato que o aplicativo não conhece, como `.pdf`, não abre. Você vê então a mensagem *Não aberto: drawing.pdf.* Os outros arquivos do mesmo arrasto abrem normalmente.

Se uma caixa de diálogo ou uma pergunta estiver aberta, arrastar não abre nada. Se você abrir uma caixa de diálogo enquanto o aplicativo ainda lê um arquivo grande, esse arquivo só abre quando você fechar a caixa de diálogo. No navegador, o ponteiro do mouse mostra então um sinal de proibido. No aplicativo desktop aparece a mensagem *Não aberto: plan.ifc. Feche primeiro a caixa de diálogo aberta.*

### Abrir um arquivo com duplo clique (aplicativo desktop)

O instalador não associa `.ifc` ao aplicativo. Para abrir um arquivo com duplo clique, associe o formato você mesmo: no Windows, clique com o botão direito no arquivo, escolha *Abrir com* e *Escolher outro aplicativo*. O aplicativo então abre o arquivo como com *Abrir*, em sua própria aba. Se o aplicativo já estiver em execução, o arquivo abre nessa janela. Se o arquivo já estiver aberto em uma aba lá, o aplicativo vai para essa aba. Isso também funciona pela linha de comando, com o caminho como argumento.

Se uma caixa de diálogo estiver aberta quando o aplicativo inicia, como a caixa de boas-vindas, o arquivo abre assim que você fechar essa caixa. Se o arquivo não existir, ou estiver em um formato que o aplicativo não conhece, você vê a mensagem usual e o aplicativo permanece aberto. O aplicativo ainda não consegue ler desse modo um arquivo fora da sua pasta pessoal; abra-o com *Abrir*.

### Abrir um projeto recente

Escolha *Página Inicial › Arquivo › Recentes* e clique em um arquivo da lista, ou escolha *Arquivo › Recentes*. A lista guarda até dez arquivos que o aplicativo consegue reabrir. Downloads e planilhas de progresso exportadas não aparecem nela. Também aqui, por padrão, aparece uma explicação para CSV, XML do MS Project, XML do Primavera P6, `.mpp` e `.xer`. O aplicativo desktop mostra o caminho de cada arquivo; um navegador mostra apenas o nome.

Para tirar um arquivo da lista, passe o mouse sobre ele e clique no X à direita. *Limpar lista*, no canto superior direito da lista, tira todos os arquivos de uma vez. O arquivo em si continua onde está; só a entrada em *Recentes* some. Isso não pode ser desfeito.

Se o aplicativo não conseguir mais ler um arquivo da lista, por exemplo porque você o moveu, ele desaparece da lista sem mensagem. Em navegadores sem acesso a arquivos, como o Firefox, *Recentes* permanece vazia.

### Salvar

Escolha *Página Inicial › Arquivo › Salvar* ou *Arquivo › Salvar*, ou pressione Ctrl+S. Para um planejamento IFC, salvar funciona assim.

1. Se o aplicativo puder atualizar o arquivo do projeto, ele grava de volta nesse arquivo. Se você ainda precisar escolher um esquema IFC, o aplicativo primeiro pergunta *Em qual esquema IFC salvar?* Veja [Escolher o esquema IFC](docs://howto-ifc-schema-kiezen).
2. Se um planejamento IFC simples ainda não tiver arquivo, o aplicativo sugere um nome terminando em `.ifc`. No desktop e em navegadores com caixa de diálogo de salvamento, você escolhe onde o arquivo vai ficar.
3. No Firefox, salvar localmente baixa uma cópia a cada vez. Na primeira vez em uma sessão você vê a mensagem *Salvo como download: 'name.ifc' está na sua pasta de downloads. Este navegador não permite que o aplicativo grave em um local próprio, então cada salvamento cria um novo download. No Chrome, no Edge ou no aplicativo desktop, Salvar simplesmente atualiza o mesmo arquivo.*
4. Se você negar acesso de gravação a um planejamento IFC simples no Chrome ou no Edge, pode escolher outro arquivo na caixa de diálogo de salvamento. Se o navegador também bloquear essa caixa de diálogo, o aplicativo baixa uma cópia. Na primeira vez que isso acontecer em uma sessão, você recebe uma explicação com um link para [Arquivos](docs://uitleg-bestanden).

Enquanto salva, a barra de status mostra *Salvando…* no canto inferior direito; você pode continuar trabalhando nesse meio tempo. Depois de salvar, o marcador *Não salvo* desaparece: o ponto na aba e o asterisco antes do nome do projeto no topo. A barra de status mostra então *Salvo* com a hora, por exemplo *Salvo 14:32*. O que você alterou durante o salvamento não está no arquivo: depois disso ele mostra *Não salvo* de novo.

Com a configuração experimental *Abrir e salvar IFCX* ativa, *Salvar* (Ctrl+S) mantém o tipo do arquivo. No Chrome ou no Edge, Ctrl+S atualiza um cronograma IFCX aberto se você conceder acesso de gravação. Sem um arquivo gravável, salvar localmente baixa uma cópia `.ifcx`, inclusive quando você nega acesso de gravação. Não há pergunta sobre o esquema.

### Salvar com outro nome

Escolha *Página Inicial › Arquivo › Salvar como* ou *Arquivo › Salvar como*, ou pressione Ctrl+Shift+S. No desktop, escolha um nome e um local. Você também pode fazer isso com um planejamento IFC simples no Chrome e no Edge. Depois de salvar no local escolhido, Ctrl+S grava nesse arquivo. No Firefox, salvar localmente baixa uma cópia a cada vez.

Com a configuração experimental *Abrir IFC com modelo de edificação* ativa, se o arquivo IFC contiver um modelo de edificação ou dados de outros programas, usar *Salvar como* localmente baixa uma cópia no navegador. A aba continua vinculada ao arquivo original se o aplicativo recebeu acesso quando você o abriu.

Com a configuração experimental *Abrir e salvar IFCX* ativa, você só pode escolher outro tipo de arquivo na caixa de diálogo de salvamento do aplicativo desktop. No Windows, escolha *Arquivos IFC* ou *Arquivos IFCX* na lista de tipos de arquivo. A caixa de diálogo ajusta a extensão padrão à sua escolha. No Linux e no macOS, termine o nome do arquivo em `.ifc` ou `.ifcx`, conforme o tipo que você quer. No macOS não há lista de tipos de arquivo. O documento mantém o tipo de arquivo no navegador e ao salvar no site. Quando você usa *Salvar como* para uma cópia local de um cronograma IFCX, o navegador baixa a cópia, inclusive no Chrome e no Edge. A aba então não tem arquivo gravável. O próximo Ctrl+S baixa outra cópia.

Com a configuração experimental *Abrir e salvar IFCX* ativa, converter um arquivo IFC com modelo de edificação abre a caixa de diálogo *Salvar como IFCX*. Escolha *Salvar apenas o planejamento* para continuar trabalhando no novo arquivo IFCX. O modelo de edificação e os dados de outros programas permanecem no arquivo IFC original. Escolha *Cancelar* para interromper o salvamento.

Com a configuração experimental *Abrir e salvar IFCX* ativa, converter um planejamento de uma importação XER abre a caixa de diálogo *Salvar como IFCX* com a mensagem *O arquivo de origem do P6 não está incluído no IFCX.* Escolha *Continuar* para salvar o planejamento sem o arquivo de origem, ou *Cancelar* para interromper o salvamento.

### Fechar um projeto

Clique no X da aba ou escolha *Arquivo › Fechar projeto*. Se o projeto tiver alterações que você não salvou, o aplicativo pergunta: *Alterações não salvas: 'nome' tem alterações que ainda não foram salvas.* Você escolhe *Cancelar* (o projeto permanece aberto), *Não salvar* (o projeto fecha e suas alterações se perdem) ou *Salvar* (salva primeiro e depois fecha). Se um salvamento ainda estiver em andamento, fechar espera por ele: a tela mostra *Ainda salvando…*, e assim que o salvamento terminar, o fechamento continua. O mesmo vale para encerrar o aplicativo. Instalar uma atualização também espera até o salvamento terminar. Se você fechar o aplicativo inteiro no desktop (com o botão fechar, Alt+F4 ou o menu do sistema operacional), ele faz essa pergunta para cada projeto com alterações; *Cancelar*, ou um salvamento que falhe, interrompe o fechamento. Depois de um fechamento normal assim, o aplicativo limpa as cópias de recuperação dessa sessão, então a janela de recuperação só aparece após uma falha real. Se um projeto tiver alterações e você fechar a aba ou a janela do navegador, o navegador pede confirmação.

## Armadilhas e o que o aplicativo faz nesses casos

**Atualizando o arquivo IFC que você abriu.** Se o aplicativo tiver permissão de gravação, *Salvar* pode atualizar o arquivo aberto, mesmo que ele venha de outro programa. Para manter o original, use *Salvar como* e salve uma cópia.

**Se outra pessoa alterou o arquivo nesse meio-tempo, Salvar não sobrescreve.** Isso vale para arquivos IFC locais quando a configuração experimental *Abrir IFC com modelo de edificação* está ativada (veja [Configurações do aplicativo](docs://ref-instellingen)). Se um colega ou outro programa substituir seu arquivo enquanto você o tem aberto, *Salvar* informa: *Não salvo. Nesse meio-tempo, o arquivo foi alterado por outro programa. Suas alterações continuam no aplicativo. Escolha Salvar como para mantê-las em um novo arquivo.* Seu projeto permanece *Não salvo*. Se você quiser mesmo substituir a outra versão no desktop, escolha *Salvar como* e o mesmo arquivo. Para um planejamento sem modelo de edificação ou sem dados de outro programa, o aplicativo faz a verificação enquanto esta aba conhecer a versão do próprio arquivo: depois de abrir, depois de salvar e depois de uma exportação sobre esse arquivo. Após a recuperação de uma falha, ou se a gravação no próprio arquivo falhou no aplicativo desktop, a aba não conhece essa versão e *Salvar* simplesmente grava o arquivo na próxima vez. Se o arquivo tiver desaparecido, *Salvar* no aplicativo desktop simplesmente o grava de novo. Para um planejamento IFC simples, essa verificação de versão fica desligada quando *Abrir IFC com modelo de edificação* está desligada.

Com a configuração experimental *Abrir e salvar IFCX* ativada, *Salvar* também verifica a versão conhecida do arquivo IFCX local. Se alguém tiver alterado o arquivo, o salvamento para. Use *Salvar como* para manter suas alterações em uma cópia.

**Excluir uma tarefa ou um recurso ao qual outro programa estava vinculado.** Com a configuração experimental *Abrir IFC com modelo de edificação* ativada, outro programa pode ter vinculado algo a uma tarefa ou a um recurso, como uma parede que pertence a uma tarefa. Se você excluir essa tarefa ou esse recurso, o aplicativo informa imediatamente quantos desses itens serão ajustados ou removidos caso você salve o planejamento assim. Se não quiser isso, clique em *Desfazer* nessa mensagem ou pressione Ctrl+Z. Você também pode fazer isso depois de salvar: enquanto o arquivo estiver aberto, o próximo salvamento restaura o vínculo, na tarefa ou no recurso como estão agora; depois que você fechar o arquivo, isso não será mais possível. O botão permanece disponível enquanto a mensagem estiver visível, cerca de 12 segundos; depois disso, use Ctrl+Z. Isso também vale quando o AutoSave já atualizou o arquivo: o AutoSave espera até você ficar meio minuto sem alterar nada, e nesse momento a mensagem geralmente já sumiu. Se três mensagens já estiverem abertas, essa mensagem pode não aparecer. Se você salvar sem desfazer a exclusão, apenas o vínculo é removido: a parede e o restante do modelo de edificação permanecem como estavam. Ao salvar manualmente, o aplicativo informa quantos itens IFC fora do planejamento serão ajustados ou removidos e pergunta se deve continuar. Se você escolher *Cancelar*, nada é salvo e você ainda pode desfazer a exclusão. Se marcar *Não perguntar novamente*, o aplicativo salva imediatamente a partir daí e informa o número depois; você reativa a pergunta em *Configurações › Projeto › Configurações do aplicativo*, no grupo *Avisos*.

O AutoSave também pede permissão na primeira vez. Se você escolher *Salvar*, o AutoSave grava as exclusões seguintes no mesmo arquivo e informa a quantidade depois. O AutoSave pergunta de novo se você reabrir ou substituir o documento, ou usar *Salvar como* para trocar por outro arquivo. O Ctrl+S continua perguntando cada vez que outra exclusão afetar esses itens IFC. Se você escolher *Cancelar*, o AutoSave espera até você salvar este arquivo manualmente. Nesse meio-tempo, a recuperação de falhas mantém suas alterações. Ao exportar para IFC, você vê a quantidade depois da exportação.

**Alterar uma atribuição ou um local que outro programa registrou junto com o modelo de edificação.** Com a mesma configuração ativada, outro programa pode ter vinculado uma equipe e uma parede a uma tarefa em um mesmo item, ou ter colocado uma tarefa sob o próprio planejamento. Se você excluir essa atribuição, ou colocar a tarefa sob outra tarefa como subtarefa, o aplicativo retira do item apenas o planejamento ao salvar e grava ele mesmo a nova situação. A parede continua vinculada à tarefa. Se você criar um campo próprio com o mesmo nome de um campo de outro programa, o valor desse programa é descartado. Tudo o que for ajustado ou removido dessa forma é contabilizado na mensagem após salvar.

**Outros formatos nunca são sobrescritos.** Um `.csv`, `.xml`, `.mpp` ou `.xer` não tem arquivo após a abertura. *Salvar* grava um novo arquivo IFC e deixa o original intacto.

**Salvar um arquivo local no Firefox.** Cada vez que você pressiona Ctrl+S, o aplicativo baixa uma cópia. Ele usa o nome do projeto para sugerir um nome de arquivo.

**Permissão de gravação no Chrome e no Edge.** Ao pressionar Ctrl+S, o navegador pode pedir permissão para atualizar o arquivo local que você abriu. Se você negar a permissão para um planejamento IFC simples, o aplicativo tenta abrir a janela de salvar.

**Uma mensagem sobre ids ou relações duplicados que não são contados.** Depois de abrir, uma mensagem pode permanecer na tela. Se ela disser *Objetos com um id duplicado neste arquivo*, cada objeto duplicado recebeu um id próprio e as referências apontam para a primeira ocorrência. Verifique então as relações e as atribuições. Se disser *relação(ões) não puderam ser incluídas no cálculo*, a relação estava em uma tarefa de resumo e não tem efeito, por exemplo uma tarefa vinculada à própria tarefa de resumo. O arquivo em si permanece inalterado. Veja [Vincular tarefas](docs://howto-relaties-leggen) para saber o que uma relação em uma tarefa de resumo faz.

**O salvamento pode falhar.** Se salvar gerar um erro, o aplicativo informa *Falha ao salvar*, com o motivo. Se o Chrome ou o Edge abrir uma janela de salvar para um planejamento IFC simples, a notificação de erro aparece antes dessa janela. Se você cancelar essa janela, seu projeto continua aberto e marcado como *Não salvo*. Se o salvamento no outro arquivo tiver sucesso, essa marcação desaparece e seu projeto passa a usar esse arquivo a partir de então. Alterações feitas durante o salvamento permanecem marcadas como *Não salvo*. A notificação de erro sobre a tentativa anterior permanece até você fechá-la. Se a segunda tentativa também falhar, a mesma notificação mostra o motivo mais recente.

## Veja também

- [Arquivos e formatos](docs://uitleg-bestanden): o que o aplicativo guarda ao salvar e como ele trata os formatos.
- [Ativando o AutoSave](docs://howto-automatisch-opslaan): deixar o aplicativo atualizar o seu arquivo sozinho.
- [Escolhendo o esquema IFC](docs://howto-ifc-schema-kiezen): o que significa a pergunta *Em qual esquema IFC salvar?*.
- [Exportando](docs://howto-exporteren): fazer uma cópia em outro formato.
- [Recuperando após uma falha](docs://howto-herstellen-na-een-crash): o que fazer se o aplicativo não tiver sido fechado corretamente.
- [Formatos de importação e exportação](docs://ref-import-exportformaten): por formato, o que é transferido e o que não é.
