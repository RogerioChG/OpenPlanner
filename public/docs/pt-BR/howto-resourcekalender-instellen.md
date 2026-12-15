# Configurar um calendário de recurso

Objetivo: registrar em quais dias um recurso está disponível, para que o histograma, a superalocação e o nivelamento sejam calculados com ele.

## Quando você precisa disso

A equipe de alvenaria trabalha somente de segunda a quinta-feira. O guindaste está em outro projeto nas duas primeiras semanas de agosto. Um subempreiteiro tem quatro dias úteis fixos. Sem um calendário próprio, o aplicativo presume que o recurso trabalha nos dias do calendário do projeto.

Em um planejamento que você mesmo monta no aplicativo, um calendário de recurso não altera nenhuma data de tarefa ao **Calcular**. Ele apenas determina quando o recurso está disponível: no histograma, para a superalocação e no nivelamento. Pelo nivelamento, uma tarefa pode, portanto, ser adiada. Para uma tarefa de um arquivo .mpp, o calendário de recurso de uma atribuição pode determinar o término, como no MS Project. Se uma tarefa trabalha em um dia em que o recurso não trabalha, a capacidade nesse dia é 0 e o dia conta como sobrealocado. Se quiser que a própria tarefa seja executada em outros dias, dê a ela um calendário próprio ([Criar e atribuir um calendário](docs://howto-kalender-maken-en-toewijzen)). A diferença é explicada em [Janelas de calendário](docs://ref-kalenders).

## Passos

### Criar um novo calendário de recurso

1. Escolha *Recursos › Gerenciar › Recursos*. O painel de recursos abre. Se o recurso ainda não existir, crie-o com *Novo recurso no projeto*.
2. Localize a linha do recurso. Na coluna *Calendário*, o padrão é *Calendário do projeto*: o recurso então segue o calendário do projeto.
3. Nessa lista, escolha *+ Calendário do recurso*. A janela *Calendário do recurso* abre. Ela tem os mesmos campos do formulário de calendário: *Nome*, *Dias úteis*, os tempos de trabalho e os *Feriados*. O novo calendário começa como uma cópia do calendário padrão e se chama *Calendário do recurso*.
4. Dê ao calendário um nome que combine com o recurso, por exemplo *Crew Mon–Thu*, e defina os dias úteis: desmarque sexta-feira em *Dias úteis*. Você coloca feriados ou paradas na lista *Feriados* com *Adicionar feriado*.
5. Clique em *Aplicar*. O calendário agora está na biblioteca de recursos e vinculado ao recurso, em uma única etapa que você desfaz com *Desfazer*. Com *Cancelar* nada é criado.

### Escolher ou ajustar um calendário existente

Na coluna *Calendário*, escolha um calendário da lista. *Calendário do projeto* remove novamente o calendário próprio. Se quiser ajustar o calendário escolhido, clique no lápis ao lado da lista (*Editar…*). A janela *Calendário do recurso* abre com o calendário atual.

### Verificar o resultado

1. Se a barra de status mostrar *Desatualizado — recalcule (F5)*, pressione **Calcular** (F5).
2. Escolha *Recursos › Histograma › Histograma* e clique no recurso na lista à esquerda do histograma. Os dias em que o recurso não trabalha, mas está planejado, aparecem em vermelho. Se você passar o mouse sobre um deles, a barra mostra, por exemplo, *Não trabalha neste dia segundo o calendário "Crew Mon–Thu"*.
3. Em *Recursos › Superalocação* está o número de recursos sobrealocados, e a barra de status mostra, por exemplo, *1 recurso(s) superalocado(s)*.

## Armadilhas e o que o aplicativo faz nesses casos

**Só contam os dias, não as horas.** Um calendário de recurso determina em quais dias o recurso trabalha. Quantas unidades estão disponíveis nesse dia resultam de *Unidades máx* do recurso, não do tempo de trabalho do calendário.

**O nivelamento nem sempre resolve isso.** Se não houver um período em que todos os dias da tarefa caiam em dias úteis do recurso, deslocar não ajuda. Escolha *Recursos › Nivelamento › Nivelar…* e clique em *Calcular*. A tarefa fica então em *Conflitos restantes*, com o motivo *O recurso não trabalha em todos os dias de que esta tarefa precisa — deslocar não resolve isso.* Depois, atribua a tarefa a outro recurso ou dê a ela um calendário próprio.

**Um calendário compartilhado.** A lista mostra todos os calendários do projeto, portanto também o calendário do projeto e os calendários das tarefas. Se você ajustar um desses calendários com o lápis, o planejamento das tarefas que o usam também muda, e a barra de status mostra *Desatualizado — recalcule (F5)*. Prefira criar um calendário próprio para o recurso.

**A superalocação nem sempre vem do calendário.** Um recurso que trabalha todos os dias também pode ficar sobrealocado: a dica só menciona o calendário se o dia não for um dia útil do recurso.

## Veja também

- [Criar e atribuir um calendário](docs://howto-kalender-maken-en-toewijzen): os campos do formulário de calendário.
- [Gerar feriados e as férias da construção](docs://howto-feestdagen-genereren): colocar feriados e paradas no calendário.
- [Janelas de calendário](docs://ref-kalenders): todos os campos das janelas de calendário.
