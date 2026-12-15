# Criando e atribuindo um calendário

Objetivo: criar um calendário próprio, por exemplo uma semana de trabalho de seis dias, e atribuí-lo às tarefas que devem ser calculadas nele.

## Quando você precisa disso

Um subempreiteiro também trabalha aos sábados. Uma equipe trabalha só de segunda a quinta. Uma tarefa cai em um período em que só ela fica parada. O calendário do projeto então tem os dias úteis errados. Com um calendário próprio, o aplicativo calcula essas tarefas nos dias certos, e o restante continua no calendário do projeto. O que o aplicativo faz exatamente com um calendário você pode ler em [Janelas de calendário](docs://ref-kalenders).

## Passos

### Criando um calendário

1. Escolha *Planejamento › Calendário › Calendário*. O mesmo botão está em *Configurações › Calendário › Calendário*. Abre-se a janela *Calendários*; à esquerda estão os calendários do projeto, e o calendário do projeto tem uma estrela.
2. Abaixo da lista, clique no botão com o sinal de mais (*Novo calendário*). O novo calendário é uma cópia do calendário padrão: segunda a sexta, das 07:00 às 16:00, com uma hora de pausa e, se *Modo construção* estiver ativo, os feriados públicos holandeses. Se quiser usar um calendário existente como base, selecione-o na lista e clique no botão com as duas folhas abaixo da lista (*Duplicar*).
3. Dê ao calendário um nome em *Nome* que diga quem o usa, por exemplo *Six-day week*.
4. Em *Dias úteis*, clique nos dias da semana para ativá-los ou desativá-los. *Seg–sex* restaura a semana padrão, das 07:00 às 16:00. Se o calendário tiver faixas de trabalho, *Seg–sex* apenas ativa de segunda a sexta, e cada dia mantém as suas faixas. *Contínuo (24/7)* ativa todos os sete dias, das 00:00 às 24:00.
5. Ajuste os horários de trabalho se necessário: *Início (hora)*, *Término (hora)*, *Início da pausa* e *Duração da pausa (minutos)*. Você digita os horários no formato HH:MM; com as setas você os aumenta ou diminui em um quarto de hora. Se definir a duração da pausa como 0, o calendário trabalha sem pausa. O aplicativo calcula sozinho o *Dia útil padrão*. Se o calendário tiver faixas de tempo de trabalho por dia da semana (por exemplo, vindas do MS Project), você não vê esses campos, mas sim o bloco *Horários de trabalho*, também com o planejamento por horas desativado; veja [Definindo horários de trabalho](docs://howto-werktijden-instellen).
6. Ajuste os feriados se necessário. Como isso funciona está descrito em [Gerando feriados e as férias da construção](docs://howto-feestdagen-genereren).
7. Clique em *Aplicar*. O aplicativo recalcula o planejamento imediatamente e fecha a janela. Com *Cancelar* você descarta as alterações. Um Enter em um campo de entrada salva no meio do caminho e também recalcula, sem fechar a janela; *Cancelar* então apenas desfaz o que você alterou depois disso.

### Atribuindo um calendário a tarefas

Um calendário novo só faz efeito quando uma tarefa o usa. Há duas formas.

**Pelo painel de propriedades**

1. Selecione a tarefa. Se não vir o painel *Propriedades*, ative-o em *Exibição › Painéis › Propriedades*.
2. Em *Tarefa*, escolha o calendário na lista *Calendário*. A primeira opção, *Calendário do projeto* com o nome depois dele, significa que a tarefa não tem calendário próprio.

**Pelo menu do botão direito**

1. Clique com o botão direito na tarefa, na lista de tarefas ou na barra do Gantt.
2. Escolha *Atribuir calendário* e depois o calendário, ou *Calendário do projeto* para remover de novo o calendário próprio. O calendário que vale agora tem um visto.
3. Se quiser atribuir um calendário a várias tarefas de uma vez, primeiro selecione-as com Ctrl (⌘ no Mac) e clique com o botão direito em uma das tarefas selecionadas. A escolha vale para todas as tarefas selecionadas. Se clicar com o botão direito em uma tarefa que não está selecionada, a escolha vale só para essa tarefa.

Uma nova escolha de calendário não torna o planejamento atualizado ainda: a barra de status informa *Desatualizado — recalcule (F5)*. Pressione **Calcular** (F5), por exemplo por *Página Inicial › Agendamento › Calcular*. Se [Calcular automaticamente](settings://autoCalc) estiver ativo (*Configurações › Projeto › Configurações do aplicativo*, grupo *Planejamento*), o aplicativo faz isso sozinho.

### Trocando o calendário do projeto

1. Abra *Planejamento › Calendário › Calendário* e escolha o calendário na lista.
2. Acima do formulário, clique em *Definir como padrão do projeto*. A estrela passa para esse calendário.
3. Clique em *Aplicar*.

Só as tarefas sem calendário próprio passam a usar o novo.

### Excluindo um calendário

1. Abra a janela *Calendários* e escolha o calendário na lista.
2. Abaixo da lista, clique no botão com a lixeira (*Excluir*). Esse botão fica desativado enquanto houver só um calendário.
3. Clique em *Aplicar*. As tarefas e os recursos que usavam o calendário voltam a usar o calendário do projeto. Se você excluir o próprio calendário do projeto, o primeiro calendário da lista passa a ser o calendário do projeto.

## Cuidados e o que o aplicativo faz nesses casos

**Sem dias úteis.** Se todos os dias da semana estiverem desativados e o calendário não tiver tempo de trabalho limitado por data vindo do IFC, o cálculo informa *O calendário não tem dias úteis definidos*. Um calendário importado que só tenha tempo de trabalho limitado por data pode agendar trabalho dentro desses períodos.

**Entrada inválida.** Uma pausa fora do dia útil, um horário de início posterior ao de término ou um feriado com data incorreta recebe uma mensagem vermelha no campo, e *Aplicar* fica desativado até você corrigir. Para uma pausa ou um feriado inválido também há um sinal de aviso ao lado do calendário na lista (*Este calendário contém dados inválidos*).

**Um calendário em uma fase.** Uma fase sempre calcula no calendário do projeto, porque a sua duração decorre das suas tarefas. Atribua o calendário às próprias tarefas.

**O mesmo calendário, duas escolhas.** Na lista, o calendário do projeto aparece duas vezes: como *Calendário do projeto: nome* e como um calendário comum com esse nome. Se você escolher o segundo, isso é uma escolha própria para essa tarefa. A tarefa então não acompanha quando você escolher depois outro calendário do projeto.

**Horas diferentes por dia.** Se você alterar os horários de trabalho ou a pausa de modo que o *Dia útil padrão* de um calendário mude, uma tarefa em dias continua contando o mesmo número de dias. Para uma tarefa com recursos e o tipo de tarefa *Trabalho fixo* ou *Unidades fixas*, a duração muda junto, porque o trabalho permanece o mesmo. Quarenta horas de trabalho são 5 dias de 8 horas por dia e 7 dias de 6 horas por dia. O aplicativo informa quantas tarefas receberam outra duração.

## Veja também

- [Definindo o calendário de um recurso](docs://howto-resourcekalender-instellen): um calendário para um recurso, em vez de uma tarefa.
- [Janelas de calendário](docs://ref-kalenders): todos os campos das janelas de calendário.
