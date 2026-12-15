import i18next from 'i18next';

import en from '@/i18n/locales/en/common.json';
import nl from '@/i18n/locales/nl/common.json';
import ptBR_ from '@/i18n/locales/pt-BR/common.json';
import { LOCALES as UI_LOCALES } from '@/i18n/locales';
import { checkVoltooid } from './checkKit';

const LOCALES: Record<string, Record<string, unknown>> = {
  nl, en, 'pt-BR': ptBR_,
};

const PLURAL_KEYS = [
  'affectedTasks', 'warnActuals', 'warnHardPins', 'warnExternalKept', 'warnCustomDateFields',
] as const;

const LABEL_KEYS = [
  'affectedDetail', 'detailConstraints', 'detailDeadlines',
  'detailActuals', 'detailSteps',
  'durationChanged', 'endShiftedOnly', 'durationOnly',
] as const;

const PROBE_COUNTS = [0, 1, 2, 3, 5, 11, 21, 100];

const diffs: string[] = [];
let checks = 0;
const optional = (loc: string) => loc !== 'nl' && loc !== 'en';
const familyAbsent = (mp: Record<string, string>, key: string) =>
  !Object.keys(mp).some(k => k === key || k.startsWith(`${key}_`));

const fail = (msg: string) => diffs.push(msg);
const moveProjectOf = (loc: string) =>
  (LOCALES[loc].moveProject ?? {}) as Record<string, string>;

{
  checks++;
  const missing = UI_LOCALES.filter(l => !(l in LOCALES));
  const extra = Object.keys(LOCALES).filter(l => !(UI_LOCALES as readonly string[]).includes(l));
  if (missing.length > 0 || extra.length > 0) {
    fail(`talenlijst wijkt af van src/i18n/locales.ts: ontbreekt [${missing.join(', ')}], extra [${extra.join(', ')}]`);
  }
}

for (const loc of Object.keys(LOCALES)) {
  const mp = moveProjectOf(loc);
  const expected = new Set<string>(new Intl.PluralRules(loc).resolvedOptions().pluralCategories);

  for (const key of PLURAL_KEYS) {
    checks++;
    if (optional(loc) && familyAbsent(mp, key)) continue;
    const found = new Set(
      Object.keys(mp)
        .filter(k => k === key || k.startsWith(`${key}_`))
        .map(k => (k === key ? '<zonder achtervoegsel>' : k.slice(key.length + 1))),
    );
    const missing = [...expected].filter(c => !found.has(c));
    const extra = [...found].filter(c => !expected.has(c));
    if (missing.length || extra.length) {
      const parts: string[] = [];
      if (missing.length) parts.push(`ontbreekt: ${missing.join(',')}`);
      if (extra.length) parts.push(`overbodig: ${extra.join(',')}`);
      fail(`${loc}/${key}: ${parts.join(' · ')} (verwacht precies ${[...expected].sort().join(',')})`);
    }

    for (const cat of expected) {
      const v = mp[`${key}_${cat}`];
      if (typeof v === 'string' && !v.includes('{{count}}')) {
        fail(`${loc}/${key}_${cat}: mist {{count}} — "${v}"`);
      }
    }
  }

  for (const key of LABEL_KEYS) {
    checks++;
    const v = mp[key];
    if (v === undefined && optional(loc)) continue;
    if (typeof v !== 'string' || v.trim() === '') fail(`${loc}/${key}: ontbreekt of leeg`);
  }

  checks++;
  const detail = mp.affectedDetail;
  if (typeof detail === 'string' && !detail.includes('{{items}}')) {
    fail(`${loc}/affectedDetail: mist {{items}} — "${detail}"`);
  }
}

const baseKeys = (loc: string) =>
  new Set(Object.keys(moveProjectOf(loc)).filter(
    k => !PLURAL_KEYS.some(p => k === p || k.startsWith(`${p}_`)),
  ));
const nlBase = baseKeys('nl');
for (const loc of Object.keys(LOCALES)) {
  if (loc === 'nl' || optional(loc)) continue;
  checks++;
  const mine = baseKeys(loc);
  const missing = [...nlBase].filter(k => !mine.has(k));
  if (missing.length) fail(`${loc}: mist moveProject-sleutels t.o.v. nl: ${missing.join(', ')}`);
}

for (const loc of Object.keys(LOCALES)) {
  const inst = i18next.createInstance();
  await inst.init({
    lng: loc,
    fallbackLng: false,
    resources: { [loc]: { common: LOCALES[loc] } },
    ns: ['common'],
    defaultNS: 'common',
    interpolation: { escapeValue: false },
  });

  for (const key of PLURAL_KEYS) {
    if (optional(loc) && familyAbsent(moveProjectOf(loc), key)) continue;
    for (const n of PROBE_COUNTS) {
      checks++;
      const path = `moveProject.${key}`;
      const out = inst.t(path, { count: n });
      if (out === path || out === '') {
        const cat = new Intl.PluralRules(loc).select(n);
        fail(`${loc}/${key}: count=${n} (categorie "${cat}") lost niet op — zou in de app Engels tonen`);
      } else if (!out.includes(String(n))) {
        fail(`${loc}/${key}: count=${n} rendert zonder het getal — "${out}"`);
      }
    }
  }

  for (const key of LABEL_KEYS) {
    if (optional(loc) && moveProjectOf(loc)[key] === undefined) continue;
    checks++;
    const path = `moveProject.${key}`;
    const out = inst.t(path, { items: 'x: 1' });
    if (out === path || out === '') fail(`${loc}/${key}: lost niet op`);
  }
}

if (diffs.length === 0) {
  console.log(`OK  i18n-plurals: alle checks groen (${checks})`);
  checkVoltooid();
  process.exit(0);
} else {
  console.log(`XX  i18n-plurals: ${diffs.length} afwijking(en) van ${checks}`);
  for (const d of diffs) console.log(`   - ${d}`);
  process.exit(1);
}
