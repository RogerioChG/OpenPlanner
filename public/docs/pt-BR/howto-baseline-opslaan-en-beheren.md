# Salvar e gerenciar uma linha de base

Objetivo: registrar o planejamento como um acordo (uma linha de base), para que você possa ver depois o quanto a execução se desvia, e manter, renomear, escolher, comparar e excluir várias linhas de base.

## Quando você precisa disso

Você registra uma linha de base quando o planejamento foi aprovado e o trabalho ainda não começou. Se o planejamento for revisado formalmente depois, por exemplo após uma ordem de variação, você salva uma segunda linha de base e mantém a primeira. Assim, você mede a execução contra o primeiro acordo e contra o revisado. O que uma linha de base registra exatamente e como o aplicativo calcula a variação é explicado em [Colunas da tabela](docs://ref-tabelkolommen).

## Passos

### Salvar uma linha de base

1. Pressione **Calcular** (F5), por exemplo por meio de *Planejamento › Agendamento › Calcular*. A linha de base registra as datas calculadas naquele momento.
2. Escolha *Planejamento › Linhas de base e progresso › Gerenciar linhas de base…*. A janela *Linhas de base* é aberta.
3. Em *Salvar nova linha de base* há um nome sugerido, como *Linha de base 1 — (data de hoje)*. Digite um nome que você reconheça depois, por exemplo *Linha de base*.
4. Clique em *Salvar*. A linha de base agora está na lista e é imediatamente a linha de base ativa.
5. Clique em *Fechar*.

Abaixo de cada barra de tarefa no Gantt há agora uma tira estreita com as datas da linha de base; um marco recebe um pequeno losango. Você liga ou desliga essa sobreposição com *Exibição › Linhas de base e progresso › Sobreposição da linha de base*.

### Escolher a linha de base ativa

Abra *Gerenciar linhas de base…* e escolha, na coluna *Ativa*, a linha de base com que deseja comparar. Enquanto houver linhas de base, exatamente uma está ativa. A sobreposição do Gantt, o tipo de relatório *Variação* e o *Relatório de progresso* a usam.

### Mostrar várias linhas de base ao mesmo tempo

Ao lado da linha de base ativa, você pode mostrar mais duas linhas de base no Gantt. Assim vê como o planejamento se moveu a cada revisão.

1. Clique na seta ▾ abaixo de *Exibição › Linhas de base e progresso › Sobreposição da linha de base*. O menu *Mostrar no Gantt* é aberto.
2. Marque as linhas de base que deseja ver. A linha de base ativa fica no topo e está sempre ligada. Você mostra até 3 linhas de base por vez: a ativa e outras duas.
3. Clique na seta ou fora do menu para fechá-lo.

Cada linha de base tem sua própria cor: a ativa é cinza, a segunda ciano e a terceira roxa. As cores também diferem em claridade, por isso você consegue distingui-las também em uma impressão em preto e branco. A ativa é a que mais se destaca. No tema claro e no papel, a ativa é quase preta e a segunda é a mais clara. No tema escuro e no alto contraste, a ativa é a mais clara e a segunda é a mais escura. A barra de status na parte inferior mostra uma legenda com os nomes. Abaixo de cada barra de tarefa há uma tira. Onde só uma linha de base passa, ela preenche a tira inteira. Onde duas ou três linhas de base cobrem os mesmos dias, elas dividem a altura: cada linha de base é uma linha própria, de cima para baixo a ativa, a segunda e a terceira. Onde uma sobreposição começa ou termina, uma linha fica gradualmente mais fina ou mais grossa. Marcos na mesma data compartilham um losango listrado. Aponte o cursor para a tira: a dica mostra o nome, o início e o término de cada linha de base.

A escolha pertence ao projeto: o aplicativo a guarda no arquivo do projeto, e o Ctrl+Z desfaz uma alteração. O relatório desenha a mesma tira quando *Mostrar sobreposição da linha de base* está ligado.

### Renomear uma linha de base

Altere o nome na lista. A alteração vale imediatamente; você não precisa clicar em *Salvar*.

### Excluir uma linha de base

Clique na pequena lixeira ao lado da linha de base na lista. Se você excluir a linha de base ativa, o aplicativo pergunta *Excluir a linha de base ativa?*. Depois, a linha de base restante mais recente se torna a ativa. Se não houver outra, não há mais linha de base ativa e a sobreposição desaparece. Você restaura uma linha de base excluída com Ctrl+Z. Feche a janela primeiro; o Ctrl+Z não funciona dentro de uma janela.

### Variações na tabela de tarefas

Cada linha de base tem seis colunas na tabela de tarefas. Clique no **+** à direita do cabeçalho da tabela de tarefas (*Adicionar coluna*) e abra a categoria *Linha de base*. Para cada linha de base há *Início agendado*, *Término agendado*, *Duração*, *Variação de início*, *Variação de término* e *Variação de duração*, com o nome da linha de base na frente, por exemplo *Linha de base — Variação de término*. As variações são em dias úteis: o sinal de mais é posterior, o de menos é anterior. Uma tarefa que não está na linha de base mostra um travessão (—) nessas colunas.

## Armadilhas e o que o aplicativo faz

**Um planejamento desatualizado.** Se o planejamento estiver desatualizado, a janela mostra *O cronograma está desatualizado — recalcule primeiro (F5)*. Isso é um aviso; salvar continua possível. Mas, assim, você salvaria as datas antigas. Feche a janela, pressione **Calcular** e só então salve.

**Uma linha de base com progresso.** Se você salvar uma linha de base depois de ter informado o progresso, ela registra o estado com essas datas reais. A variação fica então zero e não diz mais nada sobre a execução. Registre a linha de base antes de o trabalho começar.

**Uma linha de base não pode ser atualizada.** Se quiser revisar o acordo, salve uma nova linha de base e exclua a antiga, se necessário.

**Um ⚠ em Duração ou Variação de duração.** Para uma tarefa em horas, um dia é o tempo de trabalho do seu calendário. Se o calendário tiver horas próprias por dia (por exemplo, 8, com faixas de 10 horas, vindo do Primavera P6), uma versão anterior do aplicativo contava os dias de outra forma. Uma linha de base dessa versão mantém o número antigo: uma tarefa de 1870 horas equivale a 233,75 dias na linha de base e a 187 dias agora. O aplicativo não converte essa linha de base. As colunas *Duração* e *Variação de duração* dessa linha de base então mostram um ⚠; aponte para ele para ver a explicação. As datas da linha de base estão corretas. Salve uma nova linha de base e exclua a antiga, se necessário.

**Somente tarefas sem subtarefas.** Uma fase não está na linha de base: ela não tem barra de linha de base nem variação. A fase resulta das tarefas abaixo dela.

**Tarefas novas e excluídas.** Uma tarefa que você adicionar depois de salvar não tem barra de linha de base. No relatório de variação ela aparece como *Nova*. Uma tarefa que você excluir aparece como *Excluída*.

**Mover projeto.** Na janela *Mover projeto…*, assim que houver linhas de base, aparece a caixa de seleção *Deslocar também as linhas de base*. Ela vem desmarcada por padrão: as linhas de base permanecem no lugar, então o deslocamento aparece como variação. Veja [Mover um projeto](docs://howto-project-verplaatsen).

**Tornar ativa uma linha de base exibida.** Se, em *Gerenciar linhas de base…*, você tornar ativa uma linha de base que já mostra como extra, ela sai do menu *Mostrar no Gantt*. Então ela aparece na tira como linha de base ativa. Se você excluir uma linha de base exibida, ela também desaparece do Gantt.

**Uma quarta linha de base não pode ser marcada.** Se três linhas de base já estiverem no Gantt, as outras linhas de base do menu ficam cinza. Desmarque primeiro uma linha de base.

**Armazenado no arquivo do projeto.** As linhas de base, a escolha da linha de base ativa e as linhas de base que você mostra como extras são salvas com o projeto e voltam quando você abre o arquivo.

## Veja também

- [Colunas da tabela](docs://ref-tabelkolommen): o que uma linha de base registra e como a variação é calculada.
- [Mover um projeto](docs://howto-project-verplaatsen): a caixa de seleção *Deslocar também as linhas de base*.
- [Atualizar o progresso](docs://howto-voortgang-bijwerken): informar o estado real com o qual você compara a linha de base.
- [6 New Terraced Houses, De Akkers](examples://showcase-rijwoningen-de-akkers.ifc): duas linhas de base, mostradas juntas no Gantt: *Contrato* antes do início (ativa) e *Replanejamento após atraso por geada*, depois que a geada atrasou as fundações. Com progresso e data de status de 20 de maio de 2027.
- [De Vaart Apartment Complex](examples://showcase-appartementencomplex.ifc): duas linhas de base, mostradas juntas no Gantt: *Contrato* (ativa) e *Nova linha de base (ordem de variação)*, depois de uma ordem de variação. Com progresso e data de status de sexta-feira, 2 de julho de 2027, no fim do expediente.
