import { errorText } from '@/utils/errors';
import { createAppStoreContext, type AppState } from '@/state/appStoreFactory';
import type { ReadImportResult } from '@/services/importTypes';
import { isOpnBytes, OpnError, provideSqliteWasm, readOpn, sqliteWasmProvided, writeOpn } from '@/services/opn';
import { opnDocumentOf } from '@/state/opnDocumentOf';
import type { CPMResult } from '@/engine/scheduler/CPMSolver';
import { isSummaryTask } from '@/utils/taskHierarchy';
import type { CoreErrorCode, PlannerDocument, ScheduleSummary, ScheduleTaskSummary, ScheduleWarning } from './api';

export type { CoreErrorCode, PlannerDocument, ScheduleSummary, ScheduleTaskSummary, ScheduleWarning } from './api';

export const VERSION: string = typeof __OPS_CORE_VERSION__ === 'string' ? __OPS_CORE_VERSION__ : '0.0.0-dev';

declare const __OPS_CORE_VERSION__: string | undefined;
declare const __OPS_CORE_SQLITE_WASM__: string | undefined;

export class PlannerCoreError extends Error {
  readonly code: CoreErrorCode;
  readonly details: Readonly<Record<string, unknown>>;
  constructor(code: CoreErrorCode, message: string, details: Record<string, unknown> = {}) {
    super(message);
    this.name = 'PlannerCoreError';
    this.code = code;
    this.details = details;
  }
}

export async function openOpn(bytes: Uint8Array): Promise<PlannerDocument> {
  if (!(bytes instanceof Uint8Array)) {
    throw new PlannerCoreError('INVALID_INPUT', 'OPN input must be a Uint8Array');
  }
  if (!isOpnBytes(bytes)) {
    throw new PlannerCoreError('INVALID_INPUT', 'OPN input must be an OpenPlanner .opn file');
  }
  provideEmbeddedSqlite();
  let parsed: ReadImportResult;
  try {
    parsed = { ...(await readOpn(new Uint8Array(bytes))), opnRead: true };
  } catch (err) {
    throw new PlannerCoreError('OPN_READ_FAILED', `Could not read .opn: ${errorText(err)}`, opnErrorDetails(err));
  }
  return plannerDocument(openParsed(parsed));
}

function provideEmbeddedSqlite(): void {
  if (sqliteWasmProvided() || typeof __OPS_CORE_SQLITE_WASM__ !== 'string') return;
  const binary = atob(__OPS_CORE_SQLITE_WASM__);
  const wasm = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) wasm[i] = binary.charCodeAt(i);
  provideSqliteWasm({ wasmBinary: wasm.buffer });
}

function opnErrorDetails(err: unknown): Record<string, unknown> {
  return err instanceof OpnError ? { reason: err.code } : {};
}

async function opnBytes(s: AppState): Promise<Uint8Array> {
  provideEmbeddedSqlite();
  try {
    return await writeOpn(opnDocumentOf(s), { appVersion: VERSION });
  } catch (err) {
    throw new PlannerCoreError('OPN_WRITE_FAILED', `Could not write .opn: ${errorText(err)}`, opnErrorDetails(err));
  }
}

interface OpenedCoreDocument {
  readonly state: () => AppState;
  readonly importWarnings: readonly ScheduleWarning[];
}

function openParsed(parsed: ReadImportResult): OpenedCoreDocument {
  if (parsed.tasks.length === 0) {
    throw new PlannerCoreError('NO_TASKS', 'The .opn file contains no tasks');
  }
  const ctx = createAppStoreContext({ emitHostEvents: false });
  let opened: ReturnType<AppState['openAsDocument']>;
  try {
    opened = ctx.store.getState().openAsDocument(parsed, { name: 'document.opn', ref: null, saveTarget: false });
  } catch (err) {
    throw new PlannerCoreError('OPN_READ_FAILED', `Could not open .opn: ${errorText(err)}`);
  }
  const importWarnings: ScheduleWarning[] = opened.minuteModelConversions.map(conversion => ({
    code: 'MINUTE_MODEL_CONVERTED', ids: [...conversion.shifted], maxShiftWorkdays: conversion.maxWorkdays,
  }));
  return { state: () => ctx.store.getState(), importWarnings };
}

