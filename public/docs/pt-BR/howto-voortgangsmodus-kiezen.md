# Escolher o modo de progresso

Objetivo: decidir como o aplicativo planeja o trabalho restante de uma tarefa que já começou enquanto a predecessora ainda está em andamento: de acordo com a relação (Lógica retida) ou de acordo com o que realmente acontece (Substituição do progresso).

## Quando você precisa disso

No canteiro, o trabalho costuma andar à frente da lógica do planejamento. O pintor já começa nos cômodos que foram rebocados, enquanto o reboquista ainda está ocupado em outro lugar. No planejamento, isso é, por exemplo, uma relação término-início cuja sucessora começa antes de a predecessora terminar. O aplicativo chama isso de **progresso fora de sequência**. Se a barra de status mostrar *N relação(ões) fora de sequência*, você tem esse caso, e o modo de progresso decide como o aplicativo planeja o trabalho restante da sucessora.

## Passos

1. Atualize o progresso e defina a data de status, como descrito em [Atualizar o progresso](docs://howto-voortgang-bijwerken).
2. Vá para *Planejamento › Linhas de base e progresso › Modo de progresso* e abra a lista.
3. Escolha *Lógica retida* ou *Substituição do progresso*.
4. Pressione **Calcular** (F5), por exemplo por meio de *Planejamento › Agendamento › Calcular*. A escolha deixa o planejamento desatualizado: a barra de status mostra *Desatualizado — recalcule (F5)*. Se *Calcular automaticamente* estiver ativado, o aplicativo faz isso sozinho.

Como escolher?

- **Lógica retida** é o padrão. A relação continua valendo: o trabalho restante da sucessora só começa quando a predecessora terminar. Escolha esta opção se a ordem for realmente fixa, ou se quiser planejar com cautela.
- **Substituição do progresso** deixa a realidade prevalecer. O trabalho restante da sucessora começa na data de status, sem esperar pela predecessora. Escolha esta opção se a sucessora realmente continuar trabalhando e a data de término não deva depender de uma predecessora que ainda está em andamento.

## Como verificar o resultado

- Clique na mensagem *N relação(ões) fora de sequência* na barra de status. O painel *Avisos* abre, também acessível por meio de *Planejamento › Agendamento › Painel de avisos*. Cada relação aparece nele com o texto *Fora de sequência: o progresso da sucessora contradiz a relação*, por exemplo *4.2 Plastering → 4.5 Painting (FS)*.
- Observe a barra da sucessora. Com Lógica retida ela vai até depois do término da predecessora. Com Substituição do progresso ela termina antes.

## Armadilhas e o que o aplicativo faz

**Sem diferença.** O modo só tem efeito em tarefas que já começaram enquanto a predecessora ainda não terminou. Sem tal tarefa, nada muda.

**A mensagem permanece.** Substituição do progresso não resolve a mensagem de fora de sequência. O modo decide como o aplicativo calcula; a contradição entre relação e progresso permanece. Se a relação não estiver mais correta, altere-a ([Adicionar relações](docs://howto-relaties-leggen)).

**Pertence ao projeto.** A escolha é salva com o arquivo do projeto, vale para o projeto inteiro e pode ser desfeita com Ctrl+Z. Um novo projeto usa Lógica retida.

**Um arquivo do P6.** Se você abrir um arquivo do Primavera P6 (.xer), o aplicativo pega o modo do arquivo. Além de Lógica retida e Substituição do progresso, o P6 também tem Datas reais. O aplicativo não conhece esse terceiro modo; um arquivo assim calcula como Lógica retida. A mensagem de importação conta isso como *1 configuração de planejamento do P6 usou uma alternativa segura.*

**O perfil de cálculo.** No perfil Primavera P6, Substituição do progresso também atua no sentido inverso, nas datas mais tardias e na folga livre da predecessora (convenção *Substituição do progresso ignora uma sucessora iniciada também no lado mais tarde*). Nos perfis OpenPlanner e Microsoft Project isso não acontece. As convenções ficam em *Configurações › Projeto › Configurações do projeto*, no bloco *Perfil de cálculo e opções*.

## Veja também

- [Atualizar o progresso](docs://howto-voortgang-bijwerken): registrar o progresso sobre o qual o modo atua.
- [Adicionar relações](docs://howto-relaties-leggen): alterar uma relação que não está mais correta.
