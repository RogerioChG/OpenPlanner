# Usar o OpenPlanner com agentes de IA

O OpenPlanner fala o protocolo **MCP** (*Model Context Protocol*). Um assistente de IA conectado a ele recebe as
ferramentas `planner_*` (42 ao todo): criar e editar tarefas, durações, vínculos, calendários e recursos, calcular o
cronograma (como o F5), nivelar recursos, registrar progresso, abrir e salvar arquivos. O assistente também pode
pedir o guia de bom planejamento do próprio OpenPlanner (`planner_get_planning_guide`).

Exemplo de pedido, depois de conectar:

> Monte no OpenPlanner o planejamento de uma parada de manutenção de 10 dias, em 3 turnos 24h, com as equipes da
> biblioteca *Recursos industriais*, e me mostre o caminho crítico.

## As três formas de conectar

| Forma | Onde roda | O agente trabalha em | Quem alcança |
| --- | --- | --- | --- |
| **A. App desktop aberto** | Seu computador | O plano aberto na tela, ao vivo | Só programas do mesmo computador |
| **B. Desktop sem o app** | Seu computador (Node.js) | Arquivos `.opn` numa pasta | Só programas do mesmo computador |
| **C. Web em Docker** | Um servidor | Arquivos `.opn` no volume `planejamentos` | Qualquer cliente com o endereço e o token, ou com login OAuth |

Regra que decide quase tudo: **aplicativos que rodam na nuvem do fornecedor** (ChatGPT, claude.ai, Gemini na web,
Copilot no Microsoft 365) chamam o servidor MCP **a partir da internet**. Eles não enxergam o `localhost` do seu
computador, então só funcionam com a forma C publicada em HTTPS. **Programas locais** (Claude Desktop, Claude Code,
VS Code com GitHub Copilot, Gemini CLI, Codex, Cursor) funcionam com as três formas.

## Qual assistente com qual forma

| Assistente | A e B (local) | C (Docker) | Observações |
| --- | --- | --- | --- |
| **Claude Desktop** | Sim | Sim, como conector personalizado | O pacote `.mcpb` escolhe sozinho entre o app aberto e o modo sem app |
| **Claude Code** | Sim | Sim | `claude mcp add --transport http …` com o cabeçalho do token |
| **claude.ai (web e celular)** | Não | Sim | Conector personalizado com *Request headers* para o token, ou login OAuth |
| **GitHub Copilot (VS Code)** | Sim | Sim | `mcp.json` com `headers` |
| **Gemini CLI** | Sim | Sim | `~/.gemini/settings.json` com `httpUrl` e `headers` |
| **Gemini (app web)** | Não | A confirmar | Aceita servidor MCP por URL; se pedir login, use o OAuth da forma C |
| **ChatGPT (web e desktop)** | Não | Sim, com login OAuth | Ligue o OAuth no Docker (veja abaixo) |
| **Codex (OpenAI, CLI)** | Sim | Sim | `~/.codex/config.toml` com `bearer_token_env_var` |

As telas e opções dos assistentes mudam com frequência. Confira na documentação de cada um se o formato ainda é
o mesmo.

## A. App desktop aberto

1. Em **Configurações**, ligue **Permitir conexão MCP**. Aparece a aba **MCP** na faixa.
2. Na aba **MCP**, clique em **Iniciar ponte**. A barra de status mostra *Ativa na porta 3877*.
3. Clique em **Conectar**. A janela mostra o endereço (`http://localhost:3877/mcp`), o **Token** (botão
   **Copiar**), um trecho de configuração pronto e um prompt de conexão.
4. Configure o assistente com esse endereço e o cabeçalho `Authorization: Bearer <token>` (exemplos abaixo).

Na mesma aba ficam **Somente leitura** (o agente consulta, mas não altera), **Pausar**, **Fazer backup agora** e o
histórico de atividade. Antes da primeira alteração em cada documento o app guarda um backup automático, e tudo o
que o agente faz pode ser desfeito com Ctrl+Z.

**Novo token** invalida o anterior: reconfigure os assistentes depois de gerar outro.

## B. Desktop sem o app aberto

É o servidor MCP *headless*: as mesmas ferramentas, sem tela, trabalhando em arquivos `.opn` de uma pasta (a pasta de
trabalho; ele não lê nem grava fora dela). Precisa de Node.js 22 ou mais novo.

```bash
npm run build:mcp-server            # gera dist-mcp-server/server.mjs (arquivo único)
node dist-mcp-server/server.mjs --root ~/Planejamentos
```

Por padrão ele fala por *stdio*: o próprio assistente inicia o servidor. Para HTTP local, com token:

