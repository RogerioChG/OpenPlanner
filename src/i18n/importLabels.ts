import type { ImportLabels } from '@/services/importTypes';

export type ImportLabelT = (key: any) => string;

export function buildImportLabels(t: ImportLabelT): ImportLabels {
  return {
    importedProject: t('project.imported'),
    unassignedResource: t('project.unassignedResource'),
  };
}
