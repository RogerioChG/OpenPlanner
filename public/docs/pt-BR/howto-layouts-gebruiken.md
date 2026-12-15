# Criar e usar um layout

Objetivo: alternar entre visualizações do seu planejamento com um clique, por exemplo só as tarefas críticas, as tarefas por equipe ou outra ordem de classificação.

## Quando você precisa disso

Na reunião de obra, o cliente quer ver só as tarefas críticas. Depois, o gestor da obra quer ver por equipe quem é necessário em cada momento. Depois, você quer o planejamento completo de novo. Definir filtros, agrupamentos e ordens de classificação repetidas vezes é trabalhoso. Um **layout** salva essa visualização como um botão na faixa de opções.

Um layout pode salvar seis itens: o filtro, o agrupamento, a classificação, as colunas da tabela de tarefas ao lado do Gantt, a escala temporal, e as linhas de relação e sobreposições (linha de base, linha de progresso, linha da data de status, destaque de recurso, faixa de folga e cores das barras). Ao clicar no botão, muda somente o que você marcou. O restante da sua visualização permanece como está.

Você filtra, agrupa e classifica com um layout. Os botões separados *Filtro…*, *Agrupar…* e *Classificar…* agora existem apenas atrás de uma configuração oculta (veja as armadilhas).

## Passos

### Usar um layout existente

1. Escolha a aba *Exibição*. No grupo *Layout* há um botão por layout. Por padrão, esses são *Diagrama de recursos* e *Ocultar concluídas*.
2. Clique nele. *Diagrama de recursos* agrupa as tarefas por recurso, classifica dentro de cada grupo pela data de início e desliga as linhas de relação. Uma tarefa com dois recursos aparece sob os dois. *Ocultar concluídas* mostra somente as tarefas cujo *Status* não é *Concluída*; uma fase em que tudo está concluído desaparece junto. Uma tarefa com 100% que ainda não foi finalizada, por exemplo uma tarefa do Primavera P6 em andamento com trabalho restante, continua visível.
3. Clique de novo para desligar o layout. A visualização volta ao que era antes do seu clique.

Cada clique é uma etapa para *Desfazer* (Ctrl+Z), tanto ao ligar como ao desligar.

### Criar um layout próprio

1. No grupo *Layout*, clique em *Novo layout*. A janela *Novo layout* se abre.
2. Digite um *Nome* e escolha um *Ícone*.
3. Em *O que este layout salva?* estão as seis partes com uma caixa de seleção. Uma nova janela começa com todas as partes marcadas e preenchidas com o que está na sua tela agora. Desmarque tudo que o layout não deve alterar. Se você quer apenas um filtro, deixe somente *Filtro* ligado. *Usar a visualização atual* preenche todas as partes de novo com a sua tela.
4. Configure as partes.
5. Clique em *Salvar*.

O layout agora é um botão na faixa de opções, mas ainda não está aplicado. Clique no botão para ligá-lo.

### Configurar o filtro

Em *Filtro* você cria regras. Clique em *+ regra*, escolha um *Campo*, um *Operador* e um valor. Se você quer apenas as tarefas críticas: campo *Crítica*, operador *é igual a*, valor *Sim*. Os campos incluem *Nome da tarefa*, *Início*, *Término*, *Folga total*, *Progresso*, *Status* e *Marco*, além dos seus próprios códigos de atividade e campos e *Recursos*. Os operadores dependem do tipo de campo: para texto você pode escolher *contém*, para números e datas *entre*.

Quais operadores você obtém depende do tipo de campo:

- Texto (*Nome da tarefa*, *EAP*): *é igual a*, *é diferente de*, *contém*, *começa com* e *está vazio*.
- Número e data (*Folga total*, *Início*, *Progresso*): *é igual a*, *é diferente de*, *menor que*, *menor ou igual a*, *maior que*, *maior ou igual a*, *entre* e *está vazio*. Com *entre* há dois campos: para um número, com *A partir de* e *Até* como dica; para uma data, sem dica (a primeira data é o início, a segunda o término).
- Sim/não (*Crítica*, *Marco*, *Quase crítica*): *é igual a* e *é diferente de*, com o valor *Sim* ou *Não*.
- Escolha (*Categoria de trabalho*, um código de atividade): *é igual a*, *é diferente de*, *é um de* (com valores de caixa de seleção) e *está vazio*.
- *Recursos*: *é um de* e *está vazio*.
- *Em andamento*: somente *entre*, com duas datas (de e até).

Com o campo *Em andamento* e o operador *entre* e duas datas, você obtém todas as tarefas que estão ativas em qualquer momento desse período, por exemplo tudo o que está ativo em junho.

Você combina várias regras com a lista no topo: *Todas as seguintes (AND)* mostra as tarefas que atendem a todas as regras, *Qualquer uma das seguintes (OR)* as tarefas que atendem a pelo menos uma regra. Com *+ grupo* você adiciona um subgrupo com suas próprias regras.

O filtro olha as próprias tarefas. As fases (tarefas de resumo) às quais uma tarefa pertence continuam visíveis em cinza, assim você vê onde a tarefa se encaixa. Se você também agrupar, essas fases cinzas desaparecem.

### Agrupar e classificar

Em *Agrupar* você adiciona um campo com *+ nível*. São no máximo dois níveis de agrupamento. Sem agrupamento você vê a árvore da EAP. Em *Classificar* você adiciona um campo com *+ nível* e escolhe *Crescente* ou *Decrescente*. Com dois níveis, o segundo decide quando os valores do primeiro forem iguais.

### Testar algo rapidamente sem um botão

