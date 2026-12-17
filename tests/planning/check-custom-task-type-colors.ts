import './domStub';
import { useAppStore } from '@/state/appStore';
import { freshPayload } from '@/state/documentContract';
import { createDefaultProject } from '@/state/slices/projectSlice';
import { createDefaultCalendar } from '@/engine/calendar/defaultCalendar';
import { createDefaultTaskTime } from '@/utils/taskDefaults';
import { readCSV } from '@/services/csv/csvReader';
import { CUSTOM_TASK_TYPE_COLOR_ORDER, paletteColorForId } from '@/engine/renderer/resourcePalette';
import { TASK_TYPES, type Task } from '@/types/task';
import type { CustomTaskType } from '@/types/taskType';
import { addPersonalTaskType, getPersonalTaskTypes, renamePersonalTaskType } from '@/services/taskTypes/personalTaskTypes';
import { withTaskTypeColors } from '@/services/taskTypes/customTaskTypeColors';
import { resolveBarCategoryValues } from '@/engine/view/barColorCategories';
import { TASK_TYPE_BAR_COLOR_FIELD } from '@/types/barColor';
import { checkVoltooid } from './checkKit';
import { opnRoundTrip } from './opnRoundTrip';

const errors: string[] = [];
let checks = 0;
const eq = (label: string, actual: unknown, expected: unknown) => {
  checks++;
  if (JSON.stringify(actual) !== JSON.stringify(expected)) errors.push(`${label}: ${JSON.stringify(actual)} !== ${JSON.stringify(expected)}`);
};
const ok = (label: string, value: boolean) => eq(label, value, true);

const project = createDefaultProject();
const calendar = createDefaultCalendar();
const taskOf = (id: string, typeId: string): Task => ({
  id, name: id, description: '', wbsCode: id, taskType: 'USERDEFINED', customTaskTypeId: typeId,
  status: 'NOT_STARTED', isMilestone: false, priority: 500, parentId: null, childIds: [], resourceIds: [],
  time: createDefaultTaskTime(project.startDate, 1),
});
const tasks = [taskOf('t1', 'ctt-b'), taskOf('t2', 'ctt-a'), taskOf('t3', 'ctt-c')];
const builtinColors = new Set(TASK_TYPES.map(type => paletteColorForId(type)));
const colors = (types: readonly { color?: string }[] | undefined) => (types ?? []).map(type => type.color);

const byId = (types: readonly { id: string; color?: string }[] | undefined) =>
  Object.fromEntries((types ?? []).map(type => [type.id, type.color]).sort(([a], [b]) => (a! < b! ? -1 : 1)));
const saved = async (types: CustomTaskType[]) =>
  (await opnRoundTrip({ ...freshPayload(), project, calendar, tasks, customTaskTypes: types })).customTaskTypes;

const exact: CustomTaskType[] = [
  { id: 'ctt-b', name: 'Bekisting', color: '#12ab9F' },
  { id: 'ctt-a', name: 'Betonstort', color: CUSTOM_TASK_TYPE_COLOR_ORDER[0] },
  { id: 'ctt-c', name: 'Wapening', color: CUSTOM_TASK_TYPE_COLOR_ORDER[0] },
];
const exactBack = await saved(exact);
eq('met kleur: openen houdt precies de kleur', exactBack, exact);
eq('met kleur: opslaan na openen houdt precies de kleur', await saved(exactBack!), exact);