```bash
export OPS_MCP_TOKEN=$(openssl rand -hex 32)
node dist-mcp-server/server.mjs --transport http --root ~/Planejamentos   # http://127.0.0.1:3878/mcp
```

Enquanto o app desktop estiver aberto, o servidor headless não substitui nenhum arquivo existente: ele lê
normalmente, mas só grava com um nome novo. Feche o app (ou use a forma A) para o agente salvar por cima.

## C. Web em Docker (sem app aberto)

O `compose` de `deploy/web/` já sobe o serviço `mcp` (o mesmo servidor headless) atrás do nginx, em
`http://<servidor>:8080/mcp`, com o token `OPS_MCP_TOKEN` do arquivo `.env`. Como subir: `deploy/web/README.md`.

Para assistentes na nuvem (claude.ai, Gemini web, ChatGPT), o endereço precisa ser **público e em HTTPS**:

- num servidor: coloque um proxy com HTTPS (Caddy, Traefik ou nginx com certificado) na frente da porta 8080;
- para testar a partir do seu computador: um túnel, como `cloudflared tunnel --url http://localhost:8080`.

O token é a proteção do endereço público: use um token longo (`openssl rand -hex 32`) e troque-o se vazar.

### Login OAuth (ChatGPT e outros apps na nuvem)

O ChatGPT não envia token fixo: ele só conecta com login **OAuth**. O servidor MCP do OpenPlanner tem um login
OAuth próprio, desligado por padrão. Para ligar, preencha no `deploy/web/.env`:

```bash
OPS_MCP_PUBLIC_URL=https://seu-dominio        # o endereço público HTTPS, sem /mcp e sem barra no fim
OPS_MCP_OAUTH_PASSWORD=uma-senha-longa        # 12 caracteres ou mais; é digitada na hora de autorizar
```

e suba de novo (`docker compose -f deploy/web/compose.yaml --env-file deploy/web/.env up -d`). O log do serviço
`mcp` mostra `OAuth on: cloud clients connect to https://seu-dominio/mcp`.

Como funciona:

1. O app (ChatGPT, por exemplo) descobre o login sozinho a partir de `https://seu-dominio/mcp` e se registra no
   servidor (registro dinâmico de cliente).
2. Abre no navegador a página **Autorizar acesso ao OpenPlanner**, com o nome do app e o site para onde você volta.
   Confira o site (o nome é informado pelo próprio app), digite a senha do `.env` e clique em **Autorizar**.
3. O app recebe um token de acesso válido por 1 hora, renovado sozinho por até 30 dias sem uso.

Regras:

- O endereço precisa ser HTTPS e ser exatamente o de `OPS_MCP_PUBLIC_URL`. Um túnel com endereço que muda a cada
  execução (como o `cloudflared tunnel --url` rápido) obriga a reconectar o app a cada troca; para uso contínuo,
  prefira um domínio fixo (Cloudflare Tunnel com nome, Tailscale Funnel ou um proxy com certificado).
- **Revogar tudo:** troque `OPS_MCP_OAUTH_PASSWORD` e suba de novo. Todos os tokens emitidos deixam de valer.
- Dez senhas erradas em 15 minutos bloqueiam a página de autorização por 15 minutos.
- O token fixo (`OPS_MCP_TOKEN`) continua valendo ao lado do OAuth, para Claude Code, Codex e os outros clientes.

**Onde ficam os planos.** O agente lê e grava arquivos `.opn` no volume `planejamentos` (pasta `/data` do contêiner).
A interface web no navegador **não** abre esse volume diretamente: para ver no navegador um plano feito pelo
agente, copie o arquivo para o seu computador (`docker compose -f deploy/web/compose.yaml cp mcp:/data/plano.opn .`)
e abra-o em *Arquivo › Abrir*. O caminho inverso também vale: copie um arquivo para `/data` para o agente
trabalhar nele.

## Exemplos de configuração

Nos exemplos, `<ENDERECO>` é `http://localhost:3877/mcp` (forma A), `http://127.0.0.1:3878/mcp` (forma B em HTTP)
ou `https://seu-dominio/mcp` (forma C), e `<TOKEN>` é o token correspondente. Na forma C, os apps que aceitam
login OAuth (ChatGPT, claude.ai) podem usá-lo no lugar do token.

### Claude Code

```bash
claude mcp add --transport http openplanner <ENDERECO> --header "Authorization: Bearer <TOKEN>"
```

Forma B por stdio, sem token:

```bash
claude mcp add openplanner -- node /caminho/dist-mcp-server/server.mjs --root ~/Planejamentos
```

### Claude Desktop

