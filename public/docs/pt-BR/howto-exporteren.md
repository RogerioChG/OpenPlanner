# Exportar

Objetivo: entregar o seu planejamento como arquivo em outro formato, para alguém que não lê IFC ou para outro pacote de software.

## Quando você precisa disso

O consultor trabalha no MS Project, o cliente no Primavera, o subempreiteiro quer as tarefas no Excel, ou você envia um planejamento para um pacote que não consegue lidar com IFC. Use *Exportar* para criar uma cópia no formato escolhido. Use *Salvar* para guardar o planejamento em que você está trabalhando. O que cada formato carrega e o que não carrega está em [Arquivos e formatos](docs://uitleg-bestanden).

## Passos

1. Escolha *Página Inicial › Arquivo › Exportar* e selecione um formato na lista, ou escolha *Arquivo › Exportar*. Lá, cada formato é um cartão com uma breve descrição.
2. Na janela, escolha um nome e um local. O aplicativo sugere o nome do projeto, com a extensão do formato. As planilhas de progresso se chamam *nomedoprojeto-progresso* e abrem na pasta de downloads, quando possível.
3. Confirme. Nenhuma mensagem aparece se a exportação der certo, além das mensagens abaixo. Depois de *Arquivo › Exportar*, você volta à aba *Página Inicial*, mesmo se cancelar a janela. Se cancelar a janela de uma exportação da lista na aba *Página Inicial*, nada acontece.

Se o seu navegador só salva por download (como o Firefox), o arquivo fica na pasta de downloads logo após a etapa 1. Você vê a mensagem *Salvo como download: 'name.xml' agora está na sua pasta de downloads. Este ambiente não permite que o aplicativo grave diretamente no local escolhido.*

### Qual formato você escolhe?

A lista da aba *Página Inicial* e os cartões em *Arquivo › Exportar* oferecem os mesmos formatos:

- *Progresso (Excel)*, no cartão *Planilha de progresso (Excel)*: uma planilha enxuta com id, EAP, nome, datas e conclusão, para enviar a quem preenche o progresso.
- *CSV*: uma lista de tarefas que você pode abrir em uma planilha.
- *MS Project XML*: pode ser aberto no Microsoft Project.
- *Primavera P6 XML*: para o Oracle Primavera P6. Esta opção também tem o rótulo *Experimental*: a exportação ainda não foi testada abrindo o arquivo no próprio Primavera P6. Depois de salvar, o aplicativo informa o que não foi incluído, ou não exatamente.
- *Primavera P6 XER*: para o Oracle Primavera P6, como arquivo `.xer`. Esta opção tem o rótulo *Experimental*: a exportação ainda não foi testada abrindo o arquivo no próprio Primavera P6, e muita coisa não é incluída, ou não exatamente. Depois de salvar, o aplicativo informa o que não foi incluído, ou não exatamente. Verifique o planejamento depois de abri-lo no P6. Se o seu projeto usa um perfil de cálculo diferente de *Primavera P6*, uma breve dica abaixo da opção indica o perfil recomendado. O mesmo vale para *Primavera P6 XML* e para *MS Project XML* com o perfil *Microsoft Project*. Depois de salvar, o aplicativo dá o mesmo conselho em uma notificação. A exportação continua mesmo assim.
- *IFC*: um arquivo de troca com os dados do planejamento, no esquema IFC do projeto (padrão IFC 4.3 ADD2).

### Uma exportação IFC com arquivo de biblioteca

Se o seu projeto está vinculado a uma biblioteca de recursos, a caixa de seleção *Salvar também o arquivo de biblioteca* fica abaixo dos cartões em *Arquivo › Exportar*. Se você marcá-la e escolher *IFC*, o aplicativo pede um local duas vezes: primeiro para o projeto, depois para *nomedoprojeto-biblioteca.ifc*. Essa caixa de seleção só fica em *Arquivo › Exportar*, não na lista da aba *Página Inicial*.

### Restaurar uma planilha de progresso

Você lê uma planilha de progresso preenchida de volta por *Arquivo › Importar*. Veja [Importar progresso de uma planilha](docs://howto-voortgang-importeren).

## Armadilhas e o que o aplicativo faz nesse caso

**Seu projeto não muda.** O arquivo do seu projeto continua o mesmo, e o marcador *Não salvo* permanece se já estava lá.

**Um planejamento desatualizado é recalculado primeiro.** Assim você obtém as datas atuais, mesmo que tenha esquecido de pressionar *Calcular*.

**Uma exportação também aparece em Recentes.** Isso não vale para as planilhas de progresso. Se você abrir uma exportação ali, ela abre como importação desse formato.

**Uma exportação não carrega tudo.** Um arquivo CSV não tem recursos nem restrições; o XML do P6 não tem linhas de base nem prazos. Um arquivo CSV ou XML do MS Project reaberto é calculado como *OpenPlanner*, e um `.xer` ou XML do P6 reaberto como *Primavera P6*. Uma exportação IFC mantém tarefas, relações, calendários, recursos, atribuições, linhas de base e o perfil de cálculo, entre outros dados do planejamento. Se você escolher *Sem modelo da edificação* ou *Salvar também o arquivo de biblioteca*, o arquivo de projeto IFC contém apenas o planejamento. Se o aplicativo reconhecer, ao exportar para `.xer`, dados que não são incluídos, ou não exatamente, ele informa *A exportação XER foi salva. Isto não foi incluído, ou não exatamente:*, com uma linha por tipo, por exemplo *2 prazos*. A mensagem lista somente as perdas que o aplicativo reconhece. Veja [Formatos de importação e exportação](docs://ref-import-exportformaten). Um exemplo com números está em [Arquivos e formatos](docs://uitleg-bestanden).

**Dois formatos com a mesma extensão.** MS Project XML e Primavera P6 XML recebem o nome *nomedoprojeto.xml*. Dê nomes diferentes a eles, senão você não saberá depois qual arquivo é qual formato.

**Um planejamento com dependência circular não é exportado.** O aplicativo calcula primeiro e para se houver um laço. Na aba *Página Inicial* você recebe a mensagem *Não foi possível calcular o planejamento*, com abaixo, por exemplo, *Dependência circular entre tarefas: Set up site → Demolish existing extension → Set up site*. Em *Arquivo › Exportar* só esse segundo texto aparece na página. Resolva o laço e exporte novamente.

**Um projeto do Primavera perde informações de origem.** Se você exportar esse projeto para CSV ou XML do MS Project, o aplicativo informa: *A exportação para CSV perde informações de origem XER.* Para o XML do MS Project ele diz *MSPDI*. O XML do P6 o menciona na sua própria lista. Veja [Abrir um arquivo do Primavera P6 (.xer)](docs://howto-xer-openen).

**Um projeto que você mesmo criou também perde dados.** Se o formato não puder conter algo do seu projeto, como notas, uma restrição secundária ou agendamento manual, o aplicativo informa após a exportação: *Ao exportar para CSV, são perdidos dados que CSV não suporta, como notas ou uma restrição secundária. O arquivo de projeto IFC mantém tudo.* Para o XML do MS Project ele diz *MSPDI*. O XML do P6 e o XER dão uma lista por tipo. O link *Saiba mais* leva a esta página.

**Caracteres que o XML não permite são substituídos.** Um caractere de controle em um nome ou texto, por exemplo vindo de um arquivo CSV importado, não pode estar em um arquivo XML. Para o XML do MS Project e o XML do P6, o aplicativo substitui esse caractere por �. Depois, ele informa: *2 caracteres que o XML não permite foram substituídos por � na exportação.* Para um caractere, diz *1 caractere que o XML não permite foi substituído por � na exportação.* Procure � no arquivo exportado para encontrar o lugar.

**Tarefas divididas perdem as divisões.** O MS Project e o Primavera só conhecem uma divisão como distribuição de horas. Se o seu projeto contiver tarefas divididas sem distribuição de horas, o aplicativo informa após uma exportação para XML do MS Project ou XML do P6: *2 tarefas com interrupções foram exportadas sem elas: o MS Project/P6 só reconhece interrupções como distribuição do trabalho.* Para uma tarefa, diz *1 tarefa com interrupções foi exportada sem elas: o MS Project/P6 só reconhece interrupções como distribuição do trabalho.* Veja [Dividir uma tarefa](docs://howto-taak-splitsen).

**Um planejamento na visão *Datas como registradas*.** Se você exportar para CSV enquanto vê as datas do arquivo de origem, o aplicativo deixa `Critical` e `Total Float` vazios nas tarefas para as quais o arquivo de origem não registrou isso. Veja [Datas registradas](docs://uitleg-datums-zoals-opgeslagen).

## Veja também

- [Arquivos e formatos](docs://uitleg-bestanden): o que cada formato carrega e o que não carrega.
- [Abrir e salvar um arquivo](docs://howto-bestand-openen-en-opslaan): para manter o seu próprio projeto como IFC.
- [Importar progresso de uma planilha](docs://howto-voortgang-importeren): para ler de volta uma planilha de progresso preenchida.
- [Formatos de importação e exportação](docs://ref-import-exportformaten): por formato, o que é transferido e o que não é.
