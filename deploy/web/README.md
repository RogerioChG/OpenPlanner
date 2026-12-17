# OpenPlanner web em Docker

O OpenPlanner tem duas entregas geradas do **mesmo código**:

| Entrega | Como gerar | Onde roda |
| --- | --- | --- |
| Desktop | `npm run tauri:build` | Linux e Windows (instaladores do Tauri) |
| Web | `docker compose -f deploy/web/compose.yaml up --build` | Qualquer servidor com Docker |

Esta pasta é só do fork: nada aqui existe no projeto original, então os merges com ele não passam por ela.

## O que sobe

| Serviço | Imagem | Endereço | Função |
| --- | --- | --- | --- |
| `web` | `openplanner-web` (nginx sem root) | `http://localhost:8080/` | A interface do app no navegador |
| `api` | `openplanner-api` (`headless/server/Dockerfile`, do original) | `http://localhost:8080/api/` | API HTTP de planejamento: `POST /api/v1/schedule`, `GET /api/healthz` |
| `mcp` | `openplanner-mcp` | `http://localhost:8080/mcp` | Ferramentas `planner_*` para assistentes de IA (MCP, *streamable HTTP*) |

Só a porta do `web` é publicada. O nginx repassa `/api/` para o contêiner da API e `/mcp` para o MCP.

O servidor MCP, por segurança, só escuta em loopback e recusa requisições com cabeçalho `Origin`. Por isso o
contêiner `mcp` divide a rede do `web` (`network_mode: service:web`): para ele o nginx é `127.0.0.1`, e o nginx
remove o `Origin` antes de repassar. O token continua obrigatório.

## Primeira execução

```bash
cp deploy/web/.env.example deploy/web/.env
# gere dois tokens e coloque no .env:
openssl rand -hex 32   # OPS_API_TOKEN
openssl rand -hex 32   # OPS_MCP_TOKEN (mínimo de 32 caracteres)
docker compose -f deploy/web/compose.yaml --env-file deploy/web/.env up --build -d
```

Abra `http://localhost:8080/`. Para outra porta, mude `OPENPLANNER_WEB_PORT` no `.env`.

## Usar a API e o MCP

```bash
curl -H "Authorization: Bearer $OPS_API_TOKEN" -H "Content-Type: application/vnd.openplanner.opn" \
  --data-binary @planejamento.opn http://localhost:8080/api/v1/schedule

claude mcp add --transport http openplanner http://localhost:8080/mcp \
  --header "Authorization: Bearer $OPS_MCP_TOKEN"
```

Como conectar Claude, ChatGPT, Gemini, Copilot e outros assistentes: `docs/agentes-de-ia.md`.

## Login OAuth (ChatGPT)

O ChatGPT só conecta com login OAuth. Para ligar o login do servidor MCP, preencha `OPS_MCP_PUBLIC_URL` (o endereço
público HTTPS, por exemplo `https://planner.seu-dominio.com`) e `OPS_MCP_OAUTH_PASSWORD` (12 caracteres ou mais) no
`.env` e suba de novo. O nginx repassa `/.well-known/oauth-*` e `/oauth/` para o serviço `mcp`; quem conecta vê uma
página para digitar essa senha. Trocar a senha revoga todos os tokens emitidos. Passo a passo:
`docs/agentes-de-ia.md`.

Os arquivos que o MCP lê e grava ficam no volume `planejamentos` (pasta `/data` do contêiner), e as cópias de
segurança dele no volume `mcp-backups`. Detalhes da API: `docs/headless-api.md`; do MCP: `docs/headless-mcp.md`.

## Em produção

- Coloque um proxy com HTTPS (Caddy, Traefik ou nginx) na frente da porta do `web`. Os tokens trafegam no
  cabeçalho `Authorization` e não podem passar em HTTP aberto pela internet.
- A versão web não usa banco de dados: os planejamentos ficam no navegador do usuário (IndexedDB) e nos
  arquivos que ele abre e salva.
- A web gerada aqui não inclui o script de estatísticas do site do OpenAEC (`scripts/web-statistics.mjs`).
