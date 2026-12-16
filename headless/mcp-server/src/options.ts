import path from 'node:path';
import { MCP_DISCOVERY_DIR_ENV } from '@/services/mcp/discoveryContract';
import { normalizePublicUrl } from './oauth';

export type Transport = 'stdio' | 'http';

export interface ServerOptions {
  transport: Transport;
  root: string;
  host: string;
  port: number;
  token: string | null;
  tokenFile: string | null;
  dataDir: string | null;
  backup: boolean;
  readOnly: boolean;
  open: string | null;
  discoveryDir: string | null;
  publicUrl: string | null;
  oauthPassword: string | null;
  oauthPasswordFile: string | null;
  help: boolean;
  version: boolean;
}

export const DEFAULT_HTTP_PORT = 3878;

export const OPTION_HELP = `OpenPlanner — headless MCP server

Usage: node server.mjs [options]

Options (each also as an environment variable; the flag wins):
  --transport <stdio|http>  OPS_MCP_TRANSPORT   default: stdio
  --root <dir>              OPS_MCP_ROOT        working folder for file tools; default: current folder
  --host <address>          OPS_MCP_HOST        HTTP only; loopback only; default: 127.0.0.1
  --port <n>                OPS_MCP_PORT        HTTP only; default: ${DEFAULT_HTTP_PORT} (0 = any free port)
  --token-file <file>       OPS_MCP_TOKEN_FILE  HTTP only; file with the Bearer token
                            OPS_MCP_TOKEN       HTTP only; the Bearer token itself (no flag: flags show in ps)
  --data-dir <dir>          OPS_MCP_DATA_DIR    where MCP backups go (<dir>/ai-backups); default: per-user data folder
  --no-backup               OPS_MCP_BACKUP=off  no MCP backup before the first change per document
  --read-only               OPS_MCP_READ_ONLY=1 refuse every mutating tool (READ_ONLY)
  --open <file>             OPS_MCP_OPEN        open this schedule at start (path inside --root)
  --discovery-dir <dir>     ${MCP_DISCOVERY_DIR_ENV} folder where the desktop app lists its open files;
                                                default: the app's data folder(s) on this system
  --public-url <url>        OPS_MCP_PUBLIC_URL  HTTP only; the public https address (behind a TLS proxy) that turns on
                                                OAuth login for cloud clients such as ChatGPT; needs an OAuth password
  --oauth-password-file <f> OPS_MCP_OAUTH_PASSWORD_FILE  file with the password typed on the OAuth consent page
                            OPS_MCP_OAUTH_PASSWORD       the password itself (at least 12 characters)
  --version                                     print the version and exit
  --help                                        print this help and exit
`;

const BOOL_TRUE = new Set(['1', 'true', 'yes', 'on']);
const BOOL_FALSE = new Set(['0', 'false', 'no', 'off']);

function envBool(env: NodeJS.ProcessEnv, name: string, fallback: boolean): boolean {
  const raw = env[name];
  if (raw === undefined || raw === '') return fallback;
  const v = raw.trim().toLowerCase();
  if (BOOL_TRUE.has(v)) return true;
  if (BOOL_FALSE.has(v)) return false;
  throw new Error(`${name} must be one of: ${[...BOOL_TRUE, ...BOOL_FALSE].join(', ')}`);
}

function parsePort(raw: string, source: string): number {
  const n = Number(raw);
  if (!Number.isInteger(n) || n < 0 || n > 65535) throw new Error(`${source} must be a port number from 0 to 65535`);
  return n;
}

export function isLoopbackHost(host: string): boolean {
  if (host === 'localhost' || host === '::1' || host === '[::1]') return true;
  const m = /^127\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/.exec(host);
  return m !== null && m.slice(1).every((part) => Number(part) <= 255);
}

