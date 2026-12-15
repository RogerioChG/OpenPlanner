# Usando a visão geral de ocupação

Objetivo: ver em quais dias dois ou mais projetos abertos, juntos, pedem mais de um recurso do que a biblioteca de recursos tem.

## Quando você precisa disto

Sua equipe de alvenaria está nas fachadas de um projeto e nas garagens de outro. Cada projeto mostra a equipe bem planejada, porque o histograma e a sobrealocação de um projeto só olham para esse projeto. Só quando você coloca os projetos lado a lado é que se vê que, nos mesmos dias, eles juntos pedem mais pedreiros do que você tem. A visão geral de ocupação faz essa comparação lado a lado para você.

A visão geral só conta recursos que vêm da biblioteca de recursos, em projetos vinculados à mesma biblioteca de recursos.

## Passos

### 1. Prepare os projetos

1. Abra os projetos que você quer comparar, cada um em sua própria aba, veja [Trabalhar com vários projetos ao mesmo tempo](docs://howto-meerdere-projecten). A visão geral só enxerga os projetos abertos neste aplicativo.
2. Vincule cada projeto à mesma biblioteca de recursos e use o recurso da biblioteca em todos os projetos. Sem vínculo com a biblioteca de recursos, o painel de recursos não mostra a visão geral. Veja [Usar a biblioteca de recursos](docs://howto-resourcebibliotheek-gebruiken).
3. Calcule os projetos com *Calcular* (F5), ou ative *Calcular automaticamente*. O que a visão geral faz com projetos desatualizados está descrito nas armadilhas abaixo.

### 2. Abra a visão geral

1. Vá até um dos projetos e escolha *Recursos › Gerenciar › Recursos*.
2. No canto superior direito, escolha *Ocupação*. A visão geral pertence à biblioteca de recursos do projeto em que você está. Você não pode alterar nada neste painel: é uma janela somente leitura.

### 3. Leia a tabela

Todo recurso da biblioteca que está reservado em pelo menos um projeto aberto recebe uma linha. Recursos sem reserva não aparecem. As linhas com mais dias com reserva dupla ficam no topo, depois em ordem alfabética.

- *Documentos* diz em quantos projetos o recurso está reservado, por exemplo *2 documentos*.
- *Período* vai do primeiro ao último dia com carga, escrito como aaaa-mm-dd, por exemplo *2027-06-07 – 2027-06-14*.
- *Pico / Capacidade* define a carga diária mais alta de todos os projetos juntos contra a capacidade do recurso na biblioteca de recursos, por exemplo *4.0 / 3.0*. Se houver pelo menos um dia com reserva dupla, ele aparece em vermelho.
- Um marcador vermelho depois da linha, por exemplo *3 dias com reserva dupla*, conta os dias em que a soma é maior que a capacidade. Se você passar o mouse sobre ele, vê as datas.

### 4. Olhe por projeto

1. Clique na pequena seta antes do nome de um recurso. A linha se abre.
2. No topo estão as datas com reserva dupla, as cinco primeiras e depois *… e mais 3* se houver mais. Abaixo, por projeto, está o nome com o período e o pico desse projeto isolado, por exemplo *Houses North 2027-06-07 – 2027-06-11 Pico: 2.0*.
3. Clique na própria linha para ver um histograma na parte inferior. Cada projeto tem sua cor e as barras são empilhadas. A linha tracejada é a capacidade da biblioteca de recursos. Se ela mudar ao longo do tempo, você vê degraus. Dias com reserva dupla recebem uma faixa vermelha atrás das barras. Clique na linha mais uma vez para fechar o histograma. Sem uma linha escolhida, aparece *Selecione um recurso para ver o histograma.*

### 5. Resolva

A visão geral mostra o problema, mas não o resolve. Você tem duas opções:

- Mova uma tarefa em um dos projetos, ou dê a ela menos unidades por dia. Depois recalcule esse projeto com F5.
- Se alguém realmente entrar, aumente *Unidades máx* do recurso na biblioteca de recursos. Você faz isso em *Recursos › Gerenciar › Recursos*, na visão *Biblioteca*.

*Nivelar…* na faixa de opções não ajuda aqui: ele analisa os recursos do único projeto em que você está, veja [Resolver a sobrealocação](docs://howto-overbezetting-oplossen).

## Armadilhas e o que o aplicativo faz então

**A visão geral está vazia.** Ela diz *Nenhum recurso da biblioteca reservado nos documentos abertos.* Então nenhum projeto aberto tem um recurso da biblioteca em alguma tarefa.

**Você não vê o botão *Ocupação*.** O projeto em que você está não está vinculado a uma biblioteca de recursos.

**Um projeto não é contado.** Ele não está aberto neste aplicativo, está vinculado a outra biblioteca de recursos, ou o recurso nele é um recurso próprio desse projeto. No fim da visão geral sempre diz *Esta visualização só enxerga os documentos abertos neste aplicativo.* Uma cópia de um recurso que já foi removido da biblioteca de recursos também não conta.

**Uma cópia ou variante conta por inteiro.** Todo projeto aberto vinculado à biblioteca de recursos conta, também se for cópia ou variante de outro projeto aberto, por exemplo uma variante que um cliente MCP criou com `planner_duplicate_document`. Original e variante juntos podem então mostrar uma reserva dupla que, na realidade, existe só uma vez. A visão geral não filtra isso em silêncio: feche a variante por um momento, ou leia a tabela levando isso em conta.

**Um projeto está desatualizado.** Um projeto está desatualizado se você alterou algo no planejamento sem recalcular. A visão geral então trata esse projeto assim:

- Para um projeto que não é a aba ativa, a visão geral calcula antecipadamente por conta própria, sem alterar o projeto. Acima da tabela aparece então *Os documentos alterados foram calculados antecipadamente para esta visualização; pressione F5 no documento ou ative “Calcular automaticamente” para fazer isso de forma permanente.* Depois do projeto aparece *Calculado antecipadamente para esta visualização — o próprio documento continua mostrando datas mais antigas até você pressionar F5 nele ou ativar “Calcular automaticamente”.* Se [Calcular automaticamente](settings://autoCalc) estiver ativado (*Configurações › Projeto › Configurações do aplicativo*, grupo *Planejamento*), o aplicativo realmente recalcula esses projetos assim que você olha a visão geral, e a mensagem desaparece. Se o projeto ativo também estiver desatualizado, a mensagem do próximo item aparece acima da tabela.
- Quando você abre a *Ocupação*, o projeto ativo é recalculado uma vez se o planejamento estiver desatualizado, mesmo com *Calcular automaticamente* desligado. O modo *Datas como registradas* nunca é abandonado em silêncio, e uma conversão pendente para o modelo de minutos nunca é confirmada em silêncio. Se você editar depois, enquanto a visão geral continua aberta, ela não recalcula a cada tecla: use F5, reabra a visão geral ou ative *Calcular automaticamente*. Até lá, datas antigas podem se combinar com a nova duração ou alocação; a expressão *últimos valores calculados* não é totalmente exata nesse caso. Um cálculo que falhou não é repetido automaticamente.
- Se a visão geral não conseguir calcular um projeto, por exemplo por causa de um laço nas relações, esse projeto não é contado. Ele continua listado, com *Não contabilizado: cronograma não calculado — ative este documento e pressione F5.* e, acima da tabela, *Pelo menos um documento não foi calculado e não é contabilizado na ocupação.*

**A visão geral não bate com o que você espera.** A capacidade vem da biblioteca de recursos (*Unidades máx* do item da biblioteca, ou sua *Capacidade escalonada no tempo* naquele dia), não das *Unidades máx* da cópia no projeto. Uma soma igual à capacidade não é um conflito.

## Veja também

- [Painel de recursos](docs://ref-resourcepaneel): a visualização *Ocupação* campo por campo.
- [Usar a biblioteca de recursos](docs://howto-resourcebibliotheek-gebruiken): vincular projetos e atribuir recursos.
- [Resolver a sobrealocação](docs://howto-overbezetting-oplossen): sobrealocação dentro de um único projeto.