Na janela, clique em *Aplicar sem salvar*. As partes marcadas vão para a tela, mas nenhum botão é adicionado. Isso é útil para um filtro de que você precisa só uma vez. Ctrl+Z desfaz isso.

### Alterar, copiar ou remover um layout

Clique com o botão direito no botão do layout. Você escolhe *Editar…*, *Duplicar* ou *Excluir*. *Excluir* pede confirmação antes. Uma cópia se chama *nome (cópia)*. Um layout integrado, como *Diagrama de recursos* ou *Ocultar concluídas*, você não pode editar nem excluir; você o duplica para criar sua própria versão.

### Mais de um layout ao mesmo tempo

Layouts que não salvam as mesmas partes podem estar ligados juntos. Se você tem um layout que só salva o filtro *Crítica* é igual a *Sim* (chame-o, por exemplo, *Apenas críticas*) e o liga junto com *Diagrama de recursos* (agrupamento, classificação, linhas de relação), você obtém as tarefas críticas por recurso. Da mesma forma, você combina *Ocultar concluídas* com *Diagrama de recursos*: o trabalho ainda aberto, por recurso. Se dois layouts salvam a mesma parte, por exemplo ambos um filtro, o segundo assume e o primeiro desliga. Se você desligar esse segundo de novo, volta à visualização de antes do seu primeiro clique, não ao primeiro layout.

## Armadilhas e o que o aplicativo faz

**Você esquece de desmarcar partes.** Um layout que também salva as colunas, a escala temporal e as sobreposições devolve essas partes ao estado salvo a cada clique. Seu zoom então muda de repente quando você queria só um filtro. Confira na janela que apenas as partes desejadas estão marcadas.

**Uma regra incompleta não mostra nada.** Se você não escolhe valor para um campo sim/não (ainda diz *—*) ou deixa as datas de *Em andamento* vazias, nenhuma tarefa corresponde e a lista fica vazia. Complete a regra.

**Uma alteração manual desliga o layout.** Se você mesmo alterar uma parte que o layout salva, por exemplo *Linhas de relação* enquanto *Diagrama de recursos* está ligado, esse layout sai e as outras partes voltam à visualização de antes do layout. Dar zoom desliga um layout que salva a escala temporal, e alargar uma coluna desliga um layout que salva as colunas. O restante da visualização permanece como está. O Diagrama de recursos não salva a escala temporal, então dar zoom não o afeta.

**As colunas valem para a tabela de tarefas ao lado do Gantt.** A parte *Colunas* salva as colunas da tabela à esquerda da linha do tempo. A tabela na aba *Tabela* mantém suas próprias colunas. Como escolher as colunas está em [Ajustar colunas da tabela](docs://howto-tabelkolommen-aanpassen).

**Aumentar e diminuir recuo estão desativados.** Enquanto um filtro, agrupamento ou classificação estiver ligado, a ordem exibida não é a ordem do planejamento. *Aumentar recuo* e *Diminuir recuo* ficam então desabilitados, com a dica *Não disponível durante filtragem/agrupamento/classificação*. Desligue o layout para ajustar a estrutura de novo, como descrito em [Ajustar a estrutura](docs://howto-structuur-aanpassen).

**Um layout no papel não altera sua tela.** Na guia Relatório você escolhe um layout para o gráfico de Gantt na etapa *Tarefas e agrupamento*. Ele então vale somente para o relatório: os botões de layout e o seu gráfico de Gantt permanecem como estão. As linhas seguem o layout: se você mudar o layout depois, o relatório acompanha. Você assume as colunas do layout e as opções de barra somente com um botão. Veja [O gráfico de Gantt](docs://howto-rapport-maken-en-afdrukken#the-gantt-chart).

**Ocultar concluídas substitui o seu filtro.** *Ocultar concluídas* salva apenas um filtro. Se um filtro já estiver ligado, de outro layout ou definido à mão, *Ocultar concluídas* assume e esse outro layout desliga. Quando você desliga *Ocultar concluídas* de novo, volta ao filtro de antes do seu primeiro clique no layout, não ao filtro que estava ligado logo antes. Um filtro que você definiu à mão somente depois de ligar um layout se perde então. Se você quer os dois ao mesmo tempo, crie seu próprio layout com o seu filtro mais a regra *Status é diferente de Concluída*.

**A barra de status não acompanha.** *Tarefas:* na barra de status mostra o número de tarefas de todo o projeto, mesmo que um filtro mostre apenas parte delas.

**Layouts ficam no seu dispositivo, não no projeto.** O aplicativo guarda seus layouts e as colunas de todos os seus projetos neste dispositivo. As sobreposições de um layout (linha de base, linha de progresso e o restante) valem para todos os seus projetos. O filtro, o agrupamento e a classificação que estão ligados agora pertencem ao projeto aberto, mas não entram no arquivo do projeto: depois de salvar e reabrir, a visualização fica limpa de novo. Eles também não deixam o projeto como "modificado".

**Os botões separados estão ocultos.** *Colunas…*, *Filtro…*, *Agrupar…* e *Classificar…* como botões separados na aba *Exibição* são uma visualização antiga. Você os traz de volta com [Mostrar botões da visualização clássica](settings://classicViewControls) no grupo *Avançado* da janela *Configurações do aplicativo* (⚙ na barra de título). Prefira layouts.

## Veja também

- [Ajustar colunas da tabela](docs://howto-tabelkolommen-aanpassen): escolher, mover e fixar as próprias colunas.
- [Criar e imprimir um relatório](docs://howto-rapport-maken-en-afdrukken): colocar a visualização no papel com *Como no modo de exibição* ou um layout.
- [Ajustar a estrutura](docs://howto-structuur-aanpassen): por que você não pode aumentar o recuo durante um filtro.