const twelve = withTaskTypeColors(Array.from({ length: 12 }, (_, i) => ({ id: `w-${String(i).padStart(2, '0')}`, name: `W${i}` })));
eq('twaalf eigen werksoorten: twaalf verschillende kleuren', new Set(twelve.map(type => type.color)).size, 12);
ok('twaalf eigen werksoorten: geen kleur van een vaste werkcategorie', twelve.every(type => !builtinColors.has(type.color)));
let many: CustomTaskType[] = [];
for (let i = 0; i < 60; i++) many = [...many, ...withTaskTypeColors([{ id: `m-${String(i).padStart(2, '0')}`, name: `M${i}` }], many)];
eq('zestig eigen werksoorten, één voor één: zestig verschillende kleuren', new Set(many.map(type => type.color.toUpperCase())).size, 60);
ok('zestig eigen werksoorten: geen kleur van een vaste werkcategorie', many.every(type => !builtinColors.has(type.color)));
ok('zestig eigen werksoorten: elke kleur is #RRGGBB', many.every(type => /^#[0-9A-F]{6}$/i.test(type.color)));
const hue = (hex: string) => {
  const [r, g, b] = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255);
  const max = Math.max(r, g, b), d = max - Math.min(r, g, b);
  if (d === 0) return -1;
  const h = max === r ? ((g - b) / d) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return (h * 60 + 360) % 360;
};
const reddish = many.filter(type => { const h = hue(type.color); return h >= 0 && (h < 12 || h > 348); });
ok(`zestig eigen werksoorten: geen tint bij kritiek-rood (${reddish.map(type => type.color).join(', ')})`, reddish.length === 0);
ok('de kleuren zijn geen kritiek-rood', !CUSTOM_TASK_TYPE_COLOR_ORDER.includes('#DC2626') && !CUSTOM_TASK_TYPE_COLOR_ORDER.includes('#B91C1C'));

const csv = readCSV('Name;Task Type\nA;Sloopwerk\nB;Grondwerk\n');
eq('CSV: twee vrije, verschillende kleuren', colors(csv.customTaskTypes).length === 2 && new Set(colors(csv.customTaskTypes)).size, 2);

localStorage.setItem('ops-personalTaskTypes', JSON.stringify([{ id: 'lib-2', name: 'Metselwerk' }, { id: 'lib-1', name: 'Dakwerk' }]));
const library = getPersonalTaskTypes();
eq('bibliotheek: oude werksoorten krijgen vrije kleuren op volgorde van id', byId(library),
  { 'lib-1': CUSTOM_TASK_TYPE_COLOR_ORDER[0], 'lib-2': CUSTOM_TASK_TYPE_COLOR_ORDER[1] });
eq('bibliotheek: lezen schrijft niets naar de opslag', JSON.parse(localStorage.getItem('ops-personalTaskTypes')!),
  [{ id: 'lib-2', name: 'Metselwerk' }, { id: 'lib-1', name: 'Dakwerk' }]);
const inDocument: CustomTaskType[] = [{ id: 'doc-keuring', name: 'Keuring', color: CUSTOM_TASK_TYPE_COLOR_ORDER[2] }];
const added = addPersonalTaskType('Stucwerk', undefined, undefined, inDocument);
eq('bibliotheek: een nieuwe werksoort slaat ook de kleuren van het document over', added?.color, CUSTOM_TASK_TYPE_COLOR_ORDER[3]);
eq('bibliotheek: hernoemen houdt de kleur', renamePersonalTaskType(added!.id, 'Stukadoorswerk')?.color, CUSTOM_TASK_TYPE_COLOR_ORDER[3]);
eq('bibliotheek: met een gegeven kleur blijft die kleur', addPersonalTaskType('Glaswerk', 'lib-glas', '#ABCDEF')?.color, '#ABCDEF');

const S = () => useAppStore.getState();
S().newProject();
S().ensureProjectTaskType(library[0]);
eq('document: een werksoort uit de bibliotheek houdt haar kleur', S().customTaskTypes[0].color, library[0].color);
S().ensureProjectTaskType({ id: 'doc-x', name: 'Zonder kleur' });
ok('document: zonder kleur de eerste vrije kleur in dit document',
  S().customTaskTypes[1].color === CUSTOM_TASK_TYPE_COLOR_ORDER.find(color => color !== library[0].color));
const clashing = S().customTaskTypes[1].color;
S().ensureProjectTaskType({ id: 'lib-asbest', name: 'Asbest', color: clashing });
eq('document: de andere werksoort houdt haar kleur', S().customTaskTypes[1].color, clashing);
ok('document: een bibliotheekkleur die hier al bezet is, wordt een vrije kleur', S().customTaskTypes[2].color !== clashing
  && new Set(S().customTaskTypes.map(type => type.color.toUpperCase())).size === 3);
const storeTask = S().addTask({ name: 'Metselen' });
S().updateTask(storeTask, { taskType: 'USERDEFINED', customTaskTypeId: library[0].id });
eq('document: opslaan bewaart de kleur', (await opnRoundTrip(S())).customTaskTypes?.[0]?.color, library[0].color);

const [value] = resolveBarCategoryValues(taskOf('t9', 'ctt-b'), TASK_TYPE_BAR_COLOR_FIELD, {
  resources: [], assignments: [], activityCodeTypes: [], customFieldDefs: [], noneLabel: '—', customTaskTypes: exact,
});
eq('balk: de bewaarde kleur', value?.color, '#12ab9F');

if (errors.length) {
  for (const error of errors) console.log(`XX ${error}`);
  console.log(`check-custom-task-type-colors: ${errors.length} van ${checks} rood`);
  process.exit(1);
}
console.log(`check-custom-task-type-colors: ${checks} checks groen`);
checkVoltooid();
