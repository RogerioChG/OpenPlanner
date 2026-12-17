# Dividir uma tarefa

Objetivo: interromper uma tarefa, para que o trabalho pare e seja retomado depois, sem transformá-la em duas tarefas.

## Quando você precisa disto

A colocação da armadura leva oito dias úteis, mas depois de quatro dias o guindaste precisa ir para outra obra, e o trabalho é retomado dois dias depois. Criar duas tarefas separadas significa manter as relações e as atribuições em dobro. Com uma **interrupção**, continua sendo uma tarefa só, com uma barra que tem um intervalo. O aplicativo também chama a interrupção de *pausa*.

O trabalho continua com a mesma duração, mas a tarefa passa a ter mais duração no calendário. Exemplo: uma tarefa de 8 dias úteis que começa na terça-feira, 29 de setembro de 2026, termina na quinta-feira, 8 de outubro. Se você colocar uma interrupção de 2 dias úteis após 4 dias úteis, ela termina na segunda-feira, 12 de outubro. A duração continua de 8 dias úteis; só o término se desloca dois dias úteis.

## Passos

### Dividir no Gantt

1. Escolha *Página Inicial › Tarefas › Dividir tarefa* (ou *Planejamento › Relações › Dividir tarefa*). Acima do gráfico aparece o aviso *Clique em uma barra no dia em que a interrupção começa e arraste para a direita para definir a duração. Esc para sair.* O botão também está na aba *Tabela* (*Tabela › Tarefas › Dividir tarefa*), mas fica desativado ali.
2. Mova o mouse sobre a barra. Uma linha tracejada e um rótulo com a data mostram onde a interrupção começaria. Pressione o botão do mouse sobre a barra, no dia em que a interrupção começa.
3. Arraste para a direita. O rótulo mostra a duração, por exemplo *2 dias úteis de pausa*: a distância em dias úteis até o dia sob o mouse. Solte.

Se você apenas clicar, sem arrastar, a pausa passa a ser de um dia útil. Arrastar de volta para a esquerda torna a pausa mais curta novamente, até um mínimo de um dia útil. Para uma tarefa horária, funciona em horas.

O modo continua ativo, assim você pode dividir mais tarefas. Você sai com Esc ou com o botão *Sair* do aviso. Se pressionar Esc durante o arrasto, o aplicativo desfaz a pausa e o modo é encerrado. Cada gesto é um passo para *Desfazer*.

Depois de uma divisão, o planejamento fica desatualizado. Pressione **Calcular** (F5) para obter as datas finais.

### Arrastar uma interrupção existente no Gantt

Isso funciona sem o modo de divisão, diretamente em uma barra que tem uma interrupção.

- Arraste o trecho **depois** da pausa para a direita ou para a esquerda. A pausa fica mais longa ou mais curta, com o rótulo *3 dias úteis de pausa*. Se arrastar de volta até a pausa ser 0, o rótulo mostra *Mesclar* e os dois trechos voltam a ser um só.
- Arraste a borda direita do trecho **antes** da pausa. Esse trecho fica mais longo ou mais curto, com o rótulo *Trecho: 5 dias úteis*. A duração da tarefa muda junto.
- Se você arrastar o primeiro trecho, move a tarefa inteira, como em qualquer barra.

### Dividir e ajustar no painel de propriedades

Selecione a tarefa. No painel *Propriedades*, o bloco *Interrupções* fica abaixo de *Dependências* e acima de *Atribuições*. Role até ele, se necessário.

- *Adicionar interrupção* coloca uma pausa de um dia útil no meio do trecho mais longo.
- Cada pausa tem duas caixas: *após* (quantos dias úteis de trabalho vêm antes da pausa) e *pausa* (a duração da pausa). Ao lado delas estão as datas do trecho depois da pausa. Para uma tarefa horária, elas mostram horas.
- Se você definir *pausa* como 0, a interrupção desaparece. A pequena lixeira (*Remover a interrupção*) faz o mesmo.

Tenha cuidado com *após*: essa caixa alonga ou encurta o trecho de trabalho antes da pausa e, com ele, a duração da tarefa inteira. Com *pausa*, só o término muda.

### Remover uma interrupção

