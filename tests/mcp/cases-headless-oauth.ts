import { test, assert, assertEq, run } from './harness';
import { mkdtempSync, mkdirSync, rmSync, statSync } from 'node:fs';
import { createServer } from 'node:net';
import { createHash } from 'node:crypto';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { StreamableHTTPClientTransport } from '@modelcontextprotocol/sdk/client/streamableHttp.js';
import { UnauthorizedError, type OAuthClientProvider } from '@modelcontextprotocol/sdk/client/auth.js';
import type { OAuthClientInformationMixed, OAuthClientMetadata, OAuthTokens } from '@modelcontextprotocol/sdk/shared/auth.js';
import { createHeadlessHost } from '../../headless/mcp-server/src/host';
import { startHttpTransport, type HttpTransport } from '../../headless/mcp-server/src/http';
import { createOAuthServer, LOGIN_FAILURE_LIMIT, type OAuthServer } from '../../headless/mcp-server/src/oauth';
import { parseOptions } from '../../headless/mcp-server/src/options';

const tmp = mkdtempSync(join(tmpdir(), 'ops-headless-oauth-'));
const TOKEN = 'c'.repeat(64);
const PASSWORD = 'senha-do-servidor-123';
const REDIRECT = 'http://127.0.0.1:9/callback';
const stateFile = join(tmp, 'data', 'oauth', 'oauth.json');
let clock = Date.now();
const now = () => clock;

const freePort = () => new Promise<number>((resolve, reject) => {
  const probe = createServer();
  probe.once('error', reject);
  probe.listen(0, '127.0.0.1', () => {
    const port = (probe.address() as { port: number }).port;
    probe.close(() => resolve(port));
  });
});

const root = join(tmp, 'root');
mkdirSync(root);
const host = await createHeadlessHost({
  root, dataDir: join(tmp, 'data'), backup: false, readOnly: false, assets: {}, discoveryDirs: [join(tmp, 'geen-register')],
});
const port = await freePort();
const base = `http://127.0.0.1:${port}`;
let oauth: OAuthServer = await createOAuthServer({ publicUrl: base, password: PASSWORD, stateFile, now });
let server: HttpTransport = await startHttpTransport({
  token: TOKEN, port, buildContext: host.buildContext, handleMessage: host.handleMessage, oauth,
});

async function restartWith(password: string): Promise<void> {
  await server.close();
  oauth = await createOAuthServer({ publicUrl: base, password, stateFile, now });
  server = await startHttpTransport({ token: TOKEN, port, buildContext: host.buildContext, handleMessage: host.handleMessage, oauth });
}

class MemoryProvider implements OAuthClientProvider {
  info: OAuthClientInformationMixed | undefined;
  saved: OAuthTokens | undefined;
  verifier = '';
  authUrl: URL | null = null;
  get redirectUrl() { return REDIRECT; }
  get clientMetadata(): OAuthClientMetadata {
    return {
      client_name: 'Cliente de teste', redirect_uris: [REDIRECT], grant_types: ['authorization_code', 'refresh_token'],
      response_types: ['code'], token_endpoint_auth_method: 'none',
    };
  }
  state() { return 'estado-123'; }
  clientInformation() { return this.info; }
  saveClientInformation(info: OAuthClientInformationMixed) { this.info = info; }
  tokens() { return this.saved; }
  saveTokens(tokens: OAuthTokens) { this.saved = tokens; }
  redirectToAuthorization(url: URL) { this.authUrl = url; }
  saveCodeVerifier(verifier: string) { this.verifier = verifier; }
  codeVerifier() { return this.verifier; }
}

const form = (values: Record<string, string>) => new URLSearchParams(values).toString();
const FORM = { 'Content-Type': 'application/x-www-form-urlencoded' };

