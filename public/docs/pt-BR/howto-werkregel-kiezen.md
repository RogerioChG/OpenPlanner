# Escolher um tipo de tarefa

Objetivo: definir, por tarefa, o que o aplicativo ajusta quando você altera a duração, as unidades ou o trabalho: a própria duração, as unidades ou o trabalho.

## Quando você precisa disso

Você atribuiu recursos a uma tarefa e quer que o aplicativo calcule do jeito que você calcularia. Um exemplo: o guindaste é alugado por um dia e esse dia é fixo. Outro exemplo: você sabe que há 160 horas de alvenaria nela e quer ver quanto tempo leva com três pessoas em vez de duas. Essas duas situações precisam de tipos de tarefa diferentes.

O tipo de tarefa decide qual das três grandezas — duração, unidades ou trabalho — acompanha a mudança quando você altera outra.

## Passos

### Mostrar o tipo de tarefa

O tipo de tarefa não aparece por padrão. Ative-o uma vez:

1. Escolha *Configurações › Projeto › Configurações do aplicativo* e, à esquerda, o grupo *Planejamento*.
2. Ative [Usar tipos de tarefa](settings://taskTypes).
3. Feche a janela com *Fechar*.

Esta é uma configuração do aplicativo, não do arquivo de projeto. Se um arquivo já contém tipos de tarefa ou trabalho armazenado, como um arquivo do MS Project ou do Primavera P6, o aplicativo mostra o tipo de tarefa desse arquivo mesmo sem esta configuração. O mesmo vale assim que você escolher um tipo de tarefa em um arquivo: a exibição então permanece ativada para esse arquivo, mesmo que você desligue a configuração novamente. Ela continua ativa enquanto o arquivo estiver aberto e, após reabri-lo, enquanto o arquivo contiver um tipo de tarefa ou trabalho armazenado.

### Definir o tipo de tarefa de uma tarefa

1. Selecione a tarefa. O painel *Propriedades* fica à direita; se você não o vê, ative-o com *Exibição › Painéis › Propriedades*.
2. Em *Tipo de tarefa*, escolha uma das cinco opções: *Padrão do projeto (Duração e unidades fixas)*, *Duração e unidades fixas*, *Duração e trabalho fixos*, *Trabalho fixo* ou *Unidades fixas*. Com *Padrão do projeto*, a tarefa segue o padrão do projeto.
3. Quer saber o que faz cada opção? Na lista suspensa aberta, cada opção tem uma linha curta abaixo dela, com um exemplo para os quatro tipos de tarefa, como *O trabalho fica fixo, a duração acompanha. Exemplo: 80 horas com 2 pessoas = 5 dias; com 4 pessoas, 2,5 dias.* Cada opção também tem um ícone i com a explicação completa. Aponte para ele, clique ou toque nele. Clicar no ícone i não escolhe ainda esse tipo de tarefa.
4. Ao lado do campo fechado há também um ícone i. Ele primeiro explica o que é um tipo de tarefa e depois explica o tipo de tarefa que se aplica agora, com um exemplo. Com *Padrão do projeto*, esse é o tipo de tarefa entre parênteses.

*Padrão do projeto* é a primeira escolha e é o que uma tarefa tem por padrão. O tipo de tarefa entre parênteses é o que o projeto tem atualmente como padrão. Em *Configurações › Configurações do projeto › Tipo de tarefa padrão*, escolha um dos quatro tipos de tarefa e clique em *Aplicar*. Toda tarefa existente e nova definida como *Padrão do projeto* segue essa escolha. As tarefas com tipo de tarefa próprio mantêm a escolha. O padrão do projeto é salvo no arquivo de projeto (.opn). Se você quiser outro tipo de tarefa para uma tarefa, escolha-o aqui.

Se você definir o padrão do projeto como *Trabalho fixo*, toda tarefa comum de tempo de trabalho que seguir o padrão se torna uma tarefa em horas. Com 8 horas por dia útil, 2 dias com 1 unidade viram 16 horas de trabalho. Se você depois aumentar as unidades para 2, a duração passa a ser 8 horas e o trabalho continua em 16 horas. Use Ctrl+Z para desfazer a alteração das unidades ou a escolha do projeto.

Você também pode escolher o tipo de tarefa na tabela. Clique no **+** à direita do cabeçalho da tabela de tarefas (*Adicionar coluna*) e, em *Planejamento*, escolha a coluna *Tipo de tarefa*.

Uma tarefa sem atribuição não tem nada a que se ligar, por isso o tipo de tarefa não faz nada ali. Atribua primeiro um recurso (veja [Atribuir recursos com uma curva](docs://howto-resource-toewijzen)).

### Ver e alterar o trabalho

Para uma tarefa com atribuições, uma coluna *Trabalho (h)* aparece no bloco *Atribuições* do painel *Propriedades*, ao lado de *Unidades*. É o trabalho restante desse recurso, em horas. Um pequeno cadeado acima de uma coluna mostra o que o tipo de tarefa mantém fixo: *Unidades* com *Duração e unidades fixas* e com *Unidades fixas*, *Trabalho (h)* com *Duração e trabalho fixos* e com *Trabalho fixo*.

Se você quiser alterar o trabalho manualmente, digite as horas no campo e pressione Enter. O aplicativo não aceita valor igual ou menor que 0: o campo volta ao valor anterior.

### Ver o que acontece

Se você escolher um tipo de tarefa, nenhum número muda ainda. Com um tipo de tarefa que protege o trabalho, o aplicativo apenas fixa o trabalho atual, por isso *Trabalho (h)* tem um valor armazenado. Só na próxima alteração o tipo de tarefa decide o que acompanha a mudança. Altere, por exemplo, as *Unidades* e veja o que acontece com a duração e o trabalho.

O tipo de tarefa só faz o cálculo quando você altera a duração, as *Unidades*, o *Trabalho (h)*, adiciona ou remove um recurso, ou altera o tempo de trabalho por dia do calendário. **Calcular** (F5) não altera duração, unidades nem trabalho. Sem trabalho armazenado, o trabalho é derivado como duração × unidades × tempo de trabalho por dia, a partir do calendário da tarefa.

Se isso alterar a duração da tarefa, a barra de status mostra *Desatualizado — recalcule (F5)*. Pressione **Calcular** (F5), por exemplo por *Página Inicial › Agendamento › Calcular*, para ver as novas datas. Se [Calcular automaticamente](settings://autoCalc) estiver ativado (no mesmo grupo *Planejamento*), o aplicativo faz isso sozinho.

## Qual tipo de tarefa se encaixa

- **Duração e unidades fixas** se encaixa quando a duração é um acordo e as unidades são a sua entrada. O trabalho decorre dessas duas. Este é o padrão. O guindaste alugado por um dia pertence aqui: o dia é fixo e você decide quantos guindastes estão nele.
- **Duração e trabalho fixos** se encaixa quando a tarefa precisa terminar dentro de um período fixo e você sabe quanto trabalho ela contém. Se a duração mudar, o aplicativo ajusta as unidades.
- **Trabalho fixo** se encaixa quando você sabe quantas horas de trabalho há nela e quer ver como a duração muda com o número de pessoas. As 160 horas de alvenaria com três pessoas em vez de duas pertencem aqui. O reboco do projeto prático recebe este tipo de tarefa.
- **Unidades fixas** se encaixa quando as unidades são fixas, por exemplo um guindaste, e o trabalho decide a duração.

## Armadilhas e o que o aplicativo faz nesse caso

**O campo *Tipo de tarefa* não aparece.** Nesse caso, a configuração *Usar tipos de tarefa* está desligada e o arquivo ainda não tem tipos de tarefa, ou você selecionou um marco, uma fase, um hammock ou uma tarefa com o tipo de duração *Tempo decorrido*. Ali não há tipo de tarefa. Selecione uma tarefa comum.

**A duração muda sem que eu a altere.** Com *Trabalho fixo* e *Unidades fixas*, a duração decorre das unidades e do trabalho. Se você alterar um deles ou o número de recursos, o aplicativo ajusta a duração. O aplicativo não arredonda a duração: com 3 unidades em 32 horas de trabalho, a duração fica 10 horas e 40 minutos.

**O trabalho não corresponde exatamente a unidades × duração.** Isso pode vir de um arquivo do P6 ou do MS Project, mas também pode acontecer quando você altera manualmente o trabalho de um recurso com *Trabalho fixo* ou *Unidades fixas*. Em uma tarefa de 10 dias úteis de 8 horas, um recurso pode ter 40 horas de trabalho após a sua entrada manual com unidades de 1, enquanto outro recurso mantém a duração em 10 dias úteis. Unidades × duração restante são então 80 horas, mas o trabalho armazenado é de 40 horas. Um sinal de alerta, *Difere de unidades × duração*, aparece no campo *Trabalho (h)*. O histograma segue o trabalho armazenado e distribui essas 40 horas ao longo da duração da tarefa.

Com *Unidades fixas*, as outras atribuições permanecem como estão quando você altera as unidades ou o trabalho, desde que a duração restante da tarefa continue a mesma. Se essa duração mudar, o trabalho dos outros recursos segue as unidades deles na nova duração. Exemplo: Anna e Bram trabalham ambos a 100 % em uma tarefa de 10 dias úteis, ou seja, 80 horas cada um. Ao definir Bram com 50 % a tarefa passa a durar 20 dias úteis, e Anna fica com 160 horas.

Quando as horas de outro recurso da tarefa mudam dessa forma, o aplicativo avisa você, por exemplo *Agora a tarefa dura 20 dias.* com *Anna: 80 → 160 h* logo abaixo. Isso vale para todos os tipos de tarefa, e também quando você adiciona ou remove um recurso. *Desfazer* nessa mensagem reverte a alteração inteira em uma única etapa, inclusive a duração. A mensagem permanece enquanto você não alterar mais nada. Em *Editar tarefa* não há mensagem: ali, *Cancelar* reverte as suas alterações na tarefa. Se as horas dos outros permanecerem iguais, não há mensagem.

Se você alterar a própria duração, o aplicativo segue o tipo de tarefa. A dica de ferramenta no sinal de alerta informa, para cada tarefa, se o trabalho restante é recalculado como unidades × nova duração restante, ou se o trabalho permanece o mesmo e as unidades se ajustam. Uma notificação aparece quando um trabalho restante armazenado diferente é recalculado. Ctrl+Z restaura o valor anterior.

**Material não conta.** Para um recurso de material, *Trabalho (h)* mostra um traço. O material nunca determina a duração.

**Uma tarefa com progresso.** O tipo de tarefa trabalha sobre a parte restante. Assim, *Trabalho (h)* mostra apenas o que ainda precisa acontecer. Se o tipo de tarefa tornar a duração restante menor, a porcentagem sobe, porque a parte já concluída permanece a mesma.

**Desfazer.** Escolher um tipo de tarefa, e cada alteração que o tipo de tarefa calcula, é uma etapa para *Desfazer* (Ctrl+Z). O tipo de tarefa escolhido então é removido de novo, mas o campo *Tipo de tarefa* permanece à vista.

## Veja também

- [Atribuir recursos com uma curva](docs://howto-resource-toewijzen): colocar um recurso em uma tarefa.
