import type { TFunction } from 'i18next';
import type { TaskType } from '@/types/task';
import type { Sequence } from '@/types/sequence';
import type { WbsTemplate } from '@/utils/wbsTemplates';
import type nlMenu from '@/i18n/locales/nl/menu.json';

type IndustrialTexts = typeof nlMenu.industrialTemplates;
export type IndustrialTemplateKey = keyof IndustrialTexts;
type IndustrialTextKey = {
  [K in IndustrialTemplateKey]: `industrialTemplates.${K}.${keyof IndustrialTexts[K] & string}`;
}[IndustrialTemplateKey];

interface IndustrialNode {
  text: IndustrialTextKey;
  days?: number;
  milestone?: true;
  type?: TaskType;
  children?: IndustrialNode[];
}

interface IndustrialTemplate {
  key: IndustrialTemplateKey;
  type: TaskType;
  root: IndustrialNode;
  links: [string, string, Sequence['type'], number][];
}

const EPC: IndustrialTemplate = {
  key: 'epc',
  type: 'USERDEFINED',
  root:
    { text: 'industrialTemplates.epc.title', children: [
      { text: 'industrialTemplates.epc.start', milestone: true },
      { text: 'industrialTemplates.epc.engineering', children: [
        { text: 'industrialTemplates.epc.basicDesign', days: 30 },
        { text: 'industrialTemplates.epc.detailDesign', days: 45 },
        { text: 'industrialTemplates.epc.designReview', days: 10 },
        { text: 'industrialTemplates.epc.issuedForConstruction', milestone: true },
      ] },
      { text: 'industrialTemplates.epc.procurement', type: 'LOGISTIC', children: [
        { text: 'industrialTemplates.epc.requisition', days: 15 },
        { text: 'industrialTemplates.epc.purchase', days: 10 },
        { text: 'industrialTemplates.epc.fabrication', days: 60 },
        { text: 'industrialTemplates.epc.factoryInspection', days: 5 },
        { text: 'industrialTemplates.epc.delivery', days: 10 },
      ] },
      { text: 'industrialTemplates.epc.construction', type: 'INSTALLATION', children: [
        { text: 'industrialTemplates.epc.mobilization', days: 10 },
        { text: 'industrialTemplates.epc.civilWorks', days: 30, type: 'CONSTRUCTION' },
        { text: 'industrialTemplates.epc.steelStructures', days: 20 },
        { text: 'industrialTemplates.epc.equipment', days: 20 },
        { text: 'industrialTemplates.epc.piping', days: 30 },
        { text: 'industrialTemplates.epc.electrical', days: 25 },
        { text: 'industrialTemplates.epc.instrumentation', days: 20 },
        { text: 'industrialTemplates.epc.paintingInsulation', days: 15 },
        { text: 'industrialTemplates.epc.mechanicalCompletion', milestone: true },
      ] },
      { text: 'industrialTemplates.epc.commissioning', type: 'INSTALLATION', children: [
        { text: 'industrialTemplates.epc.preCommissioning', days: 10 },
        { text: 'industrialTemplates.epc.commissioningWork', days: 10 },
        { text: 'industrialTemplates.epc.startUp', days: 10 },
        { text: 'industrialTemplates.epc.unitStartUp', milestone: true },
      ] },
      { text: 'industrialTemplates.epc.closeOut', children: [
        { text: 'industrialTemplates.epc.asBuilt', days: 10 },
        { text: 'industrialTemplates.epc.dataBook', days: 5 },
        { text: 'industrialTemplates.epc.demobilization', days: 5, type: 'LOGISTIC' },
        { text: 'industrialTemplates.epc.handover', milestone: true },
      ] },
    ] },
  links: [
    ['start', 'basicDesign', 'FINISH_START', 0],
    ['basicDesign', 'detailDesign', 'FINISH_START', 0],
    ['detailDesign', 'designReview', 'FINISH_START', 0],
    ['designReview', 'issuedForConstruction', 'FINISH_START', 0],
    ['basicDesign', 'requisition', 'FINISH_START', 0],
    ['requisition', 'purchase', 'FINISH_START', 0],
    ['purchase', 'fabrication', 'FINISH_START', 0],
    ['fabrication', 'factoryInspection', 'FINISH_START', 0],
    ['factoryInspection', 'delivery', 'FINISH_START', 0],
    ['detailDesign', 'mobilization', 'START_START', 20],
    ['mobilization', 'civilWorks', 'FINISH_START', 0],
    ['issuedForConstruction', 'civilWorks', 'FINISH_START', 0],
    ['civilWorks', 'steelStructures', 'FINISH_START', 0],
    ['steelStructures', 'equipment', 'FINISH_START', 0],
    ['delivery', 'equipment', 'FINISH_START', 0],
    ['equipment', 'piping', 'START_START', 5],
    ['equipment', 'electrical', 'START_START', 5],
    ['electrical', 'instrumentation', 'START_START', 10],
    ['piping', 'paintingInsulation', 'FINISH_START', 0],
    ['piping', 'mechanicalCompletion', 'FINISH_START', 0],
    ['electrical', 'mechanicalCompletion', 'FINISH_START', 0],
    ['instrumentation', 'mechanicalCompletion', 'FINISH_START', 0],
    ['paintingInsulation', 'mechanicalCompletion', 'FINISH_START', 0],
    ['mechanicalCompletion', 'preCommissioning', 'FINISH_START', 0],
    ['preCommissioning', 'commissioningWork', 'FINISH_START', 0],
    ['commissioningWork', 'startUp', 'FINISH_START', 0],
    ['startUp', 'unitStartUp', 'FINISH_START', 0],
    ['unitStartUp', 'asBuilt', 'FINISH_START', 0],
    ['asBuilt', 'dataBook', 'FINISH_START', 0],
    ['unitStartUp', 'demobilization', 'FINISH_START', 0],
    ['dataBook', 'handover', 'FINISH_START', 0],
    ['demobilization', 'handover', 'FINISH_START', 0],
  ],
};

