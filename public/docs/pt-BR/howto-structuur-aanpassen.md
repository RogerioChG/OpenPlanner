# Ajustando a estrutura

Objetivo: organizar as tarefas em fases e subtarefas, alterar a ordem delas e manter os números da EAP corretos.

## Quando você precisa disso

Seu planejamento é uma árvore: fases (tarefas de resumo) com subtarefas abaixo delas, como *Foundation* com *Groundwork*, *Reinforcement* e *Pouring*. Você ajusta essa árvore quando quer pendurar tarefas sob uma fase, retirar uma tarefa dela ou quando a ordem está errada. O **código EAP** (1, 1.1, 1.2, 2, …) é o número de uma tarefa nessa árvore.

## Passos

### Recuando uma tarefa

1. Selecione a tarefa. Selecionar várias tarefas é possível.
2. Escolha *Planejamento › Estrutura › Aumentar recuo*. Você também pode usar Alt+→ (ou Alt+Shift+→), ou *Aumentar recuo* no menu do botão direito.

A tarefa se torna a última subtarefa da tarefa anterior no mesmo nível. Essa tarefa se torna, como resultado, uma tarefa de resumo. Se você selecionar um bloco contíguo, o bloco inteiro é recuado. Se a tarefa não tiver tarefa anterior no mesmo nível, nada acontece, e não aparece nenhuma mensagem.

### Diminuindo o recuo de uma tarefa

Escolha *Planejamento › Estrutura › Diminuir recuo*, pressione Alt+← (ou Alt+Shift+←) ou escolha *Diminuir recuo* no menu do botão direito.

A tarefa se torna uma tarefa do mesmo nível, logo após a fase sob a qual estava pendurada. As próprias subtarefas dela vão junto. As tarefas que vinham depois dela nessa fase permanecem nela. Uma tarefa do nível superior não tem o recuo diminuído ainda mais.

### Movendo uma tarefa

Você tem três formas.

- **Com o teclado.** Alt+↑ e Alt+↓ trocam a tarefa com a vizinha no mesmo nível. Uma tarefa de resumo leva suas subtarefas junto. No início ou no fim do nível nada acontece. Com várias tarefas selecionadas, só a tarefa que você clicou primeiro é movida.
- **Arrastando na tabela de tarefas.** Pressione uma linha e arraste na vertical. O quarto superior de uma linha significa *antes*, o quarto inferior *depois*. O meio de uma tarefa de resumo pendura a tarefa sob ela como sua última subtarefa. O meio de uma tarefa comum conta como a borda mais próxima. Se você arrastar uma linha que faz parte de uma seleção múltipla, toda a seleção é movida.
- **Arrastando no Gantt.** Arraste a barra na vertical até outra linha. As posições antes, depois ou sob uma tarefa funcionam igual às da lista, mas arrastar uma barra move só essa tarefa, mesmo com uma seleção múltipla. As datas não mudam. Se você arrastar na horizontal, desloca as datas.

Cada movimento é um passo para *Desfazer* (Ctrl+Z).

### Mantendo os números da EAP atualizados

Veja o botão *EAP automática* em *Planejamento › Estrutura*.

- **Sim (o padrão em um novo projeto).** Também fica ativo depois de abrir um arquivo sem essa configuração, se todos os códigos da EAP já coincidirem com a numeração da árvore (1, 1.1, 1.2 …). Os códigos não mudam. Um arquivo vazio sem essa configuração também recebe *sim*, como um novo projeto. O aplicativo renumera a árvore inteira a cada adição, exclusão e movimento. O código da EAP fica então somente leitura: você não pode digitá-lo na lista nem no painel *Propriedades*. *Renumerar EAP* fica desativado.
- **Não.** O padrão em um arquivo com códigos próprios, como *A1000*, ou com um código que difere da árvore. Os códigos continuam como estão, também depois de mover e aumentar o recuo. Você os digita, na coluna *EAP* ou no campo *Código EAP* em *Propriedades*, ou manda renumerá-los uma vez com *Renumerar EAP*. Isso também sobrescreve códigos que você digitou.

Se você ativar *EAP automática*, o aplicativo numera a árvore imediatamente. Tanto *EAP automática* quanto *Renumerar EAP* podem ser revertidos com *Desfazer*.

## Armadilhas e o que o aplicativo faz

**Filtragem, agrupamento ou classificação estão ativos.** A ordem que você vê então não é a ordem do planejamento, por isso o aplicativo bloqueia a estrutura. *Aumentar recuo* e *Diminuir recuo* ficam desativados, com a dica *Não disponível durante filtragem/agrupamento/classificação*. Alt+→ e o arrastar mostram o mesmo texto em uma tarja vermelha, com o botão *Limpar*. Isso remove filtro, agrupamento e classificação de uma só vez, e Ctrl+Z não os traz de volta. A tarja permanece até você clicar no X, usar Ctrl+Z ou Ctrl+Y, ou ir para outro documento. *Aumentar recuo* e *Diminuir recuo* então não aparecem no menu do botão direito.

