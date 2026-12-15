# Enviar feedback

Objetivo: relatar um erro ou sugerir uma ideia, opcionalmente com uma captura de tela, diretamente do aplicativo.

## Quando você precisa disso

O planejamento calcula algo que você não entende, um botão não faz o que deveria ou você sente falta de algo no aplicativo. Uma boa mensagem ajuda os criadores a encontrar o problema. Por isso o próprio aplicativo inclui na sua mensagem a versão, o sistema operacional e o idioma. O que você descreve decide se eles conseguem fazer algo com ela: o que você fez, o que esperava e o que aconteceu.

## Passos

1. Clique no botão *Enviar feedback* na parte superior da janela. Esse botão fica sempre na barra de título. Seu texto muda a cada dez minutos: *Enviar feedback*, *Relatar um bug* e *Sugerir um novo recurso*. É sempre o mesmo botão. Abre a janela *Enviar feedback*.
2. Escolha o tipo de mensagem. *Algo não está funcionando* serve para um erro: algo não faz o que deveria. *Ideia* serve para algo que você sente falta ou quer diferente. *Pergunta ou comentário* serve para o restante. *Algo não está funcionando* vem selecionado por padrão.
3. Preencha o *Título* e depois a *Descrição*. Os campos vazios mostram um exemplo: um título como *Ex.: o caminho crítico muda depois de salvar* e, na descrição, a pergunta *O que você fez, o que esperava e o que aconteceu?* Enquanto o botão *Enviar* estiver cinza, uma linha cinza ao lado dele diz o motivo, por exemplo *Digite um título.* ou que você escreva pelo menos 10 caracteres no título e na descrição juntos.
4. Se quiser uma resposta, preencha o seu *Endereço de e-mail*. Esse campo é opcional. O aplicativo lembra o endereço depois de uma mensagem enviada com sucesso, então ele já estará preenchido na próxima vez.
5. Se quiser mostrar algo, ative *Anexar captura de tela*. O aplicativo então faz uma imagem do aplicativo sem esta janela. Um instante depois você vê uma pequena prévia com três botões ao lado: *Anotar*, *Capturar novamente* e *Remover*.
6. *Anotar* abre um editor. Nele você coloca setas, retângulos, linhas à mão livre e texto sobre a imagem. Com *Cobrir* você desenha uma área preta sobre algo que não deve ser enviado, como um nome ou um valor. Essa parte então fica realmente oculta na imagem que o aplicativo envia. Você escolhe a cor, desfaz sua última ação com *Desfazer* ou recomeça com *Limpar tudo*. Clique em *Concluído* para manter suas alterações, ou em *Cancelar* (ou Esc) para descartá-las.
7. *Capturar novamente* faz uma nova captura de tela e apaga suas anotações. *Remover* remove a captura de tela e desliga a caixa de seleção.
8. Observe a linha cinza *Enviado junto* abaixo do formulário. Ela mostra o que o aplicativo envia por conta própria: a versão, o sistema operacional e o idioma, por exemplo *Enviado junto: v2026.10.1 · Windows · English*.
9. Clique em *Enviar*. Durante o envio, o botão mostra *Enviando…*.
10. Você vê *Obrigado, sua mensagem foi enviada.* Se uma issue no GitHub foi criada para sua mensagem, abaixo dela você vê *Sua mensagem agora é uma issue no GitHub. Você pode ler nossa resposta lá:* com o link para essa issue. Clique no link para abrir a issue no seu navegador, ou guarde-o para consultar depois. Clique em *Fechar*.

## Para onde vai sua mensagem

O aplicativo envia sua mensagem para o Open Feedback Studio, da OpenAEC. Para isso você não precisa de conta, nem no GitHub. Os criadores veem sua mensagem na visão geral deles. Se o aplicativo estiver vinculado ao GitHub nesse ponto, o Open Feedback Studio também a transforma em uma issue pública no GitHub. Com *Algo não está funcionando*, a issue recebe o rótulo *bug*; com *Ideia*, o rótulo *enhancement*. Abaixo da sua descrição há então uma linha com a versão do OpenPlanner, seu sistema operacional e o idioma do aplicativo.

## Armadilhas e o que o aplicativo faz então

