# Ajustar a distribuição de horas

Objetivo: para uma atribuição, decida você mesmo quanto o recurso trabalha em cada dia útil da tarefa, em vez de usar uma curva padrão.

## Quando você precisa disso

Uma curva como *Em sino* é uma forma fixa. Às vezes você sabe fazer melhor. O pedreiro começa na folha externa da parede de cavidade com meia força, porque o andaime ainda está sendo montado, e depois trabalha em tempo integral. Ou você quer manter um pico logo abaixo da capacidade. Então você ajusta a **distribuição de horas**.

Você trabalha com **fases**: dias úteis consecutivos em que o recurso trabalha com as mesmas unidades. A distribuição altera apenas as horas por dia desta única atribuição. As datas da tarefa não mudam.

## Passos

O exemplo é a folha externa da parede de cavidade: 6 dias úteis, um pedreiro, 48 horas.

1. Selecione a tarefa. O painel *Propriedades* fica à direita; se você não o vir, ative-o com *Exibição › Painéis › Propriedades*.
2. No bloco *Atribuições*, clique no nome do pedreiro. *Curva* e o botão *Distribuição de horas…* aparecem abaixo dele. Clique em *Distribuição de horas…*. Abre-se a janela *Distribuição de horas por fases*. Você parte do que o aplicativo lança atualmente: para essa folha externa da parede de cavidade, uma fase de 6 dias com unidades de 1.
3. Se necessário, escolha um ponto de partida em *Aplicar forma:*. Com *Em sino*, o aplicativo cria cinco fases: 0.18 unidades no primeiro e no último dia, 0.84 no segundo e no quinto dia e 1.98 nos dois dias do meio. O total continua 48 horas.

### Ajustar as fases

Você pode trabalhar na tabela ou na tira acima dela.

- Digite outro *Esforço (unid./dia)* em uma fase. As colunas *Horas/dia* e *Horas* são calculadas junto.
- Altere o número de *Dias* de uma fase. A última fase sempre vai até o fim da tarefa e recebe os dias que restam.
- Escolha *Dividir* para dividir uma fase em duas, por exemplo 6 dias em 3 e 3. Escolha *Mesclar* para unir uma fase à seguinte.
- Na tira, você arrasta uma borda para alongar ou encurtar uma fase, arrasta a borda superior para definir o esforço e dá duplo clique em um dia para dividir uma fase.

### Aplicar

Escolha *Aplicar*. Com *Cancelar*, a janela fecha sem alteração.

Um exemplo. Você escolhe *Dividir*, define os *Dias* da primeira fase como 2 e o esforço dessa fase como 0.5. A segunda fase passa a durar 4 dias com esforço 1. O total é 2 × 0.5 × 8 + 4 × 1 × 8 = 40 horas.

Depois de *Aplicar*, a curva da atribuição é definida como *Contorno*, desativada. As *Unidades* permanecem como estavam. Um ícone de barra aparece agora ao lado do nome, também quando a atribuição está recolhida. O histograma e a sobrealocação seguem a nova distribuição imediatamente. Não é preciso recalcular, porque nenhuma data muda.

### Liberar a distribuição

Se a atribuição tiver uma distribuição própria, a janela também tem *Liberar distribuição*. Isso remove a sua distribuição própria e o aplicativo volta às *Unidades* e à curva. Escolha também esta opção se quiser alterar a curva, porque a lista *Curva* fica desativada enquanto houver uma distribuição própria.

## Armadilhas e o que o aplicativo faz nesse caso

**O total muda junto.** Você não divide as horas, você as decide. Se definir uma fase como 0.5 em vez de 0.18, o total fica maior. O total em horas está na parte inferior da janela, então confira antes de clicar em *Aplicar*.

**O que as unidades fazem depois depende do tipo de tarefa.** Com *Duração e unidades fixas*, outras *Unidades* não alteram a distribuição. Com *Duração e trabalho fixos*, o aplicativo escala as horas por dia junto com as novas unidades: com unidades de 2 em vez de 1, cada dia dobra e o total também (de 32 para 64 horas), e a duração permanece a mesma. Com *Trabalho fixo*, as unidades alteram a duração da tarefa: a distribuição é então comprimida ou esticada para a nova duração, com o mesmo total. Com *Unidades fixas*, as unidades também alteram a duração; confira depois o total na parte inferior da janela.

**Se você alterar a duração da tarefa, a distribuição se estica junto.** A forma permanece a mesma. Com *Duração e unidades fixas* e com *Unidades fixas*, o total cresce na proporção da duração: se a duração de uma tarefa com distribuição própria dobrar de 4 para 8 dias de trabalho, o total também dobra, de 32 para 64 horas. Com *Duração e trabalho fixos* e com *Trabalho fixo*, o total permanece o mesmo (32 horas continuam 32 horas) e as unidades diminuem.

**O trabalho segue a distribuição.** *Trabalho (h)* passa a ser a soma das suas fases, também em *Trabalho fixo*. A duração da tarefa não muda por causa disso.

**Unidades inválidas.** Um esforço vazio ou negativo recebe uma borda vermelha, e *Aplicar* fica então desativado. Uma fase com esforço 0 é permitida. Essa fase permanece dentro da duração da tarefa.

**Tudo se aplica a esta atribuição.** O próprio aplicativo informa isso: *A distribuição altera apenas as horas por dia desta atribuição; as datas e as divisões da tarefa permanecem como estão.* Outros recursos na mesma tarefa mantêm a própria distribuição.

**Parte de um dia útil conta proporcionalmente.** Se a tarefa começar no meio de um dia útil, por exemplo na quarta-feira às 11:00 em um dia útil das 07:00 às 16:00 com uma pausa de uma hora, ela trabalha 4 das 8 horas desse dia. Esse dia conta pela metade: com esforço 1, o aplicativo lança 4 horas, como no histograma. Uma fase mantém seu esforço; a coluna *Horas* conta a parte do dia. Uma breve explicação aparece então abaixo da tira.

**O nivelamento segue a distribuição.** O nivelamento conta as mesmas horas por dia que o histograma.

**Desfazer.** *Aplicar* e *Liberar distribuição* valem, cada um, como um passo para *Desfazer* (Ctrl+Z).

## Veja também

- [Atribuir recursos com uma curva](docs://howto-resource-toewijzen): colocar um recurso em uma tarefa e escolher uma curva.
- [Resolver a sobrealocação](docs://howto-overbezetting-oplossen): o que fazer quando um recurso tem trabalho demais em um dia.
