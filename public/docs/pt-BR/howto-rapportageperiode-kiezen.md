# Escolhendo o período do relatório

Objetivo: decidir qual trecho de tempo um relatório abrange, por exemplo as próximas quatro semanas ou o mês de junho.

## Quando você precisa disto

A reunião semanal quer saber o que acontece nas próximas quatro semanas. O relatório mensal abrange junho. Sem um período, você obtém o planejamento inteiro no papel. Por isso, quatro relatórios trabalham com *Período do relatório:*: *Previsão (look-ahead)*, *Relatório de progresso*, *Carga de recursos* e *Atribuições de recursos*. O *Gráfico de Gantt*, também com o layout *Diagrama de recursos*, tem a caixa de seleção *Período personalizado*. Os outros relatórios não têm período.

O período não está ligado a um mês do calendário, mas a um **dia de referência**: a data de status do seu projeto (o dia em que você mede o progresso, veja [Atualizando o progresso](docs://howto-voortgang-bijwerken)), ou hoje, se o projeto não tiver data de status. *Próximas 4 semanas* conta a partir desse dia. Se você mudar a data de status, a janela se move junto.

## Passos

### 1. Defina a data de status

Se você trabalhar com uma escolha relativa, como *Próximas 4 semanas* ou *Mês passado*, defina primeiro a data de status. Escolha *Planejamento › Linhas de base e progresso* e preencha o campo *Data de status*. Com o X ao lado (*Limpar data de status*) você remove a data novamente. Se trabalhar com um período fixo (passo 4), você não precisa disto.

### 2. Escolha um relatório com período

Abra a aba *Relatório* e escolha um dos quatro relatórios de tabela com período em *Tipo de relatório*. A lista *Período do relatório:* fica em *Opções do relatório*. Para o *Gráfico de Gantt*, a caixa de seleção *Período personalizado* fica na etapa *Tarefas e agrupamento*, abaixo da escolha das linhas (veja o passo 4). Esse período vale para todas as opções ali: *Todas as tarefas*, *Como no modo de exibição* e todos os layouts, também o *Diagrama de recursos*.

Cada relatório lembra o seu próprio período. Estes são os valores iniciais:

- *Previsão (look-ahead)*: *Próximo mês*.
- *Relatório de progresso*: *Mês passado*.
- *Carga de recursos* e *Atribuições de recursos*: *Duração do projeto*.
- *Gráfico de Gantt*: *Período personalizado* está desligado, por isso toda a duração do projeto.

### 3. Escolha um período na lista

A lista tem *Próxima semana*, *Próximas 2 semanas*, *Próximas 4 semanas*, *Próximas 6 semanas*, *Próximas 8 semanas*, *Próximas 12 semanas*, *Próximo mês*, as mesmas sete com *Últimas*, como *Últimas 2 semanas*, além de *Duração do projeto* e *Personalizado*. Abaixo da lista estão *A partir de* e *Até*, com as datas que a escolha produz. Aqui você só pode lê-las.

Os dois dias contam. Se a data de status for quinta-feira, 20 de maio, *Próxima semana* vai de 20 a 26 de maio, inclusive, e *Próximas 4 semanas* de 20 de maio a 16 de junho, inclusive (28 dias). *Próximo mês* vai até um dia antes da mesma data no mês seguinte, aqui até 19 de junho, inclusive. *Últimas 2 semanas* vai de 7 a 20 de maio, inclusive.

*Duração do projeto* vai do primeiro início ao último término do planejamento.

### 4. Ou escolha Personalizado

Com *Personalizado*, *A partir de* e *Até* viram dois campos de data. Eles começam com as datas da escolha anterior. Preencha as duas, por exemplo 1 e 14 de junho. Se a entrada não estiver correta, o relatório permanece no último período válido e mostra em vermelho:

- *A data de término é anterior à data de início.* se *Até* for anterior a *A partir de*.
- *Preencha as duas datas.* se um dos dois estiver vazio.

Para o *Gráfico de Gantt*, marque *Período personalizado*. *A partir de* e *Até* começam então com o primeiro início e o último término do planejamento; preencha suas próprias datas. Se desmarcar a caixa, todo o projeto volta a sair por inteiro no papel.

### 5. Leia o período no relatório

Para a *Previsão (look-ahead)*, *Carga de recursos* e *Atribuições de recursos*, o período fica sob o título, por exemplo *Período: 20-05-2027 – 19-06-2027*. Se você escolher *Duração do projeto*, *Duração do projeto* é acrescentada após as datas. O *Relatório de progresso* mostra o período no resumo, em *Período*. O *Gráfico de Gantt* faz o seu eixo de tempo correr exatamente sobre o período e indica o período na etapa *Tarefas e agrupamento*, fechada.

### O que o período faz em cada relatório

O período não funciona da mesma forma em todos os relatórios.

- **Previsão (look-ahead)** inclui as atividades não concluídas que tocam o período, também se abrangerem o período inteiro. Atividades atrasadas, de antes do dia de referência, também são incluídas, desde que o término do período não seja anterior ao dia de referência. Um período personalizado inteiramente no passado é uma visão retrospectiva: mostra apenas o que estava em andamento naquela época e ainda não foi concluído, sem as pendências de hoje.
- **Relatório de progresso** usa o período para *Concluídas no período anterior*. A seção *Começam no próximo período* olha para a frente a partir da data de status, até a data em *Previsão até* no resumo. Se você escolher um período *Últimas*, o relatório olha para a frente tanto quanto olha para trás: com *Últimas 2 semanas* e data de status 20 de maio, ele mostra *Previsão até* 3 de junho. Um período personalizado ou *Duração do projeto* inteiramente no passado não é espelhado.
- **Carga de recursos** mostra, por completo, cada semana ou mês que toca o período. Se o seu período for de quarta-feira a quarta-feira, você vê, portanto, semanas inteiras, então uma linha sempre mostra o mesmo número que o histograma.
- **Atribuições de recursos** mostra as atribuições das atividades que tocam o período. Com *Duração do projeto* não há filtro por data.
- **Gráfico de Gantt** mostra apenas as tarefas que tocam o período; uma barra que ultrapassa o período é cortada na borda, e o mesmo acontece com uma linha de relação. Uma fase permanece enquanto uma das suas tarefas cair no período. Abaixo das datas, o relatório indica quantas tarefas ficam fora do período; se você desmarcar *Período personalizado*, todo o planejamento volta a sair por inteiro no papel. Com o *Diagrama de recursos*, *Fora do período:* no resumo conta quantas tarefas foram deixadas de fora.

## Armadilhas e o que o aplicativo faz

**Não há data de status.** Então o aplicativo usa a data de hoje. Para os quatro relatórios de tabela com período (*Previsão (look-ahead)*, *Relatório de progresso*, *Carga de recursos* e *Atribuições de recursos*), ele mostra no topo, com um período relativo, *Nenhuma data de status definida — o relatório usa a data de hoje (29-09-2026).*, com a sua data de hoje. Por isso, observe *A partir de* e *Até*: eles ficam então em torno de hoje, não em torno do seu planejamento.

**O período fica fora do seu planejamento.** Então o relatório fica vazio. O Gráfico de Gantt indica isso com *Nenhuma tarefa no período personalizado — escolha outras datas ou desative Período personalizado.* Nos outros relatórios você vê zero atividades ou nenhuma linha.

**As datas seguem a sua notação.** *A partir de* e *Até* seguem o formato de data das suas configurações, também nos campos de data de *Personalizado*. Você digita a data ou clica nela no calendário, assim como na data de status (veja [Inserindo uma data](docs://howto-datum-invoeren)).

**O período acompanha a data.** Uma escolha relativa, como *Próximo mês*, é determinada de novo a cada vez: se a data de status mudar, ou sem data de status e um dia depois, o período se desloca imediatamente. Se quiser um período fixo, escolha *Personalizado*.

**A escolha vale para todos os seus projetos.** Um período personalizado também vale para todos os seus projetos neste dispositivo, não apenas para o projeto aberto.

## Veja também

- [Criando e imprimindo um relatório](docs://howto-rapport-maken-en-afdrukken): o caminho completo, do tipo de relatório até o PDF.
- [Atualizando o progresso](docs://howto-voortgang-bijwerken): o que é a data de status e por que o aplicativo calcula com ela.
- [Resolvendo a sobrealocação](docs://howto-overbezetting-oplossen): o que fazer com as semanas sobrealocadas da Carga de recursos.
- [Tipos de relatório](docs://ref-rapporttypes): todos os tipos de relatório e as suas opções.