export function parseOptions(argv: readonly string[], env: NodeJS.ProcessEnv, cwd: string): ServerOptions {
  const flags = new Map<string, string | true>();
  const valued = new Set(['transport', 'root', 'host', 'port', 'token-file', 'data-dir', 'open', 'discovery-dir', 'public-url', 'oauth-password-file']);
  const switches = new Set(['no-backup', 'read-only', 'help', 'version']);
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (!arg.startsWith('--')) throw new Error(`Unexpected argument '${arg}'. Run with --help.`);
    const eq = arg.indexOf('=');
    const name = eq >= 0 ? arg.slice(2, eq) : arg.slice(2);
    if (name === 'oauth-password') {
      throw new Error('There is no --oauth-password flag (a flag is visible to other users in the process list). Use OPS_MCP_OAUTH_PASSWORD or --oauth-password-file.');
    }
    if (name === 'token') {
      throw new Error('There is no --token flag (a flag is visible to other users in the process list). Use OPS_MCP_TOKEN or --token-file.');
    }
    if (switches.has(name)) {
      if (eq >= 0) throw new Error(`--${name} takes no value`);
      flags.set(name, true);
      continue;
    }
    if (!valued.has(name)) throw new Error(`Unknown option '--${name}'. Run with --help.`);
    const value = eq >= 0 ? arg.slice(eq + 1) : argv[++i];
    if (value === undefined || value === '') throw new Error(`--${name} needs a value`);
    flags.set(name, value);
  }
  const pick = (flag: string, envName: string): string | null => {
    const f = flags.get(flag);
    if (typeof f === 'string') return f;
    const e = env[envName];
    return e !== undefined && e !== '' ? e : null;
  };

  const transportRaw = pick('transport', 'OPS_MCP_TRANSPORT') ?? 'stdio';
  if (transportRaw !== 'stdio' && transportRaw !== 'http') {
    throw new Error(`transport must be 'stdio' or 'http', not '${transportRaw}'`);
  }
  const host = pick('host', 'OPS_MCP_HOST') ?? '127.0.0.1';
  if (!isLoopbackHost(host)) {
    throw new Error(`host '${host}' is not a loopback address. The HTTP transport only listens on this computer ` +
      '(127.0.0.1, ::1 or localhost), like the bridge in the desktop app.');
  }
  const portRaw = typeof flags.get('port') === 'string' ? flags.get('port') as string : env.OPS_MCP_PORT;
  const port = portRaw !== undefined && portRaw !== ''
    ? parsePort(portRaw, flags.has('port') ? '--port' : 'OPS_MCP_PORT')
    : DEFAULT_HTTP_PORT;
  const resolveFrom = (p: string | null) => (p === null ? null : path.resolve(cwd, p));
  const tokenFile = resolveFrom(pick('token-file', 'OPS_MCP_TOKEN_FILE'));
  const token = env.OPS_MCP_TOKEN !== undefined && env.OPS_MCP_TOKEN !== '' ? env.OPS_MCP_TOKEN : null;
  if (token !== null && tokenFile !== null) throw new Error('Set OPS_MCP_TOKEN or a token file, not both');
  const publicUrlRaw = pick('public-url', 'OPS_MCP_PUBLIC_URL');
  const publicUrl = publicUrlRaw === null ? null : normalizePublicUrl(publicUrlRaw);
  const oauthPasswordFile = resolveFrom(pick('oauth-password-file', 'OPS_MCP_OAUTH_PASSWORD_FILE'));
  const oauthPassword = env.OPS_MCP_OAUTH_PASSWORD !== undefined && env.OPS_MCP_OAUTH_PASSWORD !== '' ? env.OPS_MCP_OAUTH_PASSWORD : null;
  if (oauthPassword !== null && oauthPasswordFile !== null) throw new Error('Set OPS_MCP_OAUTH_PASSWORD or an OAuth password file, not both');
  const hasOAuthPassword = oauthPassword !== null || oauthPasswordFile !== null;
  if (publicUrl !== null && !hasOAuthPassword) {
    throw new Error('OAuth (the public URL) needs a password for the consent page: set OPS_MCP_OAUTH_PASSWORD or --oauth-password-file');
  }
  if (publicUrl === null && hasOAuthPassword) throw new Error('An OAuth password needs the public URL: set OPS_MCP_PUBLIC_URL or --public-url');
  if (publicUrl !== null && transportRaw !== 'http') throw new Error('OAuth (the public URL) only works with --transport http');
  const discoveryFlag = flags.get('discovery-dir');
  const discoveryEnv = (env[MCP_DISCOVERY_DIR_ENV] ?? '').trim();
  const discoveryDir = typeof discoveryFlag === 'string'
    ? path.resolve(cwd, discoveryFlag)
    : discoveryEnv !== '' && !discoveryEnv.startsWith('${') ? path.resolve(cwd, discoveryEnv) : null;

  return {
    transport: transportRaw,
    root: path.resolve(cwd, pick('root', 'OPS_MCP_ROOT') ?? '.'),
    host,
    port,
    token,
    tokenFile,
    dataDir: resolveFrom(pick('data-dir', 'OPS_MCP_DATA_DIR')),
    backup: flags.has('no-backup') ? false : envBool(env, 'OPS_MCP_BACKUP', true),
    readOnly: flags.has('read-only') ? true : envBool(env, 'OPS_MCP_READ_ONLY', false),
    open: pick('open', 'OPS_MCP_OPEN'),
    discoveryDir,
    publicUrl,
    oauthPassword,
    oauthPasswordFile,
    help: flags.has('help'),
    version: flags.has('version'),
  };
}

export const MIN_TOKEN_LENGTH = 32;

export function validateToken(token: string): string {
  const t = token.trim();
  if (t.length < MIN_TOKEN_LENGTH) {
    throw new Error(`The Bearer token must be at least ${MIN_TOKEN_LENGTH} characters (for example: openssl rand -hex 32)`);
  }
  if (!/^[\x21-\x7e]+$/.test(t)) throw new Error('The Bearer token may only contain visible ASCII characters');
  return t;
}