async function consentPage(url: string): Promise<{ status: number; html: string; requestId: string }> {
  const res = await fetch(url, { headers: { 'Accept-Language': 'pt-BR,pt;q=0.9' }, redirect: 'manual' });
  const html = await res.text();
  return { status: res.status, html, requestId: /name="request_id" value="([^"]+)"/.exec(html)?.[1] ?? '' };
}

async function answer(requestId: string, decision: string, password: string, origin?: string): Promise<Response> {
  return fetch(`${base}/oauth/authorize`, {
    method: 'POST', redirect: 'manual',
    headers: { ...FORM, 'Accept-Language': 'pt-BR', ...(origin ? { Origin: origin } : {}) },
    body: form({ request_id: requestId, decision, password }),
  });
}

const token = (values: Record<string, string>) => fetch(`${base}/oauth/token`, { method: 'POST', headers: FORM, body: form(values) });

const mcpPost = (authorization: string | null) => fetch(`${base}/mcp`, {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json', Accept: 'application/json, text/event-stream',
    ...(authorization ? { Authorization: authorization } : {}),
  },
  body: JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'initialize', params: { protocolVersion: '2025-06-18', capabilities: {}, clientInfo: { name: 't', version: '1' } } }),
});

async function registerClient(meta: Record<string, unknown>): Promise<Response> {
  return fetch(`${base}/oauth/register`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(meta) });
}

function pkce(): { verifier: string; challenge: string } {
  const verifier = 'v'.repeat(20) + Math.random().toString(36).slice(2).padEnd(30, 'x');
  return { verifier, challenge: createHash('sha256').update(verifier).digest('base64url') };
}

async function codeFor(clientId: string, challenge: string): Promise<string> {
  const page = await consentPage(`${base}/oauth/authorize?${form({
    response_type: 'code', client_id: clientId, redirect_uri: REDIRECT, code_challenge: challenge, code_challenge_method: 'S256', state: 's',
  })}`);
  const res = await answer(page.requestId, 'approve', PASSWORD);
  assertEq(res.status, 302, 'consentimento aprovado redireciona');
  return new URL(res.headers.get('location') ?? '').searchParams.get('code') ?? '';
}

const provider = new MemoryProvider();

test('sem token, /mcp responde 401 com o endereço dos metadados do recurso', async () => {
  const res = await mcpPost(null);
  assertEq(res.status, 401, 'status');
  const challenge = res.headers.get('www-authenticate') ?? '';
  assert(challenge.includes(`resource_metadata="${base}/.well-known/oauth-protected-resource/mcp"`), `WWW-Authenticate: ${challenge}`);
  const wrong = await mcpPost('Bearer token-que-nao-existe');
  assert((wrong.headers.get('www-authenticate') ?? '').includes('error="invalid_token"'), 'token desconhecido: invalid_token');
  const prm = await (await fetch(`${base}/.well-known/oauth-protected-resource/mcp`)).json() as Record<string, unknown>;
  assertEq([prm.resource, prm.authorization_servers], [`${base}/mcp`, [base]], 'metadados do recurso');
  const as = await (await fetch(`${base}/.well-known/oauth-authorization-server`)).json() as Record<string, unknown>;
  assertEq([as.issuer, as.code_challenge_methods_supported, as.registration_endpoint], [base, ['S256'], `${base}/oauth/register`], 'metadados do servidor');
});

test('o token fixo continua valendo ao lado do OAuth', async () => {
  assertEq((await mcpPost(`Bearer ${TOKEN}`)).status, 200, 'token fixo');
  const origin = await fetch(`${base}/mcp`, { method: 'POST', headers: { Authorization: `Bearer ${TOKEN}`, Origin: 'https://evil.example' }, body: '{}' });
  assertEq(origin.status, 403, 'Origin em /mcp continua recusado');
});

