# Escolher ou criar um perfil de cálculo

Objetivo: decidir quais regras de cálculo um projeto usa. Você escolhe um perfil integrado ou cria um perfil personalizado com as suas próprias convenções.

## Quando você precisa disso

Você abre um projeto que deve calcular como Primavera P6 ou Microsoft Project, ou quer definir uma convenção de forma diferente do que o perfil faz. O que é um perfil e por que as datas podem mudar está em [Perfis de cálculo e convenções](docs://uitleg-rekenprofielen).

## Passos

### Escolher um perfil para um projeto novo

1. Escolha *Página Inicial › Arquivo › Novo*. A janela *Novo projeto* abre.
2. Na lista suspensa *Perfil de cálculo*, escolha o perfil: *OpenPlanner*, *Primavera P6* ou *Microsoft Project*.
3. Crie o projeto. O aplicativo substitui as opções de cálculo que você já tinha preenchido pelos padrões do perfil.

### Trocar o perfil de um projeto existente

1. Escolha *Configurações › Projeto › Configurações do projeto*. Você também pode escolher *Arquivo › Configurações do projeto*.
2. No bloco *Perfil de cálculo e opções*, abra a lista suspensa *Perfil de cálculo* e escolha outro perfil.
3. Clique em **Aplicar**. O aplicativo recalcula o planejamento imediatamente, mesmo que *Calcular automaticamente* esteja desativado. Se tarefas foram deslocadas, o aplicativo informa quantas.

Até você clicar em *Aplicar*, a alteração existe somente no formulário. A troca inteira é um único passo para *Desfazer*. A troca altera apenas as convenções; as suas opções de cálculo permanecem como estão.

### Criar um perfil personalizado

1. No bloco *Perfil de cálculo e opções*, clique em *Novo perfil*, ao lado da lista suspensa.
2. Digite um nome. O aplicativo sugere *Cópia de* seguido do perfil escolhido, por exemplo *Cópia de OpenPlanner*.
3. Clique em *Criar*. A parte *Convenções deste perfil* se expande.
4. Ative ou desative as convenções com as caixas de seleção. O ícone i após uma linha mostra a explicação dessa convenção. Uma convenção que difere da base recebe o rótulo *voltar à base*.
5. Clique em **Aplicar**. Só então o projeto passa a calcular com o novo perfil.

Os três perfis integrados não podem ser alterados. As convenções deles são mostradas apenas para informação.

### Salvar um perfil personalizado como modelo

1. Se necessário, dê outro nome ao perfil personalizado no campo *Nome deste perfil personalizado*.
2. Clique em *Salvar como modelo*. O aplicativo informa que o modelo foi salvo ou por que isso falhou.
3. Em outro projeto do mesmo aplicativo, o modelo está na lista suspensa *Perfil de cálculo*.

Se o perfil depois difere do modelo, um bloco amarelo informa isso. Em seguida, escolha *Atualizar o modelo a partir deste projeto* ou *Atualizar a partir do modelo*.

Você exclui um modelo com *Excluir modelo*. O aplicativo pede confirmação antes.

## Verificar o resultado

- O bloco *Perfil de cálculo e opções* mostra o perfil escolhido.
- Após *Aplicar*, o aplicativo informa as tarefas deslocadas, por exemplo *Após aplicar, 4 tarefas foram deslocadas.*
- Um bloco laranja acima das opções de cálculo informa que as suas opções de cálculo diferem do padrão do perfil. Isso costuma ser intencional. Se quiser o padrão mesmo assim, clique em *Usar as configurações padrão do …*.

## Pontos de atenção e o que o aplicativo faz

**As datas mudam.** Outro perfil pode alterar as datas reais. Verifique o resultado. Se não gostar, escolha *Desfazer*: perfil e datas voltam juntos.

**Um bloco amarelo após Desfazer.** Se você pressionar *Desfazer* ou *Refazer* enquanto Configurações do projeto estiver aberta, o bloco acompanha o estado do projeto. Se você já tiver alterado algo no bloco, a sua escolha permanece. Um bloco amarelo informa então que *Aplicar* restaura essa escolha.

**Pode haver no máximo 100 modelos.** Se já houver 100, o aplicativo não salva o modelo e informa isso. Exclua um modelo antes. Um armazenamento do aplicativo cheio ou ausente também gera uma mensagem.

**Os modelos pertencem ao aplicativo, o perfil ao projeto.** O projeto sempre carrega a própria cópia do perfil. Se você alterar o modelo depois, o projeto não muda junto.

**Configurações de um arquivo de origem.** Se você escolher *Primavera P6* ou *Microsoft Project* para um projeto que vem de outro arquivo, as configurações do arquivo de origem permanecem. Você não pode alterá-las aqui.

## Veja também

- [Perfis de cálculo e convenções](docs://uitleg-rekenprofielen): o que é um perfil e o que ele faz com as datas.
- [Opções de cálculo e convenções](docs://ref-rekenopties-en-conventies): todas as convenções e opções de cálculo em resumo.
- [Escolher o modo de progresso](docs://howto-voortgangsmodus-kiezen): Lógica retida ou Substituição do progresso, separado do perfil.
