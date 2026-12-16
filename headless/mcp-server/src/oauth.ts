import type http from 'node:http';
import { createHash, randomBytes, scrypt, timingSafeEqual } from 'node:crypto';
import { promises as fsp } from 'node:fs';
import path from 'node:path';

export const OAUTH_SCOPE = 'planner';
export const ACCESS_TOKEN_TTL_SECS = 3600;
export const REFRESH_TOKEN_TTL_SECS = 30 * 24 * 3600;
export const AUTH_CODE_TTL_SECS = 300;
export const AUTH_REQUEST_TTL_SECS = 600;
export const MAX_CLIENTS = 200;
export const MAX_PENDING_REQUESTS = 100;
export const MAX_FORM_BYTES = 16 * 1024;
export const LOGIN_FAILURE_LIMIT = 10;
export const LOGIN_FAILURE_WINDOW_MS = 15 * 60_000;
export const REGISTRATION_LIMIT = 30;
export const REGISTRATION_WINDOW_MS = 10 * 60_000;
export const MIN_OAUTH_PASSWORD_LENGTH = 12;

export const PROTECTED_RESOURCE_PATHS = ['/.well-known/oauth-protected-resource', '/.well-known/oauth-protected-resource/mcp'];
export const AUTHORIZATION_SERVER_PATHS = ['/.well-known/oauth-authorization-server', '/.well-known/openid-configuration'];
export const REGISTER_PATH = '/oauth/register';
export const AUTHORIZE_PATH = '/oauth/authorize';
export const TOKEN_PATH = '/oauth/token';

type AuthMethod = 'none' | 'client_secret_post' | 'client_secret_basic';
const AUTH_METHODS: readonly AuthMethod[] = ['none', 'client_secret_post', 'client_secret_basic'];
const GRANT_TYPES = ['authorization_code', 'refresh_token'];
const PKCE_VALUE = /^[A-Za-z0-9\-._~]{43,128}$/;

interface RegisteredClient {
  id: string;
  secretHash: string | null;
  redirectUris: string[];
  name: string;
  authMethod: AuthMethod;
  grantTypes: string[];
  createdAt: number;
  lastUsedAt: number;
}

interface StoredToken {
  hash: string;
  kind: 'access' | 'refresh';
  clientId: string;
  scope: string;
  resource: string;
  expiresAt: number;
}

interface PersistedState {
  version: 1;
  passwordSalt: string;
  passwordTag: string;
  clients: RegisteredClient[];
  tokens: StoredToken[];
}

interface PendingRequest {
  clientId: string;
  redirectUri: string;
  state: string | null;
  codeChallenge: string;
  expiresAt: number;
}

interface IssuedCode {
  clientId: string;
  redirectUri: string;
  codeChallenge: string;
  expiresAt: number;
}

export interface OAuthOptions {
  publicUrl: string;
  password: string;
  stateFile: string;
  now?: () => number;
  log?: (line: string) => void;
}

export interface OAuthServer {
  issuer: string;
  resource: string;
  resourceMetadataUrl: string;
  handles: (path: string) => boolean;
  handle: (req: http.IncomingMessage, res: http.ServerResponse) => Promise<number>;
  authorizes: (header: string | undefined) => boolean;
  challenge: (header: string | undefined) => Record<string, string>;
}

export function normalizePublicUrl(raw: string): string {
  let url: URL;
  try {
    url = new URL(raw.trim());
  } catch {
    throw new Error(`public URL '${raw}' is not a valid URL`);
  }
  const loopback = url.hostname === 'localhost' || url.hostname === '127.0.0.1' || url.hostname === '[::1]';
  if (url.protocol !== 'https:' && !(url.protocol === 'http:' && loopback)) {
    throw new Error('the public URL must use https:// (http:// only for localhost)');
  }
  if (url.username !== '' || url.password !== '' || url.search !== '' || url.hash !== '') {
    throw new Error('the public URL may not contain a user, a query or a fragment');
  }
  if (url.pathname !== '/' && url.pathname !== '') {
    throw new Error('the public URL must be the bare address of the server, without a path (for example https://planner.example.com)');
  }
  return url.origin;
}

