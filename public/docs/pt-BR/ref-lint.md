# A faixa de opções, aba por aba

A faixa de opções no topo da tela tem abas, e cada aba tem grupos de botões. Este artigo diz, para cada botão, o que ele faz e onde você vê o resultado. Como realizar uma operação passo a passo está nos guias práticos; aqui você consulta o que é um botão. Um botão que só existe ou funciona sob uma condição tem essa condição ao lado dele.

## Como a faixa de opções se comporta

- **Abas** — *Arquivo* fica à esquerda, depois *Página Inicial*, *Planejamento*, *Recursos*, *Exibição*, *Configurações*, *Tabela*, *IFC*, *Relatório* e, somente com a conexão MCP ativada, *MCP*.
- **Trocar com a roda do mouse** — gire a roda do mouse sobre a faixa de opções, sobre as abas ou sobre os botões. Para baixo vai para a próxima aba, para cima para a anterior. Para na primeira e na última aba. *Arquivo* não está incluída. Para desligar: *Configurações do aplicativo*, grupo *Espaço de trabalho*, [Trocar abas com a roda do mouse](settings://ribbonWheel).
- **Janela estreita** — quando a faixa de opções não cabe, os botões encolhem para um ícone da direita para a esquerda. O nome passa então a ser a dica de ferramenta do botão. Todo botão sem dica própria mostra o seu nome.
- **Recolher a faixa de opções** — a pequena seta no canto inferior direito da faixa de opções a transforma em uma tira plana, só com ícones. Os grupos *Linhas de base e progresso* e *Conexão* da aba MCP então desaparecem atrás de um único botão com janela suspensa. Padrão: expandida. Sua escolha fica salva.
- **Botões de extensão** — uma extensão pode adicionar um grupo próprio no fim de uma aba. Esse botão faz o que a extensão lhe deu.

## Arquivo

Ao clicar em *Arquivo*, uma tela própria (o Backstage) toma conta do espaço de trabalho. Ela não tem faixa de opções. *Voltar* a fecha. Se você alterou algo em *Configurações do projeto* e não o aplicou, o aplicativo pergunta primeiro o que fazer com isso.

- **Novo** — abre a janela *Novo projeto* e fecha o Backstage. Os campos estão em [Novo projeto e Configurações do projeto](docs://ref-projectinfo).
- **Abrir** — escolhe um arquivo e o abre como documento. Fecha o Backstage.
- **Recentes** — uma lista de projetos abertos recentemente; um clique abre um deles, o X à direita tira um da lista e *Limpar lista* tira todos. Visível somente quando o ambiente pode reabrir arquivos: no aplicativo de desktop e em navegadores que oferecem acesso a arquivos, como Chrome e Edge. Em outros navegadores o botão existe, mas a página fica vazia.
- **Salvar** — atualiza o arquivo do projeto quando o aplicativo pode gravar nele. Após importar CSV, XML, MPP ou XER, o aplicativo salva o planejamento em um novo arquivo IFC. Salvar localmente no Firefox baixa uma cópia.
- **Salvar como** — salva uma cópia do planejamento. Com a configuração experimental *Abrir e salvar IFCX* ativada, você também pode escolher o tipo de arquivo no aplicativo de desktop. Veja [Abrir e salvar um arquivo](docs://howto-bestand-openen-en-opslaan).
- **Exportar** — cartões por formato de exportação, com uma descrição. Um clique converte o projeto e o salva, e leva você de volta para *Página Inicial*. Se o planejamento tiver um ciclo, o erro aparece no Backstage e você permanece ali. Se o projeto estiver vinculado a uma biblioteca de recursos, abaixo aparece a caixa de seleção *Salvar também o arquivo de biblioteca*; ela só funciona no cartão IFC.
- **Importar** — no topo, o cartão *Atualizar o progresso a partir de uma planilha* (desativado sem tarefas); abaixo, os importadores que as extensões adicionam.
- **Imprimir** — o botão *Abrir visualização de impressão* leva você à aba *Relatório*.
- **Configurações do projeto** — os metadados e o perfil de cálculo deste projeto. As alterações só têm efeito após *Aplicar*. Veja [Novo projeto e Configurações do projeto](docs://ref-projectinfo) e [Perfis de cálculo e convenções](docs://uitleg-rekenprofielen).
- **Configurações do aplicativo** — as mesmas configurações da janela *Configurações do aplicativo*.
- **Extensões** — gerenciamento e instalação de extensões; veja [Instalar e gerenciar uma extensão](docs://howto-extensie-installeren).
- **Biblioteca** — gerenciamento de bibliotecas de recursos; veja [Gerenciar e compartilhar bibliotecas de recursos](docs://howto-bibliotheken-beheren).
- **Ajuda** — a documentação integrada, também com F1. O campo de pesquisa busca em títulos, cabeçalhos e no próprio texto. Os artigos estão em quatro seções: *Tutoriais*, *Guias práticos*, *Explicações* e *Referência*. Em *Idioma da documentação* você escolhe *Seguir o idioma do aplicativo* ou um idioma da lista. Holandês e inglês são os idiomas de origem; os outros idiomas têm os artigos que já foram traduzidos. Se um artigo estiver ausente no seu idioma, você lê a versão em inglês, com um aviso. A escolha fica salva neste dispositivo, separada do idioma do aplicativo. Você também pode chegar à Ajuda a partir de uma janela ou painel: muitas janelas e os painéis *Propriedades*, *Recursos* e *Avisos* têm um ponto de interrogação no canto superior direito (*Ajuda sobre este tema*), que abre a Ajuda sobre o artigo dessa janela ou painel. Se você digitou algo na janela que ainda não foi salvo, o aplicativo pergunta primeiro *Salvar*, *Cancelar* (descartar o que você digitou) ou *Voltar* (permanecer na janela); depois a janela fecha e a Ajuda abre. Algumas janelas, como *Editar tarefa* e *Nivelar recursos*, sempre perguntam. Sem nada digitado, a Ajuda abre imediatamente.
- **Iniciar tour** — fecha o Backstage e inicia o tour no passo 1.
- **Fechar projeto** — fecha o documento ativo. Se ele tiver alterações não salvas, o aplicativo pede confirmação.

## Página Inicial

### Página Inicial › Arquivo

- **Novo**, **Salvar**, **Abrir** e **Salvar como** — as mesmas ações de *Arquivo*.
- **Recentes** — lista suspensa com os projetos recentes; um clique abre um deles. Visível apenas sob a mesma condição de *Arquivo › Recentes*. Sem arquivos recentes, mostra *Nenhum arquivo recente*.
- **Exportar** — lista suspensa com os formatos de exportação (nomes curtos). Um clique converte o projeto e o salva.

### Página Inicial › Editar

- **Desfazer** — desfaz a última alteração. Desativado quando não há nada para desfazer.
- **Refazer** — restaura a última alteração desfeita. Desativado quando não há nada para refazer.
- **Excluir** — exclui as tarefas selecionadas, junto com as suas subtarefas, em uma única etapa. Desativado sem seleção.

### Página Inicial › Tarefas

- **Tarefa** — adiciona uma tarefa chamada *Nova tarefa*, com duração de 5 dias úteis, começando no início do projeto. (Se você escolheu *Unidade em horas* em *Unidade padrão para novas tarefas* em *Configurações do projeto*, a duração é de 5 horas. Nos perfis P6 e MSP, são 5 dias úteis em horas.) Se uma tarefa estiver selecionada e a exibição for a árvore simples, ela fica logo abaixo da tarefa selecionada mais abaixo (dica de ferramenta *Nova tarefa logo abaixo da seleção*). Sem seleção, ela vai para o final (dica de ferramenta *Nova tarefa no final da lista*). Com uma seleção, mas durante filtragem, agrupamento ou classificação, ela também vai para o final. Uma notificação vermelha então informa que o aplicativo não pode colocá-la abaixo da sua seleção, com o botão *Limpar*. A nova tarefa passa a ser a única seleção, o Gantt vai até ela e o nome fica pronto para ser sobrescrito no painel *Propriedades*.
- **Marco ▾** — uma lista suspensa que coloca um marco (duração 0) no mesmo lugar de *Tarefa*. *Marco* cria um marco do tipo *Automático*, *Marco de início* e *Marco de término* definem o tipo de marco; o novo marco se chama *Novo marco* e recebe a categoria de trabalho *Outro*. *Ponto de inspeção (obrigatório)* cria um marco de término com categoria de trabalho *Inspeção* e o sinalizador *Obrigatório (contratual)*, chamado *Novo ponto de inspeção*.
- **Vincular ▾** — uma lista suspensa com ações fixas; o botão principal nunca muda de sentido. Veja *Planejamento › Relações* para as ações.
- **Dividir tarefa** — liga ou desliga o modo de divisão. Ligado: uma tira sob a faixa de opções explica que você clica em uma barra onde começa a interrupção e arrasta para a direita pela sua duração. Desativado quando o Gantt não está visível (nas abas *Tabela*, *IFC* e *Relatório* e sob o painel de recursos completo); a dica de ferramenta então diz *Disponível apenas quando o gráfico de Gantt está visível*. Veja [Dividir uma tarefa](docs://howto-taak-splitsen).

### Página Inicial › Planejamento

- **Calcular** — calcula o planejamento: datas, folga, caminho crítico e carga de recursos. Com [Calcular automaticamente](settings://autoCalc) (*Configurações do aplicativo*, grupo *Planejamento*, ativado por padrão) isso acontece sozinho após cada alteração; se você desativar, o aplicativo só calcula quando você clicar em *Calcular*. Enquanto o planejamento estiver desatualizado, a barra de status mostra *Desatualizado — recalcule (F5)*.

### Página Inicial › Zoom

- **Zoom +** — aproxima o eixo de tempo em 10 pixels por dia.
- **Zoom -** — afasta o eixo de tempo em 10 pixels por dia.

## Planejamento

### Planejamento › Planejamento

O botão *Calcular* é o mesmo de *Página Inicial*.

- **Mover projeto…** — abre a janela *Mover projeto*. Desativado sem data de início do projeto. Veja [Mover um projeto](docs://howto-project-verplaatsen).
- **Painel de avisos** — mostra ou oculta o painel *Avisos* na coluna da direita. O botão acende enquanto você vê o painel. Ligá-lo expande uma coluna recolhida. O que há nele é descrito em [Notificações e avisos](docs://ref-meldingen).

### Planejamento › Modo de agendamento

- **Manual** — agenda manualmente as tarefas selecionadas: elas mantêm o início e o término atuais, e relações, restrições e o calendário não as movem mais. Acende quando todas as tarefas selecionadas estão agendadas manualmente.
- **Automático** — volta a agendar as tarefas selecionadas automaticamente. Acende quando todas as tarefas selecionadas estão agendadas automaticamente.

Ambos ficam desativados sem seleção. Uma tarefa de resumo e um hammock não se tornam manuais; o aplicativo informa isso. Veja [Agendar uma tarefa manualmente](docs://howto-handmatig-plannen).

### Planejamento › Relações

O grupo tem o botão *Vincular ▾* e o botão *Dividir tarefa* (igual ao de *Página Inicial*). As ações de *Vincular ▾*:

- **Desenhar relação** — liga ou desliga o modo de vínculo; uma marca de seleção aparece quando está ligado, e o botão principal acende. Ligado: você arrasta de uma barra para outra no Gantt para criar uma relação, e uma tira sob a faixa de opções explica como parar (*Parar* ou Esc). Desativado quando o Gantt não está visível.
- **Vincular tarefas selecionadas** — cria uma relação término-início sem latência entre cada tarefa selecionada e a seguinte, na ordem da lista na tela; a de cima se torna a predecessora da próxima, e assim por diante. A ordem dos cliques não conta. Atalho Ctrl+F2. Disponível somente com pelo menos duas tarefas selecionadas (senão, *Selecione pelo menos duas tarefas*) e com a tabela de tarefas visível (senão, *Disponível apenas quando a tabela de tarefas está visível*, por exemplo sob o painel de recursos completo). Se uma tarefa selecionada não estiver visível, por exemplo por causa de um filtro, o botão também fica desativado (*Nem todas as tarefas selecionadas estão visíveis*). Uma relação duplicada ou um ciclo é recusado com uma mensagem; as outras relações são adicionadas mesmo assim.
- **Iniciar juntas** — a tarefa selecionada mais acima na lista é a referência; cada uma das outras tarefas selecionadas recebe uma relação início-início sem latência com ela, de modo que começam ao mesmo tempo depois de *Calcular*. Disponível nas mesmas condições de *Vincular tarefas selecionadas*, sem atalho.
- **Concluir juntas** — igual a *Iniciar juntas*, mas com uma relação término-término sem latência: depois de *Calcular*, as outras tarefas selecionadas terminam ao mesmo tempo que a referência.
- **Atribuir predecessoras…** e **Atribuir sucessoras…** — abrem o bloco *Dependências* no painel *Propriedades*, com um campo de pesquisa para escolher outras tarefas, com tipo e latência; a direção já está definida. Disponível somente com exatamente uma tarefa selecionada (senão, *Selecione exatamente uma tarefa*) e com a tabela de tarefas visível.
- **Adicionar relação externa…** — abre uma janela para adicionar uma predecessora ou sucessora externa à tarefa selecionada. Disponível somente com exatamente uma tarefa selecionada (senão, *Selecione exatamente uma tarefa*).
- **Atualizar todas as relações externas** — atualiza as âncoras de todas as relações externas e informa no menu quantas foram atualizadas ou estão ausentes. Disponível somente quando o projeto tem relações externas (senão, *Este projeto não tem relações externas*).

Como o aplicativo calcula com relações está em [Criar relações](docs://howto-relaties-leggen).

### Planejamento › Rastreamento de caminho

- **Predecessoras** — destaca no Gantt as predecessoras das tarefas selecionadas, cadeia por cadeia.
- **Sucessoras** — destaca as sucessoras das tarefas selecionadas.

Você pode deixar os dois ligados ao mesmo tempo; um segundo clique em um botão desliga esse lado novamente. As relações determinantes recebem um tom mais forte. Veja [Rastrear um caminho](docs://howto-pad-traceren).

### Planejamento › Calendário

- **Calendário** — abre a janela *Calendários* com a biblioteca de calendários do projeto. Veja [Janelas de calendário](docs://ref-kalenders).

### Planejamento › Estrutura

- **Códigos e campos** — abre a janela *Códigos e campos* para códigos de atividade e campos personalizados. Veja [Códigos e campos personalizados](docs://howto-codes-en-velden).
- **EAP automática** — liga ou desliga a numeração automática dos códigos EAP. Padrão: ligada em um novo projeto. Em um arquivo aberto sem esta configuração: ligada se o arquivo estiver vazio ou se todos os códigos já corresponderem à numeração da árvore; caso contrário, desligada. Ligada: a árvore inteira é renumerada de uma vez, os códigos então acompanham cada alteração de estrutura, e o campo *Código EAP* no painel e na caixa de diálogo fica desativado.
- **Renumerar EAP** — renumera os códigos EAP uma vez, seguindo a posição na árvore (1.2.3). Desativado enquanto *EAP automática* estiver ligada.
- **Modelos** — lista suspensa com modelos de EAP salvos, cada um com seu número de tarefas e relações. Um clique insere o modelo abaixo da tarefa selecionada, ou no nível superior sem seleção. O ícone de lixeira exclui um modelo. Sem modelos, mostra como salvar um (clique com o botão direito em uma tarefa de resumo, *Salvar ramo como modelo*). Veja [Salvar e inserir modelos de EAP](docs://howto-wbs-sjablonen).
- **Aumentar recuo** — torna as tarefas selecionadas subtarefas da tarefa anterior a elas. Desativado sem seleção e assim que você estiver filtrando, agrupando ou classificando; a dica de ferramenta então diz *Não disponível durante filtragem/agrupamento/classificação*.
- **Diminuir recuo** — sobe as tarefas selecionadas um nível, logo após a sua tarefa-pai atual. Mesmas condições de *Aumentar recuo*.

### Planejamento › Linhas de base e progresso

- **Gerenciar linhas de base…** — abre a janela de linha de base. Veja [Salvar e gerenciar uma linha de base](docs://howto-baseline-opslaan-en-beheren).
- **Data de status** — a data até a qual você mede o progresso. Digite uma data; o X (*Limpar data de status*) a remove. Se o calendário do projeto tiver faixas de tempo de trabalho, o aplicativo calcula em horas e um campo de hora aparece ao lado da data (o MS Project costuma guardar 17:00). A hora então conta: 12:00 em vez de 17:00 dá meio dia de trabalho restante diferente. Sem faixas de tempo de trabalho, o aplicativo calcula em dias inteiros e não há campo de hora. Efeito: o progresso é medido até essa data, e a linha de data de status e a linha de progresso no Gantt ficam sobre ela. Veja [Atualizar o progresso](docs://howto-voortgang-bijwerken).
- **Modo de progresso** — uma escolha entre *Lógica retida* e *Substituição do progresso*. Padrão: *Lógica retida*. Efeito: com *Lógica retida*, o trabalho restante de uma sucessora iniciada segue a relação; com *Substituição do progresso*, o trabalho restante começa na data de status, sem esperar a predecessora. Veja [Escolher o modo de progresso](docs://howto-voortgangsmodus-kiezen).

Na faixa de opções recolhida, esses três ficam atrás de um único botão com bandeira intitulado *Linhas de base e progresso*.

### Planejamento › Progresso

- **Exportar planilha de progresso** — gera uma planilha `.xlsx` com as tarefas, para preencher o progresso fora do aplicativo. Desativado sem tarefas.
- **Atualizar o progresso a partir de uma planilha** — abre a janela de importação para uma planilha devolvida. Desativado sem tarefas. Veja [Importar o progresso de uma planilha](docs://howto-voortgang-importeren).

Este grupo também está em *Tabela*.

## Recursos

### Recursos › Gerenciar

- **Recursos** — abre o painel completo de recursos; ele ocupa a área de trabalho. Fica destacado enquanto você vê esse painel. Veja [Painel de recursos](docs://ref-resourcepaneel).
- **Painel de recursos lateral** — ancora o painel compacto de recursos na coluna da direita, ao lado do Gantt. Fica destacado enquanto o painel lateral estiver visível; um segundo clique o fecha. O painel mostra apenas nome, cor, um aviso de sobrealocação e *Unidades máx*, e, com uma tarefa selecionada, somente os recursos dessas tarefas.
- **Novo recurso** — abre o painel completo de recursos com uma linha de rascunho vazia para um novo recurso. Nada é criado até você digitar um nome; se clicar em outro lugar, não fica nada para trás. O recurso vai para a biblioteca de recursos ou para o projeto, conforme a exibição.

### Recursos › Atribuição

- **Atribuir ▾** — atribui um recurso à tarefa selecionada. Só fica disponível com exatamente uma tarefa selecionada que seja uma tarefa final e não um marco; caso contrário, o botão fica cinza. No menu, primeiro defina *Unid./dia* (padrão 1) e *Curva* (padrão *Uniforme*); um clique em um recurso o atribui com esses valores. O menu lista apenas os recursos que ainda não estão na tarefa. Veja [Atribuir recursos com uma curva](docs://howto-resource-toewijzen).

### Recursos › Histograma

- **Histograma** — mostra ou oculta a faixa de histograma sob o Gantt. Padrão: desativado. Sua escolha fica guardada.
- **Anterior** e **Próximo** — percorrem os recursos no seletor da faixa de histograma, com *Todos os recursos* como uma etapa extra no ciclo. Desabilitados quando o histograma está desativado ou o projeto não tem recursos.

### Recursos › Nivelamento

- **Nivelar…** — abre a janela *Nivelar recursos*. Veja [Resolver a sobrealocação](docs://howto-overbezetting-oplossen).
- **Limpar nivelamento** — remove os atrasos e as interrupções que o nivelamento aplicou. Desabilitado quando nenhuma tarefa tem resultado de nivelamento.

### Recursos › Sobrealocação

- **Sobrealocação** — não é um botão, mas um contador: o número de recursos com pelo menos um dia sobrealocado, ou *Nenhuma*. Fica vermelho com um ícone de aviso assim que houver algum. O número é atualizado depois de *Calcular* e após alterações em recursos e atribuições; se você alterar as datas das tarefas, isso só é contado depois de *Calcular*.

## Exibição

### Exibição › Escala temporal

- **Zoom +** e **Zoom -** — ampliam ou reduzem o eixo de tempo em 10 pixels por dia.
- **Redefinir** — define o zoom de volta ao padrão de 30 pixels por dia.
- **Ajustar ao projeto** — amplia e rola a tela para que o projeto inteiro caiba na área visível.
- **Escolha de escala** — uma lista com *Ano*, *Trimestre*, *Mês*, *Semana*, *Dia* e *Hora*. Uma escolha define um zoom fixo; o valor exibido acompanha o zoom atual e, abaixo dele, esse zoom é mostrado em pixels por dia.

### Exibição › Exibir

- **Colunas…**, **Filtro…**, **Agrupar…** e **Classificar…** — só ficam visíveis quando [Mostrar botões da exibição clássica](settings://classicViewControls) estiver ativado (*Configurações do aplicativo*, grupo *Avançado*). Padrão: desativado. *Colunas…* leva você para *Tabela* e abre ali o seletor de colunas. *Filtro…* abre a janela de filtro imediatamente, desde que não haja filtro salvo; com filtros salvos, abre um menu com *Filtro…*, *Limpar* (somente quando um filtro está ativo) e os filtros salvos. *Agrupar…* permite dois níveis. *Classificar…* permite mais níveis. Um botão fica destacado quando essa configuração de exibição está ativa. Na faixa de opções atual, você faz isso com os botões de layout; veja [Criar e usar um layout](docs://howto-layouts-gebruiken).

### Exibição › Estrutura de tópicos

- **Recolher** — recolhe as tarefas de resumo selecionadas; sem seleção, todas elas. Séries de marcos colocados diretamente um abaixo do outro são recolhidas junto com elas em uma única linha. Em uma exibição agrupada, recolhe todos os grupos, e uma seleção não tem efeito.
- **Expandir** — o inverso.

### Exibição › Layout

- **Botões de layout** — cada layout é um interruptor com um ícone e um nome. *Diagrama de recursos* está incluído. Um clique liga o layout, outro clique o desliga e devolve a exibição de antes do clique. Layouts com partes diferentes podem estar ligados ao mesmo tempo. Clique com o botão direito em um layout: *Editar…*, *Duplicar* e *Excluir* (depois de confirmação). Um layout incluído só pode ser duplicado.
- **Novo layout** — abre a janela de layout para um novo layout.

### Exibição › Apresentação

- **Apresentação** — liga ou desliga o modo de apresentação (Esc para sair; no aplicativo para desktop, também F11): somente o Gantt ocupa a tela. Veja [Apresentar em uma tela grande](docs://howto-presentatie).
- **Vista dividida** — divide o Gantt em duas janelas de tempo que começam ambas com o seu zoom e a sua posição atuais (proporção de 50 por cento), ou volta a deixá-lo em uma só. Padrão: desativado. Veja [Usar a vista dividida e o minimapa](docs://howto-split-view-en-mini-map).
- **Minimapa** — mostra ou oculta o minimapa. Padrão: desativado. Sua escolha fica guardada.

### Exibição › Painéis

- **Propriedades** — mostra ou oculta o painel *Propriedades* na coluna da direita. Padrão: ativado. Veja [Diálogo de tarefa e painel de propriedades](docs://ref-taak-eigenschappen).

Os botões *Recursos*, *Painel de recursos lateral* e *Histograma* são iguais aos de *Recursos*, e *Painel de avisos* é igual ao de *Planejamento*.

**A coluna da direita.** A coluna à direita do Gantt aparece assim que pelo menos um dos painéis *Propriedades*, *Painel de recursos lateral* ou *Avisos* estiver ligado. Se nenhum estiver ligado, não há coluna. Se um painel completo ocupar a área de trabalho, por exemplo o painel completo de recursos, a coluna desaparece. Só na guia *Tabela* ela permanece.

- **Largura** — arraste o divisor entre a área de trabalho e a coluna. Uma largura vale para todos os painéis da coluna.
- **Divisão** — se dois painéis estiverem ligados, arraste a borda entre eles. Se um estiver ligado, esse painel ocupa a coluna inteira.
- **Recolher** — o botão *Recolher a coluna lateral* no cabeçalho oculta a coluna. Uma faixa estreita com o botão *Expandir a coluna lateral* a traz de volta, com os mesmos painéis de antes.
- **Fechar** — cada painel tem um botão de fechar no cabeçalho. É a mesma chave do botão da faixa de opções.
- **Painel completo** — no painel de recursos lateral, o botão *Painel completo* abre o painel completo de recursos.

### Exibição › Linha de base e progresso

Este grupo tem o mesmo nome que o grupo de *Planejamento*, mas contém as opções de desenho do Gantt para linhas de base e progresso.

- **Sobreposição de linha de base** — um botão grande em duas partes. A parte superior mostra ou oculta a linha de base ativa como uma faixa estreita sob cada barra de tarefa. Padrão: ativado. Sem linha de base ativa, não há o que ver. A seta ▾ abaixo dele abre o menu *Mostrar no Gantt*: marque até duas linhas de base extras ali. Onde as linhas de base cobrem os mesmos dias, elas dividem a altura da faixa: cada linha de base tem a sua própria linha. A escolha pertence ao projeto. Veja [Salvar e gerenciar uma linha de base](docs://howto-baseline-opslaan-en-beheren).
- **Linha de progresso** — desenha uma linha na data de status que se curva para fora em cada tarefa, conforme o seu progresso. Padrão: ativado. Sem data de status, não há o que ver. Quando a linha de progresso está ativada, essa linha também é o marcador da data de status.
- **Linha da data de status** — desenha uma linha tracejada na data de status. Padrão: ativado. Você só a vê quando a linha de progresso está desativada, porque, caso contrário, aquela linha ocupa o seu lugar. O rótulo com a data no cabeçalho permanece enquanto pelo menos uma das duas estiver ativada. O rótulo segue a sua notação de data, por exemplo 20-09-2006. Se o aplicativo calcular em horas, a linha e o rótulo ficam na hora do dia, e o rótulo também mostra a hora, por exemplo 20-09-2006 17:00.
### Exibição › Barras

- **Cores das barras** — escolha como as barras são coloridas: *Caminho crítico* (padrão), *Por tarefa — automático* ou *Por categoria*, com uma escolha de campo. Se esse campo não existir neste projeto, o menu informa que *Categoria de trabalho* é usada temporariamente. Fora de *Caminho crítico*, um contorno vermelho marca o caminho crítico. Em *Caminho crítico*, escolha cores para tarefas críticas, quase críticas e normais; *Restaurar padrão* as redefine. A escolha é salva com um layout. O relatório tem suas próprias cores de barra; somente com *Como no modo de exibição* ele segue esta escolha. Cores muito claras ou muito escuras são ajustadas para continuar visíveis sobre o fundo.
- **Acento de recurso** — desenha uma faixa fina na cor do recurso sob cada barra de tarefa final, dividida na proporção das unidades por dia. Padrão: desativado.
- **Faixa de folga** — desenha a faixa verde após uma barra não crítica, até o término mais tarde da tarefa. Padrão: ativado.
- **Linhas de relação** — mostra ou oculta as linhas de relação entre tarefas. Padrão: ativado. A escolha pertence ao documento e ao layout.
- **Datas ao lado das barras** — coloca um rótulo com o nome e as datas em cada barra, como *Foundation | 05-01-2026 a 09-01-2026*, na sua notação de data. Nada fica à esquerda da barra, para que as linhas de relação que chegam continuem claras. Se o rótulo inteiro couber dentro da barra, ele vai para lá: o nome à esquerda, as datas à direita. Se a barra sair da área visível, conta a parte que você vê. Em uma barra dividida ou em uma barra de várias cores, o nome e as datas precisam ficar sobre uma parte pintada da barra, nunca sobre o intervalo entre as partes; cada um recebe a cor de texto que se lê sobre a cor logo abaixo. Se não couber, o rótulo inteiro vai para a direita da barra; ele nunca é cortado na borda da barra. Um marco recebe uma única data, somente ao lado do nome completo. Uma tarefa que começa e termina no mesmo dia recebe uma única data; se ela começa ou termina durante o dia, os dois horários aparecem, como *05-01-2026 10:00 a 14:00*. Uma tarefa sem data de término mostra apenas a data de início. Se o rótulo não couber mais na parte visível do gráfico Gantt, dentro ou à direita da barra, só o nome é mostrado, como sem datas; um marco com nome, então, mostra apenas o nome. Uma barra de resumo e um hammock sempre levam o rótulo à direita da barra. Padrão: desativado. A escolha vale para o aplicativo, não por documento.

## Configurações

### Configurações › Projeto

- **Configurações do projeto** — abre a janela *Configurações do projeto*: os metadados do projeto e, no bloco *Perfil de cálculo e opções*, como o projeto calcula. Veja [Novo projeto e Configurações do projeto](docs://ref-projectinfo).
- **Configurações do aplicativo** — abre a janela *Configurações do aplicativo* com oito grupos à esquerda e uma barra de pesquisa no topo. As mesmas configurações estão em *Arquivo › Configurações do aplicativo*.

### Configurações › Calendário

O botão *Calendário* é o mesmo que o de *Planejamento*.

### Configurações › Atalhos de teclado

- **Atalhos de teclado** — abre a janela *Atalhos de teclado*.

## Tabela

A guia *Tabela* mostra as tarefas como uma tabela completa, em vez do Gantt. Os grupos *Arquivo*, *Editar*, *Tarefas*, *Agendamento* e *Rastreamento de caminho* são iguais aos de *Página Inicial* e *Planejamento* e atuam sobre a mesma seleção. Não há grupo *Zoom*, porque o zoom só amplia a escala de tempo do Gantt. Os botões *Dividir tarefa* e *Desenhar relação* ficam desabilitados aqui: não há Gantt.

### Tabela › Colunas

- **Colunas…** — abre o seletor de colunas desta tabela. O mesmo seletor abre com o sinal de mais no cabeçalho da tabela. A dica diz *Escolher as colunas da exibição Tabela*. Veja [Ajustar colunas da tabela](docs://howto-tabelkolommen-aanpassen) e [Colunas da tabela](docs://ref-tabelkolommen).

## IFC

A guia mostra o painel IFC na área de trabalho. A faixa de opções não tem botões aqui, apenas a linha de texto *IFC - Industry Foundation Classes, no esquema do projeto (padrão: IFC 4.3 ADD2)*.

## Relatório

A guia mostra a tela de relatório na área de trabalho, com as opções de relatório e *Exportar PDF*. A faixa de opções não tem conteúdo aqui: ela se recolhe aos nomes das guias, para que a página ganhe altura. O grupo *Progresso* fica em *Planejamento* e *Tabela*.

## MCP

A guia *MCP* só existe quando [Permitir conexão MCP](settings://aiMode) estiver ativado (*Configurações do aplicativo*, grupo *Avançado*). Padrão: desativado. Desativá-la remove a guia e interrompe a ponte. Um cliente MCP trabalha com o seu planejamento por meio de uma ponte MCP que você inicia aqui. Veja [Conectar um cliente MCP](docs://howto-ai-assistent-koppelen).

### MCP › Servidor

- **Iniciar ponte** e **Parar ponte** — iniciam ou param a ponte MCP. Ao lado fica o status: *Desativado*, *Ativo na porta …*, *Porta … em uso* (com o motivo) ou *Erro*. Desabilitados na versão web; a dica diz *A ponte só funciona no aplicativo para desktop.* O mesmo status aparece como um ponto com *MCP* na barra de status.

### MCP › Conexão

- **Porta** — a porta da ponte. Padrão: 3877. Só pode ser editada quando o status for *Desativado* (dica *Só pode ser editada enquanto o servidor estiver parado.*).
- **Token** — a senha da ponte, mostrada oculta. Pequenos botões *Mostrar token*/*Ocultar token*, *Copiar* e *Novo token*. *Novo token* pede confirmação antes, porque um novo token interrompe todas as conexões existentes; se a ponte estiver em execução, ela reinicia com o novo token.
- **Conectar** — mostra os dados de conexão: endereço, token, um trecho de configuração e um prompt de conexão que você cola no seu cliente MCP.

### MCP › Segurança

- **Pausar** / **Retomar** — recusa temporariamente todas as alterações feitas pelo cliente MCP; a leitura continua permitida e a ponte permanece ativa. O botão fica vermelho enquanto estiver pausado.
- **Somente leitura** — recusa todas as ferramentas que alteram dados enquanto estiver ativado.
- **Cópia de segurança automática: ativada** / **Cópia de segurança automática: desativada** — grava automaticamente uma cópia de segurança IFC antes da primeira alteração MCP em cada documento. Padrão: ativada.
- **Fazer cópia agora** — grava uma cópia de segurança imediatamente e informa o nome do arquivo. Somente no aplicativo para desktop.
- **Abrir pasta das cópias** — abre a pasta com as cópias de segurança. Somente no aplicativo para desktop.

### MCP › Atividade

- **Painel de atividade** — mostra ou oculta o painel *Atividade MCP* com as chamadas à ponte, com seus argumentos e respostas.
