# Painel de recursos

O painel de recursos é onde você gerencia os recursos: quem e o que está disponível, com que capacidade e em qual calendário. O histograma sob o Gantt e a sobrealocação pertencem a ele. Este artigo explica, para cada campo e botão, o que ele faz, qual é o padrão e o que você percebe dele. Como criar e atribuir recursos está em [Gerenciar recursos](docs://howto-resources-beheren) e [Atribuir recursos com uma curva](docs://howto-resource-toewijzen); resolver a sobrealocação está em [Resolver sobrealocação](docs://howto-overbezetting-oplossen).

## Onde encontrar

- **Painel completo** — *Recursos › Gerenciar › Recursos* ou *Exibição › Painéis › Recursos*. Ele ocupa toda a área de trabalho; a cruz no canto superior direito o fecha.
- **Painel de recursos lateral** — *Recursos › Gerenciar › Painel de recursos lateral* ou *Exibição › Painéis › Painel de recursos lateral*: uma lista compacta na coluna da direita, ao lado do Gantt. Veja abaixo.
- **Histograma** — *Recursos › Histograma › Histograma* ou *Exibição › Painéis › Histograma*: uma faixa sob o Gantt. Veja abaixo.
- **Visualizações** — se o seu projeto pertencer a uma biblioteca de recursos, no canto superior direito do painel há uma escolha entre *Biblioteca*, *Projeto* e *Ocupação*. Sem biblioteca, há apenas a tabela do projeto. Toda vez que você o abre, o painel começa em *Projeto*, para que você não acabe na biblioteca compartilhada sem perceber.

## Novo recurso

- **Novo recurso no projeto** (na visualização *Biblioteca*, *Novo recurso na biblioteca*) — botão no canto superior direito. Abre uma linha de rascunho no fim da tabela. Nada é criado até você digitar um nome e sair da linha (ou pressionar Enter); clicar fora com a linha vazia ou pressionar Esc não deixa nada para trás, nem recurso nem etapa em *Desfazer*. Você pode preencher os campos em qualquer ordem; tudo é gravado de uma vez. Enter ou a seta para baixo confirma a linha e abre uma nova linha de rascunho; Shift+Enter ou a seta para cima confirma e volta para a tabela. A linha de rascunho não tem o expansor de capacidade, o lápis do calendário nem a lixeira, porque eles atuam sobre um recurso que ainda não existe. O botão *Novo recurso* em *Recursos › Gerenciar* faz o mesmo.
- **Navegação na grade** — na tabela, Enter e Shift+Enter, bem como as setas para cima e para baixo, movem o cursor entre as linhas. Enter na última linha abre uma nova linha de rascunho.

## A visualização Projeto

A tabela do que este projeto usa. Cada linha é um recurso. Alterações de texto e taxa entram em vigor assim que você sai do campo e contam como uma etapa em *Desfazer*.

- **Cor** — um seletor de cor. Padrão: a primeira cor livre da paleta. Efeito: a cor do destaque de recurso sob as barras do Gantt (*Exibição › Barras › Destaque de recurso*) e da amostra no painel lateral.
- **Nome** — o nome do recurso. Um nome vazio não é mantido; o campo volta ao nome anterior.
- **Tipo** — *Mão de obra*, *Equipamento*, *Material*, *Subempreiteiro* ou *Equipe*. Padrão para um novo recurso: *Mão de obra*. Efeito: *Material* tem uma *Unidade* e não conta na soma *Todos os recursos* do histograma; o nivelamento ignora material. *Equipe* pode ser escolhida como *Equipe* de outros recursos. *Custo* tem apenas um valor por atribuição: *Unidades máx*, *Calendário*, *Taxa/hora*, *Unidade* e *Equipe* então mostram um traço (—), e o recurso nunca conta para a carga. Se o recurso tiver atribuições, você não pode alternar entre *Custo* e outro tipo. Os outros tipos calculam do mesmo modo.
- **Unidades máx** — quanto do recurso está disponível por dia, um número acima de 0 (frações são permitidas). Padrão: 1. Efeito: a capacidade por dia. Se a carga for maior, o recurso fica sobrealocado. A seta ao lado a expande para a *Capacidade escalonada no tempo*; o número ao lado da seta é o número de etapas.
- **Capacidade escalonada no tempo** — etapas com *A partir de* (uma data) e *Unidades máx*. *Adicionar etapa* acrescenta uma etapa com hoje e 1. Sem etapas, aparece *Sem etapas — aplica-se sempre o máximo de unidades fixo.* Efeito: a partir da data de uma etapa, o valor de *Unidades máx* dessa etapa vale no lugar do valor fixo; a última etapa com data igual ou anterior a um dia prevalece.
- **Calendário** — uma lista com *Calendário do projeto* (padrão), os calendários do projeto e *+ Calendário de recurso* para um novo. O lápis (*Editar…*) abre o calendário escolhido e fica desativado para *Calendário do projeto*. Efeito: os dias em que o recurso trabalha. Em um dia de folga a capacidade é 0; se houver trabalho planejado nele, o recurso fica sobrealocado com o motivo *Não trabalha neste dia segundo o calendário "…"*. O calendário do recurso não altera as datas de uma tarefa. Veja [Janelas de calendário](docs://ref-kalenders).
- **Taxa/hora** — o custo por hora. Vazio = sem taxa; um número inválido volta ao valor anterior. Efeito: nenhuma influência sobre o planejamento ou a carga. A taxa determina a coluna *Total*, é guardada no arquivo de projeto (.opn) e é gravada junto ao exportar para o MS Project (taxa padrão) e para o Primavera P6 XML (preço por unidade).
- **Total** — somente leitura: as horas carregadas × a taxa, com duas casas decimais; *—* sem taxa ou carga. Para um recurso de custo: a soma dos valores em suas atribuições; *—* sem valor. Na parte inferior, uma linha *Total* soma todos os recursos. As horas vêm do último cálculo e contam unidades × horas por dia do calendário da tarefa; desatualizado? Pressione *Calcular*.
- **Unidade** — a unidade de medida do material, por exemplo `m³`. Só pode ser preenchida para o tipo *Material* (dica *Preenchido apenas em recursos do tipo Material.*). Efeito: um rótulo; não calcula.
- **Equipe** — a equipe à qual o recurso pertence, entre os recursos do tipo *Equipe*. Padrão: *Nenhuma*. Efeito: apenas agrupamento; a capacidade e a carga de uma equipe não são a soma de seus membros.
- **Excluir** (a lixeira) — exclui o recurso. Se ele tiver atribuições, o aplicativo primeiro pergunta *'…' tem … atribuição(ões) — excluir?*, com um visto para confirmar e um X para cancelar.
- **Para a biblioteca** — somente quando o projeto pertence a uma biblioteca de recursos, para um recurso com um nome que ainda não vem da biblioteca. Coloca-o na biblioteca ou o vincula a um item existente com o mesmo nome, e informa o que aconteceu (*Adicionado.*, *Já existia na biblioteca — agora associado.* ou *Associado ao item existente da biblioteca — os valores diferem, veja a marcação.*).
- **Desvincular da biblioteca** — o ícone de desvincular em um recurso que vem da biblioteca. Remove a origem; depois disso, todos os campos ficam livres novamente.

Sem recursos, aparece *Ainda não há recursos. Adicione um para começar.* Se o projeto pertencer a uma biblioteca, aparece *Este projeto ainda não usa recursos da biblioteca.* com uma dica.

### Recursos da biblioteca

Um recurso que vem da biblioteca tem um pequeno ícone de biblioteca (*Da biblioteca*). Seus campos *Nome*, *Tipo*, *Taxa/hora* e *Unidade* são então texto simples (*Valor da biblioteca — edite-o na visualização Biblioteca ou desvincule este recurso da biblioteca.*), porque a biblioteca decide o que o recurso é. *Cor*, *Unidades máx*, as etapas de capacidade, *Calendário* e *Equipe* continuam editáveis, porque o projeto decide quanto e quando. Alterar esses campos no projeto não conta como desvio da biblioteca. O conteúdo de um calendário que veio junto com o recurso segue a biblioteca. Podem aparecer duas marcações: *difere — decidir* (um clique abre a janela *Vincular biblioteca de recursos*) e *não está mais na biblioteca*, com o botão *Remover do projeto*.

## A visualização Biblioteca

Somente quando o projeto pertence a uma biblioteca de recursos. Veja [Usar a biblioteca de recursos](docs://howto-resourcebibliotheek-gebruiken) e [Gerenciar e compartilhar bibliotecas de recursos](docs://howto-bibliotheken-beheren). No topo há um aviso colorido: *Isto edita a biblioteca e se aplica a todos os projetos — fora do desfazer.* A tabela tem os mesmos campos da visualização *Projeto*, com estas diferenças:

- Não há coluna *Total*: isso é um cálculo de um só projeto.
- A coluna *Equipe* aparece assim que a biblioteca tiver recursos.
- A coluna *Calendário* oferece os calendários da biblioteca, com *Sem calendário* como padrão.
- **Atribuir ao projeto** — coloca o recurso no projeto, com uma cópia do seu calendário. Informa *Adicionado.* ou *Já está no projeto.*
- **Excluir** — pergunta *Remover “…” da biblioteca? Isto se aplica a todos os projetos e não pode ser desfeito.*
- Sem recursos, aparece *Ainda não há recursos no pool.*

## A visualização Ocupação

Uma visão somente leitura de todos os documentos abertos: quais recursos da biblioteca estão reservados onde. Não há botão para um novo recurso. Veja [Usar a visão geral de ocupação](docs://howto-bezettingsoverzicht-gebruiken).

- **Tabela** — por recurso da biblioteca: *Nome*, *Documentos* (o número de documentos em que ele está), *Período* e *Pico / Capacidade* (a carga combinada mais alta em relação à capacidade naquele dia). Um *N dias com reserva dupla* em vermelho significa que, em vários documentos, o recurso tem mais do que sua capacidade. A seta ao lado de um nome expande os documentos, cada um com período e pico; um clique em uma linha mostra o histograma desse recurso (*Selecione um recurso para ver o histograma.*).
- **O que conta** — apenas documentos abertos neste aplicativo (*Esta visualização só enxerga os documentos abertos neste aplicativo.*). Um documento que não foi calculado recebe uma mensagem na sua linha. O documento ativo conta com seus últimos valores calculados (*Desatualizado: estes são os últimos valores calculados — pressione F5 neste documento.*). Outro documento é calculado antecipadamente pela visualização (*Calculado antecipadamente para esta visualização — o próprio documento continua mostrando datas mais antigas até você pressionar F5 nele ou ativar “Calcular automaticamente”.*); se *Calcular automaticamente* estiver ativo, a visualização de fato calcula esses documentos. Se o cálculo falhar, o documento não conta (*Não contabilizado: cronograma não calculado — ative este documento e pressione F5.*). Sem recursos reservados, aparece *Nenhum recurso da biblioteca reservado nos documentos abertos.*
- **Ordem** — recursos com reservas duplas ficam no topo, primeiro os com mais dias de conflito, depois em ordem alfabética.

## O painel de recursos lateral

Uma lista compacta na coluna da direita, ao lado do painel *Propriedades*. Por recurso: uma amostra de cor, o nome (somente leitura), um triângulo vermelho *Superalocado* assim que o recurso tiver pelo menos um dia sobrealocado, e *Unidades máx* para editar. Se houver uma seleção de tarefas, somente os recursos dessas tarefas aparecem. No cabeçalho estão *Painel completo* (abre o painel completo) e *Fechar painel encaixado*. Sem recursos, aparece *Ainda não há recursos. Adicione um para começar.*

## O histograma

Uma faixa sob o Gantt que mostra a carga de um recurso por dia. Ative ou desative com *Recursos › Histograma › Histograma* ou *Exibição › Painéis › Histograma*. Padrão: desativado; sua escolha fica lembrada. A altura é de 160 pixels por padrão e pode ser arrastada na borda entre o Gantt e o histograma.

- **Seletor** — à esquerda, sob a tabela de tarefas, há uma lista: *Todos os recursos* fixado no topo, abaixo dele uma linha por recurso. Um clique escolhe a linha, as setas do teclado percorrem a lista, e *Recursos › Histograma › Anterior* e *Próximo* fazem o mesmo. Um ponto vermelho ao lado de uma linha significa que esse recurso tem pelo menos um dia sobrealocado; para *Todos os recursos*, o ponto considera apenas os recursos que não são material. Se houver uma seleção de tarefas, a lista contém apenas os recursos dessas tarefas; se o recurso escolhido ficar fora dela, a faixa mostra temporariamente *Todos os recursos* da seleção.
- **Barras** — uma barra por dia: a carga em unidades. Uma linha mostra a capacidade; a parte da barra acima da capacidade fica vermelha. No canto superior esquerdo está o valor mais alto com *unidades*. *Todos os recursos* soma a carga e a capacidade de todos os recursos, exceto material.
- **Dica** — mantenha o mouse parado por um momento sobre um dia: *N tarefas contribuem em {date}* com os nomes de no máximo oito tarefas. Para um recurso escolhido e um dia em que o calendário dele não trabalha, também aparece *Não trabalha neste dia segundo o calendário "…"*.
- **Mensagens na faixa** — *Recalcule (F5) para mostrar a carga* enquanto não houver carga, *Ainda não há recursos* sem recursos, e *⚠ Cronograma desatualizado — recalcule (F5)* no canto superior direito quando o cronograma está desatualizado.
- **O que conta** — as unidades por dia de cada atribuição, distribuídas pelos dias úteis da tarefa conforme a *Curva* (ou a *Distribuição de horas*); somente tarefas-folha e nenhum marco. A carga é atualizada após *Calcular* e após alterações em recursos e atribuições; se você alterar as datas das tarefas, isso só conta após *Calcular*.

## Sobrealocação

Um recurso está sobrealocado em um dia se a carga dele for maior que a capacidade. A capacidade é *Unidades máx* (com as etapas de capacidade) em um dia útil do calendário dele, e 0 em um dia de folga. Material conta aqui. O motivo é ou capacidade insuficiente, ou um dia em que o recurso não trabalha segundo o calendário dele.

Onde você vê:

- **Recursos › Sobrealocação** — o número de recursos sobrealocados, ou *Nenhuma*.
- **Barra de status** — *N recurso(s) superalocado(s)*; um clique abre o painel *Avisos*.
- **Avisos** — uma linha por recurso *Superalocado durante N dia(s) (primeiro – último)*, com *o recurso não trabalha esses dias segundo o seu calendário* acrescentado se todos os dias forem de folga, ou *dos quais N dia(s) o recurso não trabalha segundo o seu calendário* para uma mistura. Veja [Notificações e avisos](docs://ref-meldingen).
- **Histograma** — as partes vermelhas das barras e o ponto vermelho no seletor.
- **Painel de recursos lateral** — o triângulo *Superalocado*.

O nivelamento pode resolver a sobrealocação fazendo as tarefas começarem mais tarde. Por padrão, a data de término do projeto pode mudar; com suavização ela permanece dentro da folga. O nivelamento não resolve um recurso que precisa trabalhar em um dia de folga. Veja [Resolver sobrealocação](docs://howto-overbezetting-oplossen).