export function validateOAuthPassword(password: string): string {
  const p = password.replace(/\r?\n$/, '');
  if ([...p].length < MIN_OAUTH_PASSWORD_LENGTH) {
    throw new Error(`The OAuth password must be at least ${MIN_OAUTH_PASSWORD_LENGTH} characters`);
  }
  if (/[\u0000-\u001f\u007f]/.test(p)) throw new Error('The OAuth password may not contain control characters');
  return p;
}

const sha256 = (value: string) => createHash('sha256').update(value).digest('hex');
const randomToken = () => randomBytes(32).toString('base64url');
const pkceChallenge = (verifier: string) => createHash('sha256').update(verifier).digest('base64url');

function sameText(a: string, b: string): boolean {
  const x = Buffer.from(sha256(a));
  const y = Buffer.from(sha256(b));
  return timingSafeEqual(x, y);
}

function deriveTag(password: string, salt: string): Promise<string> {
  return new Promise((resolve, reject) => {
    scrypt(password, Buffer.from(salt, 'hex'), 32, (error, key) => (error ? reject(error) : resolve(key.toString('hex'))));
  });
}

function isLoopbackRedirect(url: URL): boolean {
  return url.hostname === 'localhost' || url.hostname === '127.0.0.1' || url.hostname === '[::1]';
}

function validRedirectUri(raw: unknown): string | null {
  if (typeof raw !== 'string' || raw.length === 0 || raw.length > 2000) return null;
  let url: URL;
  try {
    url = new URL(raw);
  } catch {
    return null;
  }
  if (url.hash !== '' || url.username !== '' || url.password !== '') return null;
  if (url.protocol === 'https:') return raw;
  if (url.protocol === 'http:' && isLoopbackRedirect(url)) return raw;
  return null;
}

function cleanName(raw: unknown): string {
  if (typeof raw !== 'string') return '';
  return raw.replace(/[\u0000-\u001f\u007f]/g, ' ').trim().slice(0, 100);
}

const escapeHtml = (text: string) => text.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

type Lang = 'pt-BR' | 'en';

const TEXTS = {
  'pt-BR': {
    title: 'Autorizar acesso ao OpenPlanner',
    intro: '<b>{client}</b> quer acessar os planejamentos deste servidor OpenPlanner: ler, alterar e salvar.',
    unnamed: 'Um aplicativo',
    returnTo: 'Depois da resposta você volta para <b>{host}</b>. O nome acima é informado pelo próprio aplicativo; confira se este endereço é o esperado.',
    password: 'Senha do servidor',
    approve: 'Autorizar',
    deny: 'Recusar',
    wrong: 'Senha incorreta.',
    locked: 'Muitas tentativas erradas. Tente de novo em alguns minutos.',
    expired: 'Este pedido expirou ou não existe. Volte ao aplicativo e conecte de novo.',
    unknownClient: 'Aplicativo desconhecido. Volte ao aplicativo e conecte de novo.',
    badRedirect: 'O endereço de retorno não está registrado para este aplicativo.',
    errorTitle: 'Não foi possível autorizar',
  },
  en: {
    title: 'Authorize access to OpenPlanner',
    intro: '<b>{client}</b> wants to access the schedules on this OpenPlanner server: read, change and save.',
    unnamed: 'An application',
    returnTo: 'After your answer you return to <b>{host}</b>. The name above is supplied by the application itself; check that this address is the one you expect.',
    password: 'Server password',
    approve: 'Authorize',
    deny: 'Deny',
    wrong: 'Wrong password.',
    locked: 'Too many wrong attempts. Try again in a few minutes.',
    expired: 'This request expired or does not exist. Go back to the application and connect again.',
    unknownClient: 'Unknown application. Go back to the application and connect again.',
    badRedirect: 'The return address is not registered for this application.',
    errorTitle: 'Authorization not possible',
  },
} as const;

function pickLang(req: http.IncomingMessage): Lang {
  const header = req.headers['accept-language'];
  return typeof header === 'string' && /(^|[,\s])pt\b/i.test(header) ? 'pt-BR' : 'en';
}

