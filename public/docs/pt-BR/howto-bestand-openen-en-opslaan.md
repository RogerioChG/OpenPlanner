# Abrir e salvar um arquivo

Objetivo: abrir um projeto a partir de um arquivo e manter suas alterações.

## Quando você precisa disso

Você começa o dia com o projeto de ontem, recebe um arquivo de um colega ou de outro pacote, ou quer capturar um estado intermediário antes de mudar algo grande. O que o aplicativo guarda em um arquivo é explicado em [Arquivos e formatos](docs://uitleg-bestanden).

## Passos

### Abrir um arquivo

1. Escolha *Página Inicial › Arquivo › Abrir*, ou *Arquivo › Abrir*, ou pressione Ctrl+O (⌘+O no Mac). O grupo *Arquivo* também está na aba *Tabela*.
2. Escolha o arquivo. Você abre um arquivo por vez. No desktop e em navegadores com acesso a arquivos, como o Chrome e o Edge, a janela mostra uma lista de tipos de arquivo: *Todos os compatíveis*, *Arquivos OpenPlanner*, *Arquivos CSV*, *Arquivos XML*, *Arquivos MS Project* e *Arquivos XER do Primavera*.
3. O projeto abre em uma nova aba. Se a aba atual ainda estava vazia e sem alterações, o projeto abre nela.
4. Para CSV, XML do MS Project, XML do Primavera P6, `.mpp` e `.xer`, por padrão aparece uma janela com uma breve explicação desse formato. Um bloco verde diz o que o aplicativo assumiu, um bloco âmbar diz o que não foi incluído ou só foi incluído em parte, e um bloco azul diz como funcionam o salvamento e a gravação de volta. *Saiba mais* abre o guia desse formato. Clique em *Entendi* para fechar a janela. Antes, marque *Não mostrar novamente para …* se não quiser mais ver essa explicação para esse formato. Você a reativa nas configurações do aplicativo, no grupo [Avisos](settings://formatNotices).

Ao abrir um arquivo de projeto (.opn), a aba mostra o nome do arquivo sem a extensão. Em uma importação, ela mostra o nome do projeto e, se disponível, o código do projeto no P6.

Se você abrir um arquivo que já está aberto em uma aba, ele abre de novo em uma nova aba própria. Só um duplo clique no aplicativo desktop vai para a aba que já está aberta (veja abaixo).

O aplicativo abre arquivos de projeto (`.opn`), `.csv`, `.xml` (XML do MS Project ou XML do Primavera P6), `.mpp` e `.xer`. Para os dois últimos há passos separados em [Abrir um arquivo do MS Project (.mpp)](docs://howto-mpp-openen) e [Abrir um arquivo do Primavera P6 (.xer)](docs://howto-xer-openen). Um arquivo `.ifc` não abre mais. Se você ainda tentar abrir um, por exemplo por *Recentes*, o aplicativo informa: *Arquivos IFC não são mais suportados. Abra um projeto do OpenPlanner (.opn) ou importe o cronograma do MS Project, Primavera P6 ou CSV.* Se um arquivo de projeto estiver danificado, você vê *Este arquivo não é um projeto OpenPlanner (.opn) legível. Ele pode estar danificado.* Um arquivo de projeto de uma versão mais nova do aplicativo gera *Este arquivo .opn foi criado por uma versão mais nova do OpenPlanner. Abra-o com uma versão mais nova.*

### Arrastar um arquivo para o aplicativo

1. Arraste um ou mais arquivos do seu gerenciador de arquivos ou do Finder para a janela do aplicativo.
2. Enquanto você arrasta, uma camada cinza cobre a janela, com *Solte para abrir* e *Arquivo de projeto ou importação*.
3. Solte o botão do mouse. O aplicativo abre os arquivos na ordem em que você os arrastou. O último arquivo fica então como aba ativa. Se a aba atual estava vazia e sem alterações, o primeiro arquivo abre nela.
4. Se um arquivo mostrar a explicação do seu formato, o próximo arquivo só abre depois que você fechar essa explicação com *Entendi*. Assim cada arquivo recebe a própria explicação.

Um projeto com alterações permanece na própria aba; arrastar não substitui nada. Um arquivo de projeto (.opn) arrastado então funciona como um arquivo aberto: *Salvar* grava nele, exceto em navegadores que só baixam, como o Firefox.

Um arquivo em um formato que o aplicativo não conhece, como `.pdf`, não abre. Você vê então a mensagem *Não aberto: drawing.pdf.* Os outros arquivos do mesmo arrasto abrem normalmente.

Se uma caixa de diálogo ou uma pergunta estiver aberta, arrastar não abre nada. Se você abrir uma caixa de diálogo enquanto o aplicativo ainda lê um arquivo grande, esse arquivo só abre quando você fechar a caixa de diálogo. No navegador, o ponteiro do mouse mostra então um sinal de proibido. No aplicativo desktop aparece a mensagem *Não aberto: plan.opn. Feche primeiro a caixa de diálogo aberta.*

### Abrir um arquivo com duplo clique (aplicativo desktop)

O instalador não associa `.opn` ao aplicativo. Para abrir um arquivo com duplo clique, associe o formato você mesmo: no Windows, clique com o botão direito no arquivo, escolha *Abrir com* e *Escolher outro aplicativo*. O aplicativo então abre o arquivo como com *Abrir*, em sua própria aba. Se o aplicativo já estiver em execução, o arquivo abre nessa janela. Se o arquivo já estiver aberto em uma aba lá, o aplicativo vai para essa aba. Isso também funciona pela linha de comando, com o caminho como argumento.

Se uma caixa de diálogo estiver aberta quando o aplicativo inicia, como a caixa de boas-vindas, o arquivo abre assim que você fechar essa caixa. Se o arquivo não existir, ou estiver em um formato que o aplicativo não conhece, você vê a mensagem usual e o aplicativo permanece aberto. O aplicativo ainda não consegue ler desse modo um arquivo fora da sua pasta pessoal; abra-o com *Abrir*.

### Abrir um projeto recente

Escolha *Página Inicial › Arquivo › Recentes* e clique em um arquivo da lista, ou escolha *Arquivo › Recentes*. A lista guarda até dez arquivos que o aplicativo consegue reabrir. Downloads e planilhas de progresso exportadas não aparecem nela. Também aqui, por padrão, aparece uma explicação para CSV, XML do MS Project, XML do Primavera P6, `.mpp` e `.xer`. O aplicativo desktop mostra o caminho de cada arquivo; um navegador mostra apenas o nome.

Para tirar um arquivo da lista, passe o mouse sobre ele e clique no X à direita. *Limpar lista*, no canto superior direito da lista, tira todos os arquivos de uma vez. O arquivo em si continua onde está; só a entrada em *Recentes* some. Isso não pode ser desfeito.

Se o aplicativo não conseguir mais ler um arquivo da lista, por exemplo porque você o moveu, ele desaparece da lista sem mensagem. Em navegadores sem acesso a arquivos, como o Firefox, *Recentes* permanece vazia.

### Salvar

Escolha *Página Inicial › Arquivo › Salvar* ou *Arquivo › Salvar*, ou pressione Ctrl+S. Salvar funciona assim.

1. Se o aplicativo puder atualizar o arquivo do projeto, ele grava de volta nesse arquivo.
2. Se o projeto ainda não tiver arquivo, o aplicativo sugere um nome terminando em `.opn`. No desktop e em navegadores com caixa de diálogo de salvamento, você escolhe onde o arquivo vai ficar.
3. No Firefox, salvar localmente baixa uma cópia a cada vez. Na primeira vez em uma sessão você vê a mensagem *Salvo como download: 'name.opn' está na sua pasta de downloads. Este navegador não permite que o aplicativo grave em um local próprio, então cada salvamento cria um novo download. No Chrome, no Edge ou no aplicativo desktop, Salvar simplesmente atualiza o mesmo arquivo.*
4. Se você negar acesso de gravação no Chrome ou no Edge, pode escolher outro arquivo na caixa de diálogo de salvamento. Se o navegador também bloquear essa caixa de diálogo, o aplicativo baixa uma cópia. Na primeira vez que isso acontecer em uma sessão, você recebe uma explicação com um link para [Arquivos](docs://uitleg-bestanden).

Enquanto salva, a barra de status mostra *Salvando…* no canto inferior direito; você pode continuar trabalhando nesse meio tempo. Depois de salvar, o marcador *Não salvo* desaparece: o ponto na aba e o asterisco antes do nome do projeto no topo. A barra de status mostra então *Salvo* com a hora, por exemplo *Salvo 14:32*. O que você alterou durante o salvamento não está no arquivo: depois disso ele mostra *Não salvo* de novo.

### Salvar com outro nome

Escolha *Página Inicial › Arquivo › Salvar como* ou *Arquivo › Salvar como*, ou pressione Ctrl+Shift+S. No desktop, escolha um nome e um local. Você também pode fazer isso no Chrome e no Edge. Depois de salvar no local escolhido, Ctrl+S grava nesse arquivo. No Firefox, salvar localmente baixa uma cópia a cada vez.

### Fechar um projeto

Clique no X da aba ou escolha *Arquivo › Fechar projeto*. Se o projeto tiver alterações que você não salvou, o aplicativo pergunta: *Alterações não salvas: 'nome' tem alterações que ainda não foram salvas.* Você escolhe *Cancelar* (o projeto permanece aberto), *Não salvar* (o projeto fecha e suas alterações se perdem) ou *Salvar* (salva primeiro e depois fecha). Se um salvamento ainda estiver em andamento, fechar espera por ele: a tela mostra *Ainda salvando…*, e assim que o salvamento terminar, o fechamento continua. O mesmo vale para encerrar o aplicativo. Instalar uma atualização também espera até o salvamento terminar. Se você fechar o aplicativo inteiro no desktop (com o botão fechar, Alt+F4 ou o menu do sistema operacional), ele faz essa pergunta para cada projeto com alterações; *Cancelar*, ou um salvamento que falhe, interrompe o fechamento. Depois de um fechamento normal assim, o aplicativo limpa as cópias de recuperação dessa sessão, então a janela de recuperação só aparece após uma falha real. Se um projeto tiver alterações e você fechar a aba ou a janela do navegador, o navegador pede confirmação.

## Armadilhas e o que o aplicativo faz nesses casos

**Atualizando o arquivo de projeto que você abriu.** Se o aplicativo tiver permissão de gravação, *Salvar* atualiza o arquivo aberto. Para manter o original, use *Salvar como* e salve uma cópia.

**Outros formatos nunca são sobrescritos.** Um `.csv`, `.xml`, `.mpp` ou `.xer` não tem arquivo após a abertura. *Salvar* grava um novo arquivo de projeto (.opn) e deixa o original intacto.

**Salvar um arquivo local no Firefox.** Cada vez que você pressiona Ctrl+S, o aplicativo baixa uma cópia. Ele usa o nome do projeto para sugerir um nome de arquivo.

**Permissão de gravação no Chrome e no Edge.** Ao pressionar Ctrl+S, o navegador pode pedir permissão para atualizar o arquivo local que você abriu. Se você negar a permissão, o aplicativo tenta abrir a janela de salvar.

**Uma mensagem sobre ids ou relações duplicados que não são contados.** Depois de abrir, uma mensagem pode permanecer na tela. Se ela disser *Objetos com um id duplicado neste arquivo*, cada objeto duplicado recebeu um id próprio e as referências apontam para a primeira ocorrência. Verifique então as relações e as atribuições. Se disser *relação(ões) não puderam ser incluídas no cálculo*, a relação estava em uma tarefa de resumo e não tem efeito, por exemplo uma tarefa vinculada à própria tarefa de resumo. O arquivo em si permanece inalterado. Veja [Vincular tarefas](docs://howto-relaties-leggen) para saber o que uma relação em uma tarefa de resumo faz.

**O salvamento pode falhar.** Se salvar gerar um erro, o aplicativo informa *Falha ao salvar*, com o motivo. Se o Chrome ou o Edge então abrir uma janela de salvar, a notificação de erro aparece antes dessa janela. Se você cancelar essa janela, seu projeto continua aberto e marcado como *Não salvo*. Se o salvamento no outro arquivo tiver sucesso, essa marcação desaparece e seu projeto passa a usar esse arquivo a partir de então. Alterações feitas durante o salvamento permanecem marcadas como *Não salvo*. A notificação de erro sobre a tentativa anterior permanece até você fechá-la. Se a segunda tentativa também falhar, a mesma notificação mostra o motivo mais recente.

## Veja também

- [Arquivos e formatos](docs://uitleg-bestanden): o que o aplicativo guarda ao salvar e como ele trata os formatos.
- [Ativando o AutoSave](docs://howto-automatisch-opslaan): deixar o aplicativo atualizar o seu arquivo sozinho.
- [Exportando](docs://howto-exporteren): fazer uma cópia em outro formato.
- [Recuperando após uma falha](docs://howto-herstellen-na-een-crash): o que fazer se o aplicativo não tiver sido fechado corretamente.
- [Formatos de importação e exportação](docs://ref-import-exportformaten): por formato, o que é transferido e o que não é.