**Sua mensagem pode se tornar pública.** Não coloque nela nada que você não queira compartilhar. Isso vale também para a captura de tela: a imagem mostra tudo o que está visível no aplicativo naquele momento, como nomes de tarefas e recursos do seu projeto. O aplicativo faz a captura de tela no momento em que você ativa *Anexar captura de tela*. Se a tela ainda não estiver certa, feche a janela, ajuste a tela, abra a janela de novo e clique em *Capturar novamente*. Use *Cobrir* para ocultar o que não quer mostrar.

**A captura de tela é grande demais.** O aplicativo reduz a captura de tela antes de enviar. Se ainda assim ela for grande demais, sua mensagem segue sem imagem. A tela de agradecimento então diz *A captura de tela era grande demais e não foi enviada.*

**O envio não funciona.** Aparece uma mensagem na janela e seu texto permanece. Há quatro casos:

- *A mensagem não foi aceita.* Verifique o texto e o endereço de e-mail. Uma mensagem composta principalmente por links é recusada.
- *Você enviou muitas mensagens em pouco tempo.* Tente de novo em uma hora.
- *O envio falhou.* Não há conexão ou o servidor não responde. Tente de novo ou clique em *Abrir no GitHub*. Esse botão não aparece se uma tentativa anterior ficou incerta (veja abaixo).
- *Não temos certeza de que sua mensagem chegou. Aguarde um minuto e envie-a novamente; se ela já tiver chegado, perceberemos isso automaticamente.* A conexão caiu depois que o aplicativo enviou sua mensagem. Seu texto permanece. Não há botão *Abrir no GitHub*, porque sua mensagem ainda pode chegar. Isso continua assim até que sua mensagem seja enviada ou já tenha sido recebida, mesmo que você feche a janela no meio do caminho e a abra de novo.

**Sua mensagem já foi recebida.** Se você enviar uma mensagem que já está lá, o formulário mantém isto acima dele: *Já recebemos esta mensagem. Quer acrescentar algo? Então altere o texto e envie-o novamente.* Seu texto permanece e seu endereço de e-mail fica lembrado. Clique em *Fechar* se não quiser acrescentar nada; na próxima vez o formulário estará vazio. Se você digitar algo mais, a mensagem desaparece e você pode enviar de novo; o botão então volta a se chamar *Salvar e fechar* e seu texto é mantido.

**Abrir no GitHub.** Esta é a rota sem o Open Feedback Studio. Para isso você precisa de uma conta no GitHub. Sem captura de tela, a página do GitHub em que você cria uma nova issue abre imediatamente no seu navegador, com o título e a descrição já preenchidos. Com captura de tela, primeiro você vê *Quase pronto — sua captura de tela está na área de transferência.* com quatro passos. Clique em *OK, ir para o GitHub*, clique dentro da grande área de texto da página da issue e pressione Ctrl+V (Cmd+V em um Mac). Depois clique em *Submit new issue* na parte inferior. Só então sua mensagem é enviada.

**Colar não funciona.** Na rota do GitHub, a captura de tela também é salva como arquivo no seu computador. No aplicativo para desktop, a janela menciona o caminho: *Não consegue colar? Também salvamos a captura de tela em* esse caminho *— arraste esse arquivo para a área de texto.* No navegador, o aplicativo baixa a imagem como `feedback-` com um número e a extensão `.png`. Você a encontra na pasta de downloads e a arrasta para a área de texto.

**A captura de tela falha.** Aparece a mensagem *Falha ao capturar a tela. Você ainda pode enviar o feedback sem captura de tela.* A caixa de seleção é desligada e você pode enviar sua mensagem sem imagem.

**Você fecha a janela antes de enviar.** Se houver algo no formulário, o botão na parte inferior se chama *Salvar e fechar*; com o formulário vazio, chama-se *Fechar*. *Salvar e fechar*, o botão X e Esc fecham a janela, e sua mensagem fica guardada como rascunho até você enviá-la ou clicar em *Limpar*. Ao abrir a janela de novo, o tipo, seu texto, o endereço de e-mail e a captura de tela com anotações continuam lá. O rascunho é mantido enquanto o aplicativo estiver aberto; depois que você fecha o aplicativo, ele se perde. Depois de uma mensagem enviada com sucesso, o formulário fica vazio de novo. Se quiser recomeçar por conta própria, clique em *Limpar* no canto inferior esquerdo. Um clique ao lado da janela não a fecha. Durante o envio, Esc não fecha a janela.

## Ver também

- [Atualizando o aplicativo](docs://howto-app-bijwerken): antes de enviar uma mensagem, verifique se você tem a versão mais recente.
