# Atualizando o progresso

Objetivo: registrar a situação real do trabalho no planejamento e recalcular o planejamento: quais tarefas estão concluídas, quais estão em andamento e quanto ainda falta fazer.

## Quando você precisa disso

Você atualiza o progresso em momentos fixos, por exemplo toda sexta-feira, quando o responsável pela obra informa a situação. Assim o planejamento registra o que realmente aconteceu e calcula o trabalho restante a partir da data de status.

## Passos

### 1. Defina a data de status

A data de status é o dia em que você faz o balanço. Defina-a antes de informar o progresso.

1. Vá para *Planejamento › Linhas de base e progresso › Data de status*.
2. Digite a data nas três caixas de dia, mês e ano (na ordem da sua notação de datas), por exemplo 28, 06 e 2027, e pressione Enter. O aplicativo vai para a próxima caixa sozinho.
3. O calendário do projeto tem faixas de tempo de trabalho (o bloco *Horários de trabalho* na janela *Calendários*)? Então o aplicativo calcula em horas e aparece um campo de hora à direita, por exemplo 17:00. Digite outra hora, por exemplo 12:00, e pressione Enter. Se você esvaziar o campo de hora, resta apenas a data. Se você alterar só a data, a hora permanece. A hora segue a sua notação de horas (24 ou 12 horas). Sem faixas de tempo de trabalho, o aplicativo calcula em dias inteiros: então não há campo de hora e a linha da data de status fica no início do dia.
4. Com o pequeno X ao lado do campo, você esvazia a data de status novamente.

Se você fizer o balanço na sexta-feira após o expediente, defina a data de status para o próximo dia útil, segunda-feira. O aplicativo planeja o trabalho restante a partir do início da data de status.

Se você informar progresso enquanto ainda não houver data de status, o aplicativo a define como hoje e informa: *Data de status definida para hoje (…).* Por isso, é melhor fazer isso você mesmo antes.

### 2. Informe o progresso

Escolha a forma que se adapta à sua situação. Elas dão o mesmo resultado.

**Uma tarefa no painel de propriedades.** Útil quando você atualiza uma única tarefa.

1. Clique na tarefa. Se você não vir o painel *Propriedades*, ative-o em *Exibição › Painéis › Propriedades*.
2. Arraste o controle deslizante *Progresso (%)* até a porcentagem concluída.
3. Se necessário, preencha *Início real* e *Término real*, da mesma forma que a data de status. O aplicativo calcula o campo *Restante* sozinho; aqui você não pode alterá-lo.

Um marco tem um único campo, *Data real*. Se você informar apenas uma data para um marco, aqui ou na tabela, ele mantém a hora que tinha no planejamento. Exemplo: *Entrega* está planejada para segunda-feira às 16:00 e você informa quarta-feira; o marco passa a ser quarta-feira às 16:00. Se o marco estava no início ou no final do dia útil, ele vai para o início ou o final do dia que você informar. Se sexta-feira termina às 12:00, *Entrega* em sexta-feira passa a ser 12:00. Se o marco está no meio do dia e o dia informado termina antes desse horário, ele recebe o final desse dia: *Inspeção* na segunda-feira às 14:00, registrada naquela sexta-feira, passa a ser sexta-feira às 12:00. Se o dia informado começa somente depois desse horário, ele recebe o início. Se o marco estava fora do horário de trabalho, por exemplo em um momento fixado manualmente, ele recebe a borda mais próxima do dia informado: o final, se estava tarde demais, o início, se estava cedo demais. Exemplo: horário de trabalho seg–qui 07:00–16:00 e sex 07:00–12:00. *Entrega* estava na segunda-feira às 18:00; registrada na sexta-feira, 5 de junho, passa a ser sexta-feira às 12:00. Se estava na segunda-feira às 05:00, passa a ser sexta-feira às 07:00. Se você informar uma hora, essa hora vale.

**Escolher uma porcentagem no menu.** Útil para um estado rápido.

1. Clique com o botão direito na barra de tarefa no Gantt.
2. Escolha *Progresso* e depois 0%, 25%, 50%, 75% ou 100%.

