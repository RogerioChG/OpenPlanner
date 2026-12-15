import './domStub';
import i18next from 'i18next';
import nlMenu from '@/i18n/locales/nl/menu.json';
import enMenu from '@/i18n/locales/en/menu.json';
import ptBRMenu from '@/i18n/locales/pt-BR/menu.json';
import { createAppStoreContext } from '@/state/appStoreFactory';
import { INDUSTRIAL_TEMPLATES, buildIndustrialWbsTemplate, industrialTemplateTitle } from '@/utils/industrialWbsTemplates';
import { createCheckKit } from './checkKit';

const { eq, finish } = createCheckKit();

const make = async (lng: string) => {
  const inst = i18next.createInstance();
  await inst.init({
    lng, fallbackLng: 'en', ns: ['menu'], defaultNS: 'menu',
    resources: { nl: { menu: nlMenu }, en: { menu: enMenu }, 'pt-BR': { menu: ptBRMenu } },
    interpolation: { escapeValue: false },
  });
  return inst.getFixedT(lng, 'menu');
};
const tPt = await make('pt-BR');
const tEn = await make('en');

eq('01 quatro modelos industriais', INDUSTRIAL_TEMPLATES.map(t => t.key), ['epc', 'shutdown', 'electromechanical', 'electricalAutomation']);
eq('02 títulos em pt-BR', INDUSTRIAL_TEMPLATES.map(t => industrialTemplateTitle(t.key, tPt)),
  ['Projeto EPC', 'Parada de manutenção', 'Montagem eletromecânica', 'Elétrica e automação']);

for (const { key } of INDUSTRIAL_TEMPLATES) {
  const tree = buildIndustrialWbsTemplate(key, tPt, 'tree');
  const english = buildIndustrialWbsTemplate(key, tEn, 'tree');
  eq(`03 ${key}: nenhuma chave crua nos nomes`, [...tree.tasks, ...english.tasks].filter(t => t.name.startsWith('industrialTemplates.')).map(t => t.name), []);
  eq(`04 ${key}: nomes em pt-BR, não em inglês`, tree.tasks.filter((t, i) => t.name === english.tasks[i].name && t.name !== 'Data book').map(t => t.name), []);

  for (const shape of ['tree', 'phases'] as const) {
    const { store } = createAppStoreContext();
    const S = () => store.getState();
    store.setState(s => { s.project.startDate = '2026-03-02'; });
    const template = buildIndustrialWbsTemplate(key, tPt, shape);
    const root = S().insertWbsTemplate(template, null, { phaseAssignments: 'move', answered: true });
    eq(`05 ${key}/${shape}: inserido`, root !== null, true);
    eq(`06 ${key}/${shape}: todas as tarefas`, S().tasks.length, template.tasks.length);
    eq(`07 ${key}/${shape}: todas as relações`, S().sequences.length, template.sequences.length);
    const topLevel = S().tasks.filter(t => t.parentId === null).map(t => t.name);
    eq(`08 ${key}/${shape}: nível de cima`, shape === 'tree' ? topLevel : topLevel.length,
      shape === 'tree' ? [industrialTemplateTitle(key, tPt)] : template.tasks.filter(t => t.parentId === null).length);

    S().runCPM();
    eq(`09 ${key}/${shape}: cronograma calculado sem erro`, [S().scheduleStale, S().ui.notifications.filter(n => n.severity === 'error').map(n => n.messageKey)], [false, []]);
    const byId = new Map(S().tasks.map(t => [t.id, t]));
    const broken = S().sequences.filter(q => {
      const p = byId.get(q.predecessorId)!.time;
      const s = byId.get(q.successorId)!.time;
      return q.type === 'START_START' ? s.earlyStart < p.earlyStart : s.earlyStart < p.earlyFinish;
    }).map(q => `${byId.get(q.predecessorId)!.name} → ${byId.get(q.successorId)!.name}`);
    eq(`10 ${key}/${shape}: nenhuma sucessora antes da predecessora`, broken, []);
    const leaves = S().tasks.filter(t => t.childIds.length === 0);
    const lastFinish = leaves.map(t => t.time.earlyFinish).sort().at(-1)!;
    const firstStart = leaves.map(t => t.time.earlyStart).sort()[0];
    eq(`11 ${key}/${shape}: começa no início do projeto`, firstStart.slice(0, 10), '2026-03-02');
    eq(`12 ${key}/${shape}: marcos sem duração`, S().tasks.filter(t => t.isMilestone && t.time.earlyStart !== t.time.earlyFinish).map(t => t.name), []);
    eq(`13 ${key}/${shape}: termina depois de começar`, lastFinish > firstStart, true);
  }
}

finish('check-modelos-eap-industriais');
