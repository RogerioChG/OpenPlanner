# Usando a vista dividida e o minimapa

Objetivo: ver dois trechos da linha do tempo lado a lado e percorrer rapidamente um planejamento longo.

## Quando você precisa disso

Você está discutindo o início da fundação e, ao mesmo tempo, a entrega nove meses depois. Sem ajuda, você fica ampliando e reduzindo o zoom o tempo todo e perde a referência de onde estava. Com a **vista dividida**, você vê o mesmo planejamento duas vezes, lado a lado, cada uma com a sua própria janela de tempo. Com o **minimapa**, você vê todo o período do projeto em uma faixa estreita e, com um clique, pula para a parte que procura.

## Passos

### Ativando a vista dividida

1. Escolha a aba *Exibição*. No grupo *Apresentação* estão *Apresentação*, *Visualização dividida* e *Minimapa*.
2. Clique em *Visualização dividida*. O Gantt se divide em duas partes. As duas janelas começam com o zoom e a posição da sua visualização atual.

As duas janelas compartilham a tabela de tarefas, as linhas e a rolagem vertical. O que cada janela tem próprio é o eixo do tempo: zoom e posição horizontal.

### Dando a cada janela o seu próprio trecho de tempo

- Faça zoom e rolagem na janela sobre a qual está o mouse. Com a configuração padrão de [Rolagem e zoom](settings://scrollMode) (*Zoom + arrastar*), a roda do mouse amplia ou reduz o zoom nessa janela, centralizado no mouse. Se a sua configuração seguir outro modo, a roda faz, nas duas janelas, o que esse modo indicar.
- Com a configuração padrão, você rola pelas linhas com Shift mais a roda do mouse. Isso vale para as duas janelas ao mesmo tempo.
- Os botões *Zoom +* e *Zoom -* e a lista de escala temporal (por exemplo *Trimestre*) funcionam só na janela da esquerda. Por isso, você amplia a janela da direita com a roda do mouse.
- Arraste a divisória entre as duas janelas para a esquerda ou para a direita, para deixá-las mais largas ou mais estreitas. No início, cada uma ocupa metade.

### Desativando a vista dividida

Clique em *Visualização dividida* de novo. Permanece uma janela, com a exibição da janela da esquerda. Uma nova vista dividida começa novamente com a exibição daquele momento.

### Ativando o minimapa

1. No grupo *Apresentação*, clique em *Minimapa*.
2. Abaixo da linha do tempo aparece uma faixa de todo o período do projeto, com as tarefas da sua exibição atual como traços finos (assim, após um filtro, só aparecem as tarefas que o filtro mostra) e uma moldura em volta da parte que você vê agora.
3. Clique em qualquer ponto da faixa para colocar a moldura ali. A janela se centraliza nesse ponto. Ou pegue a moldura e arraste-a.

O minimapa move apenas a janela de tempo. As linhas permanecem como estão.

Se a vista dividida estiver ativada, cada janela recebe a sua própria faixa, sob a sua parte da linha do tempo. Cada faixa controla apenas a janela acima dela.

## Armadilhas e o que o aplicativo faz

**O minimapa não faz nada se o projeto inteiro já estiver visível.** Se você reduzir o zoom a ponto de todo o planejamento caber na tela, não há para onde ir, e clicar não tem efeito. Amplie antes.

**O minimapa existe só no Gantt.** Nas abas *Tabela*, *IFC* e *Relatório* e no painel de recursos completo (*Recursos*, não *Painel de recursos lateral*) não há linha do tempo, portanto também não há minimapa nem vista dividida. Eles voltam assim que você retornar a uma exibição com o Gantt.

**A vista dividida pertence ao projeto; o minimapa não.** A vista dividida vale para o projeto aberto: se você trocar de projeto e voltar, ela continua ali. O minimapa é uma escolha para todos os projetos e continua ligado ou desligado após um reinício. Ambos são escolhas de tela: não entram no arquivo do projeto, não deixam o projeto "modificado" e não estão em *Desfazer*.

**Vista dividida e apresentação.** Ambos permanecem visíveis ao ativar o modo de apresentação (veja [Apresentando em uma tela grande](docs://howto-presentatie)). Como a faixa de opções desaparece nesse modo, você não consegue mais ligá-los ou desligá-los. Por isso, configure-os corretamente antes de começar.

## Veja também

- [Apresentando em uma tela grande](docs://howto-presentatie): o Gantt em tela cheia, sem a faixa de opções.
- [Criando e usando um layout](docs://howto-layouts-gebruiken): a escala temporal também pode ser salva como parte de um layout.
