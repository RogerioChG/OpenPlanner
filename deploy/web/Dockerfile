# syntax=docker/dockerfile:1
# OpenPlanner web: interface (nginx) e servidor MCP headless, gerados do mesmo código do desktop.
# Construir a partir da RAIZ do repositório, pelo compose: docker compose -f deploy/web/compose.yaml up --build
# Alvos: `web` (nginx servindo o build do Vite) e `mcp` (servidor MCP headless via HTTP).
# A API headless usa o Dockerfile do original (headless/server/Dockerfile).
ARG NODE_IMAGE=node:22-bookworm-slim@sha256:3ed98443660ff48413b5af19ecefce3b9d50845a901a43420d47cc63a9fddbe9
ARG NGINX_IMAGE=nginxinc/nginx-unprivileged:1.27-alpine

FROM ${NODE_IMAGE} AS build
WORKDIR /src
COPY package.json package-lock.json ./
RUN npm ci --ignore-scripts --no-audit --no-fund
COPY . .
RUN npx vite build --outDir /out/web \
 && node scripts/build-mcp-server.mjs --out /out/mcp

FROM ${NGINX_IMAGE} AS web
LABEL org.opencontainers.image.title="OpenPlanner web" \
      org.opencontainers.image.source="https://github.com/RogerioChG/OpenPlanner" \
      org.opencontainers.image.licenses="LGPL-3.0-or-later"
COPY deploy/web/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /out/web /usr/share/nginx/html
EXPOSE 8080
HEALTHCHECK --interval=30s --timeout=5s --start-period=5s --retries=3 \
  CMD ["wget", "-q", "-O", "/dev/null", "http://127.0.0.1:8080/healthz"]

FROM ${NODE_IMAGE} AS mcp
LABEL org.opencontainers.image.title="OpenPlanner MCP headless" \
      org.opencontainers.image.source="https://github.com/RogerioChG/OpenPlanner" \
      org.opencontainers.image.licenses="LGPL-3.0-or-later"
ENV NODE_ENV=production \
    OPS_MCP_TRANSPORT=http \
    OPS_MCP_HOST=127.0.0.1 \
    OPS_MCP_PORT=3878 \
    OPS_MCP_ROOT=/data
WORKDIR /app
COPY --from=build /out/mcp /app
RUN mkdir -p /data /home/node/.local/share && chown node:node /data /home/node/.local/share
USER node
VOLUME ["/data", "/home/node/.local/share"]
STOPSIGNAL SIGTERM
CMD ["node", "server.mjs"]