test('cliente oficial do SDK: descoberta, registro dinâmico, senha errada, consentimento, PKCE e chamada de ferramenta', async () => {
  const first = new StreamableHTTPClientTransport(new URL(`${base}/mcp`), { authProvider: provider });
  let refused: unknown = null;
  try {
    await new Client({ name: 'teste-oauth', version: '1.0.0' }).connect(first);
  } catch (error) {
    refused = error;
  }
  assert(refused instanceof UnauthorizedError, `sem login: UnauthorizedError, veio ${String(refused)}`);
  assert(provider.info?.client_id, 'cliente registrado');
  const authUrl = provider.authUrl;
  assert(authUrl !== null && authUrl.href.startsWith(`${base}/oauth/authorize?`), `URL de autorização: ${authUrl?.href}`);
  assertEq(authUrl!.searchParams.get('resource'), `${base}/mcp`, 'resource (RFC 8707)');

  const page = await consentPage(authUrl!.href);
  assertEq(page.status, 200, 'página de consentimento');
  assert(page.html.includes('Cliente de teste') && page.html.includes('Senha do servidor'), 'página em pt-BR com o nome do cliente');
  assert(page.requestId !== '', 'request_id no formulário');
  assertEq(/name="decision" value="(\w+)"/.exec(page.html)?.[1], 'approve', 'Enter no campo de senha autoriza (primeiro botão do formulário)');

  const wrong = await answer(page.requestId, 'approve', 'senha-errada-000');
  assertEq(wrong.status, 401, 'senha errada');
  assert((await wrong.text()).includes('Senha incorreta'), 'mensagem de senha errada');
  assertEq((await answer(page.requestId, 'approve', PASSWORD, 'https://evil.example')).status, 403, 'POST de outra origem');

  const ok = await answer(page.requestId, 'approve', PASSWORD, base);
  assertEq(ok.status, 302, 'redireciona de volta');
  const back = new URL(ok.headers.get('location') ?? '');
  assertEq([back.origin + back.pathname, back.searchParams.get('state'), back.searchParams.get('iss')], [REDIRECT, 'estado-123', base], 'volta com state e iss');
  await first.finishAuth(back.searchParams.get('code') ?? '');
  assert(provider.saved?.access_token && provider.saved.refresh_token, 'tokens de acesso e de renovação');
  assertEq((await answer(page.requestId, 'approve', PASSWORD)).status, 400, 'o mesmo pedido não vale duas vezes');

  const transport = new StreamableHTTPClientTransport(new URL(`${base}/mcp`), { authProvider: provider });
  const client = new Client({ name: 'teste-oauth', version: '1.0.0' });
  await client.connect(transport);
  const { tools } = await client.listTools();
  assert(tools.some((t) => t.name === 'planner_get_project_info'), 'ferramentas listadas com o token OAuth');
  const res = await client.callTool({ name: 'planner_get_project_info', arguments: {} });
  assert(res.isError !== true, `chamada com token OAuth: ${JSON.stringify(res).slice(0, 300)}`);
  await client.close();
  assertEq(statSync(stateFile).mode & 0o777, 0o600, 'arquivo de estado só para o dono');
});

test('renovação gira o token; o antigo não vale mais', async () => {
  const clientId = provider.info!.client_id;
  const old = provider.saved!.refresh_token!;
  const res = await token({ grant_type: 'refresh_token', refresh_token: old, client_id: clientId });
  assertEq(res.status, 200, 'renovação');
  const fresh = await res.json() as { access_token: string; refresh_token: string };
  assert(fresh.refresh_token !== old, 'novo token de renovação');
  assertEq((await mcpPost(`Bearer ${fresh.access_token}`)).status, 200, 'novo token de acesso em /mcp');
  const again = await token({ grant_type: 'refresh_token', refresh_token: old, client_id: clientId });
  assertEq([again.status, ((await again.json()) as { error: string }).error], [400, 'invalid_grant'], 'renovação reutilizada');
  provider.saved = { ...provider.saved!, access_token: fresh.access_token, refresh_token: fresh.refresh_token };
});

