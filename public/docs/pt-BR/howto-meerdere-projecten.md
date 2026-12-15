# Trabalhando com vários projetos ao mesmo tempo

Objetivo: ter mais de um planejamento aberto, alternar entre eles e fechá-los separadamente.

## Quando você precisa disso

Você trabalha no empreendimento habitacional do bairro, mas a reunião de obra também trata da reforma da sede do clube. Ou você quer manter uma variante ao lado do original. Cada projeto fica em sua própria aba, com as próprias tarefas, cálculo e janela de tempo. Alternar leva um clique e você não perde nada.

## Passos

### Abrindo um segundo projeto

1. Clique no sinal de mais à direita das abas (*Iniciar um projeto*). A janela *Iniciar um projeto* se abre.
2. Escolha *Novo projeto* para um planejamento vazio, ou *Abrir projeto existente* para escolher um arquivo. *Cancelar* fecha a janela.
3. Com *Novo projeto*, preencha a janela *Novo projeto* e clique em *Criar*.

O projeto aparece na própria aba e fica ativo imediatamente. *Novo* e *Abrir* na faixa de opções, Ctrl+O e os exemplos em *Arquivo › Exemplos* também abrem um projeto em uma nova aba. Só um planejamento novo e vazio, que você ainda não tocou, é reaproveitado em vez de acrescentar uma aba.

### Alternando entre projetos

- Clique na aba do projeto.
- Pressione Ctrl+1 a Ctrl+9 (⌘ em vez de Ctrl no macOS) para o projeto nessa posição na linha, contando da esquerda para a direita.
- Clique no ícone de menu à esquerda das abas (*Todos os projetos*). A visão geral *Projetos abertos* mostra um cartão por projeto, com o nome, o nome do arquivo (se o projeto tiver um), uma miniatura do planejamento, o número de tarefas, o número de tarefas críticas e a data de término. Clique em um cartão para ir até ele. Esc fecha a visão geral.

Cada aba tem um ponto colorido que pertence ao projeto. Uma aba com um pequeno ponto ao lado do nome tem alterações não salvas.

Se as abas não couberem na largura, aparecem duas setas entre as abas e o sinal de mais (*Rolar as abas para o início* e *Rolar as abas para o fim*). Cada clique desloca as abas em duas posições. Uma seta fica cinza quando você já está no início ou no fim. Você também pode rolar com a roda do mouse sobre as abas. A aba escolhida sempre fica visível automaticamente.

### Fechando um projeto

Clique no x ao lado do nome na aba (*Fechar*) ou no x de um cartão na visão geral. Um projeto sem alterações fecha imediatamente. Se ele tiver alterações não salvas, o aplicativo pergunta *Alterações não salvas* com três opções:

- *Salvar* salva o projeto e depois o fecha.
- *Não salvar* fecha o projeto e descarta as alterações.
- *Cancelar* deixa o projeto aberto.

Se você cancelar o salvamento, por exemplo fechando a janela de salvar, o projeto continua aberto.

Se você fechar o último projeto, permanece um planejamento vazio chamado *Novo planejamento*.

### Escolhendo o estilo de troca

As abas são uma escolha. Abra a janela *Configurações do aplicativo* com a engrenagem na barra de título, escolha o grupo *Espaço de trabalho* à esquerda e escolha em [Estilo de troca de documento](settings://documentChrome):

- *Abas horizontais*: o padrão. Uma linha de abas abaixo da faixa de opções.
- *Abas verticais*: uma barra estreita à esquerda com um botão por projeto (as primeiras letras do nome) e um sinal de mais. Se você passar o cursor sobre um botão, vê o nome, o nome do arquivo, o número de tarefas, o número de tarefas críticas e a data de término. O botão no topo abre a visão geral.
- *Pílula*: uma pílula na barra de título com o nome do projeto ativo e um contador como *2 abertos*. Clique nela para abrir a visão geral e alternar por lá.

Os três estilos abrem a mesma visão geral, e Ctrl+1 a Ctrl+9 funciona em todos os estilos.

## Armadilhas e o que o aplicativo faz

**O que pertence ao projeto e o que é compartilhado.** Cada projeto tem a sua própria vista: zoom e posição, um layout ativo com filtro, agrupamento ou ordenação, vista dividida, as linhas de relação e as fases recolhidas. Se você mudar para outro projeto, vê ali a vista dele. Compartilhados por todos os projetos são a aba selecionada na faixa de opções, o minimapa, as sobreposições (sobreposição de linha de base, linha de progresso e as demais), a sua escolha de colunas, os seus layouts e as escolhas de relatório.

**Você não pode alternar com uma caixa de diálogo aberta.** Enquanto uma caixa de diálogo estiver aberta, por exemplo a janela *Configurações do aplicativo* ou uma janela de tarefa, Ctrl+1 a Ctrl+9 não fazem nada no aplicativo. No navegador, elas então trocam as abas do navegador. Feche antes a caixa de diálogo. Uma alteração não aplicada em *Configurações do projeto* no Backstage também bloqueia a troca.

**Ctrl+1 a Ctrl+9 contam pela ordem.** O atalho vai para o projeto nessa posição na linha. Se você fechar um projeto, as demais posições sobem. Se tiver mais de nove projetos abertos, só chega aos restantes pelas abas ou pela visão geral.

**Calcular e os relatórios atuam sobre o projeto ativo.** Calcular (F5), *Exportar PDF* e os relatórios se referem ao projeto que está ativo agora.

## Veja também

- [Criar e usar um layout](docs://howto-layouts-gebruiken): configurar uma vista por projeto.
- [Criar e imprimir um relatório](docs://howto-rapport-maken-en-afdrukken): o relatório do projeto ativo.
