# Atribuir recursos com uma curva

Objetivo: colocar um recurso em uma tarefa, com unidades por dia e uma curva que decide como essas unidades são distribuídas pelos dias da tarefa.

## Quando você precisa disso

Assim que quiser ver quem trabalha onde e quando: o pedreiro na folha externa da parede de cavidade, o guindaste nas lajes alveolares de piso. Sem uma atribuição não há carga e, portanto, não há histograma nem sobrealocação.

Dois termos. As **unidades** (no painel, a coluna *Unidades*; na janela *Atribuir*, o campo *Unid./dia*) indicam quanto do recurso trabalha na tarefa por dia útil: 1 é um pedreiro, 2 são dois deles, 0,5 é meio dia. A **curva** decide como o total, unidades vezes duração, é distribuído pelos dias úteis da tarefa. O trabalho raramente é uniforme: em uma parede o início é tranquilo, o meio é movimentado e o fim volta a ser tranquilo.

A folha externa da parede de cavidade leva 6 dias úteis. Com um pedreiro e a curva *Uniforme*, são 1 unidade em cada um dos 6 dias, 6 no total. Com a curva *Em sino*, continuam sendo 6 unidades no total, mas a distribuição fica 0, 1, 2, 2, 1 e 0.

## Passos

Você pode atribuir um recurso de duas maneiras. O recurso já precisa existir (veja [Gerenciar recursos](docs://howto-resources-beheren)).

### Pela faixa de opções

1. Selecione uma tarefa na tabela de tarefas. Ela precisa ser uma tarefa comum, não uma fase. Em um marco, a janela mostra apenas recursos de custo.
2. Escolha *Recursos › Atribuição › Atribuir ▾*.
3. Na janela, preencha *Unid./dia* (padrão 1) e escolha a *Curva* (padrão *Uniforme*). Eles valem para o recurso que você escolher agora.
4. Clique no recurso. A janela se fecha e a atribuição está lá.

Para um segundo recurso, você abre a janela de novo. Os recursos que já estão na tarefa não aparecem na lista.

### Pelo painel de propriedades

1. Selecione a tarefa. O painel *Propriedades* fica à direita; se você não o vir, ative-o com *Exibição › Painéis › Propriedades*.
2. No bloco *Atribuições*, bem no final, escolha o recurso em *Atribuir recurso*. A atribuição começa com 1 unidade e a curva *Uniforme*.
3. Para cada atribuição, altere as *Unidades*. Clique no nome do recurso para mostrar a *Curva* e escolha outra curva ali.

É assim também que você altera uma atribuição existente. Com a lixeira (*Remover*) no final da linha, você retira a atribuição da tarefa. O recurso em si permanece. Com *Mover para…* (exibido após um clique no nome) você move a atribuição para outra tarefa.

### As curvas

- *Uniforme*: igual todos os dias. É a opção padrão e combina com trabalho igualmente pesado todos os dias.
- *Concentrado no início*: o início é mais pesado que o fim. Combina com trabalho que começa com muito esforço, como a marcação.
- *Concentrado no fim*: o fim é mais pesado que o início. Combina com trabalho que fica mais movimentado à medida que se aproxima da conclusão.
- *Em sino*: um pico no meio, com início e fim tranquilos. Combina com uma parede que começa devagar, está a todo vapor no meio e perde ritmo no final.
- *Pico inicial*: um pico antes do meio. Combina com trabalho que atinge o ritmo rapidamente.
- *Pico tardio*: um pico depois do meio. Combina com trabalho cujo período movimentado só chega mais tarde.
- *Pico duplo*: dois picos. Combina com trabalho que tem dois momentos movimentados.
- *Tartaruga*: início e fim tranquilos com um pico largo no meio. Combina com trabalho longo que vai ganhando ritmo e desacelerando gradualmente.

A curva altera apenas a distribuição. A duração, as datas e o total permanecem os mesmos. Você não precisa recalcular depois. O histograma se ajusta imediatamente. Escolha *Recursos › Histograma › Histograma* para vê-lo. Se você selecionar uma tarefa, o histograma mostra apenas a carga dessa tarefa.

## Armadilhas e o que o aplicativo faz então

**Uma curva pode empurrar o pico acima das suas unidades.** Com um número inteiro de unidades, o aplicativo arredonda o valor por dia para unidades inteiras, e o total permanece o mesmo. Um pedreiro com 1 unidade na folha externa da parede de cavidade e a curva *Em sino* gera 0, 1, 2, 2, 1, 0. Nos dois dias do meio, isso dá 2 unidades contra *Unidades máx* de 1. O histograma mostra esses dias em vermelho e o recurso é contado como sobrealocado. Escolha outra curva ou distribua você mesmo as horas (veja [Ajustar a distribuição de horas](docs://howto-urenverdeling-aanpassen)). Com unidades como 0,5, o aplicativo arredonda para centésimos. Em uma tarefa curta com unidades inteiras, a forma da curva fica, portanto, grosseira: em 10 dias, *Tartaruga* com 1 unidade gera a distribuição 0, 1, 1, 2, 2, 1, 1, 1, 1, 0, exatamente igual à de *Pico inicial*.

**Sem fase, e apenas custo em um marco.** Para uma fase, o botão *Atribuir* fica desativado, e *Propriedades* diz *Não é possível fazer atribuições em tarefas de resumo.* Em um marco você só pode atribuir um recurso de custo; veja [Atribuir um valor fixo](docs://howto-vast-bedrag-toekennen).

**Um recurso só uma vez por tarefa.** Se o recurso já está na tarefa, ele não aparece mais na lista. Se todos os recursos já estão na tarefa, o aplicativo diz *Todos os recursos já estão atribuídos.* Se ainda não há nenhum recurso, ele diz *Crie os recursos primeiro (aba Recursos).*

**As unidades precisam ser maiores que 0.** O aplicativo não aceita um valor de 0 ou menor.

**Material.** Para um recurso de material, as unidades são a quantidade por dia, na unidade do recurso, por exemplo m³. O material não conta para a duração da tarefa.

**Um tipo de tarefa pode ajustar a duração.** Se a tarefa estiver em *Trabalho fixo* ou *Unidades fixas*, um segundo recurso altera a duração da tarefa. O planejamento então fica desatualizado; pressione **Calcular** (F5). Veja [Escolher um tipo de tarefa](docs://howto-werkregel-kiezen).

**Uma distribuição própria.** Se a atribuição já tiver uma distribuição de horas própria, a curva fica desativada e mostra *Contorno*. Libere antes essa distribuição por meio de *Distribuição de horas…*.

**Desfazer.** Você pode desfazer a criação, a alteração ou a remoção de uma atribuição com *Desfazer* (Ctrl+Z).

## Veja também

- [Ajustar a distribuição de horas](docs://howto-urenverdeling-aanpassen): definir você mesmo as horas por dia.
- [Resolver a sobrealocação](docs://howto-overbezetting-oplossen): o que fazer quando um recurso tem trabalho demais em um dia.
- [Escolher um tipo de tarefa](docs://howto-werkregel-kiezen): o que acontece com a duração quando você altera as unidades.
- [Painel de recursos](docs://ref-resourcepaneel): todos os campos e botões do painel de recursos.
- [De Vaart Apartment Complex](examples://showcase-appartementencomplex.ifc): todos os cinco tipos de recurso, seis das oito curvas e um guindaste de torre com um degrau de capacidade a partir de 30 de agosto de 2027.
