# Importar progresso de uma planilha

Objetivo: colocar no planejamento, de uma vez, o progresso que a equipe de obra preenche em uma planilha, sem clicar em cada tarefa.

## Quando você precisa disso

Um subempreiteiro ou o responsável de obra não tem o aplicativo, mas informa o estado dele toda semana: quantos por cento estão concluídos, quando começou, quando terminou. Você envia uma planilha com as suas tarefas, ele preenche três colunas e a devolve. A partir daí o aplicativo lê apenas três valores por tarefa: conclusão, início real e término real. O restante do seu planejamento fica intacto.

## Passos

### 1. Defina a data de status e calcule

Defina a data de status como descrito em [Atualizar o progresso](docs://howto-voortgang-bijwerken). O responsável de obra preenche as datas reais até esse dia, inclusive. Se o planejamento estiver desatualizado, o aplicativo o recalcula antes de a planilha ser criada.

### 2. Crie a planilha

Escolha *Planejamento › Progresso › Exportar planilha de progresso*. O mesmo botão está nas abas *Tabela* e *Relatório*. O aplicativo cria um arquivo do Excel e sugere o nome *(nome do projeto)-progresso.xlsx*; no navegador, o arquivo vai para os seus downloads. A planilha também está em *Arquivo › Exportar*, como *Planilha de progresso (Excel)*.

A planilha tem oito colunas visíveis. Os nomes das colunas permanecem em inglês, com uma breve instrução no idioma do aplicativo depois deles:

- `OPS Task ID`, `WBS` e `Name` servem apenas para reconhecer a tarefa. Não os altere.
- `Start` e `Finish` são as datas planejadas, apenas para informação. O aplicativo nunca as grava de volta.
- `Completion (%)`, `Actual Start` e `Actual Finish` são os campos que você preenche.

A planilha também tem uma coluna oculta e bloqueada, `OPS Export`. Ela guarda o que o planejamento dizia sobre cada tarefa na exportação. Assim o aplicativo consegue ver o que mudou desde a exportação ao ler a planilha (veja *Alterações desde a exportação*).

A planilha está protegida, sem senha: só as três colunas de preenchimento podem ser editadas. O Excel verifica se uma porcentagem está entre 0 e 100 e se uma data real é uma data. Uma fase (tarefa de resumo) fica em cinza com *— tarefa de resumo: não preencher*.

### 3. Peça o preenchimento

Para cada tarefa, o responsável de obra preenche:

- `Completion (%)`: de 0 até 100, inclusive. São permitidas casas decimais, por exemplo 33,3.
- `Actual Start` e `Actual Finish`: como data, no formato da sua configuração regional.

O que ficar vazio não altera nada. Assim, uma célula vazia também não apaga um progresso existente; isso só pode ser feito no aplicativo. Uma tarefa que ainda não começou ele deixa totalmente vazia.

### 4. Leia a planilha

1. Escolha *Planejamento › Progresso › Atualizar o progresso a partir de uma planilha* (também nas abas *Tabela* e *Relatório*), ou *Arquivo › Importar › Atualizar o progresso a partir de uma planilha*. A janela *Atualizar o progresso a partir de uma planilha* é aberta.
2. Clique em *Escolher arquivo…* e escolha o arquivo `.xlsx` preenchido.
3. Se as datas estiverem gravadas como texto na planilha e forem ambíguas, o aplicativo pergunta *Dia primeiro ou mês primeiro?*, com a data do seu arquivo lida de duas formas. Clique na data correta.
4. Agora você vê uma prévia. No topo há quatro contadores: *Aplicadas*, *Sem alteração*, *Aguardando vínculo* e *Recusadas*. Abaixo, por tarefa, aparece o que muda, por exemplo *Conclusão: 0% → 100%*.
5. Verifique a prévia e clique em *Aplicar*. A janela mostra *Resultado*, com os contadores e as linhas recusadas e o motivo. Termine com *Fechar*.

Você não pode pular a prévia. O botão *Aplicar* fica desativado enquanto não houver nada a aplicar, ou enquanto um conflito não tiver uma escolha (veja *Alterações desde a exportação*).

### 5. Recalcule o planejamento

Ler a planilha não recalcula o planejamento sozinho. Pressione **Calcular** (F5), por exemplo em *Planejamento › Agendamento › Calcular*, a menos que *Calcular automaticamente* esteja ativado.

## Linhas que não se encaixam simplesmente

O aplicativo vincula cada linha a uma tarefa, primeiro pelo `OPS Task ID` e, se não houver, pelo número EAP.

**Vínculo incerto.** Se o aplicativo encontrou a tarefa apenas pelo número EAP, a linha fica em *Vínculo incerto*, com *Confirmar* e *Alterar*. A linha também é aplicada se você não fizer nada; por isso confira se a tarefa está certa. *Confirmar* tira a linha desta lista; não altera nada do que é aplicado. *Alterar* permite escolher outra tarefa. Com *Remover vínculo* você desfaz um vínculo que você mesmo fez. Observação: uma planilha de outro projeto com os mesmos números EAP também é vinculada, em *Vínculo incerto*, e aplicada quando você clica em *Aplicar*.

**Aguardando vínculo.** Se o aplicativo não encontrou nenhuma tarefa, ou encontrou várias com o mesmo número EAP, a linha fica em *Aguardando vínculo*. A prévia já explica o motivo: *Nenhuma tarefa encontrada para esta linha.* ou *Este código EAP ocorre em várias tarefas — vincule a linha manualmente.* Você também vê o número da linha e, se informado, o `OPS Task ID` da planilha. Se o EAP e o nome estiverem ausentes, esse ID aparece no topo da linha. Em *Escolher uma tarefa…* escolha a tarefa certa; você pesquisa pelo número EAP ou pelo nome. Se você não vincular, a linha é recusada. Uma linha duplicada aparece separadamente com *Outra linha já reivindicou esta tarefa.*

## Alterações desde a exportação

Entre a exportação e a leitura da planilha, você pode atualizar o progresso no próprio aplicativo. Por isso a planilha guarda o estado na exportação, e o aplicativo compara três valores por campo: na exportação, no aplicativo e na planilha. O topo da prévia mostra quando a planilha foi exportada.

- **Só a planilha mudou.** Este é o caso normal de mudança.
- **Só o aplicativo mudou.** A planilha não traz novidade aqui, então o valor no aplicativo permanece. A linha aparece em *Alterado apenas no aplicativo desde a exportação*, por exemplo *Conclusão: na exportação 30%, agora 50%. A planilha não altera isso.*
- **Ambos mudaram, e os valores diferem.** Isto é um conflito. A linha aparece em *Conflitos: alterados no aplicativo e na planilha*, por exemplo *Conclusão: na exportação 30%, no aplicativo 50%, na planilha 40%*. Clique em *Manter aplicativo* ou *Usar planilha* por linha, ou escolha acima da lista em *Todas as linhas:*. *Aplicar* fica desativado até que cada linha tenha uma escolha. Outras alterações na mesma linha passam normalmente.

Se uma data de início ou de término planejada mudou desde a exportação, a linha informa isso. É apenas um aviso: a planilha não altera as suas datas planejadas.

**Linhas sem estado de exportação.** Uma planilha de uma versão antiga, uma planilha feita por você mesmo, ou linhas redigitadas em outro arquivo não têm estado de exportação. O mesmo vale para uma linha que você vincula à mão a outra tarefa. O topo da prévia então mostra *Linhas sem estado de exportação*. O aplicativo compara essas linhas apenas com o planejamento atual: um valor que a pessoa que preenche não tocou pode então restaurar um valor mais recente no aplicativo. Confira essas linhas na prévia.

## Armadilhas e o que o aplicativo faz

Uma linha que não se encaixa é recusada com um motivo. O restante da planilha continua normalmente. Estas são as principais mensagens:

- *A data real é posterior à data de status*. Defina a data de status mais tarde ou corrija a planilha.
- *Esta tarefa está planejada para começar após a data de status: preencha primeiro o início real dela na planilha*. O aplicativo não inventa um início; informe-o na planilha.
- *Porcentagem fora de 0–100. Verifique o separador decimal: em uma planilha com outra configuração regional, "8,38" pode ser lido como 838*
- *Tarefas de resumo não podem receber progresso de uma planilha*. O progresso de uma fase depende das tarefas abaixo dela.
- *O término real é anterior ao início real*.
- *Data ilegível* e *Porcentagem ilegível*.
- *Os valores inseridos se contradizem*. Por exemplo, um término real com uma porcentagem abaixo de 100.
- *Nenhuma tarefa encontrada para esta linha*. A planilha cita um ID de tarefa e um número EAP que não existem neste projeto.
- *Este código EAP ocorre em várias tarefas — vincule a linha manualmente*.
- *Outra linha já reivindicou esta tarefa*. Duas linhas apontam para a mesma tarefa.
- *Recusado pelo planejador*. Outra recusa do próprio planejamento, sem mensagem própria.

Se o arquivo inteiro for recusado, aparece uma destas mensagens na janela: *Este arquivo não tem coluna “OPS Task ID” nem “WBS” para vincular as linhas às tarefas.*, *Este arquivo não tem nenhuma das colunas Conclusão, Início real ou Término real.*, *Este arquivo é grande demais para ser lido como planilha de progresso.* (mais de 16 MB), *Este arquivo tem linhas demais para ser lido como planilha de progresso.* (mais de 50.000 linhas), *Este arquivo está protegido por senha e não pode ser lido.* ou *Não foi possível ler este arquivo como planilha de progresso.*

**Um arquivo CSV.** A planilha de progresso existe apenas como arquivo do Excel. Se você escolher um `.csv`, o aplicativo informa: *Uma planilha de progresso só pode ser lida como arquivo do Excel. Abra este CSV no Excel, salve-o como .xlsx e escolha o arquivo novamente*. Depois desse passo, a planilha não tem estado de exportação (veja *Alterações desde a exportação*).

**Nenhuma data de status.** Se ainda não houver data de status e a importação aplicar progresso, o aplicativo a define como hoje e avisa você. Por isso defina-a você mesmo antes.

**Desfazer tudo de uma vez.** A planilha inteira é uma única etapa para Ctrl+Z.

**Apenas o que você preenche.** Uma linha sem diferença em relação ao planejamento conta como *Sem alteração*. Uma tarefa sem linha na planilha permanece como estava.

## Veja também

- [Atualizar o progresso](docs://howto-voortgang-bijwerken): registrar o progresso no próprio aplicativo.
