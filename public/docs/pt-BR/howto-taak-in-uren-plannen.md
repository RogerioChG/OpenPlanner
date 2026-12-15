# Planejar uma tarefa em horas

Objetivo: planejar tarefas em horário de trabalho junto com tarefas em dias.

## Quando você precisa disso

Um guindaste é alugado por hora, uma concretagem leva seis horas e uma equipe noturna trabalha fora do turno diurno. A duração em horas está sempre disponível. O calendário determina quando essas horas cabem.

## Passos

### Informar a duração

1. Selecione a tarefa e abra *Propriedades › Tempo › Duração*.
2. Digite, por exemplo, `12h` ou `1h 30m` e pressione Enter. `u` também é aceito para horas.
3. Pressione **Calcular** (F5).
4. Escolha *Exibição › Escala de tempo › Hora* para ver as horas no cabeçalho da linha do tempo.

Na escala *Dia*, uma barra se move em dias inteiros. Com zoom de hora, ela se move por hora; com [Mostrar quartos de hora com zoom muito aproximado](settings://quarterHourZoom) ativado e zoom suficiente, por quartos de hora.

### Mostrar o seletor de unidade

1. Abra *Configurações do aplicativo* e escolha o grupo *Planejamento* à esquerda.
2. Ative [Permitir planejamento misto dia/hora](settings://mixedDayHour).

Isso mostra o seletor *Unidade de duração*. Sem o seletor, você ainda pode digitar uma duração com unidade.

### Definir horas como padrão para novas tarefas

1. Abra *Configurações do projeto*.
2. Escolha *Unidade em horas* em *Unidade padrão para novas tarefas* e clique em *Aplicar*.

As novas tarefas recebem a unidade escolhida. A mesma escolha está disponível ao criar um projeto, junto com a predefinição de turno. Nos perfis P6 e MSP, a escolha fica fixa em *Unidade em horas*. O texto abaixo da lista informa isso.

## Armadilhas e o que o aplicativo faz

**Duração derivada.** Não é possível digitar a duração de uma tarefa de resumo, de uma hammock ou de um marco com duração zero.

**Trabalho fixo.** Uma tarefa com o tipo de tarefa *Trabalho fixo* sempre usa a unidade em horas. Se você definir uma tarefa de 3 d como *Trabalho fixo*, ela passa a 24 h: 3 × o tempo de trabalho por dia. Por isso o término pode mudar, como em uma alteração de duração. Na tabela, não é possível voltar essa tarefa para dias.

**Uma tarefa em dias após uma tarefa horária.** Uma sucessora com relação término-início começa no momento em que a predecessora termina, mesmo no meio de um dia. No calendário padrão (07:00 às 16:00): se uma tarefa horária termina na terça-feira às 11:00, uma tarefa em dias de 2 dias também começa na terça-feira às 11:00 e termina na quinta-feira às 11:00. Uma tarefa em dias que termina em um dia inteiro termina no término do tempo de trabalho, por exemplo, terça-feira às 16:00. Uma tarefa horária depois dela começa no próximo momento de trabalho: quarta-feira às 07:00.

**Exibição da duração no OPS.** A configuração [Exibição da duração](settings://durationDisplay) (grupo *Formatos*) está desativada: cada tarefa mostra a sua própria unidade. Nos perfis P6 e MSP, a escolha continua disponível.

## Veja também

- [Caixa de diálogo de tarefa e painel de propriedades](docs://ref-taak-eigenschappen): os campos *Duração* e *Unidade de duração*.
- [Definir horários de trabalho](docs://howto-werktijden-instellen): o calendário.
- [Configurações do aplicativo](docs://ref-instellingen): exibição e zoom de quartos de hora.
