# Novo projeto e Configurações do projeto

Os campos da janela *Novo projeto* e de *Configurações do projeto*: o que cada campo faz, qual é o padrão e onde ele tem efeito. São dois lados do mesmo formulário. *Novo projeto* cria um projeto novo e tem alguns campos extras. *Configurações do projeto* altera o projeto que você tem aberto.

## Abertura

**Novo projeto** — *Arquivo › Novo*, Ctrl+N, ou o sinal de mais à direita das abas de documentos (*Iniciar um projeto*, depois *Novo projeto*). A janela abre com o cursor no campo *Nome do projeto*.

**Configurações do projeto** — *Configurações › Projeto › Configurações do projeto* abre o formulário como uma janela intitulada *Configurações do projeto*. *Arquivo › Configurações do projeto* mostra o mesmo formulário na tela *Arquivo*. O bloco *Perfil de cálculo e opções* fica na parte inferior nos dois lugares; o que há nele está em [Opções de cálculo e convenções](docs://ref-rekenopties-en-conventies).

## Criar, Aplicar e cancelar

**Criar** (em *Novo projeto*) cria o projeto. Se a sua aba atual estiver vazia e sem alterações, o aplicativo usa essa aba; caso contrário, o projeto abre em uma nova aba. **Aplicar** (em *Configurações do projeto*) grava as suas alterações no projeto.

- **Somente ao clicar em Aplicar.** Você digita em um rascunho. O projeto só muda quando você clica em *Aplicar*. *Aplicar* grava somente o que você realmente alterou, em uma única etapa em *Desfazer*. Se você clicar em *Aplicar* sem alterar nada, nada acontece e nenhuma etapa é adicionada.
- **Cancelar, o X e Esc** fecham a janela sem salvar nada. Um clique ao lado da janela não a fecha: o que você digitou continua lá.
- **Enter** faz o mesmo que *Criar* ou *Aplicar*, exceto no campo *Descrição* e em uma lista suspensa aberta.
- **Na tela Arquivo**, *Configurações do projeto* mostra *Alterações não aplicadas — clique em Aplicar para mantê-las.* na parte inferior enquanto o seu rascunho for diferente. Se você sair da tela, o aplicativo pergunta se deseja aplicar, descartar ou cancelar. Veja [A faixa de opções, aba por aba](docs://ref-lint).
- **Um perfil de cálculo personalizado sem nome** bloqueia *Aplicar* e *Criar*. Dê um nome a ele ou descarte a alteração.

## Campos nas duas janelas

**Nome do projeto** — o nome do projeto na barra de título, na aba e no nome do arquivo ao salvar. Padrão: vazio. Um campo vazio é permitido: o projeto então se chama *Novo planejamento*, mostrado como texto cinza no campo. Onde: a tela inteira.

**Descrição** — texto livre. Padrão: vazio. Efeito: guardado com o projeto, no arquivo IFC e na exportação para o XML do Primavera P6, e não influencia o planejamento.

**Autor** — texto livre. Padrão: vazio. Efeito: vai para o arquivo IFC e aparece como *Autor:* no cabeçalho de um relatório, onde você não pode alterá-lo.

**Biblioteca de recursos** — a qual biblioteca de recursos o projeto está vinculado. Escolha entre *nenhuma (projeto autônomo)*, as suas bibliotecas existentes, *Recursos industriais (nova biblioteca)* e *+ Nova biblioteca de recursos…*. Padrão: em *Novo projeto* a biblioteca padrão, em *Configurações do projeto* o vínculo atual. Efeito: veja [Usando a biblioteca de recursos](docs://howto-resourcebibliotheek-gebruiken). Com *+ Nova biblioteca de recursos…* você digita um nome em um campo abaixo; a biblioteca só é criada em *Criar* ou *Aplicar*, então cancelar não deixa nada para trás. Com *Recursos industriais (nova biblioteca)* o aplicativo cria, em *Criar* ou *Aplicar*, a biblioteca pronta com ofícios, equipes, equipamentos e calendários de turno da indústria, e vincula o projeto a ela; veja [Gerenciando e compartilhando bibliotecas de recursos](docs://howto-bibliotheken-beheren). Um vínculo em *Configurações do projeto* só é alterado se você mexer neste campo.

**Cliente/organização** — texto livre. Padrão: vazio. Efeito: vai para o arquivo IFC e aparece como *Empresa:* no cabeçalho de um relatório.

**Data de início** — o início do projeto. Padrão: em *Novo projeto*, a data de hoje. O que o campo faz está abaixo, em *O que faz a data de início*.

**Data de término** — o término planejado do projeto. Padrão: vazio. Efeito: é uma informação, não uma exigência: o aplicativo não planeja em direção a essa data. Ela aparece no cabeçalho de um relatório e nas exportações, e determina até que ano os feriados são gerados. Só para um arquivo do Primavera com a configuração *Calcular a folga até a data de término do projeto* (veja [Opções de cálculo e convenções](docs://ref-rekenopties-en-conventies)) é que o cálculo da folga vai até esta data.

**Unidade padrão para novas tarefas** — escolha entre *Unidade em dias* e *Unidade em horas*. Padrão: *Unidade em dias*. Com o perfil *Primavera P6* ou *Microsoft Project* ela fica fixa em *Unidade em horas*. Efeito: veja [Planejar uma tarefa em horas](docs://howto-taak-in-uren-plannen).

**Perfil de cálculo e opções** — em *Configurações do projeto* o bloco inteiro; em *Novo projeto* apenas a lista suspensa *Perfil de cálculo* com *Primavera P6*, *Microsoft Project* e *OpenPlanner*. Padrão: *OpenPlanner*. Escolher um perfil também define as opções padrão desse perfil. Veja [Opções de cálculo e convenções](docs://ref-rekenopties-en-conventies).

## Somente em Configurações do projeto

**Tipo de tarefa padrão** — escolha *Duração e unidades fixas*, *Duração e trabalho fixos*, *Trabalho fixo* ou *Unidades fixas*. Sem uma escolha do projeto, vale *Duração e unidades fixas*. Depois de *Aplicar*, todas as tarefas existentes e novas definidas como *Padrão do projeto* seguem esta escolha; as tarefas com tipo próprio mantêm a sua escolha. A configuração é gravada no arquivo IFC e a alteração é uma etapa em *Desfazer*. Veja [Escolhendo um tipo de tarefa](docs://howto-werkregel-kiezen).

**Tipo de arquivo** — com a configuração experimental *Abrir e salvar IFCX* ativada, este campo mostra IFC ou IFCX. Para mudar o tipo, escolha [Arquivo › Salvar como](docs://howto-bestand-openen-en-opslaan) no aplicativo para desktop. Para um planejamento IFCX, *Esquema IFC ao salvar* determina o esquema que o aplicativo usa se você salvar o planejamento como IFC ou exportá-lo para IFC.

**Esquema IFC ao salvar** — qual esquema IFC fica no cabeçalho do arquivo IFC salvo. Escolha entre *IFC 4.3 ADD2 (padrão)*, *IFC 4.3* e *IFC4*. Padrão: *IFC 4.3 ADD2 (padrão)*; para um planejamento aberto, o esquema do arquivo, se o aplicativo puder gravá-lo. Efeito: só o cabeçalho do arquivo muda, não o conteúdo. Use-o para mesclar o planejamento com um modelo de edificação no mesmo esquema. Se o esquema de um planejamento IFC simples ainda não foi confirmado e for diferente do padrão, o aplicativo pergunta qual esquema usar quando você salvar pela primeira vez. Uma escolha aqui conta como resposta. O esquema fica bloqueado para um modelo de edificação ou para dados de outro programa. Outra escolha aqui não é uma etapa em *Desfazer*: o esquema pertence ao arquivo. Veja [Escolhendo o esquema IFC](docs://howto-ifc-schema-kiezen).

**Usar âncoras de documentos abertos** — uma caixa de seleção, desativada por padrão. Ativada: se um projeto de origem de uma relação externa também estiver aberto no aplicativo com alterações não salvas, as âncoras vêm desse documento aberto. Desativada: as âncoras vêm do arquivo salvo. A configuração é gravada no arquivo IFC e a alteração é uma etapa em *Desfazer*. Veja [Relações externas com outro projeto](docs://howto-externe-relaties).

## Somente na janela Novo projeto

**Modelo de fases** — com quais fases o projeto começa. Escolha entre *Vazio*, *Construção residencial* e *Construção comercial / reforma*. Padrão: *Vazio*. Efeito: *Vazio* gera um projeto sem tarefas. As outras duas opções colocam oito tarefas de fase prontas, cada uma com duração de 5 dias úteis (ou 5 horas se você escolher *Unidade em horas* em *Unidade padrão para novas tarefas*; com P6 ou MSP, 5 dias úteis em horas) e sem relações; você as renomeia, move e estende por conta própria. Para *Construção residencial* são: Preparação do canteiro e fundações, Fundações, Estrutura, Cobertura, Fachada e acabamento, Instalações prediais (MEP), Acabamentos e Entrega. Para *Construção comercial / reforma*: Demolição e retirada, Trabalhos de terra e fundações, Estrutura primária, Fachada e cobertura, Instalações prediais (MEP), Interiores, Comissionamento e testes e Entrega. Os nomes vêm no idioma da interface definido naquele momento. Depois disso eles são dados do seu projeto: se você trocar de idioma depois, continuam como estão. Você também pode escolher um dos quatro modelos industriais: *Projeto EPC*, *Parada de manutenção*, *Montagem eletromecânica* ou *Elétrica e automação*. O projeto então começa com as fases e pacotes de trabalho desse modelo, com durações e relações, e o aplicativo calcula o planejamento imediatamente; veja [Salvando e inserindo modelos de EAP](docs://howto-wbs-sjablonen). Se *Ativar o modo construção* estiver desativado, existem só *Vazio* e os modelos industriais. Veja [Configurações do aplicativo](docs://ref-instellingen).

**Turno** — escolha entre *Turno diurno*, *2 turnos*, *3 turnos*, *24/7*, *Administrativo 44h*, *2 turnos seg–sáb* e *3 turnos 24h seg–dom*. Padrão: *Turno diurno*. Efeito: *Turno diurno* deixa o calendário padrão como está, um calendário de dias úteis de segunda a sexta. As demais opções colocam faixas de tempo de trabalho no calendário do projeto, como os botões de mesmo nome na janela *Calendários*. Esses horários estão em [Definir horários de trabalho](docs://howto-werktijden-instellen).

**Conjunto de feriados** — quais dias de folga o calendário do projeto recebe. Em *País* você escolhe *Brasil* (padrão), *Alemanha*, *Bélgica*, *França*, *Reino Unido*, *Áustria*, *Suíça*, *Estados Unidos*, *Canadá*, *Bolívia*, *Espanha*, *Itália*, *Polônia*, *Portugal*, *Tchéquia*, *Suécia*, *Dinamarca*, *Noruega*, *Finlândia*, *Sem feriados* ou *Personalizado…*. Se o país tiver regiões, é acrescentada uma lista suspensa *Região*. Abaixo dela há uma linha como *36 feriados, 2025–2029*, que você expande para ver a lista. Os anos vão do ano anterior à data de início até o ano seguinte à data de término, ou até três anos após o ano inicial se não houver data de término. *Personalizado…* gera um calendário sem feriados e abre a janela *Calendários* logo após a criação, para que você os preencha por conta própria. O calendário do projeto se chama *Calendário Brasil*, ou *Calendário padrão* se *Ativar o modo construção* estiver desativado; a escolha é então também *Sem feriados*. Como funciona o gerador está em [Gerando feriados e férias da construção](docs://howto-feestdagen-genereren).

## O que faz a data de início

A data de início é a âncora do projeto. Três regras:

- **Tarefas novas começam na data de início.** Uma tarefa que você adiciona recebe o início do projeto como início planejado.
- **Uma tarefa com predecessora nunca começa antes da data de início.** Se o término da predecessora for anterior, a tarefa espera até a data de início. Uma tarefa *sem* predecessora mantém a sua própria data, mesmo que ela esteja antes da data de início. Isso é necessário para mostrar um planejamento do MS Project ou do Primavera do modo como o programa de origem o mostra. Uma restrição *Deve iniciar em (MSO)* ou *Deve terminar em (MFO)* quebra as duas regras: essa tarefa fica na sua data, mesmo que ela caia antes da data de início.
- **Uma data de início posterior move as tarefas soltas.** Se você definir a data de início mais tarde em *Configurações do projeto* e clicar em *Aplicar*, as tarefas sem predecessora e sem uma restrição que defina um limite inferior (*Não iniciar antes de*, *Deve iniciar em*, *Não terminar antes de* ou *Deve terminar em*) que caiam antes da nova data são movidas para essa data, na mesma etapa em *Desfazer*. O aplicativo informa quantas tarefas foram movidas. Isso só acontece quando você altera a data de início por conta própria, nunca ao abrir um arquivo. Definir uma data de início posterior não move o resto do planejamento: *Mover projeto* faz isso, veja [Mover um projeto](docs://howto-project-verplaatsen).

## Veja também

- [Opções de cálculo e convenções](docs://ref-rekenopties-en-conventies): o bloco *Perfil de cálculo e opções*.
- [Perfis de cálculo e convenções](docs://uitleg-rekenprofielen): por que um perfil muda o resultado.
- [Mover um projeto](docs://howto-project-verplaatsen): o planejamento inteiro para outro início.
- [Adicionando tarefas e marcos](docs://howto-taken-en-mijlpalen-toevoegen): começando pelas primeiras tarefas.
- [Gerando feriados e férias da construção](docs://howto-feestdagen-genereren): o conjunto de feriados em detalhe.
- [Escolhendo o esquema IFC](docs://howto-ifc-schema-kiezen): salvar para um modelo de edificação em IFC4.