const SHUTDOWN: IndustrialTemplate = {
  key: 'shutdown',
  type: 'MAINTENANCE',
  root:
    { text: 'industrialTemplates.shutdown.title', children: [
      { text: 'industrialTemplates.shutdown.preparation', children: [
        { text: 'industrialTemplates.shutdown.scope', days: 15, type: 'USERDEFINED' },
        { text: 'industrialTemplates.shutdown.planning', days: 10, type: 'USERDEFINED' },
        { text: 'industrialTemplates.shutdown.materials', days: 30, type: 'LOGISTIC' },
        { text: 'industrialTemplates.shutdown.contracts', days: 20, type: 'USERDEFINED' },
        { text: 'industrialTemplates.shutdown.prefabrication', days: 10, type: 'INSTALLATION' },
        { text: 'industrialTemplates.shutdown.readiness', milestone: true },
      ] },
      { text: 'industrialTemplates.shutdown.unitShutdown', children: [
        { text: 'industrialTemplates.shutdown.unitStopped', milestone: true },
        { text: 'industrialTemplates.shutdown.decontamination', days: 2 },
        { text: 'industrialTemplates.shutdown.isolation', days: 1 },
      ] },
      { text: 'industrialTemplates.shutdown.work', children: [
        { text: 'industrialTemplates.shutdown.vessels', days: 5 },
        { text: 'industrialTemplates.shutdown.rotating', days: 4 },
        { text: 'industrialTemplates.shutdown.valves', days: 4 },
        { text: 'industrialTemplates.shutdown.pipingRepairs', days: 5 },
        { text: 'industrialTemplates.shutdown.electricalWork', days: 3 },
        { text: 'industrialTemplates.shutdown.instrumentWork', days: 3 },
      ] },
      { text: 'industrialTemplates.shutdown.testing', children: [
        { text: 'industrialTemplates.shutdown.boxUp', days: 2 },
        { text: 'industrialTemplates.shutdown.pressureTest', days: 2 },
        { text: 'industrialTemplates.shutdown.removeIsolation', days: 1 },
      ] },
      { text: 'industrialTemplates.shutdown.startUpPhase', children: [
        { text: 'industrialTemplates.shutdown.unitStartUp', days: 2, type: 'USERDEFINED' },
        { text: 'industrialTemplates.shutdown.backInOperation', milestone: true },
        { text: 'industrialTemplates.shutdown.finalReport', days: 5, type: 'USERDEFINED' },
      ] },
    ] },
  links: [
    ['scope', 'planning', 'FINISH_START', 0],
    ['planning', 'materials', 'FINISH_START', 0],
    ['planning', 'contracts', 'FINISH_START', 0],
    ['materials', 'prefabrication', 'FINISH_START', 0],
    ['contracts', 'readiness', 'FINISH_START', 0],
    ['prefabrication', 'readiness', 'FINISH_START', 0],
    ['readiness', 'unitStopped', 'FINISH_START', 0],
    ['unitStopped', 'decontamination', 'FINISH_START', 0],
    ['decontamination', 'isolation', 'FINISH_START', 0],
    ['isolation', 'vessels', 'FINISH_START', 0],
    ['isolation', 'rotating', 'FINISH_START', 0],
    ['isolation', 'valves', 'FINISH_START', 0],
    ['isolation', 'pipingRepairs', 'FINISH_START', 0],
    ['isolation', 'electricalWork', 'FINISH_START', 0],
    ['isolation', 'instrumentWork', 'FINISH_START', 0],
    ['vessels', 'boxUp', 'FINISH_START', 0],
    ['valves', 'boxUp', 'FINISH_START', 0],
    ['pipingRepairs', 'boxUp', 'FINISH_START', 0],
    ['boxUp', 'pressureTest', 'FINISH_START', 0],
    ['rotating', 'pressureTest', 'FINISH_START', 0],
    ['pressureTest', 'removeIsolation', 'FINISH_START', 0],
    ['electricalWork', 'removeIsolation', 'FINISH_START', 0],
    ['instrumentWork', 'removeIsolation', 'FINISH_START', 0],
    ['removeIsolation', 'unitStartUp', 'FINISH_START', 0],
    ['unitStartUp', 'backInOperation', 'FINISH_START', 0],
    ['backInOperation', 'finalReport', 'FINISH_START', 0],
  ],
};

