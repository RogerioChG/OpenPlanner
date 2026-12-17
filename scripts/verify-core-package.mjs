#!/usr/bin/env node
import { spawnSync } from 'node:child_process';
import { cpSync, existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const work = mkdtempSync(join(tmpdir(), 'ops-core-package-'));
const diffs = [];
let checks = 0;
const ok = (label, condition, detail = '') => {
  checks++;
  if (!condition) diffs.push(`${label}${detail ? `: ${detail}` : ''}`);
};
const npm = process.platform === 'win32' ? 'npm.cmd' : 'npm';
function run(cmd, args, cwd) {
  const r = spawnSync(cmd, args, { cwd, encoding: 'utf8', shell: process.platform === 'win32' });
  return { status: r.status, out: `${r.stdout ?? ''}${r.stderr ?? ''}`, stdout: r.stdout ?? '', stderr: r.stderr ?? '' };
}
function must(label, r) {
  if (r.status !== 0) {
    console.log(`XX ${label} faalde (exit ${r.status}):\n${r.out}`);
    rmSync(work, { recursive: true, force: true });
    process.exit(1);
  }
  return r;
}

const EXAMPLE = join(root, 'tests', 'fixtures', 'planningen', 'plan-01.opn');
const EXPECTED = { name: 'Plan 01', start: '2027-03-01', finish: '2028-01-12T16:00', tasks: 51 };
const isOpnFile = (path) => existsSync(path) && readFileSync(path).subarray(0, 16).toString('latin1') === 'SQLite format 3\0';

try {
  const appPkg = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'));
  const pkgDir = join(work, 'pkg');

  must('build:core', run(process.execPath, [join(root, 'scripts/build-core.mjs'), '--out', pkgDir], root));
  const built = JSON.parse(readFileSync(join(pkgDir, 'package.json'), 'utf8'));
  ok('1 naam', built.name === '@openaec/open-planner-core', built.name);
  ok('1a versie = appversie', built.version === appPkg.version, `${built.version} ≠ ${appPkg.version}`);
  ok('1b licentie = repolicentie', built.license === appPkg.license, built.license);
  ok('1c exports wijst naar types en ESM', built.exports?.['.']?.types === './index.d.ts' && built.exports?.['.']?.import === './index.mjs');
  ok('1d geen runtime-dependencies', !built.dependencies && !built.peerDependencies);

  const pack = must('npm pack', run(npm, ['pack', pkgDir, '--pack-destination', work, '--json'], work));
  const packed = JSON.parse(pack.stdout)[0];
  const tarball = join(work, packed.filename);
  const packedFiles = packed.files.map((f) => f.path).sort();
  ok('2 tarball bevat precies de pakketbestanden',
    JSON.stringify(packedFiles) === JSON.stringify(['LICENSE', 'LICENSE.GPL', 'README.md', 'THIRD-PARTY-NOTICES.md', 'api.d.ts', 'index.d.ts', 'index.mjs', 'package.json']),
    packedFiles.join(', '));

  const notices = readFileSync(join(pkgDir, 'THIRD-PARTY-NOTICES.md'), 'utf8');
  for (const dep of ['zustand', 'immer', 'i18next', 'sql.js']) {
    const meta = JSON.parse(readFileSync(join(root, 'node_modules', dep, 'package.json'), 'utf8'));
    const license = readFileSync(join(root, 'node_modules', dep, 'LICENSE'), 'utf8').trim();
    ok(`2a THIRD-PARTY-NOTICES noemt ${dep} ${meta.version} met de volledige licentietekst`,
      notices.includes(`## ${dep} ${meta.version}`) && notices.includes(license));
  }
  const listed = /Bundled packages: ([^\n]+)\./.exec(notices)?.[1] ?? '';
  ok('2b de notices noemen precies de gebundelde pakketten', listed === 'i18next, immer, sql.js, zustand', listed);

  const consumer = join(work, 'consumer');
  cpSync(join(root, 'headless/consumer-example'), consumer, {
    recursive: true,
    filter: (src) => !/node_modules|package-lock\.json/.test(src),
  });
  const cpkg = JSON.parse(readFileSync(join(consumer, 'package.json'), 'utf8'));
  cpkg.dependencies['@openaec/open-planner-core'] = `file:${tarball}`;
  writeFileSync(join(consumer, 'package.json'), JSON.stringify(cpkg, null, 2));
  must('npm install', run(npm, ['install', '--no-audit', '--no-fund', '--ignore-scripts', '--prefer-offline'], consumer));
  ok('3 het pakket staat als gewone map in node_modules (geen link naar de repo)',
    existsSync(join(consumer, 'node_modules/@openaec/open-planner-core/index.mjs')));

  const outOpn = join(work, 'herberekend.opn');
  const json = run(process.execPath, ['index.mjs', EXAMPLE, '--json', '--out', outOpn], consumer);
  ok('4 voorbeeld draait (exit 0)', json.status === 0, json.out.slice(0, 500));
  if (json.status === 0) {
    const s = JSON.parse(json.stdout);
    ok('4a formatVersion 1', s.formatVersion === 1);
    ok('4b projectnaam', s.project.name === EXPECTED.name, s.project.name);
    ok('4c start en einde', s.project.start === EXPECTED.start && s.project.finish === EXPECTED.finish,
      `${s.project.start} → ${s.project.finish}`);
    ok('4d aantal taken', s.counts.tasks === EXPECTED.tasks && s.tasks.length === EXPECTED.tasks, String(s.counts.tasks));
    ok('4e taakvelden', ['id', 'name', 'wbs', 'start', 'finish', 'totalFloat', 'critical'].every((k) => k in s.tasks[0]));
    ok('4f toOpn() schrijft een .opn (SQLite) met de ingebouwde SQLite', isOpnFile(outOpn));
    ok('4g de samenvatting heeft geen IFC-velden meer', !('foreignContent' in s));
  }

  const again = run(process.execPath, ['index.mjs', outOpn, '--json'], consumer);
  ok('5 het herberekende .opn opent opnieuw met dezelfde taken en hetzelfde einde',
    again.status === 0 && json.status === 0 && JSON.parse(again.stdout).project.finish === EXPECTED.finish
      && JSON.stringify(JSON.parse(again.stdout).tasks) === JSON.stringify(JSON.parse(json.stdout).tasks), again.out.slice(0, 300));

  const human = run(process.execPath, ['index.mjs', EXAMPLE], consumer);
  ok('6 leesbare uitvoer noemt versie en einde',
    human.status === 0 && human.stdout.includes(`open-planner-core ${appPkg.version}`) && human.stdout.includes(EXPECTED.finish),
    human.out.slice(0, 300));

  const badOpn = join(work, 'kapot.opn');
  writeFileSync(badOpn, 'geen SQLite');
  const badOpnRun = run(process.execPath, ['index.mjs', badOpn], consumer);
  ok('7 een bestand dat geen OpenPlanner-.opn is ⇒ exit 1 met code INVALID_INPUT',
    badOpnRun.status === 1 && badOpnRun.stderr.startsWith('INVALID_INPUT:'), badOpnRun.out);
  const ifcFile = join(work, 'oud.ifc');
  writeFileSync(ifcFile, "ISO-10303-21;\nHEADER;\nFILE_SCHEMA(('IFC4X3_ADD2'));\nENDSEC;\nDATA;\n#1=IFCPROJECT('0',$,'Oud',$,$,$,$,$,$);\nENDSEC;\nEND-ISO-10303-21;\n");
  const ifcRun = run(process.execPath, ['index.mjs', ifcFile], consumer);
  ok('7a een IFC opent niet meer ⇒ exit 1 met code INVALID_INPUT', ifcRun.status === 1 && ifcRun.stderr.startsWith('INVALID_INPUT:'), ifcRun.out);
  const truncated = join(work, 'afgekapt.opn');
  writeFileSync(truncated, readFileSync(EXAMPLE).subarray(0, 4096));
  const truncatedRun = run(process.execPath, ['index.mjs', truncated], consumer);
  ok('7b een afgekapt .opn ⇒ exit 1 met code OPN_READ_FAILED',
    truncatedRun.status === 1 && truncatedRun.stderr.startsWith('OPN_READ_FAILED:'), truncatedRun.out);

  writeFileSync(join(consumer, 'types-check.ts'), `
import {
  openOpn, PlannerCoreError, VERSION, type CoreErrorCode, type PlannerDocument, type ScheduleSummary,
} from '@openaec/open-planner-core';
export async function use(bytes: Uint8Array): Promise<string> {
  const doc: PlannerDocument = await openOpn(bytes);
  const s: ScheduleSummary = doc.schedule();
  const written: Uint8Array = await doc.toOpn();
  const code: CoreErrorCode = 'OPN_READ_FAILED';
  return \`\${VERSION} \${s.project.finish} \${written.length} \${code} \${s.tasks[0]?.totalFloat ?? 0}\`;
}
export function codeOf(e: unknown): CoreErrorCode | null {
  return e instanceof PlannerCoreError ? e.code : null;
}
// @ts-expect-error — een onbekende foutcode hoort niet in CoreErrorCode.
export const wrong: CoreErrorCode = 'NOT_A_CODE';
// @ts-expect-error — de IFC-codes zijn uit het contract.
export const ifcCode: CoreErrorCode = 'IFC_READ_FAILED';
// @ts-expect-error — toIfc() bestaat niet meer.
export const toIfc = (doc: PlannerDocument) => doc.toIfc();
`);
  writeFileSync(join(consumer, 'tsconfig.json'), JSON.stringify({
    compilerOptions: {
      noEmit: true, strict: true, module: 'nodenext', moduleResolution: 'nodenext', target: 'es2022',
      types: [], skipLibCheck: false,
    },
    files: ['types-check.ts'],
  }));
  const tsc = run(process.execPath, [join(root, 'node_modules/typescript/bin/tsc'), '-p', consumer], consumer);
  ok('8 TypeScript-consument typecheckt tegen de declaraties', tsc.status === 0, tsc.out.slice(0, 800));
} finally {
  rmSync(work, { recursive: true, force: true });
}

if (diffs.length === 0) {
  console.log(`OK — kernpakket gebouwd, ingepakt, geïnstalleerd en gebruikt: ${checks} checks groen.`);
} else {
  console.log(`XX kernpakket — ${diffs.length} van ${checks} checks rood:`);
  for (const d of diffs) console.log(`  - ${d}`);
  process.exit(1);
}
