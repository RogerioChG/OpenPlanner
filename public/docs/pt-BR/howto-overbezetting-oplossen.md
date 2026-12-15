# Resolvendo sobrealocações

Objetivo: ver onde um recurso tem trabalho demais em um dia e resolver isso, geralmente com o nivelamento de tarefas.

## Quando você precisa disso

No papel, seu planejamento funciona, mas o pedreiro está em duas paredes que correm nos mesmos dias. O aplicativo chama isso de **superalocação**. Um recurso está sobrealocado em um dia útil se o planejamento exigir dele naquele dia mais do que a sua capacidade (*Unidades máx*), ou se ele não trabalha naquele dia segundo o seu calendário.

Primeiro você consulta a sobrealocação. Depois escolhe uma solução. **Nivelamento** é a solução que o aplicativo calcula para você: ele faz as tarefas começarem mais tarde até que o recurso dê conta. É só isso: ele não encurta uma tarefa nem altera unidades ou relações.

## Passos

### 1. Encontrar a sobrealocação

1. Olhe na faixa de opções em *Recursos › Superalocação*. Ela mostra *Nenhuma* ou, em vermelho, o número de recursos sobrealocados, por exemplo *1 recurso*. Depois de um cálculo, a barra de status também mostra *⚠ 1 recurso(s) superalocado(s)*.
2. Clique nessa mensagem na barra de status. O painel *Avisos* abre à direita, com uma linha para cada recurso, por exemplo *Bricklayer* com *Superalocado durante 5 dia(s) (29-06-2027 – 05-07-2027)*.
3. Clique nessa linha. O aplicativo liga o histograma, escolhe o recurso e seleciona todas as tarefas em que o recurso está.
4. Olhe o histograma abaixo do Gantt. Barras vermelhas são dias sobrealocados. Se você passar o mouse sobre um dia, vê quais tarefas contribuem, por exemplo *2 tarefas contribuem em 2027-06-30*, com os nomes abaixo.

Você também pode ligar o histograma sozinho em *Recursos › Histograma › Histograma*. Escolha um recurso na lista à esquerda, ou percorra os recursos com *Anterior* e *Próximo*. Um ponto vermelho na lista significa que esse recurso está sobrealocado. A linha *Todos os recursos* soma os recursos, sem material.

Se uma tarefa estiver selecionada, o histograma mostra só a carga dessa tarefa e só os recursos nela. Pressione Esc para limpar a seleção e ver o projeto inteiro de novo.

### 2. Escolher uma solução