Alt+↑ e Alt+↓ funcionam nessa visualização, sem mensagem. Com só um filtro você vê a nova ordem de imediato. Com uma classificação a ordem no planejamento muda, mas você só a vê depois de *Limpar*.

**A EAP automática está desativada.** Isso acontece com um arquivo que tem códigos próprios, ou com um arquivo que salva a configuração como *não*. Uma tarefa nova recebe o código que corresponde ao seu lugar na árvore, mesmo que outra tarefa já tenha esse código. Assim podem aparecer números duplicados. Depois de aumentar o recuo, também, os códigos deixam de coincidir com a árvore. *Renumerar EAP* corrige as duas coisas.

**Um marco recebe subtarefas.** Um marco é um momento e não tem subtarefas. O aplicativo remove a marca de marco e avisa você. Para uma tarefa, o aviso indica o nome dela; para várias tarefas, mostra quantas perdem a marca de marco.

**Uma tarefa com atribuições de recursos recebe subtarefas.** Uma tarefa de resumo não carrega atribuições por conta própria. Por isso o aplicativo primeiro pergunta o que fazer com elas, na janela *A tarefa se torna uma tarefa de resumo*. Isso acontece quando você recua, usa *Adicionar subtarefa* ou *Adicionar marco* em uma tarefa, insere um modelo, e em *Editar tarefa* quando escolhe uma nova *Tarefa pai*: para uma tarefa existente e para uma tarefa nova. Em *Editar tarefa* a pergunta vem antes de salvar. Se você escolher *Cancelar* ali, *Editar tarefa* permanece aberta com suas alterações. Você escolhe:

- *Cancelar*: nada muda, a estrutura também permanece como estava.
- *Remover a atribuição*: a tarefa recebe suas subtarefas e as atribuições são removidas. O trabalho real dessas atribuições também é removido.
- *Mover para '…'*: as atribuições vão para a primeira nova subtarefa que pode carregá-las, com seu trabalho real. Um marco ou uma tarefa de resumo não carrega atribuições.

Se essa subtarefa já tiver o mesmo recurso, ou se não houver subtarefa adequada, *Mover* fica desativado. Um bloco laranja na janela informa o motivo.

Se uma atribuição já tiver trabalho real, o bloco laranja informa quantas horas por recurso, por exemplo *A atribuição de Metselaar já tem 8 horas de trabalho real. Removê-la descarta esse trabalho.* *Cancelar* é então o botão padrão: Enter não altera nada. Se você ainda quiser remover a atribuição, clique você mesmo em *Remover a atribuição*.

Enquanto a janela estiver aberta, nenhum atalho fora dela funciona, incluindo *Desfazer*, *Colar*, Delete, F5 e Ctrl+S. Se uma ação cria várias tarefas de resumo de uma vez, a janela mostra os recursos por tarefa, e sua escolha vale para todas elas. Um *Desfazer* (Ctrl+Z) reverte a ação inteira.

**Uma relação criaria um ciclo.** As relações de uma tarefa de resumo também valem para suas subtarefas. Se um movimento criar um ciclo por causa disso, o aplicativo o recusa, com a mensagem *Este movimento criaria um ciclo no planejamento (…)*. Nada muda.

**Uma relação entre uma tarefa e a sua própria fase.** Se você colocar uma tarefa sob uma fase com a qual ela já tem uma relação, essa relação permanece, mas deixa de contar no cálculo. O aplicativo informa isso. Você pode ler mais sobre relações em tarefas de resumo em [Adicionando relações](docs://howto-relaties-leggen).

**O planejamento está desatualizado.** Um movimento para outra fase pode alterar datas. Pressione **Calcular** (F5). Apenas trocar a ordem dentro da mesma fase não altera as datas.

## Veja também

- [Adicionando tarefas e marcos](docs://howto-taken-en-mijlpalen-toevoegen): coloque as novas tarefas no lugar certo.
- [Salvando e inserindo modelos de EAP](docs://howto-wbs-sjablonen): reutilize uma fase inteira.
- [Adicionando relações](docs://howto-relaties-leggen): vincule tarefas entre si.
- [Selecionando, excluindo e desfazendo tarefas](docs://howto-taken-selecteren-verwijderen): reverta um movimento.
- [Refurbishment & Extension of a Family Home](examples://showcase-verbouwing-eengezinswoning.ifc): quatro fases com suas subtarefas, do jeito que você as monta ao recuar.