const ELECTROMECHANICAL: IndustrialTemplate = {
  key: 'electromechanical',
  type: 'INSTALLATION',
  root:
    { text: 'industrialTemplates.electromechanical.title', children: [
      { text: 'industrialTemplates.electromechanical.start', milestone: true },
      { text: 'industrialTemplates.electromechanical.mobilization', children: [
        { text: 'industrialTemplates.electromechanical.siteSetup', days: 10, type: 'LOGISTIC' },
        { text: 'industrialTemplates.electromechanical.safetyDocs', days: 5, type: 'USERDEFINED' },
      ] },
      { text: 'industrialTemplates.electromechanical.structures', children: [
        { text: 'industrialTemplates.electromechanical.anchors', days: 10, type: 'CONSTRUCTION' },
        { text: 'industrialTemplates.electromechanical.steelErection', days: 20 },
      ] },
      { text: 'industrialTemplates.electromechanical.equipment', children: [
        { text: 'industrialTemplates.electromechanical.setting', days: 10 },
        { text: 'industrialTemplates.electromechanical.alignment', days: 5 },
      ] },
      { text: 'industrialTemplates.electromechanical.piping', children: [
        { text: 'industrialTemplates.electromechanical.spoolFabrication', days: 20 },
        { text: 'industrialTemplates.electromechanical.pipeErection', days: 25 },
        { text: 'industrialTemplates.electromechanical.welding', days: 20 },
        { text: 'industrialTemplates.electromechanical.hydrotest', days: 5 },
      ] },
      { text: 'industrialTemplates.electromechanical.electrical', children: [
        { text: 'industrialTemplates.electromechanical.cableTrays', days: 15 },
        { text: 'industrialTemplates.electromechanical.cablePulling', days: 15 },
        { text: 'industrialTemplates.electromechanical.terminations', days: 10 },
      ] },
      { text: 'industrialTemplates.electromechanical.instrumentation', children: [
        { text: 'industrialTemplates.electromechanical.instrumentInstallation', days: 10 },
        { text: 'industrialTemplates.electromechanical.loopCheck', days: 5 },
      ] },
      { text: 'industrialTemplates.electromechanical.finishing', children: [
        { text: 'industrialTemplates.electromechanical.painting', days: 10 },
        { text: 'industrialTemplates.electromechanical.insulation', days: 10 },
      ] },
      { text: 'industrialTemplates.electromechanical.mechanicalCompletion', milestone: true },
    ] },
  links: [
    ['start', 'siteSetup', 'FINISH_START', 0],
    ['siteSetup', 'safetyDocs', 'START_START', 0],
    ['siteSetup', 'anchors', 'FINISH_START', 0],
    ['anchors', 'steelErection', 'FINISH_START', 0],
    ['steelErection', 'setting', 'FINISH_START', 0],
    ['setting', 'alignment', 'FINISH_START', 0],
    ['start', 'spoolFabrication', 'FINISH_START', 0],
    ['setting', 'pipeErection', 'FINISH_START', 0],
    ['spoolFabrication', 'pipeErection', 'START_START', 5],
    ['pipeErection', 'welding', 'START_START', 5],
    ['welding', 'hydrotest', 'FINISH_START', 0],
    ['hydrotest', 'painting', 'FINISH_START', 0],
    ['painting', 'insulation', 'START_START', 5],
    ['steelErection', 'cableTrays', 'FINISH_START', 0],
    ['cableTrays', 'cablePulling', 'START_START', 5],
    ['cablePulling', 'terminations', 'FINISH_START', 0],
    ['pipeErection', 'instrumentInstallation', 'START_START', 10],
    ['terminations', 'loopCheck', 'FINISH_START', 0],
    ['instrumentInstallation', 'loopCheck', 'FINISH_START', 0],
    ['alignment', 'mechanicalCompletion', 'FINISH_START', 0],
    ['insulation', 'mechanicalCompletion', 'FINISH_START', 0],
    ['loopCheck', 'mechanicalCompletion', 'FINISH_START', 0],
  ],
};