test('código: uso único, verificador PKCE, redirect_uri e validade', async () => {
  const clientId = provider.info!.client_id;
  const a = pkce();
  const code = await codeFor(clientId, a.challenge);
  const badVerifier = await token({ grant_type: 'authorization_code', code, code_verifier: pkce().verifier, client_id: clientId, redirect_uri: REDIRECT });
  assertEq(badVerifier.status, 400, 'verificador errado');
  const reused = await token({ grant_type: 'authorization_code', code, code_verifier: a.verifier, client_id: clientId, redirect_uri: REDIRECT });
  assertEq(reused.status, 400, 'código já consumido pela tentativa anterior');

  const b = pkce();
  const code2 = await codeFor(clientId, b.challenge);
  const otherRedirect = await token({ grant_type: 'authorization_code', code: code2, code_verifier: b.verifier, client_id: clientId, redirect_uri: 'https://outro.example/cb' });
  assertEq(otherRedirect.status, 400, 'redirect_uri diferente');

  const c = pkce();
  const code3 = await codeFor(clientId, c.challenge);
  clock += 301_000;
  const late = await token({ grant_type: 'authorization_code', code: code3, code_verifier: c.verifier, client_id: clientId, redirect_uri: REDIRECT });
  assertEq(late.status, 400, 'código expirado');
});

test('autorização recusa sem PKCE, com redirect não registrado, e quando o usuário recusa', async () => {
  const clientId = provider.info!.client_id;
  const unregistered = await consentPage(`${base}/oauth/authorize?${form({
    response_type: 'code', client_id: clientId, redirect_uri: 'https://atacante.example/cb', code_challenge: pkce().challenge, code_challenge_method: 'S256',
  })}`);
  assertEq([unregistered.status, unregistered.requestId], [400, ''], 'redirect não registrado: página de erro, sem redirecionar');
  const noPkce = await fetch(`${base}/oauth/authorize?${form({ response_type: 'code', client_id: clientId, redirect_uri: REDIRECT })}`, { redirect: 'manual' });
  assertEq([noPkce.status, new URL(noPkce.headers.get('location') ?? 'x:/').searchParams.get('error')], [302, 'invalid_request'], 'sem PKCE');
  const page = await consentPage(`${base}/oauth/authorize?${form({
    response_type: 'code', client_id: clientId, redirect_uri: REDIRECT, code_challenge: pkce().challenge, code_challenge_method: 'S256',
  })}`);
  const denied = await answer(page.requestId, 'deny', '');
  assertEq(new URL(denied.headers.get('location') ?? 'x:/').searchParams.get('error'), 'access_denied', 'usuário recusou');
});

test('registro recusa redirect inseguro; cliente com segredo precisa do segredo', async () => {
  assertEq((await registerClient({ redirect_uris: ['http://exemplo.com/cb'] })).status, 400, 'http fora de localhost');
  assertEq((await registerClient({ redirect_uris: ['https://ok.example/cb#frag'] })).status, 400, 'com fragmento');
  const reg = await registerClient({ redirect_uris: [REDIRECT], token_endpoint_auth_method: 'client_secret_post', client_name: 'Confidencial' });
  assertEq(reg.status, 201, 'registro com segredo');
  const meta = await reg.json() as { client_id: string; client_secret: string };
  const p = pkce();
  const code = await codeFor(meta.client_id, p.challenge);
  const noSecret = await token({ grant_type: 'authorization_code', code, code_verifier: p.verifier, client_id: meta.client_id });
  assertEq(noSecret.status, 401, 'sem segredo');
  const p2 = pkce();
  const code2 = await codeFor(meta.client_id, p2.challenge);
  const basic = Buffer.from(`${meta.client_id}:${meta.client_secret}`).toString('base64');
  const withSecret = await fetch(`${base}/oauth/token`, {
    method: 'POST', headers: { ...FORM, Authorization: `Basic ${basic}` },
    body: form({ grant_type: 'authorization_code', code: code2, code_verifier: p2.verifier }),
  });
  assertEq(withSecret.status, 200, 'segredo via Basic');
});