**Várias tarefas na tabela.** Útil quando você atualiza uma lista inteira.

1. Clique no **+** à direita do cabeçalho da tabela de tarefas (*Adicionar coluna*) e abra a categoria *Progresso*. Adicione as colunas *Início real*, *Término real*, *Restante* e *Status*. A coluna *Progresso* já está na aba *Tabela*.
2. Clique em uma célula, digite o valor e pressione Enter. Você digita uma porcentagem como `50` ou `50%`, uma data como `25-06-2027`, uma duração restante como `1`.
3. Para *Status*, dê um duplo clique na célula (ou pressione Enter) e escolha *Não iniciada*, *Em andamento* ou *Concluída*.

Se você digitar uma duração restante, o aplicativo calcula de volta a porcentagem: para uma tarefa de 2 dias úteis, um restante de 1 dá uma porcentagem de 50. Um restante de 0 conclui a tarefa. A coluna *Duração real* (também na categoria *Progresso*) funciona ao contrário: digite quanto trabalho já foi feito e o aplicativo calcula a porcentagem. Para uma tarefa de 4 dias úteis, uma duração real de 1 dá 25%. Se você escolher *Não iniciada* em *Status*, a porcentagem vai para 0 e as datas reais desaparecem.

**Tudo de uma tarefa na janela Editar tarefa.** Clique com o botão direito na tarefa e escolha *Editar...*. Os campos de progresso também estão lá. Eles só valem quando você clica em *Salvar*.