const ELECTRICALAUTOMATION: IndustrialTemplate = {
  key: 'electricalAutomation',
  type: 'INSTALLATION',
  root:
    { text: 'industrialTemplates.electricalAutomation.title', children: [
      { text: 'industrialTemplates.electricalAutomation.start', milestone: true },
      { text: 'industrialTemplates.electricalAutomation.design', type: 'USERDEFINED', children: [
        { text: 'industrialTemplates.electricalAutomation.loadStudy', days: 10 },
        { text: 'industrialTemplates.electricalAutomation.electricalDesign', days: 20 },
        { text: 'industrialTemplates.electricalAutomation.automationDesign', days: 15 },
      ] },
      { text: 'industrialTemplates.electricalAutomation.panels', children: [
        { text: 'industrialTemplates.electricalAutomation.panelFabrication', days: 40, type: 'LOGISTIC' },
        { text: 'industrialTemplates.electricalAutomation.fat', days: 3, type: 'ATTENDANCE' },
        { text: 'industrialTemplates.electricalAutomation.panelDelivery', days: 5, type: 'LOGISTIC' },
      ] },
      { text: 'industrialTemplates.electricalAutomation.infrastructure', children: [
        { text: 'industrialTemplates.electricalAutomation.cableTrays', days: 15 },
        { text: 'industrialTemplates.electricalAutomation.grounding', days: 10 },
      ] },
      { text: 'industrialTemplates.electricalAutomation.cabling', children: [
        { text: 'industrialTemplates.electricalAutomation.cablePulling', days: 15 },
        { text: 'industrialTemplates.electricalAutomation.terminations', days: 10 },
      ] },
      { text: 'industrialTemplates.electricalAutomation.instrumentation', children: [
        { text: 'industrialTemplates.electricalAutomation.instrumentInstallation', days: 10 },
        { text: 'industrialTemplates.electricalAutomation.calibration', days: 5 },
      ] },
      { text: 'industrialTemplates.electricalAutomation.programming', type: 'USERDEFINED', children: [
        { text: 'industrialTemplates.electricalAutomation.plc', days: 20 },
        { text: 'industrialTemplates.electricalAutomation.scada', days: 15 },
      ] },
      { text: 'industrialTemplates.electricalAutomation.testing', children: [
        { text: 'industrialTemplates.electricalAutomation.loopCheck', days: 5 },
        { text: 'industrialTemplates.electricalAutomation.energization', days: 2 },
        { text: 'industrialTemplates.electricalAutomation.sat', days: 5, type: 'ATTENDANCE' },
        { text: 'industrialTemplates.electricalAutomation.readyForOperation', milestone: true },
      ] },
    ] },
  links: [
    ['start', 'loadStudy', 'FINISH_START', 0],
    ['loadStudy', 'electricalDesign', 'FINISH_START', 0],
    ['loadStudy', 'automationDesign', 'START_START', 5],
    ['electricalDesign', 'panelFabrication', 'FINISH_START', 0],
    ['plc', 'fat', 'FINISH_START', 0],
    ['panelFabrication', 'fat', 'FINISH_START', 0],
    ['fat', 'panelDelivery', 'FINISH_START', 0],
    ['electricalDesign', 'cableTrays', 'FINISH_START', 0],
    ['cableTrays', 'grounding', 'START_START', 0],
    ['cableTrays', 'cablePulling', 'START_START', 5],
    ['panelDelivery', 'terminations', 'FINISH_START', 0],
    ['cablePulling', 'terminations', 'FINISH_START', 0],
    ['cableTrays', 'instrumentInstallation', 'FINISH_START', 0],
    ['instrumentInstallation', 'calibration', 'FINISH_START', 0],
    ['automationDesign', 'plc', 'FINISH_START', 0],
    ['plc', 'scada', 'START_START', 5],
    ['terminations', 'loopCheck', 'FINISH_START', 0],
    ['calibration', 'loopCheck', 'FINISH_START', 0],
    ['scada', 'loopCheck', 'FINISH_START', 0],
    ['loopCheck', 'energization', 'FINISH_START', 0],
    ['grounding', 'energization', 'FINISH_START', 0],
    ['energization', 'sat', 'FINISH_START', 0],
    ['sat', 'readyForOperation', 'FINISH_START', 0],
  ],
};

