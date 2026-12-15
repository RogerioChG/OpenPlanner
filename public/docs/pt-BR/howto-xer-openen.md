# Abrir um arquivo do Primavera P6 (.xer)

Objetivo: abrir um planejamento do Primavera P6 diretamente no aplicativo, sem exportá-lo antes para XML.

## Quando você precisa disso

Um cliente ou a construtora principal trabalha no Primavera e entrega o planejamento dele como arquivo `.xer`. Você quer visualizá-lo, calculá-lo ou acrescentar tarefas a ele. O aplicativo nunca altera o seu arquivo `.xer`. Você cria um novo arquivo `.xer` com *Arquivo › Exportar › Primavera P6 XER*. Do arquivo ele obtém a estrutura da EAP e as tarefas com duração, datas, restrições e progresso, as relações com latência, os calendários e os recursos com suas atribuições, além de códigos de atividade, campos personalizados (UDFs), notas e as configurações de planejamento do P6. Uma tarefa do tipo *Nível de esforço* vira um hammock.

## Passos

1. Escolha *Página Inicial › Arquivo › Abrir* ou pressione Ctrl+O. Escolha o arquivo `.xer`.
2. O aplicativo abre uma aba para cada projeto que tem tarefas. O projeto com mais tarefas é a aba ativa. Uma aba se chama *Nome do projeto (ID do projeto)* quando o ID do projeto no P6 é diferente do nome. *Configurações do projeto* mostra apenas o nome. Se você renomear o projeto, o ID do projeto continua depois dele. Em seguida, uma janela explica brevemente o que o aplicativo assumiu do arquivo e como o salvamento funciona; veja [Abrir e salvar um arquivo](docs://howto-bestand-openen-en-opslaan).
3. Leia a mensagem na parte inferior. Para um arquivo com três projetos, ela pode ter esta aparência: *Arquivo XER aberto: 3 documentos de projeto.* Abaixo dela há linhas que explicam o que o aplicativo fez. Veja o título abaixo.
4. Verifique se há uma barra sob a faixa de opções: *Você está vendo o cronograma como o Primavera o registrou; recalcular deslocaria 1 tarefa.* O Primavera grava no arquivo as próprias datas calculadas. Se o cálculo do aplicativo for diferente delas, o aplicativo mostra as datas do Primavera enquanto você não alterar nada. Uma tarefa iniciada ou concluída fica sempre nas datas reais, como no Primavera. O que isso significa e como você muda para o cálculo próprio do aplicativo está em [Datas como registradas](docs://uitleg-datums-zoals-opgeslagen).
5. Salve seu projeto com Ctrl+S. Como um `.xer` nunca é sobrescrito, o aplicativo pergunta onde deve ficar o novo arquivo IFC. Ele sugere *Nome do projeto (ID do projeto)* como nome do arquivo.

### As linhas abaixo da mensagem

A primeira linha da mensagem indica o número de abas abertas. Abaixo dela aparecem apenas as linhas que se aplicam. Estas merecem sua atenção:

- *Este projeto é calculado como Primavera P6. Altere em Arquivo → Informações do projeto → Perfil de cálculo e opções.* O aplicativo calcula este projeto com as regras de cálculo do Primavera. Com *Abrir perfil de cálculo* você vai até a configuração.
- *1 projeto de linha de base excluído.* e *1 linha de base materializada.* Se um projeto no P6 designa outro projeto como sua linha de base, esse outro projeto não abre como aba própria. Ele se torna a linha de base ativa do projeto que o referencia.
- *Foi usada uma alternativa de proteção para a linha de base.* Se designar linhas de base significasse que nenhum projeto abre, se um projeto se referir a si mesmo ou se projetos se referirem uns aos outros em um ciclo, o aplicativo simplesmente abre todos os projetos e não cria linhas de base.
- *1 relação externa preservada.* Uma relação entre dois projetos. O aplicativo a mantém como dado de origem, mas não a transforma em relação no seu planejamento.
- *12 tarefas mostram as datas como foram registradas pelo Primavera (sem recálculo).* O número de tarefas para as quais a visão *Datas como registradas* mostra as datas do Primavera: toda tarefa para a qual o arquivo registrou datas, não apenas as que diferem.

As demais linhas são diagnósticos da própria leitura. Elas não exigem nada de você:

- o número de projetos encontrados;
- um projeto vazio ignorado;
- uma referência pendente de linha de base ignorada;
- uma codificação de texto diferente de UTF-8 simples (o aviso indica qual: para texto em árabe, cirílico ou grego o aplicativo escolhe a página de código do Windows correspondente; caso contrário, Windows-1252);
- tarefas sem início planejado (elas começam na data de status ou no início do projeto indicado no arquivo);
- contadores de achados nas tabelas, nos calendários e nos números, para valores de campo desconhecidos e para configurações de planejamento do P6 que o aplicativo substituiu por uma escolha segura.

*Saiba mais* abre a Ajuda sobre a abertura de arquivos do Primavera.

## Cuidados e o que o aplicativo faz então

**Nem tudo vira aba ou relação.** Um projeto sem tarefas não abre, um projeto de linha de base não abre como aba própria e uma relação entre dois projetos não se torna relação no seu planejamento. O aplicativo informa isso nas linhas abaixo da mensagem.

**Cada aba é um projeto próprio.** Se você salvar uma delas, o arquivo IFC mantém junto o `.xer` original completo. Se você reabrir esse arquivo IFC depois, o aplicativo ainda conhece as datas do Primavera. Se esse arquivo de origem estiver danificado, ou se outro programa IFC tiver regravado o arquivo, o aplicativo informa: *O arquivo de origem XER incorporado neste arquivo é inutilizável e foi omitido; o projeto em si foi aberto por completo.* O planejamento, o perfil de cálculo e todos os dados do projeto estão completos. O que falta: as datas como o Primavera as armazenou e a procedência da origem para clientes MCP e extensões. Abra novamente o `.xer` original para recuperar o arquivo de origem.

**O arquivo IFC fica maior.** Como o arquivo IFC carrega o `.xer` original inteiro, ele é maior do que um arquivo IFC sem esse arquivo de origem. Com um `.xer` grande, você percebe isso no tamanho do arquivo e no tempo que o salvamento leva. Se um `.xer` abrir vários projetos, cada aba que você salvar carrega o `.xer` inteiro, e não apenas o próprio projeto.

**Uma exportação para CSV, MS Project XML ou P6 XML perde dados.** O aplicativo avisa: *A exportação para CSV perde informações de origem XER.* O IFC não perde nada.

**Um sábado ou domingo livre que não consta do arquivo.** O aplicativo pode tornar esse dia de final de semana livre por conta própria. Nesse caso, o dia recebe o nome *Exceção de calendário (reconstrução de final de semana)* no calendário. O padrão está em [Formatos de importação e exportação](docs://ref-import-exportformaten).

**Folga até o término do projeto, sem data de término.** Se o arquivo não tiver data de término, o aplicativo desliga a opção *Calcular a folga até a data de término do projeto*. Isso conta na linha *N configurações de planejamento do P6 usaram alternativas seguras.* Os detalhes estão em [Formatos de importação e exportação](docs://ref-import-exportformaten).

**Tarefas concluídas na data de status.** Uma tarefa concluída pode aparecer como uma barra estreita na data de status na visão *Datas como registradas*. Isso não é um defeito do seu arquivo. A explicação e a convenção relacionada estão em [Formatos de importação e exportação](docs://ref-import-exportformaten).

**Números com vírgula como separador decimal.** Se o aplicativo não conseguir determinar o separador decimal com segurança, ele não abre o arquivo. Assim, um planejamento com números lidos de forma incorreta nunca é aberto. Peça ao remetente uma nova exportação.

**Um arquivo que o aplicativo não consegue ler.** Você recebe uma mensagem de erro, com o motivo. Alguns exemplos:

- *Este não é um arquivo XER válido ou compatível.*
- *Uma tabela XER não contém colunas obrigatórias.*
- *O projeto P6 neste arquivo XER não contém atividades.*
- *Não é possível determinar com segurança a notação decimal deste arquivo XER.*

Nada é aberto nesse caso. Verifique o arquivo no P6 ou peça ao remetente uma nova exportação.

## Veja também

- [Arquivos e formatos](docs://uitleg-bestanden): por que *Salvar* nunca grava em um `.xer` e o que uma exportação perde.
- [Datas como registradas](docs://uitleg-datums-zoals-opgeslagen): a visão das próprias datas do Primavera.
- [Abrir um arquivo do MS Project (.mpp)](docs://howto-mpp-openen): o mesmo para o MS Project.
- [Planejar uma tarefa em horas](docs://howto-taak-in-uren-plannen): se o arquivo contiver dados em horas.
- [Formatos de importação e exportação](docs://ref-import-exportformaten): por formato, o que é transferido e o que não é.
- [Perfis de cálculo e convenções](docs://uitleg-rekenprofielen): por que um arquivo P6 abre com o próprio perfil de cálculo.
