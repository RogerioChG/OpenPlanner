import i18next from 'i18next';

import enCommon from '@/i18n/locales/en/common.json';
import nlCommon from '@/i18n/locales/nl/common.json';
import enMenu from '@/i18n/locales/en/menu.json';
import nlMenu from '@/i18n/locales/nl/menu.json';
import ptBRCommon from '@/i18n/locales/pt-BR/common.json';
import ptBRMenu from '@/i18n/locales/pt-BR/menu.json';
import { LOCALES as UI_LOCALES } from '@/i18n/locales';
import { checkVoltooid } from './checkKit';

type Bundle = Record<string, unknown>;
const LOCALES: Record<string, { common: Bundle; menu: Bundle }> = {
  nl: { common: nlCommon, menu: nlMenu }, en: { common: enCommon, menu: enMenu },
  'pt-BR': { common: ptBRCommon, menu: ptBRMenu },
};

const KEYS = [
  ['common', 'recovery.taskCount', {}],
  ['common', 'resource.histogram.overallocatedTooltip', { date: '2026-06-01' }],
  ['menu', 'ribbon.overallocationCount', {}],
  ['menu', 'status.criticalPath', { duration: 12 }],
] as const;

const SINGULAR: Record<string, Record<string, string>> = {
  nl: {
    'recovery.taskCount': '1 taak',
    'resource.histogram.overallocatedTooltip': '1 taak draagt bij op 2026-06-01',
    'ribbon.overallocationCount': '1 resource',
    'status.criticalPath': 'Kritiek pad: 1 taak, 12 werkdagen',
  },
  en: {
    'recovery.taskCount': '1 task',
    'resource.histogram.overallocatedTooltip': '1 task contributes on 2026-06-01',
    'ribbon.overallocationCount': '1 resource',
    'status.criticalPath': 'Critical path: 1 task, 12 work days',
  },
};

const PROBE_COUNTS = [0, 1, 2, 3, 5, 11, 22, 100];

const diffs: string[] = [];
let checks = 0;
const optional = (loc: string) => loc !== 'nl' && loc !== 'en';
const familyAbsent = (bundle: Bundle, path: string): boolean => {
  const leaf = path.split('.').at(-1)!;
  return !Object.keys(parentOf(bundle, path)).some(k => k === leaf || k.startsWith(`${leaf}_`));
};
const fail = (msg: string) => diffs.push(msg);

const parentOf = (bundle: Bundle, path: string): Record<string, unknown> => {
  let node: unknown = bundle;
  for (const part of path.split('.').slice(0, -1)) node = (node as Record<string, unknown>)?.[part];
  return (node ?? {}) as Record<string, unknown>;
};

{
  checks++;
  const missing = UI_LOCALES.filter(l => !(l in LOCALES));
  const extra = Object.keys(LOCALES).filter(l => !(UI_LOCALES as readonly string[]).includes(l));
  if (missing.length > 0 || extra.length > 0) {
    fail(`talenlijst wijkt af van src/i18n/locales.ts: ontbreekt [${missing.join(', ')}], extra [${extra.join(', ')}]`);
  }
}

for (const [loc, bundles] of Object.entries(LOCALES)) {
  const expected = new Set<string>(new Intl.PluralRules(loc).resolvedOptions().pluralCategories);
  for (const [ns, path] of KEYS) {
    checks++;
    if (optional(loc) && familyAbsent(bundles[ns], path)) continue;
    const leaf = path.split('.').at(-1)!;
    const parent = parentOf(bundles[ns], path);
    if (leaf in parent) fail(`${loc}/${ns}:${path}: de kale sleutel bestaat nog naast de meervoudsvormen`);
    const found = new Set(
      Object.keys(parent).filter(k => k.startsWith(`${leaf}_`)).map(k => k.slice(leaf.length + 1)),
    );
    const missing = [...expected].filter(c => !found.has(c));
    const extra = [...found].filter(c => !expected.has(c));
    if (missing.length || extra.length) {
      fail(`${loc}/${ns}:${path}: ontbreekt [${missing.join(',')}] · overbodig [${extra.join(',')}] `
        + `(verwacht precies ${[...expected].sort().join(',')})`);
    }
  }
}

for (const [loc, bundles] of Object.entries(LOCALES)) {
  const inst = i18next.createInstance();
  await inst.init({
    lng: loc,
    fallbackLng: false,
    resources: { [loc]: bundles },
    ns: ['common', 'menu'],
    defaultNS: 'common',
    interpolation: { escapeValue: false },
  });
  const rules = new Intl.PluralRules(loc);

  for (const [ns, path, params] of KEYS) {
    if (optional(loc) && familyAbsent(bundles[ns], path)) continue;
    for (const n of PROBE_COUNTS) {
      checks++;
      const out = inst.t(`${ns}:${path}`, { ...params, count: n });
      const cat = rules.select(n);
      const numberInWords = loc === 'ar' && (cat === 'zero' || cat === 'one' || cat === 'two');
      if (out === path || out === `${ns}:${path}` || out === '') {
        fail(`${loc}/${ns}:${path}: count=${n} (categorie "${cat}") lost niet op — zou in de app Engels tonen`);
      } else if (!numberInWords && !out.includes(String(n))) {
        fail(`${loc}/${ns}:${path}: count=${n} rendert zonder het getal — "${out}"`);
      }
    }
    const singular = SINGULAR[loc]?.[path];
    if (singular !== undefined) {
      checks++;
      const out = inst.t(`${ns}:${path}`, { ...params, count: 1 });
      if (out !== singular) fail(`${loc}/${ns}:${path}: bij één item "${out}", verwacht "${singular}"`);
    }
  }
}

if (diffs.length === 0) {
  console.log(`OK  count-labels-i18n: alle checks groen (${checks})`);
  checkVoltooid();
  process.exit(0);
}
console.log(`XX  count-labels-i18n: ${diffs.length} afwijking(en) van ${checks}`);
for (const d of diffs) console.log(`   - ${d}`);
process.exit(1);
