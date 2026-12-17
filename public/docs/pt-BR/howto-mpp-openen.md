# Abrir um arquivo do MS Project (.mpp)

Objetivo: abrir um planejamento do Microsoft Project diretamente no aplicativo, sem exportá-lo antes.

## Quando você precisa disso

Uma empreiteira, um consultor ou um cliente envia o planejamento como arquivo `.mpp`. Você quer visualizá-lo, calculá-lo ou desenvolvê-lo mais. O aplicativo lê arquivos `.mpp` do MS Project 2010 até a versão 2021, inclusive. Ele apenas lê: não grava arquivos `.mpp` e nunca altera o seu arquivo. Do arquivo ele aproveita o próprio planejamento: tarefas com estrutura, duração e restrições, relações com latência, calendários, recursos, atribuições e progresso. Ele também lê as datas e a folga que o MS Project calculou por conta própria, mas as usa somente para a visão *Datas como registradas*, nunca como entrada.

## Passos

1. Escolha *Página Inicial › Arquivo › Abrir* ou pressione Ctrl+O. Escolha o arquivo `.mpp`.
2. O projeto abre em uma nova aba ou na aba atual, se ela ainda estava vazia e inalterada. O projeto não tem arquivo: *Salvar* depois grava um novo arquivo de projeto (.opn). Uma janela então explica brevemente o que o aplicativo aproveitou do arquivo e como o salvamento funciona; veja [Abrir e salvar um arquivo](docs://howto-bestand-openen-en-opslaan).
3. Leia a mensagem na parte inferior: *Este projeto é calculado como Microsoft Project. Altere em Arquivo → Informações do projeto → Perfil de cálculo e opções.* O aplicativo calcula este projeto com as regras de cálculo do MS Project: o perfil de cálculo *Microsoft Project*. Com *Abrir perfil de cálculo* você vai até a configuração; *Saiba mais* abre a Ajuda sobre perfis de cálculo.
4. Verifique se há uma barra sob a faixa de opções: *Você está vendo as datas como estão registradas no arquivo; recalcular deslocaria 4 tarefas.* Então, nessas tarefas, o resultado do aplicativo difere das datas que o MS Project salvou. Abaixo da mensagem da etapa 3 há também uma linha: *4 tarefas mostram as datas como foram registradas no arquivo (sem recálculo).* O que isso significa e como você alterna para o cálculo próprio do aplicativo está em [Datas como registradas](docs://uitleg-datums-zoals-opgeslagen).

Se o arquivo contiver tarefas com divisões, nivelamento ou planejamento controlado por recursos, é acrescentada outra mensagem, como *Este arquivo do MS Project contém 3 tarefas com um cronograma dividido, nivelado ou controlado por recursos. Elas são importadas e exibidas dessa forma.* Para uma tarefa, a mensagem fica no singular.

## Armadilhas e o que o aplicativo faz então

**Nem tudo vem junto.** Depois de abrir, o aplicativo informa em uma mensagem o que não aproveitou: *Nem tudo deste arquivo MS Project foi importado.* Abaixo dela há uma linha por item, com a quantidade, por exemplo *2 linhas de base não foram importadas.* Para um `.mpp`, a frase sobre o perfil de cálculo da etapa 3 é então a primeira linha desta mensagem. A mensagem permanece até você clicar no X. Se nada se perdeu, você não recebe esta mensagem. Uma linha pode tratar de:

- projetos inseridos (subprojetos): o aplicativo os lê como uma tarefa normal, sem o vínculo com o outro arquivo;
- tarefas externas de outro projeto: o aplicativo as lê como uma tarefa normal;
- linhas de base: de um `.mpp` o aplicativo não aproveita nenhuma linha de base; do XML do MS Project só a Linha de base 0 das tarefas, e dela apenas as datas e a duração (para uma tarefa em horas também a hora; não o trabalho e o custo, nem as linhas de base de recursos e atribuições);
- com XML do MS Project: uma atribuição cuja linha de base tem datas diferentes das da sua tarefa. O aplicativo mantém só a linha de base da tarefa; se forem iguais, nada se perde e o aplicativo não informa nada. Um horário diferente no mesmo dia também conta como diferença;
- campos personalizados com valores, como campos personalizados, valores de uma tabela de consulta e códigos de estrutura de tópicos (o aplicativo não conta campos sim/não em um `.mpp`);
- notas (também uma nota com apenas uma imagem) em recursos e atribuições e, de um `.mpp`, também em tarefas (do XML do MS Project a nota de uma tarefa vem como a descrição dela);
- hiperlinks;
- os custos fixos das tarefas;
- as taxas dos recursos: de um `.mpp` nenhuma taxa, do XML do MS Project só a taxa padrão;
- só com XML do MS Project: tarefas agendadas manualmente que já começaram, não têm um par válido de datas manuais, têm datas manuais que diferem do seu início e término ou do início mais cedo e término mais cedo delas (`EarlyStart`, `EarlyFinish`, quando presentes), ou têm trabalho registrado que começa em um dia de calendário anterior ao da tarefa ou que não mantém horário quando medido a partir do início da tarefa no calendário dela (o aplicativo as agenda automaticamente), texto digitado como início, término ou duração de uma tarefa agendada manualmente (o aplicativo usa as datas do arquivo), tarefas inativas (elas entram no cálculo) e o atraso de nivelamento.

O limiar crítico do MS Project é importado como configuração do projeto, tanto para `.mpp` quanto para XML. Ele continua valendo após o recálculo e o salvamento como arquivo de projeto (.opn).

Um código EAP que você preencheu no MS Project é aproveitado; caso contrário, o aplicativo numera as tarefas conforme a estrutura.

**Um arquivo do MS Project 2007 ou anterior.** O aplicativo o recusa e informa: *Este arquivo .mpp usa um formato antigo (Project 2007 ou anterior). No MS Project, exporte-o como XML (Arquivo → Salvar como → XML) e abra esse arquivo.* Abaixo da mensagem o aplicativo acrescenta um motivo técnico em inglês.

**Um arquivo com senha.** O aplicativo informa: *Este arquivo .mpp está protegido por senha. No MS Project, exporte-o como XML (Arquivo → Salvar como → XML) e abra esse arquivo.* Aqui também a mensagem vem com um motivo técnico em inglês.

**Uma estrutura de arquivo inválida.** Se o contêiner CFB do arquivo MPP não puder ser lido, o aplicativo informa, no idioma da sua interface, que a estrutura do arquivo é inválida, com um diagnóstico CFB técnico em inglês abaixo. Outros arquivos não reconhecidos ainda podem mostrar *Falha ao abrir o arquivo*.

**A rota XML calcula de outra forma.** Se você abrir a exportação XML do MS Project em vez do `.mpp`, o aplicativo calcula com o perfil de cálculo *OpenPlanner* e você não vê a mensagem sobre *Microsoft Project*. As datas podem então sair diferentes do que com o arquivo `.mpp`. Também com a exportação XML, o aplicativo informa o que não aproveita; veja *Nem tudo vem junto*.

**Uma edição faz o MS Project perder o controle.** Se você editar uma tarefa cujo planejamento era controlado pela janela de datas do MS Project, o aplicativo informa uma vez por projeto: *A janela de datas do MS Project não controla mais 2 tarefas após esta edição; a distribuição de horas em si continua valendo e permanece no arquivo.* Para uma tarefa, a mensagem fica no singular.

**Salvar nunca sobrescreve o seu `.mpp`.** O projeto não tem arquivo. *Salvar* pergunta onde deve ficar o novo arquivo de projeto (.opn).

## Veja também

- [Arquivos e formatos](docs://uitleg-bestanden): por que um `.mpp` é apenas lido e o que o salvamento grava.
- [Datas como registradas](docs://uitleg-datums-zoals-opgeslagen): a visão das próprias datas do MS Project.
- [Planejar uma tarefa em horas](docs://howto-taak-in-uren-plannen): se o arquivo contiver dados em horas.
- [Abrir um arquivo do Primavera P6 (.xer)](docs://howto-xer-openen): o mesmo para o Primavera.
- [Formatos de importação e exportação](docs://ref-import-exportformaten): por formato, o que é aproveitado e o que não é.
- [Perfis de cálculo e convenções](docs://uitleg-rekenprofielen): por que um arquivo do MS Project abre com o próprio perfil de cálculo.