Clique com o botão direito na interrupção no Gantt, ou no trecho depois dela, e escolha *Remover a interrupção*. *Remover todas as interrupções* está no menu do botão direito de toda barra que tem uma interrupção. Ou use o bloco *Interrupções* no painel *Propriedades*, como acima.

### Com um cliente MCP

Um cliente MCP conectado define interrupções com a ferramenta `planner_set_task_splits`, na mesma forma do painel: após quantos dias úteis (ou horas de trabalho) de trabalho, e quantos dias úteis (ou horas de trabalho) de pausa. A ferramenta sempre entrega a lista inteira; uma lista vazia remove todas as interrupções. Para lê-las de volta, use `planner_get_task`. As mesmas regras valem abaixo: uma tarefa que você não pode dividir também não pode ser dividida pelo cliente MCP. Ao contrário de uma divisão feita por você, o aplicativo recalcula o planejamento depois, sozinho. Como conectar um cliente MCP está em [Conectando um cliente MCP](docs://howto-ai-assistent-koppelen).

## Armadilhas e o que o aplicativo faz

**Nem toda tarefa pode ser dividida.** Você não pode dividir um marco, uma tarefa de resumo, uma tarefa com *Hammock (duração derivada)* ativado (veja [Criar um hammock](docs://howto-hammock)), uma tarefa com tipo de duração *Tempo decorrido*, uma tarefa *Agendada manualmente* ou uma tarefa mais curta que dois dias úteis. No modo de divisão, o mouse mostra um cursor de proibido e nada acontece. Para essa tarefa, o bloco *Interrupções* também não aparece em *Propriedades*.

**Na aba Tabela, o botão não funciona.** *Dividir tarefa* fica desativado ali, com a dica *Disponível apenas quando o gráfico de Gantt está visível*. O gesto precisa de uma barra. O modo de divisão e o modo de vincular se desligam mutuamente.

**Um clique sem efeito.** Uma interrupção não pode começar no primeiro dia da tarefa nem dentro de uma pausa existente. Cada trecho de trabalho também deve continuar com pelo menos um dia útil. Se você clicar em um desses lugares, nada acontece, sem mensagem.

**Uma tarefa com progresso.** Se a tarefa tem progresso, uma interrupção só pode começar depois do trabalho já concluído. Com 50% de 8 dias úteis, o mais cedo é o quinto dia útil. Um clique na parte já feita não faz nada, e uma tarefa 100% concluída não pode mais ser dividida. No painel, *Adicionar interrupção* fica então desativado: isso também vale se o meio do trecho mais longo cair em trabalho já feito, por exemplo com 75% de 8 dias úteis. Uma pausa na parte ainda por fazer permanece no trabalho restante: ela começa na data de status e se estende pela pausa.

**O nivelamento também cria interrupções.** Elas aparecem no bloco *Interrupções* com o rótulo *nivelamento*. *Recursos › Nivelamento › Limpar nivelamento* as remove de novo. Se você editar as interrupções dessa tarefa por conta própria, todas as suas pausas de nivelamento passam a ser suas, e *Limpar nivelamento* não as remove mais.

**As interrupções não vão para o MS Project nem para o Primavera.** Se você exportar para *MS Project XML* ou *Primavera P6 XML*, esse programa conhece uma interrupção apenas como distribuição do trabalho de uma atribuição. Sem essa distribuição, a tarefa chega sem interrupção, e o aplicativo informa quantas tarefas são: *1 tarefa com interrupções foi exportada sem elas: o MS Project/P6 só reconhece interrupções como distribuição do trabalho.* No arquivo de projeto (.opn), elas são mantidas.

**Um arquivo com interrupções que o aplicativo não consegue editar.** Interrupções de um arquivo de origem que não cabem na forma do aplicativo mostram, no painel, a mensagem *Estas interrupções vêm do arquivo de origem em um formato que não pode ser editado aqui*, com apenas *Remover todas as interrupções*.

## Veja também

- [Adicionar relações](docs://howto-relaties-leggen): outro modo no Gantt, que você usa arrastando uma barra.
- [Diálogo da tarefa e painel de propriedades](docs://ref-taak-eigenschappen): a seção Interrupções no painel de propriedades.
