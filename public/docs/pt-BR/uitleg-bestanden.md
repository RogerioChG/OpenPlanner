# Arquivos e formatos

O que existe de fato no arquivo que você salva? E o que acontece com o seu planejamento quando você o exporta para outro programa? Neste artigo você lê como o aplicativo lida com arquivos: o que o aplicativo salva, o que uma exportação leva consigo e em que se diferenciam salvar, salvamento automático e recuperação após falha. O exemplo no final mostra com números o que uma exportação faz.

## O conceito

Por padrão, o aplicativo salva um planejamento no **formato IFC** (`.ifc`), um formato aberto de troca de informações de construção. O aplicativo grava o esquema IFC do projeto, por padrão IFC 4.3 ADD2 (veja [Escolher o esquema IFC](docs://howto-ifc-schema-kiezen)). A aba *IFC* mostra o texto IFC do planejamento. *Gerar IFC* atualiza o texto e *Copiar* o coloca na área de transferência. Use *Aplicar* para substituir o planejamento na aba atual pelo texto editado. O botão fica desativado para um modelo de edificação ou para dados de outro programa.

Com a configuração experimental *Abrir e salvar IFCX* ativada, você também pode salvar um planejamento no **formato IFCX** (`.ifcx`), um formato de troca de informações de construção que ainda está em desenvolvimento. No desktop, use *Salvar como* para salvar seu planejamento em um novo arquivo IFCX e reabri-lo no OpenPlanner. O modelo de edificação ou o arquivo de origem do P6 permanece no arquivo original. Para trocar arquivos com outro programa, use o formato IFC, caso esse programa leia IFC. Uma versão futura do aplicativo pode recusar um arquivo IFCX experimental.

CSV, XML, MPP e XER servem para trocar dados com outros programas. O aplicativo lê CSV, MS Project XML, Primavera P6 XML, arquivos do MS Project (`.mpp`) e arquivos do Primavera (`.xer`). Ele grava CSV, MS Project XML, Primavera P6 XML, arquivos do Primavera (`.xer`) e uma planilha de progresso para Excel. Não é possível exportar para `.mpp`.

Ao exportar para outro programa, o formato de exportação escolhido determina quais dados vão junto. Uma exportação CSV, por exemplo, contém a lista de tarefas. O formato IFC também mantém a lógica, os recursos e os calendários do planejamento.

## Como o aplicativo lida com arquivos

### O que a abertura faz

Ao usar *Arquivo › Abrir*, o aplicativo escolhe o leitor pela extensão. Com um arquivo `.xml`, ele examina o conteúdo para ver se é MS Project XML ou Primavera P6 XML. Para uma extensão desconhecida, o aplicativo tenta ler o arquivo como IFC. Se isso falhar, o aplicativo mostra o motivo.

Cada arquivo abre em uma aba própria. A exceção é uma aba que ainda está vazia e sem alterações: essa aba assume o arquivo. Um único arquivo do Primavera pode gerar várias abas, uma para cada projeto que tenha tarefas.

Depois de abrir, o aplicativo sempre recalcula. Se o arquivo vier de outro programa, as datas podem diferir do que o arquivo indicava. Isso é descrito em [Datas como registradas](docs://uitleg-datums-zoals-opgeslagen).

O **destino de salvamento** é o arquivo que *Salvar* atualiza. Pode ser o arquivo IFC que você abriu, se o aplicativo puder gravar nele. Depois de importar CSV, XML, `.mpp` ou `.xer`, *Salvar* grava o planejamento em um novo arquivo IFC. No Firefox, salvar localmente baixa uma cópia.

Com a configuração experimental *Abrir e salvar IFCX* ativada, *Salvar* atualiza o arquivo IFCX aberto se o aplicativo tiver permissão de gravação. Para um novo arquivo IFCX local, o navegador baixa uma cópia. Para mudar o tipo, use [Salvar como no aplicativo de desktop](docs://howto-bestand-openen-en-opslaan).

### O que o salvamento grava

Ao salvar no formato IFC, o aplicativo mantém dados como:

- tarefas com estrutura, duração, datas e progresso;
- relações com latência, restrições e prazos;
- calendários, recursos e atribuições, incluindo as curvas;
- linhas de base, códigos de atividade, campos personalizados e notas;
- relações externas com outros projetos;
- as configurações do projeto, como a data de status, o perfil de cálculo e as opções de cálculo;
- o vínculo com uma biblioteca de recursos.

O que você define na tela não pertence ao projeto e não vai junto: zoom, posição de rolagem, a tarefa selecionada e as fases recolhidas. As configurações do aplicativo, como idioma e tema, também não estão no arquivo. O aplicativo as guarda por conta própria, no aplicativo ou no seu navegador.

Uma exportação para outro formato não altera o seu projeto. Depois de uma exportação, o projeto continua com o mesmo destino de salvamento e continua marcado como *Não salvo*, se já estava antes.

### O que uma exportação perde

Cada adaptador leva consigo o que o seu formato conhece.

**MS Project XML** leva tarefas, relações, calendários, recursos, atribuições, restrições, prazos e a data de status. Das suas linhas de base, só a ativa vai junto. Códigos de atividade, campos personalizados, notas e relações externas não vão junto. Uma segunda restrição em uma tarefa não vai junto. Uma restrição *Deve iniciar em (MSO)* ou *Deve terminar em (MFO)* sem a opção *Obrigatório (fixação de data)* volta como *Não iniciar antes de (SNET)* ou *Não terminar antes de (FNET)*. *Agendada manualmente* volta apenas para uma tarefa que ainda não começou, cujas datas manuais são iguais ao seu início e término (e ao seu início mais cedo e término mais cedo, quando o arquivo os tiver), e cada um dos seus períodos com trabalho na distribuição por hora começa em um dia de calendário não anterior e mantém algum tempo, medido a partir do início da tarefa, no seu calendário; o *Atraso de nivelamento* de uma tarefa não volta. Um hammock vira uma tarefa comum com datas calculadas.

**Primavera P6 XML** leva tarefas, relações, calendários, recursos, atribuições, restrições e a data de status. Linhas de base e prazos não vão junto, nem códigos de atividade, campos personalizados, notas e relações externas. Um hammock vai junto como *Level of Effort*, como em um `.xer`. O P6 não tem latência em percentual: o aplicativo converte essa latência em um número fixo de dias. Uma latência em dias corridos vira uma latência em dias úteis.

**CSV** é uma lista de tarefas. O arquivo tem estas colunas para cada tarefa: id da tarefa, EAP, nível, nome, duração, início, término, predecessoras, categoria de trabalho, o id de uma categoria de trabalho personalizada (`OPS Custom Task Type ID`), status, conclusão, início real, término real, crítica, folga total e descrição. Recursos, atribuições, calendários, restrições, prazos, linhas de base e a data de status não estão nele. Os cabeçalhos das colunas estão sempre em inglês.

**Uma exportação IFC leva o perfil de cálculo e todas as opções de cálculo.** Se você exportar para CSV ou MS Project XML, o perfil não está no arquivo; das opções de cálculo, o MS Project XML grava no máximo o limiar crítico. Esse arquivo reabre como *OpenPlanner*. Um `.xer` e um Primavera P6 XML reabrem como *Primavera P6*, com as configurações de planejamento do P6 que estão no arquivo. Se o seu projeto foi calculado com *Primavera P6* ou *Microsoft Project*, por exemplo porque veio de um `.xer` ou `.mpp`, as datas podem mudar por causa disso. O que é um perfil de cálculo está explicado em [Perfis de cálculo e convenções](docs://uitleg-rekenprofielen).

Se o seu projeto vier de um arquivo do Primavera (`.xer`), mesmo que você o tenha salvo como IFC no meio do caminho, o aplicativo informa, depois de uma exportação para CSV, MS Project XML ou P6 XML: *A exportação para CSV perde informações de origem XER.* Para MS Project XML, aparece *MSPDI* em vez de *CSV*; para P6 XML, aparece *P6*. Você não recebe essa mensagem para IFC: o arquivo IFC leva junto o arquivo de origem do Primavera. Veja [Abrir um arquivo do Primavera P6 (.xer)](docs://howto-xer-openen).

Duas outras coisas o aplicativo faz com uma exportação. Se o planejamento estiver desatualizado, ele recalcula primeiro e exporta depois. E ele não exporta um planejamento com dependência circular: você recebe uma mensagem com o ciclo, por exemplo *Dependência circular entre tarefas: Set up site → Demolish existing extension → Set up site*.

### Salvar, salvamento automático e recuperação após falha

São três coisas diferentes. Parecem semelhantes, mas gravam em lugares diferentes.

**Salvar** é algo que você faz. O aplicativo grava o seu projeto no seu arquivo e remove a marca *Não salvo*.

**Salvamento automático** vem desativado por padrão, e você o ativa por conta própria em cada projeto. O aplicativo então grava, sem janela, no mesmo arquivo sempre que houver alterações, no máximo uma vez a cada dez segundos. Ele só funciona se o projeto já tiver um arquivo. Veja [Ativar o salvamento automático](docs://howto-automatisch-opslaan).

A **recuperação após falha** está sempre ativa. Assim que houver uma alteração em qualquer lugar, o aplicativo guarda, também no máximo uma vez a cada dez segundos, uma cópia de recuperação de todos os projetos abertos, incluindo projetos que você não alterou pessoalmente. Essa cópia não fica no arquivo do seu projeto: no aplicativo de desktop ela fica na pasta de dados do aplicativo; no navegador, fica no armazenamento do navegador. Na próxima inicialização, o aplicativo oferece essa cópia. Você lê sobre isso em [Recuperar depois de uma falha](docs://howto-herstellen-na-een-crash). A recuperação após falha nunca grava no arquivo do seu projeto.

Como uma cópia é guardada no máximo uma vez a cada dez segundos, você pode perder os últimos segundos de trabalho em uma falha.

### Desktop e navegador

O aplicativo de desktop e a versão do navegador fazem o mesmo com o seu projeto, mas gravam arquivos de maneira diferente.

No desktop, o aplicativo trabalha com caminhos reais. *Salvar* grava diretamente no seu arquivo. Normalmente, o aplicativo primeiro grava em um arquivo temporário ao lado dele (`.ops-save.tmp`) e só depois substitui o seu arquivo, assim uma falha no meio da gravação não corta o seu arquivo antigo. Se você fechar o aplicativo com alterações, ele pergunta, para cada projeto, se você quer salvar. Em um encerramento normal, ele apaga as suas cópias de recuperação.

Em um navegador que consegue guardar arquivos onde você quiser (como Chrome e Edge), você tem uma janela comum de abrir e salvar. Depois disso, *Salvar* grava diretamente no arquivo; para um arquivo que você abriu, o navegador pede permissão uma vez. A lista *Recentes* funciona, apenas com os nomes dos arquivos.

Em um navegador sem essa capacidade (como o Firefox), o aplicativo abre um arquivo pelo seletor de arquivos e salva por meio de um download. Com *Salvar*, a mensagem *Salvo como download: 'name.ifc' está na sua pasta de downloads. …* explica isso uma vez por sessão; com *Salvar como* e exportações, você vê *Salvo como download: 'name.ifc' agora está na sua pasta de downloads. Este ambiente não permite que o aplicativo grave diretamente no local escolhido.* Se o navegador conseguir mostrar uma janela de salvamento, mas não conseguir gravar de volta no arquivo do projeto, *Salvar* pede um local novamente a cada vez. Uma mensagem também explica isso uma vez por sessão. *Arquivo › Recentes* existe, mas abre uma página vazia, e o salvamento automático não está disponível. Você recebe a mesma mensagem em qualquer ambiente que não permita ao aplicativo gravar no local escolhido.

## Exemplo: exportar o projeto de exemplo

Tome como exemplo o projeto *Refurbishment & Extension of a Family Home* (*Arquivo › Exemplos*). Ele tem 20 tarefas, sendo 4 fases e 2 marcos, e 16 relações. Há 6 recursos com 8 atribuições, 1 linha de base e um vínculo com a *Demo resource library*. A tarefa *Demolish existing extension* tem a restrição *Não iniciar antes de (SNET)* em 14 de maio de 2027, e *Handover inspection* tem um prazo em 29 de julho de 2027. O planejamento termina em 7 de julho de 2027.

Veja como o projeto volta de cada formato, medido depois de reabrir o arquivo exportado:

- O arquivo IFC devolve tudo: 20 tarefas, 16 relações, 6 recursos, 8 atribuições, a linha de base, a restrição, o prazo e o vínculo com a biblioteca. O planejamento volta a terminar em 7 de julho de 2027.
- O arquivo MS Project XML também devolve tudo, exceto o vínculo com a biblioteca. O planejamento termina em 7 de julho de 2027.
- O arquivo P6 XML devolve as tarefas, relações, recursos, atribuições e a restrição. A linha de base e o prazo estão ausentes. O planejamento ainda termina em 7 de julho de 2027, porque a restrição continua nele.
- O arquivo CSV devolve 20 tarefas e 16 relações. Recursos, atribuições, linha de base, restrição e prazo estão ausentes, e o projeto se chama *CSV Import*. Sem a restrição, o trabalho avança: o planejamento termina em 2 de julho de 2027, cinco dias corridos antes.

Sem essa restrição, o próprio exemplo também termina em 2 de julho de 2027. Portanto, a diferença vem da restrição que o arquivo CSV não leva.

## Consequências e mal-entendidos

**Manter o seu projeto.** Use *Salvar* para manter o planejamento em que você está trabalhando. O formato IFC também mantém o arquivo de origem de uma importação XER. Use *Exportar* para fazer uma cópia para o programa que vai receber o planejamento.

**Reabrir uma exportação nem sempre dá o mesmo planejamento.** O aplicativo sempre recalcula ao abrir, com o perfil de cálculo que pertence ao formato. Se a lógica estiver faltando, como a restrição no exemplo CSV, ou se o perfil calcular de outra forma, o resultado muda.

**Uma exportação também vai para a lista de recentes.** No desktop e em navegadores com acesso a arquivos, uma exportação acaba em *Recentes*, assim como um projeto salvo (a planilha de progresso não). Se você abri-la ali, ela abre como uma importação desse formato.

**Salvar não é o mesmo que recuperação após falha.** A recuperação após falha ajuda depois de uma falha, mas não substitui salvar. Por isso, salve antes de fechar uma aba ou o aplicativo.

## Veja também

- [Abrir e salvar um arquivo](docs://howto-bestand-openen-en-opslaan): os passos para abrir, salvar e salvar como.
- [Exportar](docs://howto-exporteren): escolher um formato e o que você recebe.
- [Datas como registradas](docs://uitleg-datums-zoals-opgeslagen): por que um planejamento importado pode mostrar outras datas.
- [Caixa de diálogo da tarefa e painel de propriedades](docs://ref-taak-eigenschappen): o que faz uma restrição e, portanto, o que desaparece se ela faltar.
- [Adicionar relações](docs://howto-relaties-leggen): o que é uma latência e como o aplicativo a calcula.
- [Criar um hammock](docs://howto-hammock): o que é um hammock, que uma exportação grava como tarefa comum.
- [Códigos e campos personalizados](docs://howto-codes-en-velden): como trabalhar com códigos de atividade e campos personalizados.
- [Relações externas com outro projeto](docs://howto-externe-relaties): vínculos que o MS Project XML e o P6 XML não levam.
- [Salvar e gerenciar uma linha de base](docs://howto-baseline-opslaan-en-beheren): linhas de base, das quais o MS Project XML leva apenas a ativa.
- [Formatos de importação e exportação](docs://ref-import-exportformaten): por formato, o que é levado e o que não é.
