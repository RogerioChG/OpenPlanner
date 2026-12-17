# Ativar o salvamento automático

Objetivo: fazer o aplicativo atualizar o arquivo do seu projeto enquanto você trabalha, para que você não precise pressionar Ctrl+S o tempo todo.

## Quando você precisa disto

Você trabalha uma sessão longa em um mesmo planejamento, ou esquece de salvar com frequência, e quer que o arquivo no disco ou em uma pasta compartilhada acompanhe o seu trabalho. O salvamento automático não substitui a recuperação após falhas: ela está sempre ativa e funciona separadamente. A diferença entre os dois você lê em [Arquivos e formatos](docs://uitleg-bestanden).

## Passos

1. Se o projeto ainda não tiver arquivo, primeiro salve-o uma vez com *Página Inicial › Arquivo › Salvar como*. Enquanto não houver arquivo, a chave fica cinza e a dica diz: *Salve este projeto primeiro para usar o salvamento automático.*
2. No canto superior esquerdo, na barra do topo, clique na chave *Salvamento automático*. Quando ela estiver ativada, a dica diz: *O salvamento automático está ativado: as alterações são salvas neste arquivo.*
3. Continue trabalhando. Assim que seu projeto tiver alterações, o aplicativo grava no seu arquivo, sem janela e no máximo uma vez a cada dez segundos. O marcador *Não salvo* então desaparece sozinho.
4. Se quiser parar, clique na chave mais uma vez. A dica então diz: *O salvamento automático está desativado. A recuperação após falhas continua ativa.*

O Chrome e o Edge, antes de tudo, permitem apenas ler um arquivo que você abriu. A chave não faz nada ali até você ter salvo uma vez com *Salvar* (Ctrl+S) e o navegador ter dado permissão de gravação. Depois disso você pode ativá-la. No Firefox a chave fica cinza: o aplicativo não consegue gravar no seu arquivo ali.

## Armadilhas e o que o aplicativo faz então

**A chave pertence a um projeto.** Cada aba tem o seu próprio estado. Depois de abrir um projeto, a chave fica sempre desativada, e o aplicativo não guarda essa escolha para a próxima vez.

**O salvamento automático só grava no arquivo que o projeto já tem.** Se você escolher *Salvar como*, ele passa a gravar no novo arquivo a partir de então. O aplicativo só grava se houver alterações.

**A gravação pode falhar.** Se o arquivo tiver sido excluído ou estiver bloqueado, por exemplo, aparece a mensagem *Falha no salvamento automático*, com o motivo. Se o navegador não tiver (ou não tiver mais) permissão de gravação, o aplicativo pula essa rodada em silêncio: ele não pede permissão.

**O arquivo também recebe alterações que você preferiria não manter.** O salvamento automático grava o estado do seu projeto como ele está naquele momento. Se você desfizer algo com Ctrl+Z, o arquivo também recebe esse estado desfeito, em até dez segundos. Se quiser manter uma versão anterior, primeiro faça uma cópia com *Salvar como*.

**Uma falha ainda custa os últimos segundos.** O aplicativo grava no máximo uma vez a cada dez segundos, então o que você fez entre essas gravações ainda não está no seu arquivo. A recuperação após falhas também grava no máximo uma vez a cada dez segundos.

**Depois de uma recuperação no navegador, a chave fica cinza de novo.** Um projeto que você recupera no navegador após uma falha deixa de estar vinculado ao seu arquivo. Salve-o uma vez, e a chave volta a funcionar. Veja [Recuperação após uma falha](docs://howto-herstellen-na-een-crash).

**Um projeto de outro formato não tem arquivo.** Um arquivo CSV, XML, `.mpp` ou `.xer` só recebe um arquivo de projeto (.opn) quando você salva. Depois disso você pode ativar o salvamento automático.

## Veja também

- [Arquivos e formatos](docs://uitleg-bestanden): a diferença entre salvar, salvamento automático e recuperação após falhas.
- [Abrir e salvar um arquivo](docs://howto-bestand-openen-en-opslaan): salvar, salvar como e o marcador *Não salvo*.
- [Recuperação após uma falha](docs://howto-herstellen-na-een-crash): o que o aplicativo oferece se ele não tiver sido fechado corretamente.