export const INDUSTRIAL_TEMPLATES: readonly IndustrialTemplate[] = [EPC, SHUTDOWN, ELECTROMECHANICAL, ELECTRICALAUTOMATION];

const SUMMARY_DAYS = 1;

const nodeId = (node: IndustrialNode): string => node.text.slice(node.text.lastIndexOf('.') + 1);

export function industrialTemplateTitle(key: IndustrialTemplateKey, t: TFunction<'menu'>): string {
  return t(`industrialTemplates.${key}.title`);
}

export function buildIndustrialWbsTemplate(
  key: IndustrialTemplateKey,
  t: TFunction<'menu'>,
  shape: 'tree' | 'phases',
): WbsTemplate {
  const template = INDUSTRIAL_TEMPLATES.find(tpl => tpl.key === key);
  if (!template) throw new Error(`modelo industrial desconhecido: ${key}`);
  const tasks: WbsTemplate['tasks'] = [];
  const visit = (node: IndustrialNode, parentId: string | null, inherited: TaskType) => {
    const type = node.type ?? inherited;
    const skip = shape === 'phases' && node === template.root;
    if (!skip) {
      tasks.push({
        id: nodeId(node),
        parentId,
        name: t(node.text),
        description: '',
        taskType: type,
        isMilestone: node.milestone === true,
        durationDays: node.milestone ? 0 : node.days ?? SUMMARY_DAYS,
      });
    }
    for (const child of node.children ?? []) visit(child, skip ? null : nodeId(node), type);
  };
  visit(template.root, null, template.type);
  return {
    id: `industrial-${template.key}`,
    name: industrialTemplateTitle(template.key, t),
    createdAt: '',
    tasks,
    sequences: template.links.map(([predecessorId, successorId, type, lagDays]) => ({ predecessorId, successorId, type, lagDays })),
  };
}