**Muitas tarefas de uma vez a partir de uma planilha.** Veja [Importando progresso de uma planilha](docs://howto-voortgang-importeren).

### 3. Recalcule o planejamento

Toda alteração no progresso ou na data de status deixa o planejamento desatualizado: a barra de status mostra *Desatualizado — recalcule (F5)*. Pressione **Calcular** (F5), por exemplo em *Planejamento › Agendamento › Calcular*. Se [Calcular automaticamente](settings://autoCalc) estiver ativado (em *Configurações › Projeto › Configurações do aplicativo*, grupo *Planejamento*), o aplicativo faz isso sozinho.

## Verificando o resultado

- Na data de status, o Gantt mostra uma linha tracejada com a data no cabeçalho. Nas tarefas em andamento, a linha se estende até a porcentagem na barra. Você ativa ou desativa essas linhas em *Exibição › Linhas de base e progresso › Linha de progresso* e *Linha da data de status*.
- A parte concluída de uma barra fica cinza; o restante mantém a cor. Uma tarefa totalmente concluída fica totalmente cinza, com uma marca de verificação antes do nome e sem faixa de folga. A barra de uma fase também fica cinza até a sua porcentagem derivada, assim você vê por fase o andamento do trabalho. Se você mostrar as predecessoras ou sucessoras de uma tarefa, essas barras mantêm a cor de destaque, também quando estão concluídas.
- Tarefas concluídas nunca aparecem em vermelho: com uma data de status, uma tarefa concluída não é crítica.
- Fases mostram uma porcentagem derivada, e o término do planejamento pode ter mudado.
- Se você salvou uma linha de base, o planejamento original fica sob cada barra, e o tipo de relatório *Variação* mostra a variação.

## Armadilhas e o que o aplicativo faz

**Uma data posterior à data de status.** O aplicativo recusa um início real ou um término real posterior à data de status. No painel, ele informa sob os campos *As datas reais não podem ser posteriores à data de status*; na tabela, a célula mostra *A data real é posterior à data de status.* Primeiro defina uma data de status posterior ou corrija a data.

**Uma tarefa que só começaria depois da data de status.** Se você informar progresso para uma tarefa que, segundo o planejamento, ainda não teria começado, abre a janela *Informar o início real*. Ela pergunta quando a tarefa realmente começou; a sugestão é a data de status. Com *Aplicar progresso* você registra a data, com *Cancelar* nada muda. O **?** no cabeçalho abre este artigo de ajuda sem aplicar o progresso. Volte da Ajuda para retornar à mesma pergunta com a data que você informou. Se a pergunta veio de *Editar tarefa*, esse rascunho também é mantido e reaparece atrás da pergunta quando você volta. Entrada de data inválida e sua mensagem de erro também são mantidas. Enquanto a pergunta estiver pendente, você não pode abrir outro projeto nem fechar o atual pela Ajuda; responda ou cancele a pergunta primeiro. Desfazer e Refazer (na barra de título e pelos atalhos de teclado) e os outros controles de segundo plano também aguardam até você responder ou cancelar a pergunta.

**100% sem término real.** Quando você define uma tarefa como 100%, o aplicativo usa o término planejado dela. Uma tarefa planejada para 28 a 30 de outubro mantém 30 de outubro como término, mesmo que a data de status seja posterior. Se o término planejado for posterior à data de status, o aplicativo usa a data de status. Se você sabe quando a tarefa realmente terminou, informe essa data.

**Uma porcentagem abaixo de 100%.** Se você voltar uma tarefa concluída para menos de 100%, o término real é descartado. Se você limpar apenas o término real, a porcentagem vai para 0 e a tarefa permanece *Em andamento*. Se quiser que a tarefa volte a contar como não iniciada, limpe também o início real, ou escolha *Não iniciada* em *Status* na tabela.

**0% com início real.** Se uma tarefa tem início real, ela conta como iniciada, mesmo com 0%. O trabalho restante é então a duração inteira, a menos que você informe outro valor em *Restante* na tabela. Limpe o início real para que ela volte a contar como não iniciada.

**Alterar a duração de uma tarefa em andamento.** O trabalho já feito continua feito e a porcentagem se ajusta. Uma tarefa de 5 dias úteis a 60% que você altera para 10 dias úteis fica em 30%. O aplicativo recusa uma duração menor que o trabalho já realizado: *‘Build inner cavity leaf’ já está 60% concluída: uma duração menor que o trabalho já realizado não é possível. A duração não foi alterada.* Na tabela, a célula informa *Esta duração é menor que o trabalho já realizado.*

**A duração restante é exata.** O aplicativo não arredonda a duração restante para dias úteis inteiros. Para uma tarefa de 2 dias úteis, 75% dá um restante de 0,5 dia útil.

**Progresso sem data de status.** Se o projeto tem progresso mas nenhuma data de status, por exemplo depois de você tê-la removido com a cruz, o aplicativo calcula uma tarefa em andamento para frente com a sua duração restante, mas para trás com a duração inteira. A folga então sai negativa e a tarefa parece crítica. Uma tarefa concluída também pode ficar crítica. Defina a data de status novamente.

**Arrastar uma barra iniciada.** O início de uma tarefa iniciada é o início real e não se move. Para uma tarefa concluída, início e término não se movem. O aplicativo então informa, por exemplo, *“…” já começou: seu início é o início real e não se move. Altere-o pelo progresso.* Altere o *Início real* ou o *Término real*.

**Uma fase.** Uma fase não tem progresso próprio. No painel, ele informa *Derivado das subtarefas: altere o progresso nelas. A tarefa de resumo é atualizada após o cálculo (F5).* Na tabela, a célula informa *O progresso de uma tarefa de resumo é derivado de suas subtarefas e não pode ser alterado aqui.*

**Mover a data de status para uma data posterior.** O trabalho restante das tarefas em andamento começa na nova data de status, e o trabalho que ainda não começou não pode ficar antes dessa data. Por isso, mova-a somente junto com uma atualização do progresso. Se você definir uma data de status sem também informar progresso, todo o trabalho que ainda não começou vai para essa data (exceto no perfil do Microsoft Project).

**Um erro.** Cada alteração de progresso é uma única etapa que o Ctrl+Z desfaz.

## Veja também

- [Importando progresso de uma planilha](docs://howto-voortgang-importeren): leitura do progresso de muitas tarefas de uma vez.
- [Escolhendo o modo de progresso](docs://howto-voortgangsmodus-kiezen): o que o aplicativo faz com uma tarefa que começou enquanto sua predecessora ainda está em andamento.
- [Salvando e gerenciando uma linha de base](docs://howto-baseline-opslaan-en-beheren): registro do planejamento original para comparar o progresso com ele.