function plannerDocument(opened: OpenedCoreDocument): PlannerDocument {
  const { state, importWarnings } = opened;
  return {
    get openWarnings(): ScheduleWarning[] {
      return importWarnings.map(w => ({ ...w, ids: [...w.ids] }));
    },
    schedule(): ScheduleSummary {
      try {
        state().runCPM();
      } catch (err) {
        throw new PlannerCoreError('SCHEDULE_FAILED', `The schedule cannot be calculated: ${errorText(err)}`, {
          reason: errorText(err),
        });
      }
      const s = state();
      const result = s.cpmResult;
      if (!result || result.error) {
        throw new PlannerCoreError('SCHEDULE_FAILED', `The schedule cannot be calculated: ${result?.error ?? 'no result'}`, {
          reason: result?.error ?? null,
          ...(result?.errorInfo ? { errorCode: result.errorInfo.code } : {}),
          ...(result?.cycleTaskIds ? { taskIds: [...result.cycleTaskIds] } : {}),
        });
      }
      try {
        return summarize(s, result, importWarnings);
      } catch (err) {
        throw new PlannerCoreError('SCHEDULE_FAILED', `The schedule summary failed: ${errorText(err)}`, { reason: errorText(err) });
      }
    },
    toOpn: () => opnBytes(state()),
  };
}

function summarize(s: AppState, result: CPMResult, importWarnings: readonly ScheduleWarning[]): ScheduleSummary {
  const tasks: ScheduleTaskSummary[] = s.tasks.map(t => ({
    id: t.id,
    name: t.name,
    wbs: t.wbsCode,
    parentId: t.parentId ?? null,
    summary: isSummaryTask(t),
    milestone: t.isMilestone,
    start: t.time.earlyStart,
    finish: t.time.earlyFinish,
    lateStart: t.time.lateStart,
    lateFinish: t.time.lateFinish,
    totalFloat: t.time.totalFloat,
    critical: t.time.isCritical,
  }));
  const warnings: ScheduleWarning[] = importWarnings.map(w => ({ ...w, ids: [...w.ids] }));
  const warn = (code: ScheduleWarning['code'], ids: readonly string[] | undefined) => {
    if (ids && ids.length > 0) warnings.push({ code, ids: [...ids] });
  };
  warn('CONSTRAINT_VIOLATED', result.violatedConstraintTaskIds);
  warn('DEADLINE_MISSED', result.missedDeadlineTaskIds);
  warn('OUT_OF_SEQUENCE', result.outOfSequenceSequenceIds);
  warn('CALENDAR_CAPPED', result.cappedTaskIds);
  warn('RELATION_IGNORED', result.droppedSequenceIds);
  warn('HAMMOCK_WITHOUT_FINISH_DRIVER', result.hammockNoFinishDriverTaskIds);
  return {
    formatVersion: 1,
    project: {
      id: s.project.id,
      name: s.project.name,
      schedulingProfile: s.project.schedulingProfile?.id ?? 'ops',
      start: s.project.startDate,
      finish: result.projectEnd,
      durationWorkdays: result.projectDuration,
    },
    counts: {
      tasks: tasks.length,
      summaryTasks: tasks.filter(t => t.summary).length,
      milestones: tasks.filter(t => t.milestone).length,
      relations: s.sequences.length,
      resources: s.resources.length,
      assignments: s.assignments.length,
      criticalTasks: tasks.filter(t => t.critical).length,
    },
    tasks,
    criticalPath: [...result.criticalPath],
    warnings,
  };
}
