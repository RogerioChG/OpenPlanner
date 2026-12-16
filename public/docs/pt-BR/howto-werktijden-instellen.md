# Definir horários de trabalho

Objetivo: registrar, por dia da semana, em quais horários um calendário trabalha, para que as tarefas em horas sejam executadas nos horários certos.

## Quando você precisa disso

A tarde de sexta-feira fica livre. A equipe trabalha das 06:00 às 22:00 em dois turnos. Há uma equipe noturna. A pausa é menor que uma hora. Enquanto você planejar apenas em dias, *Início (hora)*, *Término (hora)* e a pausa bastam ([Criar e atribuir um calendário](docs://howto-kalender-maken-en-toewijzen)). Se você planejar tarefas em horas, o aplicativo conta os minutos de trabalho dentro das **faixas de tempo de trabalho** do calendário. No aplicativo, essas faixas se chamam *faixas*: uma faixa é um trecho contínuo de tempo de trabalho em um dia da semana, e um intervalo entre duas faixas é uma pausa. O que isso significa para o seu planejamento está explicado em [Janelas de calendário](docs://ref-kalenders).

O bloco *Horários de trabalho* está disponível para todo calendário.

## Passos

### Escolher uma predefinição de turno

1. Escolha *Planejamento › Calendário › Calendário* e selecione o calendário à esquerda.
2. No bloco *Horários de trabalho*, clique em uma predefinição. Ela substitui os dias úteis e os horários de trabalho do calendário.
3. Clique em *Aplicar*.

Cada predefinição faz o seguinte:

- *Turno diurno*: de segunda a sexta-feira, das 08:00 às 16:00, sem pausa. Com isso o calendário volta a ser um calendário comum, sem faixas de tempo de trabalho.
- *2 turnos*: de segunda a sexta-feira, das 06:00 às 14:00 e das 14:00 às 22:00, 16 horas ao todo.
- *3 turnos*: de segunda a sexta-feira, três turnos: das 06:00 às 14:00, das 14:00 às 22:00 e das 22:00 às 06:00 do dia seguinte, 24 horas ao todo.
- *Turno noturno*: de segunda a sexta-feira, das 22:00 às 06:00 do dia seguinte, 8 horas.
- *24/7*: todos os sete dias, das 00:00 às 24:00.
- *Administrativo 44h*: de segunda a quinta-feira, das 07:00 às 17:00, e sexta-feira, das 07:00 às 16:00, com pausa para almoço das 12:00 às 13:00; 44 horas por semana. Um dia de duração conta como 8,8 horas, assim uma tarefa de 5 dias ocupa exatamente uma semana.
- *2 turnos seg–sáb*: de segunda a sábado, das 06:00 às 14:20 e das 14:20 às 22:40, 16 horas e 40 minutos ao todo.
- *3 turnos 24h seg–dom*: todos os sete dias, três turnos: das 06:00 às 14:00, das 14:00 às 22:00 e das 22:00 às 06:00 do dia seguinte, 24 horas ao todo.

### Definir horários de trabalho por dia da semana

1. No bloco *Horários de trabalho*, clique em *Definir por dia da semana…*. Abaixo dos botões aparece uma linha por dia da semana com o tempo de trabalho daquele dia, e o calendário passa a ter faixas de tempo de trabalho por dia da semana. Se o calendário já as tiver, esta visão geral já está aberta; o botão então se chama *Ocultar horários de trabalho* e a recolhe.
2. Ajuste o horário de início e de término de cada faixa nos dois campos de hora. Digite o horário e pressione Enter, ou use as setas (15 minutos por passo). Os campos seguem o *Formato de hora* nas configurações; *13:00* e *1:00 PM* funcionam ambos.
3. Se quiser incluir uma pausa, clique em **+** (*Adicionar faixa*) para esse dia e ajuste os horários das faixas para que haja um intervalo entre elas. Uma nova faixa começa às 08:00 e termina às 16:00.
4. Uma faixa que passa da meia-noite você marca com *dia seguinte*. A faixa conta para o dia em que começa.
5. Clique na lixeira atrás de uma faixa para removê-la. Um dia sem faixas aparece como *Não útil*.
6. Para um dia de segunda a sexta-feira, clique no símbolo de cópia (*Copiar para todos os dias úteis*) para colocar as faixas desse dia de segunda a sexta-feira.
7. Acima do bloco *Horários de trabalho* está *Dia útil padrão*: o tempo de trabalho por dia que o aplicativo deriva das faixas e com o qual calcula. O número acompanha imediatamente quando você altera as faixas. Se o calendário tiver horas por dia próprias (por exemplo, vindas do Primavera P6), esse valor próprio é mantido e vai junto com a exportação, até que uma predefinição o substitua. Se esse valor próprio diferir de *Dia útil padrão*, um bloco laranja aparece logo abaixo do número, por exemplo: *O arquivo tem um dia útil próprio de 8h. Esse valor é mantido na exportação para MS Project e P6. Lá um dia conta 8h; aqui, 10h.* O bloco desaparece assim que as faixas derem a mesma soma diária, ou quando uma predefinição substituir o valor próprio. O bloco não altera o cálculo. Clique em *Aplicar*.

**Exemplo: uma tarde de sexta-feira livre.** Clique em *Definir por dia da semana…*. Remova a segunda faixa (13:00 às 16:00) de *Sex*. Sexta-feira passa a ter 5 horas, os outros dias 8. O *Dia útil padrão* continua com 8 horas.

### Salvar uma predefinição própria

1. Clique em *Salvar como predefinição…* e digite um nome no campo *Nome da predefinição*.
2. Clique em *Salvar*. A predefinição passa a aparecer entre as outras, e você pode usá-la em qualquer projeto. Com o X ao lado dela você a remove novamente.

Uma predefinição própria fica armazenada neste dispositivo, não no arquivo do projeto.

## Armadilhas e o que o aplicativo faz nesse caso

**Uma predefinição substitui tudo.** Se você escolher uma predefinição, os dias úteis e os horários de trabalho que você definiu antes desaparecem. Os feriados permanecem.

**Os botões de dia alteram as faixas.** Se você desativar um dia em *Dias úteis*, as faixas desse dia desaparecem. Ative-o novamente e ele recupera as faixas que tinha quando você abriu a caixa de diálogo (ou após a última predefinição); caso contrário, recupera as do primeiro dia útil. *Seg–sex* faz isso de segunda a sexta-feira e remove as faixas de sábado e domingo. *Contínuo (24/7)* substitui todas as faixas: todo dia recebe 00:00 às 24:00.


**Nenhum horário de trabalho utilizável.** Um calendário sem faixas obtém o seu tempo de trabalho a partir dos dias úteis, do início, do término e da pausa. Se estes não derem tempo de trabalho, por exemplo porque a pausa ocupa o dia útil inteiro, o calendário não consegue receber nenhuma tarefa. O cálculo então para com *O calendário da tarefa '{task}' não tem horários de trabalho válidos* ou *O calendário do projeto não tem horários de trabalho válidos*. Então verifique os dias úteis, o início, o término e a pausa desse calendário.

## Veja também

- [Planejar uma tarefa em horas](docs://howto-taak-in-uren-plannen): planejamento de uma tarefa em horas.
- [Janelas de calendário](docs://ref-kalenders): todos os campos das janelas de calendário.
