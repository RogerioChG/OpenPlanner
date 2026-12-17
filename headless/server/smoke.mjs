#!/usr/bin/env node
import { readdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const [baseArg, token] = process.argv.slice(2);
if (!baseArg || !token) {
  console.error('usage: node smoke.mjs <baseUrl> <token>');
  process.exit(2);
}
const base = baseArg.replace(/\/+$/, '');
const here = dirname(fileURLToPath(import.meta.url));
const FIXTURES = join(here, '..', '..', 'tests', 'fixtures', 'planningen');
const EXAMPLE = join(FIXTURES, 'plan-01.opn');
const EXPECTED = { name: 'Plan 01', start: '2027-03-01', finish: '2028-01-12T16:00', tasks: 51 };

let failures = 0;
let checks = 0;
function ok(label, condition, detail = '') {
  checks++;
  if (condition) {
    console.log(`OK  ${label}`);
  } else {
    failures++;
    console.log(`XX  ${label}${detail ? ` — ${detail}` : ''}`);
  }
}
async function call(path, { method = 'GET', body, headers = {}, auth = true } = {}) {
  const h = { ...headers };
  if (auth === true) h.Authorization = `Bearer ${token}`;
  else if (typeof auth === 'string') h.Authorization = auth;
  const res = await fetch(`${base}${path}`, { method, body, headers: h });
  const text = await res.text();
  let json = null;
  try { json = JSON.parse(text); } catch { }
  return { status: res.status, headers: res.headers, text, json };
}
const isError = (r, code) => r.json?.error?.code === code && typeof r.json.error.message === 'string';
const OPN_TYPE = 'application/vnd.openplanner.opn';
const OPN = { 'Content-Type': OPN_TYPE };
const SQLITE_HEADER = 'SQLite format 3\0';
const describe = (r) => `${r.status} ${r.headers.get('content-type')}${r.status === 200 ? '' : ` ${r.text.slice(0, 160)}`}`;
async function callBytes(path, body, type) {
  const res = await fetch(`${base}${path}`, { method: 'POST', body, headers: { 'Content-Type': type, Authorization: `Bearer ${token}` } });
  return { status: res.status, headers: res.headers, bytes: Buffer.from(await res.arrayBuffer()) };
}

try {
  const health = await call('/healthz', { auth: false });
  ok('GET /healthz → 200 zonder token', health.status === 200 && health.json?.status === 'ok', `${health.status} ${health.text.slice(0, 200)}`);
  ok('/healthz noemt versie en grenzen', typeof health.json?.version === 'string' && Number.isInteger(health.json?.limits?.maxBodyBytes)
    && Number.isInteger(health.json?.limits?.maxUploads) && Number.isInteger(health.json?.limits?.uploadTimeoutMs)
    && typeof health.json?.busy === 'boolean', health.text.slice(0, 200));
  ok('elk antwoord heeft een X-Request-Id', !!health.headers.get('x-request-id'));
  const maxBody = health.json?.limits?.maxBodyBytes ?? 20 * 1024 * 1024;
  console.log(`    versie ${health.json?.version}, body-grens ${maxBody} bytes`);

  const example = readFileSync(EXAMPLE);

  const noToken = await call('/v1/schedule', { method: 'POST', body: example, headers: OPN, auth: false });
  ok('POST zonder token → 401', noToken.status === 401 && isError(noToken, 'UNAUTHORIZED'), `${noToken.status} ${noToken.text.slice(0, 200)}`);
  ok('401 heeft WWW-Authenticate: Bearer', noToken.headers.get('www-authenticate') === 'Bearer');
  const badToken = await call('/v1/schedule', { method: 'POST', body: example, headers: OPN, auth: 'Bearer wrong-token-0123456789' });
  ok('POST met fout token → 401', badToken.status === 401 && isError(badToken, 'UNAUTHORIZED'), String(badToken.status));

  const missing = await call('/v1/does-not-exist');
  ok('onbekend pad → 404', missing.status === 404 && isError(missing, 'NOT_FOUND'), String(missing.status));
  const wrongMethod = await call('/v1/schedule');
  ok('GET /v1/schedule → 405 met Allow: POST', wrongMethod.status === 405 && isError(wrongMethod, 'METHOD_NOT_ALLOWED')
    && wrongMethod.headers.get('allow') === 'POST', String(wrongMethod.status));
  for (const type of ['application/json', 'application/x-step', 'application/ifc', 'model/ifc', 'text/plain']) {
    const wrongType = await call('/v1/schedule', { method: 'POST', body: example, headers: { 'Content-Type': type } });
    ok(`${type} → 415`, wrongType.status === 415 && isError(wrongType, 'UNSUPPORTED_MEDIA_TYPE'), describe(wrongType));
  }
  for (const output of ['pdf', 'ifc']) {
    const wrongOutput = await call(`/v1/schedule?output=${output}`, { method: 'POST', body: example, headers: OPN });
    ok(`output=${output} → 400`, wrongOutput.status === 400 && isError(wrongOutput, 'BAD_REQUEST'), describe(wrongOutput));
  }

  const started = Date.now();
  const summary = await call('/v1/schedule', { method: 'POST', body: example, headers: { ...OPN, 'X-Request-Id': 'smoke-test-1' } });
  ok('voorbeeld doorrekenen → 200 JSON', summary.status === 200
    && (summary.headers.get('content-type') ?? '').startsWith('application/json'), describe(summary));
  ok('X-Request-Id wordt teruggegeven', summary.headers.get('x-request-id') === 'smoke-test-1');
  const s = summary.json;
  ok('samenvatting: formatVersion 1 en projectnaam', s?.formatVersion === 1 && s?.project?.name === EXPECTED.name, s?.project?.name);
  ok(`samenvatting: ${EXPECTED.start} → ${EXPECTED.finish}`, s?.project?.start === EXPECTED.start && s?.project?.finish === EXPECTED.finish,
    `${s?.project?.start} → ${s?.project?.finish}`);
  ok(`samenvatting: ${EXPECTED.tasks} taken`, s?.counts?.tasks === EXPECTED.tasks && s?.tasks?.length === EXPECTED.tasks, String(s?.counts?.tasks));
  ok('samenvatting: taakvelden en geen IFC-velden', ['id', 'name', 'wbs', 'parentId', 'start', 'finish', 'lateStart', 'lateFinish',
    'totalFloat', 'critical'].every((k) => k in (s?.tasks?.[0] ?? {})) && Array.isArray(s?.warnings) && !('foreignContent' in (s ?? {})));
  console.log(`    doorgerekend in ${Date.now() - started} ms`);
  const explicit = await call('/v1/schedule?output=summary', { method: 'POST', body: example, headers: OPN });
  ok('output=summary geeft dezelfde samenvatting', explicit.status === 200 && JSON.stringify(explicit.json) === JSON.stringify(s), describe(explicit));

  const opn = await callBytes('/v1/schedule?output=opn', example, OPN_TYPE);
  ok('output=opn → 200 met een .opn (SQLite)', opn.status === 200 && opn.headers.get('content-type') === OPN_TYPE
    && opn.bytes.subarray(0, 16).toString('latin1') === SQLITE_HEADER
    && opn.headers.get('content-disposition') === 'attachment; filename="schedule.opn"'
    && Number(opn.headers.get('content-length')) === opn.bytes.length, `${opn.status} ${opn.headers.get('content-type')}`);
  for (const type of [OPN_TYPE, 'application/vnd.sqlite3', 'application/x-sqlite3', 'application/octet-stream']) {
    const fromOpn = await call('/v1/schedule', { method: 'POST', body: opn.bytes, headers: { 'Content-Type': type } });
    ok(`het herberekende .opn als ${type} geeft dezelfde samenvatting`, fromOpn.status === 200
      && JSON.stringify(fromOpn.json?.tasks) === JSON.stringify(s?.tasks) && fromOpn.json?.project?.finish === EXPECTED.finish, describe(fromOpn));
  }

  let fixtures = 0;
  const problems = [];
  for (const file of readdirSync(FIXTURES).filter((f) => f.endsWith('.opn')).sort()) {
    const body = readFileSync(join(FIXTURES, file));
    const r = await call('/v1/schedule', { method: 'POST', body, headers: OPN });
    const round = await callBytes('/v1/schedule?output=opn', body, OPN_TYPE);
    const back = round.status === 200 ? await call('/v1/schedule', { method: 'POST', body: round.bytes, headers: OPN }) : null;
    fixtures++;
    if (r.status !== 200 || r.json?.formatVersion !== 1 || r.json?.counts?.tasks !== r.json?.tasks?.length) problems.push(`${file}: ${describe(r)}`);
    else if (!back || back.status !== 200 || JSON.stringify(back.json?.tasks) !== JSON.stringify(r.json.tasks)) {
      problems.push(`${file}: de ronde via output=opn ${back ? describe(back) : round.status}`);
    }
  }
  ok(`elk .opn-voorbeeld (${fixtures}) rekent en komt via output=opn met dezelfde taken terug`, fixtures >= 20 && problems.length === 0,
    problems.slice(0, 3).join('; '));

  const brokenOpn = await call('/v1/schedule', { method: 'POST', body: example.subarray(0, 4096), headers: OPN });
  ok('afgekapte .opn → 422 OPN_READ_FAILED', brokenOpn.status === 422 && isError(brokenOpn, 'OPN_READ_FAILED'), describe(brokenOpn));
  const notOpn = await call('/v1/schedule', { method: 'POST', body: 'dit is geen .opn', headers: { 'Content-Type': 'application/octet-stream' } });
  ok('geen .opn → 400 INVALID_INPUT', notOpn.status === 400 && isError(notOpn, 'INVALID_INPUT'), describe(notOpn));
  const ifcBody = 'ISO-10303-21;\nHEADER;\nENDSEC;\nDATA;\nENDSEC;\nEND-ISO-10303-21;\n';
  const ifc = await call('/v1/schedule', { method: 'POST', body: ifcBody, headers: { 'Content-Type': 'application/octet-stream' } });
  ok('een IFC-body → 400 INVALID_INPUT', ifc.status === 400 && isError(ifc, 'INVALID_INPUT'), describe(ifc));

  const big = Buffer.alloc(maxBody + 1, 0x20);
  big.write(SQLITE_HEADER, 'latin1');
  const tooBig = await call('/v1/schedule', { method: 'POST', body: big, headers: OPN });
  ok(`body van ${maxBody + 1} bytes → 413`, tooBig.status === 413 && isError(tooBig, 'PAYLOAD_TOO_LARGE'), describe(tooBig));

  const after = await call('/healthz', { auth: false });
  ok('/healthz na de test → 200', after.status === 200);
} catch (err) {
  failures++;
  console.log(`XX  de smoke-test brak af: ${err instanceof Error ? err.message : String(err)}`);
}

console.log(failures === 0 ? `GROEN — ${checks} checks tegen ${base}` : `ROOD — ${failures} van ${checks} checks faalden tegen ${base}`);
process.exit(failures === 0 ? 0 : 1);