test('reinício mantém os tokens; trocar a senha revoga todos', async () => {
  const access = provider.saved!.access_token;
  await restartWith(PASSWORD);
  assertEq((await mcpPost(`Bearer ${access}`)).status, 200, 'token de acesso depois do reinício');
  clock += 3_601_000;
  assertEq((await mcpPost(`Bearer ${access}`)).status, 401, 'token de acesso expirado');
  const renewed = await token({ grant_type: 'refresh_token', refresh_token: provider.saved!.refresh_token!, client_id: provider.info!.client_id });
  assertEq(renewed.status, 200, 'renovação depois de expirar o acesso');
  const fresh = await renewed.json() as { access_token: string };
  await restartWith('outra-senha-bem-longa');
  assertEq((await mcpPost(`Bearer ${fresh.access_token}`)).status, 401, 'senha nova revoga os tokens');
  assertEq((await mcpPost(`Bearer ${TOKEN}`)).status, 200, 'token fixo continua');
});

test('muitas senhas erradas bloqueiam o consentimento por um tempo', async () => {
  await restartWith(PASSWORD);
  const page = await consentPage(`${base}/oauth/authorize?${form({
    response_type: 'code', client_id: provider.info!.client_id, redirect_uri: REDIRECT, code_challenge: pkce().challenge, code_challenge_method: 'S256',
  })}`);
  for (let i = 0; i < LOGIN_FAILURE_LIMIT; i++) assertEq((await answer(page.requestId, 'approve', `errada-${i}-xxxxxx`)).status, 401, `tentativa ${i + 1}`);
  assertEq((await answer(page.requestId, 'approve', PASSWORD)).status, 429, 'bloqueado mesmo com a senha certa');
  clock += 15 * 60_000 + 1000;
  const page2 = await consentPage(`${base}/oauth/authorize?${form({
    response_type: 'code', client_id: provider.info!.client_id, redirect_uri: REDIRECT, code_challenge: pkce().challenge, code_challenge_method: 'S256',
  })}`);
  assertEq((await answer(page2.requestId, 'approve', PASSWORD)).status, 302, 'liberado depois da janela');
});

test('opções: OAuth exige URL pública https e senha, e só no transporte http', () => {
  const http = { OPS_MCP_TRANSPORT: 'http' };
  const okOpts = parseOptions([], { ...http, OPS_MCP_PUBLIC_URL: 'https://planner.example.com/', OPS_MCP_OAUTH_PASSWORD: PASSWORD }, '/w');
  assertEq([okOpts.publicUrl, okOpts.oauthPassword], ['https://planner.example.com', PASSWORD], 'URL normalizada');
  const bad: Array<[string[], Record<string, string>]> = [
    [[], { ...http, OPS_MCP_PUBLIC_URL: 'https://planner.example.com' }],
    [[], { ...http, OPS_MCP_OAUTH_PASSWORD: PASSWORD }],
    [[], { ...http, OPS_MCP_PUBLIC_URL: 'http://planner.example.com', OPS_MCP_OAUTH_PASSWORD: PASSWORD }],
    [[], { ...http, OPS_MCP_PUBLIC_URL: 'https://planner.example.com/sub', OPS_MCP_OAUTH_PASSWORD: PASSWORD }],
    [[], { OPS_MCP_PUBLIC_URL: 'https://planner.example.com', OPS_MCP_OAUTH_PASSWORD: PASSWORD }],
    [['--oauth-password', 'x'], http],
  ];
  for (const [argv, env] of bad) {
    let threw = false;
    try { parseOptions(argv, env, '/w'); } catch { threw = true; }
    assert(threw, `deve recusar: ${JSON.stringify([argv, env])}`);
  }
});

test('encerrar', async () => {
  await server.close();
  rmSync(tmp, { recursive: true, force: true });
});

await run();
