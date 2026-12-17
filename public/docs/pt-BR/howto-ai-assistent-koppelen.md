# Conectar um cliente MCP

Objetivo: permitir que um cliente MCP leia e trabalhe no seu planejamento, com clareza sobre o que ele faz e com limites que você mesmo define.

## Rápido: deixe o Claude fazer

Você trabalha com o Claude Desktop ou com o Claude Code? Então o Claude pode instalar a conexão sozinho:

1. Clique em *Copiar prompt* abaixo.
2. Cole o prompt em um novo chat com o Claude e envie.

Em seguida, o Claude instala a extensão para o OpenPlanner e explica o que ela faz durante o processo. Se você precisar fazer algo por conta própria, como clicar em *Instalar* no Claude Desktop, o Claude diz exatamente qual clique fazer. Você não precisa de token para isso.

```prompt
Instale a extensão OpenPlanner para mim, para que você possa ler e alterar meus planejamentos de obra no OpenPlanner. Faça o máximo que puder sozinho. Antes de cada passo, diga em uma frase simples o que você vai fazer e por quê. Se precisar de mim, pergunte uma coisa de cada vez e aguarde minha resposta. Se eu precisar fazer algo sozinho, diga-me exatamente qual clique ou ação fazer e onde.

O que você precisa saber:
- A extensão é um único arquivo, openplanner-<version>.mcpb, na versão mais recente: https://github.com/RogerioChG/OpenPlanner/releases/latest. O link direto está em https://api.github.com/repos/OpenAEC-Foundation/open-planner-studio/releases/latest (o arquivo cujo nome termina em .mcpb). O arquivo é um ZIP.
- A extensão funciona com o aplicativo para desktop OpenPlanner e também sem o aplicativo. Quando o aplicativo está aberto e a ponte MCP está em execução, você trabalha no planejamento aberto no aplicativo. Quando o aplicativo está fechado, você trabalha nos arquivos de planejamento em uma pasta de trabalho que eu escolho.
- A instalação não precisa de token nem de senha. Não me peça nenhum, e não leia nem mostre nenhum.

Se você usa o Claude Desktop:
1. Se você puder baixar um arquivo e abri-lo no meu computador, faça isso com o arquivo .mcpb. Se não puder, me dê o link direto de download e diga-me para clicar duas vezes no arquivo quando o download estiver concluído.
2. Em seguida, o Claude Desktop mostra a extensão OpenPlanner. Diga-me para clicar em Install. Depois, diga-me para escolher, em Working folder, a pasta com meus arquivos de planejamento.
3. Diga-me para iniciar um novo chat e para perguntar a você, lá, quais ferramentas do OpenPlanner você vê.

Se você usa o Claude Code:
1. Verifique se o Node.js 22 ou mais recente está instalado. Se não estiver, diga-me como instalá-lo e pare.
2. Pergunte-me qual pasta contém meus arquivos de planejamento. Essa é a pasta de trabalho.
3. Baixe o arquivo .mcpb e descompacte-o em uma nova pasta própria dentro da minha pasta de usuário. Leia ali o manifest.json: server.mcp_config indica como o servidor é iniciado. Substitua ${__dirname} pela pasta descompactada e ${user_config.workdir} pela pasta de trabalho.
4. Execute claude mcp list. Se já houver um servidor com o nome openplanner, pergunte-me se você pode substituí-lo. Não mostre as configurações dele, pois elas podem conter um token.
5. Adicione o servidor à minha conta de usuário, por exemplo: claude mcp add openplanner --scope user -e OPS_MCP_ROOT=<pasta de trabalho> -- node <pasta descompactada>/server/index.mjs
6. Diga-me para iniciar uma nova sessão do Claude Code e que /mcp ali mostra se o openplanner está conectado.

Se você usa outro lugar, como o claude.ai no navegador, diga-me que isso exige o Claude Desktop ou o Claude Code. Se você não souber onde executa, pergunte-me.

Quando a instalação estiver concluída, explique em poucas frases:
- como eu permito que você trabalhe no aplicativo aberto: no OpenPlanner, escolha Configurações › Projeto › Configurações do aplicativo, grupo Avançado, e ative Permitir conexão MCP. Depois clique em Iniciar ponte na aba MCP.
- que, sem o aplicativo, uma alteração só fica no arquivo depois que você salvar, e que você não sobrescreve um arquivo existente enquanto o aplicativo estiver aberto.
Se um passo falhar, diga-me em uma frase o que deu errado e o que eu posso fazer. Não adivinhe.
```