- **Mais capacidade.** Se realmente vier um segundo pedreiro, defina *Unidades máx* como 2 (veja [Gerenciar recursos](docs://howto-resources-beheren)). A sobrealocação então desaparece.
- **Menos unidades por dia.** Reduza as *Unidades* ou escolha outra curva para a atribuição (veja [Atribuir recursos com uma curva](docs://howto-resource-toewijzen)).
- **Tarefas uma após a outra.** Adicione uma relação entre as duas tarefas, para que a segunda só comece quando a primeira terminar (veja [Adicionar relações](docs://howto-relaties-leggen)).
- **Nivelamento.** O aplicativo faz uma tarefa começar mais tarde.

### 3. Nivelamento

1. Certifique-se de que o planejamento foi calculado com **Calcular** (F5), por exemplo por *Página Inicial › Agendamento › Calcular*.
2. Escolha *Recursos › Nivelamento › Nivelar…*. Abre a janela *Nivelar recursos*.
3. Decida se a data de término do projeto pode mudar. Se deixar a caixa *Nivelar apenas dentro da folga (suavização) — a data de término do projeto permanece fixa* desmarcada, a data de término pode mudar. Se você a ativar, o aplicativo move as tarefas apenas dentro da folga delas.
4. Em *Recursos* estão os recursos que serão nivelados. Por padrão, todos os recursos estão marcados, exceto material. Desmarque um recurso que você queira deixar de fora.
5. Clique em *Calcular*. Enquanto calcula, aparece *Calculando…*, e você pode parar com *Parar*. O planejamento ainda não muda: isto é uma proposta.
6. Leia a proposta. No topo está a data de término, por exemplo *Data de término do projeto: inalterada (30-08-2027)* ou *Data de término do projeto: 25-08-2027 → 30-08-2027*. Abaixo há uma tabela com, para cada tarefa, o *Início anterior*, o *Novo início* e os *Dias deslocados*, por exemplo *Build outer cavity leaf*, 29-06-2027, 06-07-2027 e *5 d*.
7. Escolha *Aplicar*. O aplicativo grava os atrasos nas tarefas e recalcula o planejamento imediatamente. Não é preciso pressionar F5. *Cancelar* fecha a janela sem alteração.
8. Verifique *Recursos › Superalocação*. Agora ele mostra *Nenhuma*.

Se você mudar uma opção na janela depois de clicar em *Calcular*, a proposta desaparece. Então clique em *Calcular* de novo. Se o planejamento mudar enquanto o aplicativo calcula, aparece *O cronograma mudou durante o cálculo. Clique novamente em Calcular*.

### Decidir qual tarefa permanece no lugar

O aplicativo posiciona as tarefas uma a uma, e as tarefas que vêm primeiro permanecem onde estão. As tarefas com a prioridade mais alta vêm primeiro. Com prioridade igual, a tarefa com a menor folga total vem primeiro, depois a de início mais cedo, depois a ordem na tabela de tarefas. Uma tarefa só entra quando as suas predecessoras já têm seu lugar. O aplicativo começa no início mais cedo que as relações permitem e tenta o próximo dia útil, se necessário. Se a tarefa tiver vários recursos, todos precisam estar livres. Assim, uma tarefa só é deslocada para mais tarde. O aplicativo não procura o cronograma mais curto: outra prioridade pode dar outra data de término.

Se você quiser decidir por si qual tarefa permanece, dê a ela uma prioridade mais alta. Clique com o botão direito na barra da tarefa no Gantt e escolha *Prioridade*, depois *Baixa* (100), *Normal* (500) ou *Alta* (900). *Normal* é o padrão. Você também pode digitar um número de 0 a 1000 na coluna *Prioridade de nivelamento*: clique no **+** à direita do cabeçalho da tabela de tarefas (*Adicionar coluna*) e escolha essa coluna em *Planejamento*. Um número maior significa que a tarefa tem mais chance de permanecer onde está. O aplicativo não aceita número acima de 1000. Uma tarefa com prioridade 1000 nunca é deslocada por capacidade.

### Desfazer e refazer

- *Desfazer* (Ctrl+Z) reverte *Aplicar* em uma única etapa.
- *Recursos › Nivelamento › Limpar nivelamento* remove todo o nivelamento das tarefas. O botão fica cinza enquanto não houver nivelamento. A sobrealocação que reaparece assim simplesmente volta a existir.
- Se você tiver mudado o planejamento depois, basta escolher *Nivelar…* de novo. O aplicativo então começa do zero: os atrasos antigos não contam.

## Armadilhas e o que o aplicativo faz nesse caso

**Ainda não calculado.** Se o planejamento não tiver sido calculado, a janela diz *Calcule primeiro o cronograma (F5) antes de nivelar.* e *Calcular* não fica disponível.

**Conflitos restantes.** Nem toda sobrealocação pode ser resolvida deslocando. As tarefas que restam aparecem em *Conflitos restantes*, com o número de dias e o motivo:

- *Não há capacidade livre suficiente dentro da folga para resolver este conflito.* Você vê isso com *suavização*: dentro da folga da tarefa não há nenhum momento livre. Com *suavização*, uma tarefa começa no máximo no seu início mais tardio; se não couber, ela fica no seu lugar mais cedo. Desmarque a caixa e a data de término pode mudar.
- *O recurso não trabalha em todos os dias de que esta tarefa precisa — deslocar não resolve isso*. O recurso tem dias de folga no próprio calendário no meio da tarefa. Mude o calendário ou a tarefa.
- *Bricklayer atinge um pico de 2 unidades/dia, mas a capacidade é 1 — não é possível resolver deslocando*. Pela sua curva, só a tarefa pede mais em um dia do que o recurso consegue fornecer. Escolha outra curva ou reduza as unidades.

**Aparece** *Nenhuma tarefa precisa ser deslocada — o cronograma já está livre de conflitos*. Esta linha só aparece quando a proposta não tem deslocamentos nem conflitos restantes relatados. Tarefas fixadas em prioridade 1000 permanecem no lugar, mas a sobrealocação delas é relatada. Tarefas já iniciadas ou concluídas ficam fora dessa verificação de tarefas fixadas e ainda podem causar sobrealocação. Depois de aplicar, verifique também *Recursos › Superalocação*.

**Tarefas que não são deslocadas.** Uma tarefa já iniciada ou concluída nunca é deslocada. A carga dela continua contando. Marcos e fases também não são deslocados. Tarefas sem atribuição a um recurso marcado só são deslocadas se uma predecessora for deslocada. Uma tarefa com prioridade 1000 também segue as suas predecessoras.

**Recursos de custo não contam.** Um recurso de custo não tem carga, nunca fica sobrealocado e não aparece no histograma nem na janela de nivelamento.

**Material não é nivelado.** Se um recurso de material pedir mais do que as suas *Unidades máx* em um dia, ele conta como sobrealocado em *Superalocação*, mas não aparece na janela de nivelamento.

**O nivelamento não se adapta.** Os atrasos permanecem como foram calculados. Se você mudar depois a duração de uma tarefa, uma tarefa nivelada continua onde está, mesmo que esse lugar não seja mais necessário. Então nivele de novo.

**Folga depois do nivelamento.** O nivelamento pode consumir folga. Uma tarefa deslocada pode então ter menos folga ou nenhuma e tornar-se crítica. Se a data de término do projeto mudar, a folga de uma tarefa pode crescer. Por isso, veja a *Folga total* de novo depois de aplicar.

**Sobrealocado por causa do calendário.** Se o recurso não trabalha em um dia segundo o seu calendário, o painel *Avisos* diz, por exemplo, *Superalocado durante 5 dia(s) (29-06-2027 – 05-07-2027), dos quais 1 dia(s) em que o recurso não trabalha segundo seu calendário*. Se uma tarefa sempre passa por um desses dias, que é o segundo motivo acima, o nivelamento não resolve isso.

## Veja também

- [Gerenciar recursos](docs://howto-resources-beheren): ajustar a capacidade e o calendário de um recurso.
- [Adicionar relações](docs://howto-relaties-leggen): colocar tarefas uma após a outra.
- [Notificações e avisos](docs://ref-meldingen): o aviso de sobrealocação no painel de avisos.
- [6 New Terraced Houses, De Akkers](examples://showcase-rijwoningen-de-akkers.ifc): os gesseiros estão sobrealocados em 5 dias. Com *Nivelar apenas dentro da folga (suavização) — a data de término do projeto permanece fixa* marcada, o término continua em 17 de agosto de 2027 e resta um conflito. Com a caixa desmarcada (o padrão), tudo é resolvido e o término passa para 24 de agosto de 2027.
- [De Vaart Apartment Complex](examples://showcase-appartementencomplex.ifc): a grua-torre está sobrealocada em 65 dias e os gesseiros em 15 dias. Com o nivelamento e a caixa *Nivelar apenas dentro da folga (suavização) — a data de término do projeto permanece fixa* desmarcada empurra o término de 8 de maio para 12 de outubro de 2028.
