import type { Project } from '@/types/project';
import type { Sequence } from '@/types/sequence';
import { clampProjectStartAnchors } from '@/engine/scheduler/projectStartAnchorClamp';
import { settleDefaultWorkRuleSwitch, type DefaultWorkRuleSwitchState } from './defaultWorkRuleSwitch';

export type ClearableProjectKey = 'statusDate' | 'progressMode' | 'defaultWorkRule';

export interface ProjectPatchOutcome {
  clampedAnchors: number;
  measureChangedTaskIds: string[];
}

export function applyProjectPatch(
  s: DefaultWorkRuleSwitchState & { sequences: Sequence[]; taskTypesVisible: boolean },
  updates: Partial<Project>,
  clear: readonly ClearableProjectKey[] = [],
): ProjectPatchOutcome {
  const prevStartDate = s.project.startDate;
  const previousDefault = s.project.defaultWorkRule;
  Object.assign(s.project, updates);
  for (const key of clear) delete s.project[key];
  s.project.modifiedAt = new Date().toISOString();
  if (updates.defaultWorkRule !== undefined) s.taskTypesVisible = true;
  const measureChangedTaskIds = settleDefaultWorkRuleSwitch(s, previousDefault);
  const clampedAnchors = typeof updates.startDate !== 'string' ? 0 : clampProjectStartAnchors({
    tasks: s.tasks, sequences: s.sequences, calendar: s.calendar, calendars: s.calendars,
    prevStartDate, nextStartDate: updates.startDate,
  });
  return { clampedAnchors, measureChangedTaskIds };
}

export function touchProjectStatusDate(s: { project: Pick<Project, 'statusDate' | 'modifiedAt'> }, date: string): void {
  s.project.statusDate = date;
  s.project.modifiedAt = new Date().toISOString();
}

export function setTaskTypesVisible(s: { taskTypesVisible: boolean }, visible: boolean): void {
  s.taskTypesVisible = visible;
}

export function clearProjectDirty(s: { isDirty: boolean }): void {
  s.isDirty = false;
}

export function setProjectAutoSave(s: { autoSaveToFile: boolean }, enabled: boolean): void {
  s.autoSaveToFile = enabled;
}
