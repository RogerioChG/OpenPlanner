import i18next from 'i18next';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

let checks = 0; let fails = 0;
function assert(cond: boolean, msg: string): void {
  checks++;
  if (!cond) { fails++; console.log(`   XX ${msg}`); }
}

const currentDir = dirname(fileURLToPath(import.meta.url));
const localesDir = join(currentDir, '..', '..', 'src', 'i18n', 'locales');
const ALL_LOCALES = ['nl', 'en', 'pt-BR'];

function loadCommon(loc: string): { companyLibrary?: Record<string, unknown> } {
  return JSON.parse(readFileSync(join(localesDir, loc, 'common.json'), 'utf8'));
}

async function main() {
  const testLocales = ['nl', 'en', 'pt-BR'];
  await i18next.init({
    lng: 'nl',
    fallbackLng: 'en',
    ns: ['common'],
    defaultNS: 'common',
    resources: Object.fromEntries(testLocales.map((loc) => [loc, { common: loadCommon(loc) }])),
    interpolation: { escapeValue: false },
    initImmediate: false,
  });

  await i18next.changeLanguage('nl');
  assert(i18next.t('companyLibrary.refreshNotice', { count: 1 }) === '1 onderdeel bijgewerkt vanuit de bibliotheek', 'nl: refreshNotice count=1 geeft de enkelvoudsvorm');
  assert(i18next.t('companyLibrary.refreshNotice', { count: 3 }) === '3 onderdelen bijgewerkt vanuit de bibliotheek', 'nl: refreshNotice count=3 geeft de meervoudsvorm (negatieve controle)');
  assert(i18next.t('companyLibrary.removeCompanyConfirmLinked', { count: 1 }) === 'Deze resourcebibliotheek is aan 1 geopend project gekoppeld. Verwijderen ontkoppelt dat project. Doorgaan?', 'nl: removeCompanyConfirmLinked count=1 geeft de enkelvoudsvorm');

  await i18next.changeLanguage('en');
  assert(i18next.t('companyLibrary.refreshNotice', { count: 1 }) === '1 item updated from the library', 'en: refreshNotice count=1 geeft de enkelvoudsvorm');
  assert(i18next.t('companyLibrary.refreshNotice', { count: 5 }) === '5 items updated from the library', 'en: refreshNotice count=5 geeft de meervoudsvorm (negatieve controle)');
  assert(i18next.t('companyLibrary.removeCompanyConfirmLinked', { count: 1 }) === 'This resource library is linked to 1 open project. Removing it will unlink that project. Continue?', 'en: removeCompanyConfirmLinked count=1 geeft de enkelvoudsvorm');

  await i18next.changeLanguage('pt-BR');
  assert(i18next.t('companyLibrary.refreshNotice', { count: 1 }) === '1 item atualizado a partir da biblioteca', 'pt-BR: refreshNotice count=1 geeft de enkelvoudsvorm');
  assert(i18next.t('companyLibrary.refreshNotice', { count: 4 }) === '4 itens atualizados a partir da biblioteca', 'pt-BR: refreshNotice count=4 geeft de meervoudsvorm');
  assert(i18next.t('companyLibrary.refreshNotice', { count: 1000000 }) === '1000000 itens atualizados a partir da biblioteca', 'pt-BR: refreshNotice count=1000000 geeft de "many"-vorm');

  const optional = (loc: string) => loc !== 'nl' && loc !== 'en';
  const familyIn = (cl: Record<string, unknown>, key: string) => Object.keys(cl).some(k => k.startsWith(`${key}_`));
  for (const loc of ALL_LOCALES) {
    const cl = loadCommon(loc).companyLibrary ?? {};
    assert(!('refreshNotice' in cl), `${loc}: geen kale companyLibrary.refreshNotice-key meer (alleen _-suffixen)`);
    assert(!('removeCompanyConfirmLinked' in cl), `${loc}: geen kale companyLibrary.removeCompanyConfirmLinked-key meer`);
    if (!optional(loc) || familyIn(cl, 'refreshNotice')) {
      assert('refreshNotice_other' in cl, `${loc}: companyLibrary.refreshNotice_other bestaat (verplichte fallback-categorie)`);
    }
    if (optional(loc) && !familyIn(cl, 'removeCompanyConfirmLinked')) continue;
    assert('removeCompanyConfirmLinked_other' in cl, `${loc}: companyLibrary.removeCompanyConfirmLinked_other bestaat (verplichte fallback-categorie)`);
  }
  {
    const cl = loadCommon('pt-BR').companyLibrary ?? {};
    assert('refreshNotice_one' in cl && 'refreshNotice_many' in cl, 'pt-BR: refreshNotice_one + refreshNotice_many bestaan');
  }

  const DEAD_FIELD_KEYS = [
    'description', 'workDays', 'workStartHour', 'workEndHour', 'hoursPerDay', 'holidays',
    'generation', 'workTime', 'shift', 'type', 'costPerHour', 'maxUnits', 'unitOfMeasure',
    'availabilitySteps',
  ];
  for (const loc of ALL_LOCALES) {
    const cl = loadCommon(loc).companyLibrary as { field?: Record<string, unknown> } | undefined;
    const field = cl?.field ?? {};
    if (!(optional(loc) && field.name === undefined)) {
      assert(typeof field.name === 'string' && field.name.length > 0, `${loc}: companyLibrary.field.name blijft bestaan (nog in gebruik)`);
    }
    for (const dead of DEAD_FIELD_KEYS) {
      assert(!(dead in field), `${loc}: companyLibrary.field.${dead} is verwijderd (wees sinds de sloop van de oude diff-dialoog)`);
    }
    assert(Object.keys(field).every(k => k === 'name') && (optional(loc) || Object.keys(field).length === 1),
      `${loc}: companyLibrary.field draagt UITSLUITEND nog "name" (${Object.keys(field).join(', ')})`);
  }

  console.log(`i18n-plurals: ${checks - fails}/${checks} groen`);
  process.exit(fails > 0 ? 1 : 0);
}

await main();