const PAGE_STYLE = 'body{font-family:system-ui,sans-serif;background:#f1f5f9;color:#0f172a;margin:0;display:flex;min-height:100vh;align-items:center;justify-content:center}'
  + 'main{background:#fff;border-radius:12px;box-shadow:0 4px 24px rgba(15,23,42,.12);padding:28px;max-width:420px;width:calc(100% - 32px)}'
  + 'h1{font-size:20px;margin:0 0 16px;color:#0369A1}p{line-height:1.5}label{display:block;font-weight:600;margin:16px 0 6px}'
  + 'input[type=password]{width:100%;box-sizing:border-box;padding:10px;border:1px solid #94a3b8;border-radius:8px;font-size:16px}'
  + '.err{color:#b91c1c;font-weight:600}.row{display:flex;flex-direction:row-reverse;gap:12px;margin-top:20px}'
  + 'button{flex:1;padding:10px;border-radius:8px;font-size:16px;cursor:pointer;border:1px solid #94a3b8;background:#fff}'
  + 'button.ok{background:#44C1F7;border-color:#44C1F7;color:#fff;font-weight:600}.small{font-size:13px;color:#475569}';

function pageHeaders(formAction: string): Record<string, string> {
  return {
    'Content-Type': 'text/html; charset=utf-8',
    'Cache-Control': 'no-store',
    'Content-Security-Policy': `default-src 'none'; style-src 'unsafe-inline'; form-action ${formAction}; frame-ancestors 'none'; base-uri 'none'`,
    'X-Frame-Options': 'DENY',
    'Referrer-Policy': 'same-origin',
    'X-Content-Type-Options': 'nosniff',
    Connection: 'close',
  };
}