Você prefere fazer isso sozinho, ou usa outro cliente MCP? Então siga os passos abaixo.

## Quando você precisa disso

Você quer que um cliente MCP leia, analise ou altere seu planejamento. Por exemplo, para que ele esboce uma primeira EAP, corrija tarefas ou explique o caminho crítico. Isso funciona pelo **Model Context Protocol** (MCP): um padrão que permite a um programa de IA, o **cliente MCP**, usar ferramentas de outro programa. Para isso, o OpenPlanner executa um pequeno servidor no seu próprio computador, a **ponte**. Ela oferece um conjunto de ferramentas, todas com um nome que começa com `planner_`: leitura e alteração de tarefas, relações, recursos, calendários, linhas de base, documentos e arquivos. Quais são e o que elas recusam está em [Ferramentas MCP](docs://ref-ai-tools). O cliente MCP trabalha no projeto que você tem aberto, não em uma cópia: uma tarefa que ele adicionar aparece no Gantt imediatamente. Ele usa o mesmo cálculo e o mesmo histórico de *Desfazer* que você.

A ponte só funciona no aplicativo para desktop. Se você permitir a conexão MCP no navegador, verá a aba *MCP*, mas o botão *Iniciar ponte* fica cinza com o texto *A ponte só funciona no aplicativo para desktop.* O restante deste artigo trata do aplicativo para desktop. No navegador, *Fazer backup agora* e *Abrir pasta de backups* também ficam cinzas.

## Passos

### 1. Permitir a conexão MCP

1. Escolha *Configurações › Projeto › Configurações do aplicativo*. Você também pode escolher *Arquivo › Configurações do aplicativo*, ou a engrenagem no topo.
2. Escolha o grupo *Avançado* à esquerda e ative [Permitir conexão MCP](settings://aiMode). A aba *MCP* aparece na faixa de opções.
3. Se quiser que a ponte esteja ativa assim que o aplicativo iniciar, ative também *Iniciar a ponte automaticamente*. Isso só é ativado quando a conexão MCP está ligada e funciona apenas no aplicativo de desktop. Vem desativada por padrão, porque abrir uma porta é uma escolha deliberada.

Se você desativar a conexão MCP, a ponte para e a aba *MCP* desaparece.

### 2. Iniciar a ponte

1. Vá à aba *MCP* e clique em *Iniciar ponte* em *Servidor*.
2. Observe o estado ao lado do botão. Ele diz *Desativado*, *Ativa na porta 3877*, *Porta 3877 em uso* ou *Erro*. Se a inicialização tiver sucesso, aparece *Ativa na porta 3877* e o botão se chama *Parar ponte*. Com *Porta 3877 em uso* ou *Erro*, o botão continua *Iniciar ponte*; veja as armadilhas.

A ponte escuta apenas no seu próprio computador, em uma única porta. Por padrão essa porta é 3877. No grupo *Conexão* você pode escolher outra em *Porta*, mas somente enquanto a ponte estiver parada. A conexão é HTTP simples no seu próprio computador. O aplicativo em si não envia nada para fora. O que o cliente MCP faz com o seu planejamento, por exemplo o que o provedor dele faz com ele, está fora do aplicativo.

### 3. Conectar o cliente MCP

1. Clique em *Conectar* em *Conexão*. A janela *Detalhes de conexão* se abre.
2. Escolha o que o seu cliente precisa, veja abaixo.
3. O token fica oculto. Com o ícone de olho você o mostra. Os botões de copiar sempre copiam o valor real, mesmo que a tela oculte o token.
4. Faça o cliente MCP pedir a lista de ferramentas. Essa verificação também está no prompt de conexão: ele deve ver as ferramentas com o prefixo `planner_`; o número esperado está no prompt de conexão.

A janela oferece quatro formas de conectar:

- *Deixe o Claude fazer*: o mesmo prompt do início deste artigo, com o botão *Copiar prompt*. Serve para o Claude Desktop e o Claude Code. Para isso você não precisa de token.
- *Trecho de configuração*: um trecho de configuração que você cola nas configurações MCP do seu cliente.
- *Prompt de conexão*: um texto que você cola no seu cliente MCP, depois do qual ele se conecta sozinho.
- *Endpoint* e *Autenticação*: os detalhes separados. O endpoint é `http://localhost:3877/mcp` com transporte *streamable HTTP*. Cada solicitação precisa de um cabeçalho `Authorization: Bearer` seguido do seu token. O seu cliente também precisa suportar sessões MCP: ao se conectar, a ponte entrega um código de sessão no cabeçalho `Mcp-Session-Id` e recusa todas as solicitações posteriores sem esse código. O Claude Code e o `mcp-remote` fazem isso sozinhos.

**Conecte-se de novo após uma atualização do aplicativo.** Se o seu cliente MCP já estava conectado a uma versão anterior do aplicativo, ele ainda não envia código de sessão, e a ponte recusa todas as solicitações. Por isso, conecte-se de novo após a atualização: inicie uma nova sessão no Claude Code e feche o Claude Desktop por completo e abra-o novamente.

**Claude Code.** O trecho de configuração se encaixa diretamente no Claude Code. Dê este comando em um terminal, com o seu próprio token no lugar de `<token>`:

```
claude mcp add --transport http openplanner http://localhost:3877/mcp --header "Authorization: Bearer <token>"
```

Você também pode colocar o trecho no arquivo `.mcp.json` na pasta do seu projeto. Nesse caso, não coloque esse arquivo no git, porque o token dá acesso ao seu planejamento. Um servidor do `.mcp.json` precisa ser aprovado na primeira vez no Claude Code.

**Claude Desktop.** Para o Claude Desktop existe uma extensão: o arquivo `openplanner-<version>.mcpb`. O Claude Desktop a instala com um clique duplo. Para isso você não precisa do Node.js. A extensão funciona com o aplicativo e sem o aplicativo. É mais rápido com o prompt do início deste artigo; abaixo estão os passos manuais.

1. Baixe o arquivo `.mcpb` da versão mais recente: `https://github.com/RogerioChG/OpenPlanner/releases/latest`.
2. Dê um clique duplo no arquivo. O Claude Desktop abre e mostra a extensão *OpenPlanner*. Instale-a. Se o clique duplo não funcionar, abra *Configurações › Extensões* no Claude Desktop e instale o arquivo ali.
3. Em *Working folder*, escolha a pasta com os seus arquivos de planejamento. O Claude usa essa pasta somente quando o aplicativo está fechado. Então ele lê e grava apenas nessa pasta.
4. Ative a extensão e inicie um novo chat. Pergunte ao Claude quais ferramentas do OpenPlanner ele vê.

Você não informa token nem porta: enquanto a ponte estiver em execução, a extensão encontra o aplicativo sozinha. Para cada pergunta do Claude, a extensão escolhe de novo:

- *O aplicativo está aberto e a ponte está em execução*: o Claude trabalha no plano aberto no aplicativo. Você vê cada alteração no aplicativo imediatamente.
- *O aplicativo está fechado, ou a ponte está desativada*: o Claude trabalha em um arquivo de planejamento na pasta de trabalho. Uma alteração só entra no arquivo quando o Claude salva o arquivo. Não há salvamento automático. Enquanto o aplicativo está aberto, o Claude não sobrescreve um arquivo existente, mas salva com um novo nome.

Se o aplicativo abrir ou fechar enquanto o Claude trabalha, a extensão troca e avisa o Claude. Então o Claude primeiro escolhe ou abre o plano de novo, e só depois altera algo. Se o Claude ainda tiver alterações sem o aplicativo que não foram salvas, a extensão continua trabalhando sem o aplicativo até que o Claude as tenha salvado. Assim nenhum trabalho se perde. Se a extensão não conseguir alcançar o aplicativo e não houver uma pasta de trabalho utilizável, o Claude vê apenas a ferramenta `open_planner_studio_status`, com uma mensagem que diz o que você deve fazer.

**Claude Desktop sem a extensão.** Se você não puder usar a extensão, conecte o Claude Desktop com a ferramenta externa `mcp-remote`. O trecho de configuração não se encaixa diretamente no Claude Desktop: no arquivo `claude_desktop_config.json` você indica um programa que o Claude Desktop inicia por conta própria, e não um endereço. O `mcp-remote` precisa do Node.js. No Claude Desktop escolha *Configurações › Desenvolvedor › Edit Config*, coloque isto no arquivo (com o seu próprio token) e inicie o Claude Desktop de novo:

```
{
  "mcpServers": {
    "openplanner": {
      "command": "npx",
      "args": ["-y", "mcp-remote", "http://localhost:3877/mcp", "--header", "Authorization:${AUTH_HEADER}"],
      "env": { "AUTH_HEADER": "Bearer <token>" }
    }
  }
}
```

O token está em `env` e não em `args` de propósito: no Windows, o Claude Desktop quebra um argumento que contém um espaço. Um *conector personalizado* no Claude (*Personalizar › Conectores*) não funciona com a ponte. Nesse caso, o Claude se conecta a partir da nuvem da Anthropic, e isso não consegue alcançar a ponte no seu próprio computador.

No grupo *Conexão* há também o campo *Token*. É um código longo e aleatório que o aplicativo gera para você e guarda neste computador. Na janela está escrito *Este token dá acesso ao plano aberto. Não o compartilhe com outras pessoas*. Com o ícone *Novo token* você gera um novo token. O aplicativo primeiro pergunta *Gerar um novo token interrompe todas as conexões existentes. Continuar?* Se a ponte estiver em execução, ela reinicia com o novo token, e o antigo deixa de funcionar.

**Como a extensão encontra o aplicativo.** Enquanto a ponte estiver em execução, o aplicativo de desktop grava a porta e o token no arquivo `mcp/runtime.json` na pasta de dados do aplicativo. A extensão do Claude Desktop lê esse arquivo a cada pergunta. No Linux e no macOS, somente a sua conta de usuário pode ler o arquivo. No Windows, a ACL padrão da pasta do seu perfil protege o arquivo; o aplicativo não verifica isso separadamente. Quando você para a ponte ou desativa a conexão MCP, o aplicativo remove o arquivo. O aplicativo também mantém uma lista de arquivos abertos em `mcp/open-files.json`, mesmo quando a conexão MCP está desativada. Enquanto esse arquivo existir, a extensão e o servidor MCP headless não sobrescrevem nenhum arquivo existente, também não um arquivo que você acabou de abrir e que ainda não está na lista. Um arquivo novo é permitido. A leitura também é permitida: o Claude então vê a versão no disco, sem as suas alterações que ainda não foram salvas.

### 4. Ver o que o cliente MCP faz

1. Clique em *Painel de atividade* em *Atividade*. Na coluna lateral se abre o painel *Atividade MCP*.
2. Cada chamada da ponte aparece em uma linha, a mais recente no topo: hora, o que aconteceu, quanto tempo levou e se teve sucesso ou não. Clique em uma linha para expandir *Argumentos* e *Resposta*.
3. Com *Limpar* você esvazia a lista. O painel guarda as últimas 500 chamadas. Enquanto nada tiver acontecido, ele diz *Ainda não há atividade MCP. As chamadas à ponte aparecerão aqui*.

Com a conexão MCP ligada, há um ponto com *MCP* no canto inferior direito da barra de status. A cor dele mostra o estado da ponte, e um clique nele leva você à aba *MCP*.

### 5. Definir limites

Em *Segurança* estão os botões com os quais você limita o cliente MCP:

- *Pausar*: o cliente MCP não pode alterar nada temporariamente, a leitura continua permitida. A ponte continua ativa. O botão passa a ser *Retomar*.
- *Somente leitura*: todas as ferramentas que alteram algo são recusadas enquanto isto estiver ativo.
- *Backup automático: ativado*: antes da primeira alteração do cliente MCP em um documento, o aplicativo grava um backup como arquivo `.opn`. Isso vem ativado por padrão. Com o botão você o desativa, e então ele diz *Backup automático: desativado*. Isso acontece uma vez por documento, sempre que você inicia a ponte.
- *Fazer backup agora*: faz um backup do documento ativo imediatamente. Depois ele diz *Backup criado:* com o nome do arquivo.
- *Abrir pasta de backups*: abre a pasta com os backups.

Os backups ficam na pasta `ai-backups` na pasta de dados do aplicativo. O aplicativo guarda os backups recentes e reduz os mais antigos; o modo exato está em [Ferramentas MCP](docs://ref-ai-tools).

### 6. Fazer o cliente MCP planejar bem

Um cliente MCP só planeja bem se conhecer as regras de planejamento. Isto é o que você faz por conta própria:

1. **Não precisa fazer nada quanto às regras principais.** Elas vêm junto ao conectar: a ponte as envia no campo `instructions` do handshake MCP. Se o seu cliente as coloca no prompt de sistema depende do cliente.
2. **Faça o guia ser lido.** O prompt de conexão da janela *Detalhes de conexão* pede ao cliente MCP que leia o guia com a ferramenta `planner_get_planning_guide`. Se você não usar o prompt, pergunte a si mesmo: *Leia primeiro o guia de planejamento com planner_get_planning_guide, antes de alterar qualquer coisa.* Você mesmo pode ler o guia em `https://github.com/RogerioChG/OpenPlanner/agent/planning-guide.md`.
3. **Opcional: instale as skills.** Isso só funciona com um cliente MCP que suporte skills. Coloque o `SKILL.md` de *goed-plannen* e *progress-update* em `.claude/skills/goed-plannen/SKILL.md` e `.claude/skills/progress-update/SKILL.md` na pasta do projeto em que o cliente MCP trabalha, ou em `~/.claude/skills/` para todos os projetos.

Você obtém os arquivos de duas formas. Peça ao cliente MCP que chame a ferramenta `planner_get_planning_guide` com `part` definido como `skill`: a resposta contém os dois textos e, para cada skill, os lugares onde ela pertence. Ou baixe-os em `https://github.com/RogerioChG/OpenPlanner/skills/goed-plannen/SKILL.md` e `https://github.com/RogerioChG/OpenPlanner/skills/progress-update/SKILL.md`. Se *goed-plannen* ainda estiver aí de uma versão mais antiga do aplicativo, substitua-a: esse texto antigo está em holandês e aponta para o artigo de Ajuda em vez do guia para clientes MCP.

Se o cliente MCP realmente leu o guia, você pode ver isso no *Painel de atividade*: aparece então uma chamada de `planner_get_planning_guide`. A resposta final deve conter uma lista de premissas: durações estimadas, a decomposição escolhida, as relações que ele mesmo criou e cada restrição que definiu. Se essa lista estiver faltando, peça-a. Depois de uma atualização de progresso seguindo *progress-update*, a resposta deve indicar a *data de status*, a nova data de término e a variação em relação à linha de base.

## Armadilhas e o que o aplicativo faz então

**O cliente MCP altera algo que você quer desfazer.** Cada alteração do cliente MCP é um passo que você desfaz com *Desfazer* (Ctrl+Z). Uma série de alterações que o cliente MCP envia como um todo é um único passo. Depois disso, o projeto aparece como não salvo. Após uma alteração, o planejamento é calculado de novo, então você não precisa pressionar F5 por conta própria.

**O aplicativo recusa uma chamada do cliente MCP.** Com *Pausar* e *Somente leitura*, o aplicativo recusa todas as alterações, e a leitura continua possível, inclusive recalcular um planejamento desatualizado. Se você mesmo estiver no meio de uma edição, como arrastar uma barra ou digitar em um campo, o cliente MCP recebe as datas de antes da sua edição com um aviso de que estão desatualizadas. Se você tiver uma caixa de diálogo aberta, por exemplo as configurações, a caixa de diálogo de uma tarefa ou a janela de boas-vindas, ou se o modo de apresentação estiver ligado, o aplicativo recusa todas as chamadas, inclusive a leitura, até você fechar a caixa de diálogo. O cliente MCP então recebe uma mensagem de erro com o nome interno do que está aberto, por exemplo `showTaskDialog`. Só `planner_get_planning_guide` continua funcionando, porque não lê o seu planejamento.

**Você troca de aba enquanto o cliente MCP trabalha.** O cliente MCP trabalha no documento onde caiu a primeira alteração dele. Se você trocar de aba nesse meio-tempo, o aplicativo recusa a próxima alteração dele até que ele confirme que quer trabalhar na outra aba. Assim nada acaba no projeto errado. Se o cliente MCP abrir ou duplicar um documento por conta própria, depois ele trabalha nesse novo documento.

**O cliente MCP grava ou abre um arquivo.** O cliente MCP pode gravar um planejamento como arquivo `.opn` e abrir um arquivo de planejamento como uma nova aba. Ele só pode fazer isso dentro da sua pasta de usuário. Ele só sobrescreve um arquivo existente se pedir isso explicitamente.

**O estado é *Porta 3877 em uso*.** Outro programa está usando a porta. A mensagem do aplicativo aparece abaixo dele. O campo de porta então fica bloqueado (*Só é editável com o servidor parado.*), mesmo que a ponte não esteja em execução, e não há botão de parar. Essa é uma limitação conhecida. Até que seja corrigida: desative e ative de novo *Permitir conexão MCP*. O estado volta então para *Desativado* e você pode escolher outra porta. Depois copie os detalhes de conexão de novo, porque o endpoint contém a porta.

**O cliente não consegue se conectar após um novo token.** Um novo token interrompe todas as conexões existentes. Informe ao cliente o novo token, ou cole de novo o trecho de configuração. A extensão no Claude Desktop lê o novo token sozinha; você não precisa fazer nada ali.

**Você parou a ponte por conta própria e ela não inicia sozinha.** *Iniciar a ponte automaticamente* funciona uma vez a cada início do aplicativo. Se você parar a ponte por conta própria, o aplicativo não a liga de novo em silêncio.

**A aba *MCP* sumiu.** A conexão MCP está desativada. Ative-a no passo 1.

**Uma página da web no seu navegador não consegue falar com a ponte.** A ponte recusa toda solicitação que vem de um navegador, e toda solicitação sem o token correto.

## Sem o aplicativo

Também existe um servidor MCP que funciona sem o aplicativo de desktop: o **servidor MCP headless**. Ele oferece as mesmas ferramentas `planner_*`, mas trabalha com um arquivo de planejamento no disco, em vez do projeto aberto no aplicativo. Por isso você não vê as alterações no Gantt, e *Desfazer* no aplicativo não se aplica a elas. Use-o quando não quiser o aplicativo aberto, ou em um computador sem tela.

A extensão para o Claude Desktop inicia esse servidor sozinha quando o aplicativo está fechado (veja o passo 3). Os passos abaixo são para outro cliente MCP, como o Claude Code.

A versão não inclui um servidor pronto para download. Você o compila a partir do código-fonte com `npm run build:mcp-server`; para isso é preciso Node.js 22 ou mais recente. O resultado é um único arquivo, `server.mjs`.

1. Escolha uma pasta de trabalho com seus arquivos de planejamento. O servidor lê e grava somente nessa pasta.
2. Conecte seu cliente MCP. Para o Claude Code, o comando está abaixo destes passos.
3. Peça ao cliente MCP que abra um planejamento, por exemplo `~/plan.opn`. Neste servidor, `~` significa a pasta de trabalho.
4. Peça ao cliente MCP que salve o resultado. Não há salvamento automático: o cliente MCP grava o arquivo com `planner_export_opn`. O que não for salvo se perde quando o servidor para.

Para o passo 2 no Claude Code, execute este comando em um terminal, com seus próprios caminhos:

```
claude mcp add open-planner -- node /path/to/server.mjs --root /path/to/working-folder
```

Antes da primeira alteração de cada documento, o servidor cria um backup MCP, como o aplicativo faz. Um cliente MCP que escolher um caminho fora da pasta de trabalho, também por meio de um atalho (link simbólico), recebe uma recusa. Enquanto o aplicativo estiver aberto, o servidor não sobrescreve um arquivo existente.

## Veja também

- [Dando feedback](docs://howto-feedback-geven): se a conexão funcionar de forma diferente do descrito aqui, informe.
- [Ferramentas MCP](docs://ref-ai-tools): todas as ferramentas `planner_*` por grupo, os códigos de erro e por quanto tempo os backups são mantidos.
- [Configurações do aplicativo](docs://ref-instellingen): as configurações do MCP.
