# Gerenciar e compartilhar bibliotecas de recursos

Objetivo: criar e excluir bibliotecas de recursos, colocar calendários nelas, e exportar ou importar uma biblioteca, como backup ou para usá-la em outro computador.

## Quando você precisa disso

A biblioteca não está nos seus arquivos de projeto, mas no aplicativo: no aplicativo de desktop, em um arquivo neste computador; no navegador, no armazenamento desse navegador. Ela não é sincronizada. Se você limpar os dados do site no navegador, a biblioteca desaparece; por isso, exporte-a como backup. Se um colega quiser trabalhar com as mesmas equipes e taxas, você também entrega a biblioteca como arquivo. Se a sua organização tiver várias empresas operacionais com suas próprias equipes, crie uma biblioteca separada para cada uma. Para um novo projeto, você escolhe qual biblioteca ele usa. No aplicativo, a lista de uma biblioteca também se chama *pool*.

Você não edita os próprios recursos aqui, mas no painel de recursos. Veja [Usar a biblioteca de recursos](docs://howto-resourcebibliotheek-gebruiken).

## Passos

### Abra a tela de gerenciamento

Escolha *Arquivo › Biblioteca*. À esquerda está a lista *Bibliotecas de recursos*. À direita estão os detalhes da biblioteca que você clicar: nome, os botões e a lista *Calendários*. No topo está escrito que você gerencia os recursos na aba *Recursos*.

### Criar, renomear e escolher uma biblioteca padrão

1. Clique no sinal de mais acima da lista (*Adicionar biblioteca de recursos*). Uma biblioteca *Nova biblioteca de recursos* é adicionada, e ela já fica selecionada.
2. Digite o novo nome no campo de nome no topo da parte direita e pressione Enter, ou clique fora do campo. O aplicativo não aceita um nome vazio.
3. Clique em *Definir como padrão* para que esta biblioteca fique pré-selecionada para novos projetos daqui em diante. A biblioteca padrão tem uma estrela na lista.

O aplicativo cria a primeira biblioteca por conta própria, com um nome no idioma da interface (em inglês: *My resource library*). Se você trocar de idioma depois, esse nome continua.

### Adicionar a biblioteca de recursos industriais

Abaixo da lista *Bibliotecas de recursos* está o botão *Adicionar a biblioteca de recursos industriais*. Ele adiciona uma biblioteca pronta *Recursos industriais* e a seleciona na hora. Cada clique adiciona uma nova cópia, como *Recursos industriais (2)*. Em *Novo projeto* você obtém a mesma biblioteca escolhendo *Recursos industriais (nova biblioteca)* no campo *Biblioteca de recursos*.

A biblioteca contém:

- Três calendários: *Administrativo 44h*, *2 turnos seg–sáb* e *3 turnos 24h seg–dom*, com os horários de [Definir horários de trabalho](docs://howto-werktijden-instellen). Os dois primeiros têm os feriados nacionais do Brasil deste ano e dos quatro anos seguintes. *3 turnos 24h seg–dom* não tem feriados, porque a operação contínua também funciona em feriados.
- 20 ofícios, como *Soldador*, *Encanador industrial (tubista)*, *Eletricista de montagem*, *Instrumentista* e *Supervisor de montagem*.
- Três equipes, cada uma em seu próprio calendário: *Equipe de montagem mecânica* em *2 turnos seg–sáb*, *Equipe de parada* em *3 turnos 24h seg–dom* e *Equipe de comissionamento* em *Administrativo 44h*.
- Oito equipamentos, como *Guindaste telescópico 50 t*, *Caminhão munck*, *Plataforma elevatória (PTA)* e *Máquina de solda*, e dois subcontratados para ensaios não destrutivos e andaimes.

Cada ofício, equipamento e subcontratado tem um custo de referência por hora em reais brasileiros (R$), incluindo encargos trabalhistas. São apenas médias: ajuste-os às taxas da sua empresa. Os nomes aparecem no idioma da interface no momento em que você adiciona a biblioteca; se você trocar de idioma depois, eles permanecem.

### Colocar um calendário na biblioteca

1. Em *Calendários*, clique em *Do projeto*. Abre-se uma lista com os calendários do seu projeto ativo.
2. Clique na pequena seta depois do calendário que você quer incluir na biblioteca. Acima da lista está escrito *Adicionado*. Um calendário que já está vinculado a esta biblioteca tem *já associado* depois do nome.
3. O calendário agora está na lista *Calendários* da biblioteca. Com o lápis (*Editar*) você altera o nome e salva com a marca de verificação. A lixeira exclui o calendário imediatamente, sem pedir confirmação. As cópias nos projetos permanecem.

Depois de *Calendários* há um número de versão, por exemplo *v2*. Ele sobe a cada alteração da biblioteca. Um calendário da biblioteca vai junto para um projeto quando você atribui um recurso que o usa. Você o associa a um recurso em *Recursos*, na visão *Biblioteca*, na coluna *Calendário*.

### Exportar uma biblioteca

1. Escolha a biblioteca na lista.
2. Clique em *Exportar*.
3. No aplicativo de desktop e no Chrome e no Edge você escolhe onde o arquivo vai ficar. Nos outros navegadores ele vai direto para a pasta de downloads, e o aplicativo informa isso. O arquivo se chama `bibliotheek-` seguido do nome da biblioteca, com a extensão `.ifc`.

Abaixo dos botões está escrito *Exportar também serve de backup: salve o arquivo em um local seguro*.

### Importar uma biblioteca

1. Clique em *Importar*. Abre-se a janela *Importar biblioteca* para a biblioteca que você tinha selecionado na lista.
2. Clique em *Escolher arquivo…* e escolha o arquivo `.ifc` de uma exportação. Se o arquivo não contiver uma biblioteca, aparece *Este arquivo IFC não contém uma biblioteca de recursos*.
3. O aplicativo mostra o que há nele, por exemplo *2 calendários, 5 recursos (versão 3)*.
4. Escolha o que você quer fazer com ele, veja abaixo.
5. Clique em *Adicionar* ou *Substituir*, ou em *Cancelar* para parar.

Você tem duas opções:

- *Adicionar como nova biblioteca de recursos*: o arquivo vira uma biblioteca separada ao lado das suas existentes. Abaixo está escrito com qual nome, por exemplo *Será adicionada como “Minha biblioteca de recursos (2)”*. Nada se perde, e o seu projeto ativo continua vinculado à sua própria biblioteca.
- *Substituir uma biblioteca de recursos existente*: todo o conteúdo da biblioteca escolhida é substituído pelo do arquivo. Isso também é dito: *A importação substitui TODO o pool da biblioteca de recursos selecionada*. Se você tiver duas ou mais bibliotecas, escolhe qual delas em *Importar para a biblioteca de recursos*. Se a sua biblioteca for mais recente que o arquivo, o aplicativo avisa: *Sua biblioteca local é mais recente — importar pode sobrescrever suas alterações*.

O aplicativo propõe uma escolha por conta própria. Para um arquivo que continha a biblioteca padrão, *Adicionar como nova biblioteca de recursos* vem pré-selecionada. Se a biblioteca do arquivo já existe no seu computador e não é a biblioteca padrão, *Substituir uma biblioteca de recursos existente* vem pré-selecionada, com exatamente essa biblioteca escolhida. Na dúvida, escolha adicionar: isso não sobrescreve nada.

### Excluir uma biblioteca

1. Escolha a biblioteca na lista e clique em *Remover biblioteca de recursos*. O botão fica cinza na última biblioteca, porque sempre resta uma.
2. Confirme com *Excluir*. A pergunta é *Remover esta biblioteca de recursos?* Se projetos abertos estiverem vinculados a ela, aparece *Esta biblioteca de recursos está associada a 1 projeto aberto. Removê-la vai desassociar esse projeto. Continuar?* Para mais projetos, aparece o mesmo texto com o número, por exemplo *associada a 2 projetos abertos*.

A biblioteca então desaparece, com todos os recursos e calendários nela. Os projetos abertos que a usavam são desvinculados: os recursos deles continuam como recursos comuns do projeto. Exporte antes se quiser manter o conteúdo.

### Passar adiante um projeto junto com a sua biblioteca

Um arquivo de projeto contém suas próprias cópias dos recursos. Se você também quiser entregar a biblioteca inteira, faça o seguinte. A exportação em si também é descrita em [Exportar](docs://howto-exporteren).

1. Abra um projeto vinculado a uma biblioteca e escolha *Arquivo › Exportar*.
2. Marque *Salvar também o arquivo de biblioteca*. A caixa de seleção só aparece para um projeto vinculado.
3. Escolha o cartão *IFC* e salve o arquivo. O aplicativo então também pede um segundo arquivo. Ele recebe o nome do projeto seguido de `-bibliotheek`, e contém a biblioteca.

A caixa de seleção funciona só para a exportação IFC, não para os outros formatos de exportação. Seu colega importa o segundo arquivo como descrito acima.

## Armadilhas e o que o aplicativo faz então

**Dois planejadores, duas bibliotecas.** O aplicativo não sincroniza bibliotecas entre computadores. A janela de importação sempre mostra um aviso sobre isso: *Observação: as bibliotecas não são sincronizadas entre máquinas. Se dois planejadores trabalharem com a mesma biblioteca de recursos, as bibliotecas podem divergir. Se a sua organização compartilha equipes entre empresas operacionais, escolha deliberadamente um pool compartilhado.*

**Substituir sobrescreve tudo.** Tudo o que você tinha na biblioteca escolhida desaparece, e uma alteração da biblioteca fica fora do *Desfazer*. Exporte antes se tiver dúvidas. Seus projetos mantêm suas cópias. O aplicativo atualiza as cópias que ainda existem no novo arquivo. Cópias que não estão mais nele recebem a marcação *não está mais na biblioteca* e continuam funcionando. Se uma cópia for diferente, abre-se a janela *Vincular biblioteca de recursos* (veja [Usar a biblioteca de recursos](docs://howto-resourcebibliotheek-gebruiken)).

**Excluir um calendário da lista acontece imediatamente.** O aplicativo não pede confirmação, ao contrário do que acontece ao excluir um recurso. Isso parece uma falha. Alterações da biblioteca ficam fora do *Desfazer*.

## Veja também

- [Usar a biblioteca de recursos](docs://howto-resourcebibliotheek-gebruiken): vincular recursos, atribuí-los e resolver divergências.
- [Exportar](docs://howto-exporteren): os formatos de exportação, incluindo IFC com um arquivo de biblioteca.
