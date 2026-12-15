# Usando a biblioteca de recursos

Objetivo: usar recursos da biblioteca de recursos no seu projeto e colocar na biblioteca um recurso que você criou em um projeto, para que todos os projetos usem os mesmos dados.

## Quando você precisa disso

Você tem uma equipe fixa de pedreiros, um guindaste e um gesseiro que aparecem em vários projetos. Sem biblioteca, você digita essas informações de novo em cada projeto, com o risco de nomes e taxas diferentes, e nenhum projeto percebe que outro também pede a mesma equipe. Na biblioteca você registra cada um uma única vez.

O que a biblioteca decide e o que o projeto decide está listado campo a campo em [Painel de recursos](docs://ref-resourcepaneel). Este artigo trata das ações. Criar, exportar e excluir bibliotecas está em [Gerenciar e compartilhar bibliotecas de recursos](docs://howto-bibliotheken-beheren).

## Passos

### 1. Vincule o projeto a uma biblioteca

Você só trabalha com a biblioteca se o projeto estiver vinculado a ela. Sem vínculo, o painel *Recursos* não mostra a alternância *Biblioteca*, *Projeto* e *Ocupação*.

Para um projeto novo:

1. Escolha *Arquivo › Novo*. A janela *Novo projeto* se abre.
2. Veja *Biblioteca de recursos*. O campo está definido como a biblioteca padrão. Você pode escolher outra, *nenhuma (projeto autônomo)* ou *+ Nova biblioteca de recursos…*.
3. Clique em *Criar*.

Para um projeto existente:

1. Escolha *Arquivo › Configurações do projeto*.
2. Em *Biblioteca de recursos*, escolha a biblioteca.
3. Clique em *Aplicar*. Até então, a parte inferior diz *Alterações não aplicadas — clique em Aplicar para mantê-las.*

Se o projeto já tiver recursos com o mesmo nome de um item da biblioteca, a janela *Vincular biblioteca de recursos* se abre com a seção *Reconhecer*. Cada recurso com correspondência diz *Sugestão: Bricklayer*. Clique em *Vincular* para vincular só esse, ou em *Vincular todas as sugestões* se houver mais de uma. O aplicativo compara os nomes sem considerar maiúsculas e espaços duplos. Ao vincular, o recurso assume nome, tipo, taxa, unidade e descrição do item da biblioteca. *Unidades máx* continua com o que você tinha no projeto. A janela também mostra os calendários do projeto que têm o mesmo nome de um calendário da biblioteca. Com *Decidir depois* você fecha a janela sem vincular.

### 2. Coloque um recurso na biblioteca

1. Escolha *Recursos › Gerenciar › Recursos*. O painel de recursos ocupa a área de trabalho. Ele sempre abre em *Projeto*, também para um projeto vinculado.
2. No canto superior direito, escolha *Biblioteca*. Acima da tabela está escrito *Isto edita a biblioteca e se aplica a todos os projetos — fora do desfazer.*
3. Clique em *Novo recurso na biblioteca*. Uma linha vazia aparece no fim da tabela.
4. Digite o nome, por exemplo *Bricklayer*, e pressione Enter. O recurso já está na biblioteca e uma linha vazia se abre logo em seguida para o próximo. Pressione Esc quando terminar. Sem nome, o aplicativo não cria nada.
5. Preencha o restante da linha. *Tipo* é *Mão de obra* por padrão. Em *Unidades máx* você informa quantos desse recurso existem no total, por exemplo 3 para três pedreiros. A visão geral de ocupação usa esse número como capacidade. *Taxa/hora* é opcional. Você só pode preencher *Unidade* para o tipo *Material*. Em *Calendário* você escolhe um calendário da biblioteca, ou *+ Calendário de recurso* para criar um, veja [Configurar um calendário de recurso](docs://howto-resourcekalender-instellen). O aplicativo grava nome, taxa e unidade quando você sai do campo, e os demais campos imediatamente.

Toda alteração na biblioteca passa de imediato para as cópias não editadas nos seus projetos abertos.

### 3. Atribua um recurso ao seu projeto

1. Na visualização *Biblioteca*, escolha *Atribuir ao projeto* no recurso. Acima da tabela aparece *Adicionado.* Se você clicar de novo, aparece *Já está no projeto.* e nenhuma segunda cópia é criada.
2. Escolha *Projeto*. A cópia está na tabela com um pequeno ícone de biblioteca ao lado do nome, marcada como *Da biblioteca*. Nome, tipo, taxa e unidade são texto simples. Se você passar o mouse sobre eles, verá *Valor da biblioteca — edite-o na visualização Biblioteca ou desvincule este recurso da biblioteca.* A cópia é um recurso comum no arquivo do seu projeto. Ela recebe uma marca de origem: a anotação de qual biblioteca e de qual item ela vem.
3. Defina *Unidades máx* para este projeto. O campo começa com o valor da biblioteca e continua editável no projeto.
4. Agora atribua o recurso às tarefas como qualquer outro recurso, veja [Atribuir recursos com uma curva](docs://howto-resource-toewijzen). *Recursos › Atribuição › Atribuir* mostra apenas os recursos que já estão no projeto; por isso, primeiro atribua um recurso da biblioteca ao projeto desta forma.

*Atribuir ao projeto* só existe na visualização *Biblioteca* de um projeto vinculado a essa biblioteca.

### 4. Leve um recurso do seu projeto para a biblioteca

Faça isso com um recurso que você criou no projeto e usa com mais frequência, como um guindaste alugado.

1. Na visualização *Projeto*, escolha *Para a biblioteca* no recurso. O botão só aparece em um recurso que tem nome e ainda não vem da biblioteca, em um projeto vinculado.
2. Leia a mensagem acima da tabela.

A mensagem pode dizer três coisas:

- *Adicionado.* A biblioteca não tinha um item com esse nome. Um novo item foi criado e o seu recurso está vinculado a ele.
- *Já existia na biblioteca — agora associado.* Havia um item com o mesmo nome e os mesmos dados. Seu recurso está vinculado a ele.
- *Associado ao item existente da biblioteca — os valores diferem, veja a marcação.* Havia um item com o mesmo nome, mas com dados diferentes. Seu recurso está vinculado e fica imediatamente marcado como *difere — decidir*. Continue no passo 6.

### 5. Desvincule uma cópia

Se você quiser divergir da biblioteca em um só projeto, por exemplo com uma taxa diferente, desvincule a cópia.

1. Na visualização *Projeto*, clique no ícone *Desvincular da biblioteca* no fim da linha.
2. O recurso passa a ser um recurso comum do projeto. Todos os campos são editáveis e ele não segue mais a biblioteca. O calendário que veio junto com o recurso também é desvinculado, a menos que outro recurso deste projeto ainda o siga.

Com *Desfazer* (Ctrl+Z) você desfaz a desvinculação.

### 6. Resolva uma divergência

Uma cópia que mostra *difere — decidir* é diferente do item da biblioteca. O aplicativo não escolhe quem está certo.

1. Clique na marcação *difere — decidir* no recurso. A janela *Vincular biblioteca de recursos* se abre. Ela também se abre sozinha quando você abre um arquivo com uma cópia assim.
2. Na seção *Divergências*, escolha o que quer para o item, veja abaixo.
3. Clique em *Decidir depois* se ainda não quiser escolher. A janela fecha e a marcação permanece.

Para uma divergência você tem duas opções:

- *Usar valores da biblioteca*: a cópia recebe os dados da biblioteca.
- *Adotar os valores do arquivo na biblioteca*: a biblioteca recebe os dados da sua cópia. Abaixo está escrito *Atenção: isto altera a biblioteca e vale para todos os seus projetos.* As cópias em outros projetos abertos seguem a alteração.

## Armadilhas e o que o aplicativo faz nesse caso

**Os projetos de exemplo têm uma biblioteca própria.** Se você abrir um dos três exemplos de demonstração (*Arquivo › Exemplos*, ou por um link na Ajuda), o aplicativo cria uma vez a biblioteca *Biblioteca de recursos de demonstração* e vincula o projeto a ela. Os recursos do projeto com o mesmo nome de um item da biblioteca são vinculados imediatamente; os calendários não são. Suas bibliotecas próprias ficam intactas. Se você abrir dois exemplos de demonstração lado a lado, juntos eles mostram conflitos em [Usando a visão geral de ocupação](docs://howto-bezettingsoverzicht-gebruiken), por exemplo na equipe de pedreiros (*Masonry crew*) entre *Refurbishment & Extension of a Family Home* e *6 New Terraced Houses, De Akkers*.

**Você não vê a alternância.** O projeto não está vinculado a uma biblioteca. Faça o passo 1.

**Você edita a biblioteca por engano.** O painel sempre abre em *Projeto* para evitar isso. Alterações na visualização *Biblioteca* valem para todos os projetos e ficam fora do *Desfazer*.

**Por um instante você vê *1 item atualizado da biblioteca*.** Ao abrir um projeto e ao trocar de aba, o aplicativo compara as cópias com a biblioteca. Ele atualiza em silêncio uma cópia não editada que está defasada. Com mais cópias, ele diz *N itens atualizados da biblioteca*. Se uma cópia diferir, ela recebe a marcação *difere — decidir*. Ao trocar de aba, a janela *Vincular biblioteca de recursos* nunca se abre sozinha.

**A biblioteca troca o tipo entre *Custo* e outro tipo.** Se o recurso tiver atribuições no seu projeto, o tipo no projeto permanece como está, com os seus campos, atribuições e valores. O recurso então aparece como divergente da biblioteca, e ao *Atualizar* o aplicativo informa o motivo. Sem atribuições, o projeto assume o novo tipo. Veja [Atribuir um valor fixo](docs://howto-vast-bedrag-toekennen).

**Você exclui um recurso da biblioteca.** O aplicativo primeiro pergunta *Remover “Bricklayer” da biblioteca? Isto se aplica a todos os projetos e não pode ser desfeito.* As cópias nos seus projetos permanecem e continuam funcionando. Elas recebem a marcação *não está mais na biblioteca* e ficam totalmente editáveis. Com *Remover do projeto* você tira uma cópia do projeto.

**Em Biblioteca de recursos você escolhe outra biblioteca ou *nenhuma (projeto autônomo)*.** As marcas de origem da biblioteca anterior desaparecem. Os recursos permanecem no projeto como recursos comuns. Com outra biblioteca, o aplicativo procura de novo os recursos com o mesmo nome.

**Um recurso ou calendário não tem sugestão em *Reconhecer*.** Selecione o item da biblioteca com *Escolher e vincular…*. Escolher vincula imediatamente e adota os valores da biblioteca, como *Vincular* em uma sugestão. Recursos listam apenas recursos da biblioteca; calendários listam apenas calendários da biblioteca. Se não existirem itens desse tipo, o seletor fica desativado. Primeiro adicione à biblioteca um item desse tipo. Você pode desfazer um vínculo.

## Veja também

- [Painel de recursos](docs://ref-resourcepaneel): quais campos a biblioteca define e quais o projeto decide.
- [Gerenciar e compartilhar bibliotecas de recursos](docs://howto-bibliotheken-beheren): criar, exportar e importar bibliotecas.
- [Usando a visão geral de ocupação](docs://howto-bezettingsoverzicht-gebruiken): ver se dois projetos pedem o mesmo recurso ao mesmo tempo.
- [Gerenciar recursos](docs://howto-resources-beheren): os recursos de um único projeto.