- **Mais simples:** gere o pacote com `npm run build:mcpb` e dê dois cliques em `dist-mcpb/openplanner-<versão>.mcpb`.
  O Claude Desktop pede só a pasta de trabalho. Com o app aberto e a ponte ativa, o pacote usa o app; com o app
  fechado, usa o servidor headless nessa pasta.
- **Manual, forma B por stdio** (`claude_desktop_config.json`):

```json
{
  "mcpServers": {
    "openplanner": {
      "command": "node",
      "args": ["/caminho/dist-mcp-server/server.mjs"],
      "env": { "OPS_MCP_ROOT": "/caminho/Planejamentos" }
    }
  }
}
```

- **Forma C:** em *Personalizar › Conectores › Adicionar conector personalizado*, informe `https://seu-dominio/mcp`
  e, em *Request headers*, `Authorization` = `Bearer <TOKEN>`. Com o OAuth ligado, deixe os cabeçalhos em branco:
  o Claude abre a página de autorização do OpenPlanner.

### claude.ai (web e celular)

Igual à forma C do Claude Desktop: conector personalizado com o endereço público em HTTPS e o cabeçalho
`Authorization`. A conexão parte da nuvem da Anthropic, então o endereço precisa ser acessível pela internet.

### GitHub Copilot no VS Code

Arquivo `.vscode/mcp.json` do projeto (ou o `mcp.json` do usuário, conforme a versão do VS Code):

```json
{
  "servers": {
    "openplanner": {
      "type": "http",
      "url": "<ENDERECO>",
      "headers": { "Authorization": "Bearer ${input:openplanner-token}" }
    }
  },
  "inputs": [
    { "type": "promptString", "id": "openplanner-token", "description": "Token do OpenPlanner", "password": true }
  ]
}
```

Use o Copilot Chat no modo **Agente** para que ele chame as ferramentas.

### Gemini CLI

Em `~/.gemini/settings.json` (use `httpUrl`, não `url`: `url` é para servidores SSE):

```json
{
  "mcpServers": {
    "openplanner": {
      "httpUrl": "<ENDERECO>",
      "headers": { "Authorization": "Bearer $OPENPLANNER_TOKEN" }
    }
  }
}
```

E antes de iniciar: `export OPENPLANNER_TOKEN=<TOKEN>`.

### Codex (OpenAI)

Em `~/.codex/config.toml`:

```toml
[mcp_servers.openplanner]
url = "<ENDERECO>"
bearer_token_env_var = "OPENPLANNER_TOKEN"
```

### ChatGPT

O ChatGPT (web e o app desktop, que usa a mesma conta) conecta servidores MCP remotos pela nuvem da OpenAI, com
login OAuth. Pré-requisitos: a forma C publicada em HTTPS e o **login OAuth ligado** (veja acima).

1. No ChatGPT, abra *Configurações › Apps e conectores › Configurações avançadas* e ligue o **Modo desenvolvedor**
   (disponível conforme o plano da conta).
2. Em *Apps e conectores*, clique em **Criar**. Dê um nome (por exemplo *OpenPlanner*), informe a URL
   `https://seu-dominio/mcp` e escolha a autenticação **OAuth**.
3. O ChatGPT abre a página **Autorizar acesso ao OpenPlanner**. Digite a senha do servidor e clique em
   **Autorizar**.
4. Numa conversa, ative o conector OpenPlanner e peça o planejamento.

Os nomes dos menus mudam com frequência; se não encontrar, procure por *conectores* ou *modo desenvolvedor* na ajuda
da OpenAI. Sem domínio público, use o **Codex** (acima), que conecta a um servidor local com o token.

## Segurança

- A ponte do app e o servidor headless só escutam no próprio computador (127.0.0.1) e recusam requisições com
  cabeçalho `Origin` (proteção contra sites maliciosos no navegador).
- Toda conexão HTTP exige o token ou um login OAuth. Na forma C, use sempre HTTPS: em HTTP aberto o token
  trafega visível.
- O login OAuth guarda clientes e tokens (só os resumos *hash*, nunca os tokens em si) em
  `oauth/oauth.json`, na pasta de dados do servidor (volume `mcp-backups` no Docker), legível só pelo dono.
- **Somente leitura** (aba MCP, ou `--read-only` no headless) deixa o agente consultar sem alterar.
- O app e o headless guardam um backup antes da primeira alteração do agente em cada documento.

## Para saber mais

- `docs/mcp-verificatie.md`: a ponte do app, sessões, segurança e testes.
- `docs/headless-mcp.md`: todas as opções do servidor headless.
- `deploy/web/README.md`: como subir a versão web em Docker.