export async function createOAuthServer(opts: OAuthOptions): Promise<OAuthServer> {
  const now = opts.now ?? Date.now;
  const issuer = normalizePublicUrl(opts.publicUrl);
  const resource = `${issuer}/mcp`;
  const resourceMetadataUrl = `${issuer}${PROTECTED_RESOURCE_PATHS[1]}`;
  const clients = new Map<string, RegisteredClient>();
  const tokens = new Map<string, StoredToken>();
  const pending = new Map<string, PendingRequest>();
  const codes = new Map<string, IssuedCode>();
  const loginFailures: number[] = [];
  const registrations: number[] = [];

  let passwordSalt = randomBytes(16).toString('hex');
  let loaded: PersistedState | null = null;
  try {
    const parsed = JSON.parse(await fsp.readFile(opts.stateFile, 'utf8')) as PersistedState;
    if (parsed && parsed.version === 1 && Array.isArray(parsed.clients) && Array.isArray(parsed.tokens)) loaded = parsed;
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== 'ENOENT') {
      opts.log?.(`OAuth state ${opts.stateFile} unreadable, starting empty: ${error instanceof Error ? error.message : String(error)}`);
    }
  }
  if (loaded && typeof loaded.passwordSalt === 'string' && /^[0-9a-f]{32}$/.test(loaded.passwordSalt)) passwordSalt = loaded.passwordSalt;
  const passwordTag = await deriveTag(opts.password, passwordSalt);
  if (loaded) {
    for (const c of loaded.clients) clients.set(c.id, c);
    if (loaded.passwordTag === passwordTag) {
      for (const t of loaded.tokens) if (t.expiresAt > now()) tokens.set(t.hash, t);
    } else if (loaded.tokens.length > 0) {
      opts.log?.('OAuth password changed: all issued tokens are revoked');
    }
  }

  let writing: Promise<void> = Promise.resolve();
  const persist = (): Promise<void> => {
    const snapshot: PersistedState = {
      version: 1, passwordSalt, passwordTag, clients: [...clients.values()], tokens: [...tokens.values()].filter((t) => t.expiresAt > now()),
    };
    writing = writing.then(async () => {
      await fsp.mkdir(path.dirname(opts.stateFile), { recursive: true, mode: 0o700 });
      const temp = `${opts.stateFile}.${randomBytes(6).toString('hex')}.tmp`;
      await fsp.writeFile(temp, JSON.stringify(snapshot), { mode: 0o600 });
      await fsp.rename(temp, opts.stateFile);
    }).catch((error: unknown) => {
      opts.log?.(`OAuth state not saved: ${error instanceof Error ? error.message : String(error)}`);
    });
    return writing;
  };
  await persist();

  const prune = () => {
    const t = now();
    for (const [k, v] of pending) if (v.expiresAt <= t) pending.delete(k);
    for (const [k, v] of codes) if (v.expiresAt <= t) codes.delete(k);
    for (const [k, v] of tokens) if (v.expiresAt <= t) tokens.delete(k);
    while (loginFailures.length > 0 && loginFailures[0] <= t - LOGIN_FAILURE_WINDOW_MS) loginFailures.shift();
    while (registrations.length > 0 && registrations[0] <= t - REGISTRATION_WINDOW_MS) registrations.shift();
  };

  const acceptableResource = (value: string | null) => {
    if (value === null || value === '') return true;
    const trimmed = value.replace(/\/+$/, '');
    return trimmed === resource || trimmed === issuer;
  };

  const sendJson = (res: http.ServerResponse, status: number, body: unknown, extra: Record<string, string> = {}): number => {
    res.writeHead(status, {
      'Content-Type': 'application/json', 'Cache-Control': 'no-store', Pragma: 'no-cache', Connection: 'close', ...extra,
    });
    res.end(JSON.stringify(body));
    return status;
  };
  const oauthError = (res: http.ServerResponse, status: number, error: string, description: string, extra: Record<string, string> = {}) =>
    sendJson(res, status, { error, error_description: description }, extra);

  const sendPage = (res: http.ServerResponse, status: number, lang: Lang, body: string, formAction = "'none'"): number => {
    const t = TEXTS[lang];
    res.writeHead(status, pageHeaders(formAction));
    res.end(`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">`
      + `<title>${escapeHtml(t.title)}</title><style>${PAGE_STYLE}</style></head><body><main>${body}</main></body></html>`);
    return status;
  };
  const errorPage = (res: http.ServerResponse, status: number, lang: Lang, message: string) =>
    sendPage(res, status, lang, `<h1>${escapeHtml(TEXTS[lang].errorTitle)}</h1><p>${escapeHtml(message)}</p>`);

  const consentPage = (res: http.ServerResponse, status: number, lang: Lang, requestId: string, request: PendingRequest, message: string | null) => {
    const t = TEXTS[lang];
    const client = clients.get(request.clientId);
    const target = new URL(request.redirectUri);
    const name = client && client.name !== '' ? client.name : t.unnamed;
    const body = `<h1>${escapeHtml(t.title)}</h1>`
      + `<p>${t.intro.replace('{client}', escapeHtml(name))}</p>`
      + `<p class="small">${t.returnTo.replace('{host}', escapeHtml(target.host))}</p>`
      + (message ? `<p class="err">${escapeHtml(message)}</p>` : '')
      + `<form method="post" action="${AUTHORIZE_PATH}">`
      + `<input type="hidden" name="request_id" value="${escapeHtml(requestId)}">`
      + `<label for="password">${escapeHtml(t.password)}</label>`
      + '<input id="password" name="password" type="password" autocomplete="current-password" autofocus>'
      + `<div class="row"><button class="ok" type="submit" name="decision" value="approve">${escapeHtml(t.approve)}</button>`
      + `<button type="submit" name="decision" value="deny">${escapeHtml(t.deny)}</button></div></form>`;
    return sendPage(res, status, lang, body, `'self' ${target.origin}`);
  };

  const redirect = (res: http.ServerResponse, redirectUri: string, params: Record<string, string | null>): number => {
    const url = new URL(redirectUri);
    for (const [k, v] of Object.entries(params)) if (v !== null) url.searchParams.set(k, v);
    url.searchParams.set('iss', issuer);
    res.writeHead(302, { Location: url.toString(), 'Cache-Control': 'no-store', 'Referrer-Policy': 'no-referrer', Connection: 'close' });
    res.end();
    return 302;
  };

  const readBody = async (req: http.IncomingMessage): Promise<string | null> => {
    const chunks: Buffer[] = [];
    let size = 0;
    for await (const chunk of req) {
      size += (chunk as Buffer).length;
      if (size > MAX_FORM_BYTES) return null;
      chunks.push(chunk as Buffer);
    }
    try {
      return new TextDecoder('utf-8', { fatal: true }).decode(Buffer.concat(chunks));
    } catch {
      return null;
    }
  };

  const readParams = async (req: http.IncomingMessage): Promise<URLSearchParams | null> => {
    const body = await readBody(req);
    if (body === null) return null;
    const type = (req.headers['content-type'] ?? '').toLowerCase();
    if (type.startsWith('application/json')) {
      try {
        const parsed = JSON.parse(body) as unknown;
        if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return null;
        const params = new URLSearchParams();
        for (const [k, v] of Object.entries(parsed as Record<string, unknown>)) if (typeof v === 'string') params.set(k, v);
        return params;
      } catch {
        return null;
      }
    }
    return new URLSearchParams(body);
  };

  const issueTokens = async (client: RegisteredClient): Promise<Record<string, unknown>> => {
    const access = randomToken();
    const t = now();
    tokens.set(sha256(access), {
      hash: sha256(access), kind: 'access', clientId: client.id, scope: OAUTH_SCOPE, resource, expiresAt: t + ACCESS_TOKEN_TTL_SECS * 1000,
    });
    const body: Record<string, unknown> = { access_token: access, token_type: 'Bearer', expires_in: ACCESS_TOKEN_TTL_SECS, scope: OAUTH_SCOPE };
    if (client.grantTypes.includes('refresh_token')) {
      const refresh = randomToken();
      tokens.set(sha256(refresh), {
        hash: sha256(refresh), kind: 'refresh', clientId: client.id, scope: OAUTH_SCOPE, resource, expiresAt: t + REFRESH_TOKEN_TTL_SECS * 1000,
      });
      body.refresh_token = refresh;
    }
    client.lastUsedAt = t;
    await persist();
    return body;
  };

  const protectedResourceMetadata = () => ({
    resource,
    authorization_servers: [issuer],
    scopes_supported: [OAUTH_SCOPE],
    bearer_methods_supported: ['header'],
    resource_name: 'OpenPlanner',
  });

  const authorizationServerMetadata = () => ({
    issuer,
    authorization_endpoint: `${issuer}${AUTHORIZE_PATH}`,
    token_endpoint: `${issuer}${TOKEN_PATH}`,
    registration_endpoint: `${issuer}${REGISTER_PATH}`,
    scopes_supported: [OAUTH_SCOPE],
    response_types_supported: ['code'],
    response_modes_supported: ['query'],
    grant_types_supported: GRANT_TYPES,
    token_endpoint_auth_methods_supported: [...AUTH_METHODS],
    code_challenge_methods_supported: ['S256'],
    authorization_response_iss_parameter_supported: true,
  });

  async function register(req: http.IncomingMessage, res: http.ServerResponse): Promise<number> {
    if (req.method !== 'POST') return oauthError(res, 405, 'invalid_request', 'use POST', { Allow: 'POST' });
    prune();
    if (registrations.length >= REGISTRATION_LIMIT) {
      return oauthError(res, 429, 'temporarily_unavailable', 'too many registrations, try again later', { 'Retry-After': '600' });
    }
    const body = await readBody(req);
    let meta: Record<string, unknown>;
    try {
      const parsed = body === null ? null : JSON.parse(body) as unknown;
      if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) throw new Error('not an object');
      meta = parsed as Record<string, unknown>;
    } catch {
      return oauthError(res, 400, 'invalid_client_metadata', 'the body must be a JSON object');
    }
    const uris = meta.redirect_uris;
    if (!Array.isArray(uris) || uris.length === 0 || uris.length > 10) {
      return oauthError(res, 400, 'invalid_redirect_uri', 'redirect_uris must list 1 to 10 addresses');
    }
    const redirectUris: string[] = [];
    for (const uri of uris) {
      const valid = validRedirectUri(uri);
      if (valid === null) return oauthError(res, 400, 'invalid_redirect_uri', 'every redirect URI must be https:// (or http:// on localhost), without a fragment');
      redirectUris.push(valid);
    }
    const method = meta.token_endpoint_auth_method ?? 'client_secret_basic';
    if (typeof method !== 'string' || !(AUTH_METHODS as readonly string[]).includes(method)) {
      return oauthError(res, 400, 'invalid_client_metadata', `token_endpoint_auth_method must be one of ${AUTH_METHODS.join(', ')}`);
    }
    const grantTypes = meta.grant_types ?? ['authorization_code'];
    if (!Array.isArray(grantTypes) || grantTypes.length === 0 || !grantTypes.every((g) => typeof g === 'string' && GRANT_TYPES.includes(g))) {
      return oauthError(res, 400, 'invalid_client_metadata', `grant_types may only contain ${GRANT_TYPES.join(', ')}`);
    }
    if (!grantTypes.includes('authorization_code')) {
      return oauthError(res, 400, 'invalid_client_metadata', 'grant_types must contain authorization_code');
    }
    const responseTypes = meta.response_types ?? ['code'];
    if (!Array.isArray(responseTypes) || responseTypes.length !== 1 || responseTypes[0] !== 'code') {
      return oauthError(res, 400, 'invalid_client_metadata', 'response_types must be ["code"]');
    }
    if (clients.size >= MAX_CLIENTS) {
      const inUse = new Set([...tokens.values()].map((t) => t.clientId));
      const oldest = [...clients.values()].filter((c) => !inUse.has(c.id)).sort((a, b) => a.lastUsedAt - b.lastUsedAt)[0];
      if (!oldest) return oauthError(res, 400, 'invalid_client_metadata', 'too many registered clients');
      clients.delete(oldest.id);
    }
    registrations.push(now());
    const secret = method === 'none' ? null : randomToken();
    const t = now();
    const client: RegisteredClient = {
      id: randomBytes(16).toString('hex'),
      secretHash: secret === null ? null : sha256(secret),
      redirectUris,
      name: cleanName(meta.client_name),
      authMethod: method as AuthMethod,
      grantTypes: [...new Set(grantTypes as string[])],
      createdAt: t,
      lastUsedAt: t,
    };
    clients.set(client.id, client);
    await persist();
    opts.log?.(`OAuth client registered: ${client.id} '${client.name}' -> ${redirectUris.map((u) => new URL(u).host).join(', ')}`);
    const reply: Record<string, unknown> = {
      client_id: client.id,
      client_id_issued_at: Math.floor(t / 1000),
      client_name: client.name === '' ? undefined : client.name,
      redirect_uris: redirectUris,
      grant_types: client.grantTypes,
      response_types: ['code'],
      token_endpoint_auth_method: client.authMethod,
      scope: OAUTH_SCOPE,
    };
    if (secret !== null) {
      reply.client_secret = secret;
      reply.client_secret_expires_at = 0;
    }
    return sendJson(res, 201, reply);
  }

  async function authorizeGet(req: http.IncomingMessage, res: http.ServerResponse, query: URLSearchParams): Promise<number> {
    const lang = pickLang(req);
    prune();
    const client = clients.get(query.get('client_id') ?? '');
    if (!client) return errorPage(res, 400, lang, TEXTS[lang].unknownClient);
    const asked = query.get('redirect_uri');
    const redirectUri = asked === null && client.redirectUris.length === 1 ? client.redirectUris[0] : asked;
    if (redirectUri === null || !client.redirectUris.includes(redirectUri)) return errorPage(res, 400, lang, TEXTS[lang].badRedirect);
    const state = query.get('state');
    if (query.get('response_type') !== 'code') {
      return redirect(res, redirectUri, { error: 'unsupported_response_type', error_description: 'only response_type=code', state });
    }
    const challenge = query.get('code_challenge') ?? '';
    if (query.get('code_challenge_method') !== 'S256' || !PKCE_VALUE.test(challenge)) {
      return redirect(res, redirectUri, { error: 'invalid_request', error_description: 'PKCE with code_challenge_method=S256 is required', state });
    }
    if (!acceptableResource(query.get('resource'))) {
      return redirect(res, redirectUri, { error: 'invalid_target', error_description: `the resource must be ${resource}`, state });
    }
    if (pending.size >= MAX_PENDING_REQUESTS) {
      const oldest = [...pending.entries()].sort((a, b) => a[1].expiresAt - b[1].expiresAt)[0];
      if (oldest) pending.delete(oldest[0]);
    }
    const requestId = randomToken();
    const request: PendingRequest = {
      clientId: client.id, redirectUri, state, codeChallenge: challenge, expiresAt: now() + AUTH_REQUEST_TTL_SECS * 1000,
    };
    pending.set(requestId, request);
    return consentPage(res, 200, lang, requestId, request, null);
  }

  async function authorizePost(req: http.IncomingMessage, res: http.ServerResponse): Promise<number> {
    const lang = pickLang(req);
    const origin = req.headers.origin;
    if (typeof origin === 'string' && origin !== '' && origin !== 'null' && origin !== issuer) {
      return errorPage(res, 403, lang, TEXTS[lang].expired);
    }
    const params = await readParams(req);
    prune();
    const requestId = params?.get('request_id') ?? '';
    const request = pending.get(requestId);
    if (!params || !request) return errorPage(res, 400, lang, TEXTS[lang].expired);
    if (params.get('decision') !== 'approve') {
      pending.delete(requestId);
      return redirect(res, request.redirectUri, { error: 'access_denied', error_description: 'the user denied access', state: request.state });
    }
    if (loginFailures.length >= LOGIN_FAILURE_LIMIT) return consentPage(res, 429, lang, requestId, request, TEXTS[lang].locked);
    const typed = params.get('password') ?? '';
    const tag = await deriveTag(typed, passwordSalt);
    if (!sameText(tag, passwordTag)) {
      loginFailures.push(now());
      opts.log?.('OAuth: wrong password on the consent page');
      return consentPage(res, 401, lang, requestId, request, TEXTS[lang].wrong);
    }
    if (!pending.has(requestId)) return errorPage(res, 400, lang, TEXTS[lang].expired);
    pending.delete(requestId);
    const code = randomToken();
    codes.set(sha256(code), {
      clientId: request.clientId, redirectUri: request.redirectUri, codeChallenge: request.codeChallenge, expiresAt: now() + AUTH_CODE_TTL_SECS * 1000,
    });
    opts.log?.(`OAuth: access granted to client ${request.clientId}`);
    return redirect(res, request.redirectUri, { code, state: request.state });
  }

  function authenticateClient(req: http.IncomingMessage, params: URLSearchParams): RegisteredClient | 'basic' | null {
    let id = params.get('client_id');
    let secret = params.get('client_secret');
    let usedBasic = false;
    const header = req.headers.authorization;
    if (typeof header === 'string' && /^basic\s/i.test(header)) {
      usedBasic = true;
      const decoded = Buffer.from(header.slice(6).trim(), 'base64').toString('utf8');
      const colon = decoded.indexOf(':');
      if (colon < 0) return 'basic';
      try {
        id = decodeURIComponent(decoded.slice(0, colon).replace(/\+/g, ' '));
        secret = decodeURIComponent(decoded.slice(colon + 1).replace(/\+/g, ' '));
      } catch {
        return 'basic';
      }
    }
    const client = id ? clients.get(id) : undefined;
    if (!client) return usedBasic ? 'basic' : null;
    if (client.authMethod === 'none') return client;
    if (secret === null || client.secretHash === null || !sameText(sha256(secret), client.secretHash)) return usedBasic ? 'basic' : null;
    return client;
  }

  async function token(req: http.IncomingMessage, res: http.ServerResponse): Promise<number> {
    if (req.method !== 'POST') return oauthError(res, 405, 'invalid_request', 'use POST', { Allow: 'POST' });
    const params = await readParams(req);
    if (!params) return oauthError(res, 400, 'invalid_request', 'unreadable request body');
    prune();
    const client = authenticateClient(req, params);
    if (client === 'basic') return oauthError(res, 401, 'invalid_client', 'client authentication failed', { 'WWW-Authenticate': 'Basic realm="OpenPlanner"' });
    if (client === null) return oauthError(res, 401, 'invalid_client', 'client authentication failed');
    if (!acceptableResource(params.get('resource'))) return oauthError(res, 400, 'invalid_target', `the resource must be ${resource}`);
    const grant = params.get('grant_type');
    if (grant === 'authorization_code') {
      const key = sha256(params.get('code') ?? '');
      const entry = codes.get(key);
      codes.delete(key);
      if (!entry || entry.expiresAt <= now() || entry.clientId !== client.id) {
        return oauthError(res, 400, 'invalid_grant', 'the authorization code is invalid, expired or already used');
      }
      const redirectUri = params.get('redirect_uri');
      if (redirectUri !== null && redirectUri !== entry.redirectUri) return oauthError(res, 400, 'invalid_grant', 'redirect_uri does not match');
      const verifier = params.get('code_verifier') ?? '';
      if (!PKCE_VALUE.test(verifier) || !sameText(pkceChallenge(verifier), entry.codeChallenge)) {
        return oauthError(res, 400, 'invalid_grant', 'code_verifier does not match the code_challenge');
      }
      return sendJson(res, 200, await issueTokens(client));
    }
    if (grant === 'refresh_token') {
      if (!client.grantTypes.includes('refresh_token')) return oauthError(res, 400, 'unauthorized_client', 'this client did not register for refresh_token');
      const key = sha256(params.get('refresh_token') ?? '');
      const entry = tokens.get(key);
      if (!entry || entry.kind !== 'refresh' || entry.clientId !== client.id || entry.expiresAt <= now()) {
        return oauthError(res, 400, 'invalid_grant', 'the refresh token is invalid or expired');
      }
      tokens.delete(key);
      return sendJson(res, 200, await issueTokens(client));
    }
    return oauthError(res, 400, 'unsupported_grant_type', 'grant_type must be authorization_code or refresh_token');
  }

  const bearerValue = (header: string | undefined): string | null => {
    if (typeof header !== 'string') return null;
    const m = /^bearer\s+(\S+)\s*$/i.exec(header);
    return m ? m[1] : null;
  };

  return {
    issuer,
    resource,
    resourceMetadataUrl,
    handles: (p) => PROTECTED_RESOURCE_PATHS.includes(p) || AUTHORIZATION_SERVER_PATHS.includes(p)
      || p === REGISTER_PATH || p === AUTHORIZE_PATH || p === TOKEN_PATH,
    handle: async (req, res) => {
      const url = new URL(req.url ?? '/', issuer);
      const p = url.pathname;
      if (PROTECTED_RESOURCE_PATHS.includes(p) || AUTHORIZATION_SERVER_PATHS.includes(p)) {
        if (req.method !== 'GET' && req.method !== 'HEAD') return oauthError(res, 405, 'invalid_request', 'use GET', { Allow: 'GET' });
        return sendJson(res, 200, PROTECTED_RESOURCE_PATHS.includes(p) ? protectedResourceMetadata() : authorizationServerMetadata(),
          { 'Cache-Control': 'max-age=300' });
      }
      if (p === REGISTER_PATH) return register(req, res);
      if (p === TOKEN_PATH) return token(req, res);
      if (req.method === 'GET') return authorizeGet(req, res, url.searchParams);
      if (req.method === 'POST') return authorizePost(req, res);
      return oauthError(res, 405, 'invalid_request', 'use GET or POST', { Allow: 'GET, POST' });
    },
    authorizes: (header) => {
      const value = bearerValue(header);
      if (value === null) return false;
      const entry = tokens.get(sha256(value));
      return entry !== undefined && entry.kind === 'access' && entry.resource === resource && entry.expiresAt > now();
    },
    challenge: (header) => {
      const invalid = bearerValue(header) !== null ? 'error="invalid_token", ' : '';
      return { 'WWW-Authenticate': `Bearer ${invalid}resource_metadata="${resourceMetadataUrl}", scope="${OAUTH_SCOPE}"` };
    },
  };
}
