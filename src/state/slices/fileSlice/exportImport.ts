import { writeCSV } from '@/services/csv/csvWriter';
import { CsvDateImportError } from '@/services/csv/csvReader';
import { flattenOrder, inferWbsAutoNumberOnOpen } from '@/utils/wbs';
import { writeMSPDIWithReport } from '@/services/msproject/mspdiWriter';
import { mspdiDropsHourThreshold } from '@/services/msproject/mspdiCriticalSlackLimit';
import { writeP6XMLWithReport } from '@/services/p6/p6xmlWriter';
import type { XerWriteLoss } from '@/services/xerWriteTypes';
import { exportXerLossNotice } from '@/state/xerExportNotice';
import { exportProfileNotice } from '@/state/exportProfileAdvice';
import { exportP6XmlLossNotice } from '@/state/p6XmlExportNotice';
import { countSplitTasksWithoutContour } from '@/services/contourIo';
import {
  openFileDialog, readBytesFromRef, readFromRef, readOpenedPath, saveDataDialog,
  type FileData, type FileFilter, type FileRef, type OpenedFile,
} from '@/services/fileAccess';
import { isSiteNotFound, siteErrorMessage, siteStorageAvailable } from '@/services/fileAccess/siteHost';
import { openSiteFile } from '@/services/fileAccess/siteBackend';
import { askSiteOpen, type SiteOpenChoice } from '@/services/fileAccess/siteDialogs';
import { withXerArchiveIssueNotice } from '@/state/xerArchiveIssueNotice';
import { P6XmlImportError } from '@/services/p6/p6xmlErrors';
import { withOpenNoticeSticky } from '@/state/openNoticeSticky';
import { clearRefusals } from '@/state/refusalNotice';
import {
  EXPORT_LOSS_HELP_ARTICLE_ID, P6XML_IMPORT_HELP_ARTICLE_ID, RECORDED_DATES_HELP_ARTICLE_ID, XER_IMPORT_HELP_ARTICLE_ID,
} from '@/state/helpArticles';
import { formatNoticeToShow } from '@/services/formatNotice';
import {
  binaryExtensions, importErrorMessageKey, openDialogFilters, parseOpenedFile, readFormatForFile, readsAsBytes, saveTargetFor,
  writeXerExport, type ExportFormat,
} from '@/services/formatRegistry';
import { OPNLIB_EXTENSION, OPNLIB_FILE_FILTERS } from '@/services/library/libraryOpn';
import { opnLibBytesOf } from '../../opnSave';
import { minuteModelTransition, minuteModelNotice, recordMinuteModelTransition, type MinuteModelTransition } from '../../minuteModelTransition';
import { claimTaskTypesNotice, notifyTaskTypesUnlocked, notifyTaskTypesUnlockedClaimed, TASK_TYPES_DETAIL_LINE } from '../../taskTypesNotice';
import { taskTypesNeedNotice } from '../../taskTypesVisibility';
import { setPendingFormatNotice } from '../../uiFields';
import { applyActivationResults } from '../../documentActivation';
import { refreshProjectCalendarCache } from '../../syncProjectCalendar';
import { stripLibraryOrigins } from '@/services/library/libraryOps';
import { isMultiDocumentImport, type ImportLabels, type ImportResult, type ReadImportResult } from '@/services/importTypes';
import { ensureUniqueImportIds } from '@/services/importNormalize';
import { hydratePayload, isFreshImportOrigin, payloadFromImport } from '../../documentContract';
import { applyRecordedDatesOnLoad, conversionRecordedDates, materializeLibraryBoundary, prepareLoadedPayload } from '../../documentActivation';
import { notifyCalendarLibrarySettle } from '../../calendarTasks';
import { unrecordedExportGate } from '../../recordedDatesSelectors';
import { documentProjectCode } from '@/utils/documentProjectCode';
import { expandSummaryRelations } from '@/engine/scheduler/expandSummaryRelations';
import { detectXerExportLoss, type XerExportLossWarning } from '@/services/xerExportLoss';
import { runProjectFileWrite } from '@/services/fileAccess/writeCoordinator';
import { replaceDocumentContent } from '../../documentSaveState';
import type { ImportLabelT } from '@/i18n/importLabels';
import { parseableHourSuffix } from '@/utils/durationFormat';
import i18next from 'i18next';
import { exportFileSuffix } from '@/i18n/exportFileSuffix';
import { invalidateDocumentRedo, removeSessionHistoryForDocumentFromState } from '../../sessionHistory';
import { scheduleFailedNotice } from '../../scheduleErrorNotice';
import { loadRecents, removeRecent, removeRecents, type RecentEntry } from '@/services/fileAccess/recentFiles';
import { HOST_EVENTS } from '@/services/extensionEvents';
import { withSchedulingProfileNotice } from '../../schedulingProfileNotice';
import { msProjectImportNotice } from '../../msProjectImportNotice';
import { isTauri } from '@/utils/platform';
import type { Task } from '@/types/task';
import type { Resource } from '@/types/resource';
import type { Project } from '@/types/project';
import type { ScheduleErrorInfo } from '@/engine/scheduler/CPMSolver';
import type { NotifyInput, NotificationDetailLine } from '../types';
import type { AppState } from '../../appStore';
import { suggestedFileBase, type FileSliceShared } from './shared';
import type { FileSlice } from './index';

export function isActivePristine(s: AppState): boolean {
  return (
    s.tasks.length === 0 &&
    s.sequences.length === 0 &&
    s.resources.length === 0 &&
    s.filePath === null &&
    s.siteFileId === null &&
    !s.isDirty
  );
}

export const OPEN_WAIT_POLL_MS = 200;

interface LibraryFile { readonly name: string; readonly content: FileData; readonly filters: FileFilter[] }

export function saveErrorDetail(err: unknown): string {
  if (err instanceof Error) return err.message;
  if (typeof err === 'string') return err;
  return String(err);
}

export function siteVersionCopyName(sourceName: string, version: string, copyLabel?: string): string {
  const ext = /\.[^.\\/]+$/.exec(sourceName)?.[0] ?? '';
  const base = ext ? sourceName.slice(0, -ext.length) : sourceName;
  return `${copyLabel || `${base} (${version})`}${ext}`;
}

export function withRecordedDatesNotice(
  notice: NotifyInput | undefined,
  freshShown: number,
): NotifyInput | undefined {
  if (freshShown <= 0) return notice;
  const line: NotificationDetailLine = {
    messageKey: 'notifications.importDatesAsRecorded',
    params: { count: freshShown },
  };
  if (!notice) {
    return { severity: 'info', ...line, helpArticleId: RECORDED_DATES_HELP_ARTICLE_ID };
  }
  const lines = notice.detailLines ?? [];
  if (lines.some(l => l.messageKey.startsWith('notifications.xerImportDatesAsRecorded'))) return notice;
  return { ...notice, detailLines: [...lines, line] };
}

export function xerImportNotice(
  results: readonly ImportResult[],
  datesAsRecordedShownTotal = 0,
): NotifyInput | undefined {
  results = results.filter(result => result.xerOrigin !== 'xer-archive');
  const xers = results.flatMap(result => result.xer ? [result.xer] : []);
  const xer = xers[0];
  if (!xer) return undefined;

  const archive = results.find(result => result.xerSourceArchive)?.xerSourceArchive;
  const fileDiagnostics = archive?.diagnostics.file;
  const report = fileDiagnostics?.importReport ?? xer.report;
  const tableReport = fileDiagnostics?.tableReport ?? xer.tableReport;
  const enumFallbacks = xers.reduce((total, item) => total + item.enumFallbacks.length, 0);
  const scheduleFallbacks = xers.reduce((total, item) => total + item.scheduleOptions.fallbacks.length, 0);
  const calendarIssues = xer.calendarIssues.length;
  const numberIssues = tableReport.issues.filter(issue => /(?:NUMBER|DECIMAL)/.test(issue.code)).length
    + xer.calendarIssues.filter(issue => issue.code === 'XER_CALENDAR_INVALID_PERIOD_HOURS').length;
  const parserIssues = tableReport.issues.length - tableReport.issues
    .filter(issue => /(?:NUMBER|DECIMAL)/.test(issue.code)).length;
  const unsupportedSemantics = scheduleFallbacks;
  const detailLines: NotificationDetailLine[] = [
    { messageKey: 'notifications.xerImportProjectsSeen', params: { count: report.projectsSeen } },
  ];
  const addCount = (count: number, messageKey: NotificationDetailLine['messageKey']) => {
    if (count > 0) detailLines.push({ messageKey, params: { count } });
  };

  addCount(report.emptyProjectsSkipped, 'notifications.xerImportEmptyProjectsSkipped');
  addCount(report.baselineProjectsExcluded, 'notifications.xerImportBaselineProjectsExcluded');
  addCount(report.baselinesMaterialized, 'notifications.xerImportBaselinesMaterialized');
  addCount(report.danglingBaselineReferences, 'notifications.xerImportDanglingBaselineReferences');
  if (report.baselineExclusionReverted || report.baselineFallbackReasons.length > 0) {
    detailLines.push({ messageKey: 'notifications.xerImportBaselineFallback' });
  }
  addCount(report.externalLinksPreserved, 'notifications.xerImportExternalLinks');

  if (tableReport.encoding !== 'utf-8') {
    detailLines.push({
      messageKey: 'notifications.xerImportEncoding',
      params: { encoding: tableReport.encoding },
    });
  }
  addCount(parserIssues, 'notifications.xerImportParserIssues');
  addCount(calendarIssues, 'notifications.xerImportCalendarIssues');
  addCount(numberIssues, 'notifications.xerImportNumberIssues');
  addCount(enumFallbacks, 'notifications.xerImportEnumFallbacks');
  addCount(
    results.reduce((total, result) => total + (result.xerMissingPlannedStarts ?? 0), 0),
    'notifications.xerImportMissingPlannedStarts',
  );
  addCount(unsupportedSemantics, 'notifications.xerImportUnsupportedSemantics');
  addCount(datesAsRecordedShownTotal, 'notifications.xerImportDatesAsRecorded');

  return {
    severity: 'info',
    messageKey: 'notifications.xerImportOpened',
    params: { count: report.documentsOpened },
    detailLines,
    helpArticleId: XER_IMPORT_HELP_ARTICLE_ID,
  };
}

export function openFailureNotices(err: unknown): NotifyInput[] {
  return [importFailureNotice(err, saveErrorDetail(err))];
}

export function importFailureNotice(err: unknown, detail: string): NotifyInput {
  if (err instanceof CsvDateImportError) {
    return {
      severity: 'error',
      messageKey: 'notifications.csvInvalidDate',
      params: { row: err.row, column: err.column, value: err.value },
    };
  }
  if (err instanceof P6XmlImportError) {
    const reasonKey = err.reason === 'no-object-ids' ? 'notifications.p6xmlImportEmptyNoObjectIds' as const
      : err.reason === 'xer-columns' ? 'notifications.p6xmlImportEmptyXerColumns' as const
      : undefined;
    return {
      severity: 'error',
      messageKey: 'notifications.p6xmlImportEmpty',
      ...(reasonKey ? { detailLines: [{ messageKey: reasonKey }] } : {}),
      helpArticleId: P6XML_IMPORT_HELP_ARTICLE_ID,
    };
  }
  return { severity: 'error', messageKey: importErrorMessageKey(err), detail };
}

export function p6xmlImportNotice(results: readonly ImportResult[]): NotifyInput | undefined {
  const report = results.find(result => result.p6xmlReport)?.p6xmlReport;
  if (!report) return undefined;
  if (report.projectsSeen <= 1 && report.baselinesMaterialized === 0 && report.crossProjectRelations === 0
    && report.danglingBaselineReferences === 0 && report.unassignedActivities === 0) return undefined;
  const detailLines: NotificationDetailLine[] = [
    { messageKey: 'notifications.xerImportProjectsSeen', params: { count: report.projectsSeen } },
  ];
  const addCount = (count: number, messageKey: NotificationDetailLine['messageKey']) => {
    if (count > 0) detailLines.push({ messageKey, params: { count } });
  };
  addCount(report.emptyProjectsSkipped, 'notifications.xerImportEmptyProjectsSkipped');
  addCount(report.baselinesMaterialized, 'notifications.xerImportBaselinesMaterialized');
  addCount(report.danglingBaselineReferences, 'notifications.xerImportDanglingBaselineReferences');
  addCount(report.crossProjectRelations, 'notifications.p6xmlImportCrossProjectRelations');
  addCount(report.unassignedActivities, 'notifications.p6xmlImportUnassignedActivities');
  return {
    severity: 'info',
    messageKey: 'notifications.p6xmlImportOpened',
    params: { count: report.documentsOpened },
    detailLines,
    helpArticleId: P6XML_IMPORT_HELP_ARTICLE_ID,
  };
}

export function exportGoesToRecents(format: ExportFormat): boolean {
  return format !== 'progress-xlsx';
}

export function exportSplitsLostNotice(format: ExportFormat, tasks: readonly Task[]): NotifyInput | null {
  if (format !== 'mspdi' && format !== 'p6') return null;
  const count = countSplitTasksWithoutContour(tasks);
  return count > 0 ? { severity: 'info', messageKey: 'notifications.exportSplitsLost', params: { count } } : null;
}

export function exportCostResourcesLostNotice(format: ExportFormat, resources: readonly Pick<Resource, 'type'>[]): NotifyInput | null {
  if (format !== 'mspdi') return null;
  const count = resources.filter(r => r.type === 'COST').length;
  return count > 0 ? { severity: 'info', messageKey: 'notifications.exportCostResourcesLost', params: { count } } : null;
}

export function exportP6TruncatedNotice(format: ExportFormat, truncated: number): NotifyInput | null {
  if (format !== 'p6' || truncated <= 0) return null;
  return { severity: 'info', messageKey: 'notifications.exportP6Truncated', params: { count: truncated } };
}

export function exportInvalidXmlCharsNotice(format: ExportFormat, replaced: number): NotifyInput | null {
  if ((format !== 'mspdi' && format !== 'p6') || replaced <= 0) return null;
  return { severity: 'info', messageKey: 'notifications.exportInvalidXmlChars', params: { count: replaced } };
}

export function exportCriticalHoursLostNotice(
  format: ExportFormat,
  project: Pick<Project, 'schedulingOptions'>,
): NotifyInput | null {
  if (format !== 'mspdi' || !mspdiDropsHourThreshold(project.schedulingOptions?.criticalDefinition)) return null;
  return { severity: 'info', messageKey: 'notifications.exportCriticalHoursLost' };
}

export type ExportResult =
  | { ok: true; warnings: readonly XerExportLossWarning[]; cancelled?: true }
  | { ok: false; error: string; errorInfo?: ScheduleErrorInfo };

export interface ApplyLoadedProjectOpts {
  intent?: 'edit';
  filePath?: string | null;
  fileHandle?: FileSystemFileHandle | null;
  siteFileId?: string | null;
  siteFileVersion?: string | null;
  recompute?: boolean;
  fit?: boolean;
  linkedOpen?: boolean;
  viewStartDate?: string;
  deferTaskTypesNotice?: boolean;
}

export interface OpenedFileSource {
  name: string;
  ref: FileRef | null;
  siteFileVersion?: string | null;
  saveTarget?: false;
}

export interface AppliedOpenedImport {
  documentIds: string[];
  activeDocumentId: string;
  reusedActiveTab: boolean;
  minuteModelConversions: (Pick<MinuteModelTransition, 'shifted' | 'maxWorkdays'> & { documentId: string })[];
}

/** Opties van `openOpenedFile`. */
export interface OpenOpenedFileOptions {
  /** Wacht vóór het activeren zolang dit waar geeft (slepen: een open dialoog, de formaatuitleg van het vorige bestand). */
  waitWhile?: () => boolean;
  /** Het open tabblad met dit bestand, of `null`. Gevraagd in dezelfde synchrone stap als het activeren, na het wachten:
   *  geeft het een tabblad, dan wisselt de app daarheen in plaats van het bestand nog eens te openen (een startbestand,
   *  #1091; voor Openen, Recent en slepen blijft dat knownbug 1957). */
  existingDocument?: () => string | null;
  /** Is wat gelezen is intussen mogelijk verouderd? In dezelfde synchrone stap, na `existingDocument`: `true` ⇒ niets
   *  activeren; de aanroeper leest opnieuw (een startbestand, #1091). */
  stale?: () => boolean;
}

export type FileExportImport = Pick<FileSlice,
  'exportAs' | 'exportLibrary' | 'hydrateRecentFiles' | 'removeRecentFiles' | 'openFile' | 'openOpenedFile' | 'openRecentFile' | 'openFromSite'
  | 'openExampleFromBytes' | 'applyLoadedProject' | 'applyProjectEdit' | 'applyOpenedImport' | 'openAsDocument'
> & {
  readonly recentFiles: RecentEntry[];
  readonly recentFilesLoaded: boolean;
};

export function createFileExportImport(shared: FileSliceShared): FileExportImport {
  const {
    runtime, set, get, exportTargetCheck, pushRecent, downloadNotice, noticeIfDownloaded, siteQuestionOpen,
  } = shared;

  const saveLibraryFile = (file: LibraryFile) => runProjectFileWrite(async () => {
    const { name, content, filters } = file;
    return await saveDataDialog(name, content, filters, { refuseTarget: exportTargetCheck(null) });
  }, () => null);

  const libraryFileOf = async (state: AppState, companyId: string, base: string): Promise<LibraryFile | null> => {
    const pool = state.pools[companyId];
    return pool ? { name: `${base}.${OPNLIB_EXTENSION}`, content: await opnLibBytesOf(pool), filters: OPNLIB_FILE_FILTERS } : null;
  };

  const openSiteChoice = async (choice: Extract<SiteOpenChoice, { kind: 'site' }>, labels?: ImportLabels) => {
    const opened = await openSiteFile(choice.id, { binaryExtensions: binaryExtensions(), version: choice.version });
    const parsed = await parseOpenedFile({ name: opened.name, text: opened.content, bytes: opened.bytes }, labels);
    if (choice.version === undefined && opened.readOnly) {
      get().openAsDocument(parsed, { name: opened.name, ref: null });
      offerFormatNotice(opened.name, opened.content);
      await pushRecent({ kind: 'site', id: choice.id }, opened.name);
      get().notify({ severity: 'info', sticky: true, messageKey: 'notifications.siteFileReadOnly', params: { name: opened.name } });
      return;
    }
    if (choice.version === undefined) {
      get().openAsDocument(parsed, { name: opened.name, ref: opened.ref, siteFileVersion: opened.version });
      offerFormatNotice(opened.name, opened.content);
      await pushRecent(opened.ref, opened.name);
      return;
    }
    get().openAsDocument(parsed, { name: siteVersionCopyName(opened.name, choice.version, choice.copyName), ref: null });
    offerFormatNotice(opened.name, opened.content);
  };

  const readLocalRef = async (ref: Exclude<FileRef, { kind: 'site' }>, name: string): Promise<OpenedFile | null> => {
    const isBinary = readsAsBytes(name);
    if (ref.kind === 'path' && isTauri()) {
      return { ...await readOpenedPath(ref.path, isBinary), name };
    }
    const content = isBinary ? null : await readFromRef(ref);
    const bytes = isBinary ? await readBytesFromRef(ref) : null;
    if (isBinary ? bytes === null : content === null) {
      get().notify({ severity: 'error', messageKey: 'notifications.openFailed', detail: name });
      return null;
    }
    return { name, content: content ?? '', ...(bytes ? { bytes } : {}), ref };
  };

  const openRecentSiteFile = async (entry: RecentEntry, labels?: ImportLabels) => {
    if (entry.ref.kind !== 'site') return;
    try {
      await openSiteChoice({ kind: 'site', id: entry.ref.id }, labels);
    } catch (err) {
      console.error('Openen van de site mislukt:', err);
      if (isSiteNotFound(err)) {
        const list = await removeRecent(entry.id);
        set((s) => { s.recentFiles = list; });
        get().notify({ severity: 'error', messageKey: 'notifications.siteFileGone', params: { name: entry.name } });
        return;
      }
      get().notify(importFailureNotice(err, siteErrorMessage(err)));
    }
  };

  const offerFormatNotice = (name: string, text: string | undefined) => {
    const kind = formatNoticeToShow(name, text, get().ui.formatNoticeHidden);
    if (kind) set((s) => { setPendingFormatNotice(s, kind); });
  };

  return {
    recentFiles: [],
    recentFilesLoaded: false,

    applyProjectEdit: (parsed, opts) => get().applyLoadedProject(parsed, {
      intent: 'edit',
      recompute: true,
      viewStartDate: opts?.viewStartDate,
    }),

    applyLoadedProject: (parsed, opts) => {
      runtime.finishPendingTextEdits();
      const current = get();
      const editing = opts.intent === 'edit';
      const filePath = opts.filePath !== undefined ? opts.filePath : current.filePath;
      const { result: uniqueParsed, renamed: duplicateIds } = ensureUniqueImportIds(parsed);
      const payload = payloadFromImport(uniqueParsed, filePath);
      const replacesContent = !editing && payload.project.id !== current.project.id;
      if (editing) {
        payload.project = {
          ...payload.project,
          id: current.project.id,
          companyId: current.project.companyId,
          companyName: current.project.companyName,
        };
        payload.autoSaveToFile = current.autoSaveToFile;
      }
      if (opts.linkedOpen && !editing) payload.project = inferWbsAutoNumberOnOpen(payload.project, payload.tasks);
      payload.view = opts.viewStartDate === undefined
        ? { ...current.view }
        : { ...current.view, viewStartDate: opts.viewStartDate };
      payload.collapsedTaskIds = current.ui.collapsedTaskIds;
      payload.fileHandle = opts.fileHandle !== undefined ? opts.fileHandle : current.fileHandle;
      payload.siteFileId = opts.siteFileId !== undefined ? opts.siteFileId : current.siteFileId;
      payload.siteFileVersion = !payload.siteFileId
        ? null
        : opts.siteFileVersion !== undefined
          ? opts.siteFileVersion
          : (opts.siteFileId !== undefined ? null : current.siteFileVersion);
      if (!opts.linkedOpen && !editing) {
        payload.project = { ...payload.project, companyId: undefined, companyName: undefined };
        stripLibraryOrigins(payload);
        refreshProjectCalendarCache(payload);
      }
      const prepared = prepareLoadedPayload(payload, { recompute: !!opts.recompute });
      if (opts.recompute && !editing) {
        applyRecordedDatesOnLoad(payload.tasks, prepared, parsed);
      }
      const activation = materializeLibraryBoundary({
        payload: prepared,
        companies: current.companies,
        pools: current.pools,
        mode: opts.linkedOpen && !editing ? 'open-boundary' : 'silent-switch',
      });
      const conversion = opts.recompute && !editing
        ? minuteModelTransition(payload, activation.payload,
            () => conversionRecordedDates(payload.tasks, parsed))
        : null;
      if (conversion) activation.payload = conversion.after;
      runtime.mutate(set, (s) => {
        clearRefusals(s.ui);
        if (!editing) {
          removeSessionHistoryForDocumentFromState(s, s.activeDocumentId);
          if (replacesContent) replaceDocumentContent(s, s.activeDocumentId);
        }
        if (activation.invalidateRedoScope) {
          invalidateDocumentRedo(s, s.activeDocumentId);
        }
        hydratePayload(s, activation.payload);
        if (conversion) recordMinuteModelTransition(s, conversion);
        applyActivationResults(s, activation);
      }, { begin: editing, finish: editing, label: 'Projeto aplicado' });
      for (const cal of [payload.calendar, ...payload.calendars].filter((cal, i, all) => all.findIndex(c => c.id === cal.id) === i)) {
        const source = cal.id === parsed.calendar.id ? parsed.calendar : parsed.resourceCalendars?.find(c => c.id === cal.id);
        if (source && (source.workEndHour !== cal.workEndHour || source.simpleBreakStartMinute !== cal.simpleBreakStartMinute
          || source.simpleBreakDurationMinutes !== cal.simpleBreakDurationMinutes)) {
          get().notify({ severity: 'info', messageKey: 'notifications.minuteModelCalendarRepaired', params: { calendar: cal.name }, sticky: true });
        }
      }
      const conversionNotice = conversion && minuteModelNotice(conversion);
      if (conversionNotice) get().notify(conversionNotice);
      notifyCalendarLibrarySettle(get().notify, get().activeDocumentId, activation.workRuleSettle);
      {
        const st = get();
        if (!opts.deferTaskTypesNotice && st.taskTypesVisible && !st.ui.showTaskTypes
          && taskTypesNeedNotice(st.tasks, st.assignments, st.project)) {
          notifyTaskTypesUnlocked(st.notify, st.activeDocumentId);
        }
      }
      if (opts.recompute) {
        const cpm = activation.payload.cpmResult;
        const failed = scheduleFailedNotice(cpm);
        if (failed) get().notify(failed);
        runtime.emitHostEvent(HOST_EVENTS.scheduleCalculated, {
          hasError: !!cpm?.error,
          error: cpm?.error ?? null,
          criticalTasks: activation.payload.tasks.filter(task => task.time.isCritical).length,
        });
      }
      if (opts.fit) get().requestFitToProject();
      if (duplicateIds > 0) {
        get().notify({
          severity: 'info',
          messageKey: 'notifications.duplicateIdsRenamed',
          params: { total: duplicateIds },
          dedupeKey: 'duplicate-ids-renamed',
          sticky: true,
        });
      }
      const dropped = expandSummaryRelations(parsed.tasks, parsed.sequences).droppedSequenceIds.length;
      if (dropped > 0) {
        get().notify({
          severity: 'info',
          messageKey: 'notifications.summaryRelationsDropped',
          params: { total: dropped },
          dedupeKey: 'summary-relations-dropped',
          sticky: true,
        });
      }
      const scheduleNotesTotal = parsed.sourceScheduleNotes?.total ?? 0;
      if (scheduleNotesTotal > 0) {
        get().notify({
          severity: 'info',
          messageKey: 'notifications.mppSourceScheduleNotes',
          params: { count: scheduleNotesTotal },
          dedupeKey: 'mpp-split-leveled',
        });
      }
      runtime.emitHostEvent(HOST_EVENTS.projectLoaded, {
        tasks: parsed.tasks.length,
        sequences: parsed.sequences.length,
        resources: parsed.resources.length,
      });
      return conversion;
    },

    applyOpenedImport: (parsed, opts) => {
      const results: readonly ReadImportResult[] = isMultiDocumentImport(parsed) ? parsed.results : [parsed];
      if (results.length === 0) throw new Error('Openroute ontving geen projectdocumenten');

      const reusedActiveTab = isActivePristine(get());
      const openedDocumentIds: string[] = [];
      const minuteModelConversions: AppliedOpenedImport['minuteModelConversions'] = [];
      let datesAsRecordedShownTotal = 0;
      let taskTypesUnlockedDocs = 0;
      let freshShownTotal = 0;
      for (const result of results) {
        if (!isActivePristine(get())) get().newDocument();
        openedDocumentIds.push(get().activeDocumentId);
        const conversion = get().applyLoadedProject(result, { ...opts, deferTaskTypesNotice: true });
        if (conversion && conversion.shifted.length > 0) {
          minuteModelConversions.push({ documentId: get().activeDocumentId,
            shifted: [...conversion.shifted], maxWorkdays: conversion.maxWorkdays });
        }
        const cur = get();
        if (cur.taskTypesVisible && !cur.ui.showTaskTypes
          && taskTypesNeedNotice(cur.tasks, cur.assignments, cur.project)
          && claimTaskTypesNotice(cur.activeDocumentId)) {
          taskTypesUnlockedDocs++;
        }
        const fresh = isFreshImportOrigin(get().recordedDates?.origin);
        if (get().datesAsRecorded) {
          const shown = get().recordedDates?.total ?? 0;
          datesAsRecordedShownTotal += shown;
          if (fresh) freshShownTotal += shown;
        }
      }

      const notice = withOpenNoticeSticky(withXerArchiveIssueNotice(
        withRecordedDatesNotice(
          withSchedulingProfileNotice(
            results,
            xerImportNotice(results, datesAsRecordedShownTotal)
              ?? p6xmlImportNotice(results)
              ?? msProjectImportNotice(results),
            openedDocumentIds[0] ?? '',
          ),
          freshShownTotal,
        ),
        results.map(result => result.xerArchiveIssue),
      ));
      if (notice && taskTypesUnlockedDocs > 0) {
        get().notify({ ...notice, detailLines: [...(notice.detailLines ?? []), TASK_TYPES_DETAIL_LINE] });
      } else if (notice) {
        get().notify(notice);
      } else if (taskTypesUnlockedDocs > 0) {
        notifyTaskTypesUnlockedClaimed(get().notify);
      }

      const activeIndex = isMultiDocumentImport(parsed) ? parsed.activeDocumentIndex : 0;
      const activeId = openedDocumentIds[activeIndex];
      if (activeId && activeId !== get().activeDocumentId) get().switchDocument(activeId);
      return {
        documentIds: openedDocumentIds,
        activeDocumentId: get().activeDocumentId,
        reusedActiveTab,
        minuteModelConversions,
      };
    },

    openAsDocument: (parsed, source) => {
      const target = source.saveTarget === false
        ? { filePath: null, fileHandle: null, siteFileId: null }
        : saveTargetFor(readFormatForFile(source.name), source.ref, source.name);

      return get().applyOpenedImport(parsed, {
        filePath: target.filePath,
        fileHandle: target.fileHandle,
        siteFileId: target.siteFileId,
        siteFileVersion: target.siteFileId ? source.siteFileVersion ?? null : null,
        recompute: true,
        fit: true,
        linkedOpen: true,
      });
    },

    openFile: async (labels) => {
      if (siteQuestionOpen()) return;
      let opened: OpenedFile | null;
      try {
        if (siteStorageAvailable()) {
          const extensions = [...new Set(openDialogFilters().flatMap((filter) => filter.extensions))];
          const choice = await askSiteOpen({ extensions });
          if (!choice) return;
          if (choice.kind === 'site') {
            await openSiteChoice(choice, labels);
            return;
          }
        }
        opened = await openFileDialog(openDialogFilters(), { binaryExtensions: binaryExtensions() });
      } catch (err) {
        console.error('Failed to open file:', err);
        for (const notice of openFailureNotices(err)) get().notify(notice);
        return;
      }
      if (opened) await get().openOpenedFile(opened, labels);
    },

    openOpenedFile: async (opened, labels, options) => {
      try {
        const parsed = await parseOpenedFile({ name: opened.name, text: opened.content, bytes: opened.bytes }, labels);
        if (options?.waitWhile) {
          while (options.waitWhile()) await new Promise((resolve) => setTimeout(resolve, OPEN_WAIT_POLL_MS));
        }
        if (options?.existingDocument) {
          const launched = options.existingDocument();
          if (launched !== null) {
            get().switchDocument(launched);
            return;
          }
        }
        if (options?.stale?.()) return;

        get().openAsDocument(parsed, { name: opened.name, ref: opened.ref });
        offerFormatNotice(opened.name, opened.content);

        await pushRecent(opened.ref, opened.name);
      } catch (err) {
        console.error('Failed to open file:', err);
        get().notify(importFailureNotice(err, saveErrorDetail(err)));
      }
    },

    exportAs: async (format: ExportFormat): Promise<ExportResult> => {
      if (get().scheduleStale) get().runCPM();
      const cpmFailure = get().cpmResult;
      if (cpmFailure?.error) return { ok: false, error: cpmFailure.error, errorInfo: cpmFailure.errorInfo };

      const state = get();
      const warnings = detectXerExportLoss(format, {
        sourceArchive: state.xerSourceArchive,
        importMetadata: state.xerImportMetadata,
        project: state.project,
        tasks: state.tasks,
        sequences: state.sequences,
        assignments: state.assignments,
        calendar: state.calendar,
        resourceCalendars: state.calendars,
        activityCodeTypes: state.activityCodeTypes,
        customFieldDefs: state.customFieldDefs,
        baselines: state.baselines,
        activeBaselineId: state.activeBaselineId,
      });

      let payload: string | Uint8Array;
      let ext: string;
      let p6Truncated = 0;
      let xerLoss: readonly XerWriteLoss[] | null = null;
      let invalidXmlChars = 0;
      let datedWorkTimesLost = 0;
      let contourWorkLost = 0;
      let filters: { name: string; extensions: string[] }[];
      let mime: string | undefined;
      let nameOverride: string | undefined;

      switch (format) {
        case 'progress-xlsx': {
          const [{ default: i18n }, { buildProgressHeaderNotes, buildProgressSummaryNote, buildProgressXlsxValidationText }, { writeProgressSheetXLSX }] = await Promise.all([
            import('@/i18n/config'),
            import('@/i18n/progressHeaderNotes'),
            import('@/services/xlsx/writeProgressXlsx'),
          ]);
          const menuT: ImportLabelT = (key) => i18n.t(key, { ns: 'menu' });
          payload = await writeProgressSheetXLSX([...flattenOrder(state.tasks)], {
            headerNotes: buildProgressHeaderNotes(menuT),
            summaryNote: buildProgressSummaryNote(menuT),
            sheetName: menuT('export.progressXlsxSheetName'),
            validation: buildProgressXlsxValidationText(menuT),
          }, { exportedAt: new Date().toISOString() });
          ext = 'xlsx';
          filters = [{ name: 'Excel Workbook', extensions: ['xlsx'] }];
          mime = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';
          nameOverride = `${suggestedFileBase(state)}-${exportFileSuffix('progress')}.${ext}`;
          break;
        }
        case 'csv': {
          const hourSuffix = i18next.isInitialized
            ? i18next.t('duration.suffixHour', { ns: 'common' })
            : undefined;
          payload = writeCSV(
            state.project, state.calendar, state.tasks,
            state.sequences, state.resources, state.assignments, state.customTaskTypes,
            unrecordedExportGate(state.recordedDates, state.datesAsRecorded),
            parseableHourSuffix(hourSuffix),
          );
          ext = 'csv';
          filters = [{ name: 'CSV Files', extensions: ['csv'] }];
          break;
        }
        case 'mspdi':
          {
            const written = writeMSPDIWithReport(
              state.project, state.calendar, state.tasks,
              state.sequences, state.resources, state.assignments, state.calendars,
              state.baselines, state.activeBaselineId, state.customTaskTypes,
              { currency: state.ui.currency, weekStartDay: state.ui.weekStartDay },
            );
            payload = written.xml;
            invalidXmlChars = written.invalidXmlChars;
            datedWorkTimesLost = written.datedWorkTimesLost;
            contourWorkLost = written.contourWorkLost;
          }
          ext = 'xml';
          filters = [{ name: 'XML Files', extensions: ['xml'] }];
          break;
        case 'p6':
          {
            const written = writeP6XMLWithReport(
              state.project, state.calendar, state.tasks,
              state.sequences, state.resources, state.assignments, state.calendars, state.customTaskTypes,
              documentProjectCode(state.project, state.xerImportMetadata),
            );
            payload = written.xml;
            p6Truncated = written.truncated;
            invalidXmlChars = written.invalidXmlChars;
          }
          ext = 'xml';
          filters = [{ name: 'XML Files', extensions: ['xml'] }];
          break;
        case 'xer':
        default: {
          const resourceCodes = new Map<string, string>();
          for (const source of state.xerSourceArchive?.readModel.resourceCatalog.rows.resources ?? []) {
            const code = source.rawRow?.cells.rsrc_short_name?.trim();
            if (code) resourceCodes.set(source.internalId, code);
          }
          const written = await writeXerExport({
            project: state.project, calendar: state.calendar, calendars: state.calendars,
            tasks: state.tasks, sequences: state.sequences, resources: state.resources, assignments: state.assignments,
            baselineCount: state.baselines.length,
            projectCode: documentProjectCode(state.project, state.xerImportMetadata),
            resourceCodes,
          });
          payload = written.bytes;
          xerLoss = written.loss;
          ext = 'xer';
          filters = [{ name: 'Primavera XER', extensions: ['xer'] }];
          break;
        }
      }

      const defaultName = nameOverride ?? `${suggestedFileBase(state)}.${ext}`;
      const refuseTarget = exportTargetCheck(state.activeDocumentId);
      const dialogOpts = format === 'progress-xlsx' ? { preferDownloads: true, mime, refuseTarget } : { refuseTarget };
      const outcome = await runProjectFileWrite(() => saveDataDialog(defaultName, payload, filters, dialogOpts), () => null);
      if (!outcome) return { ok: true, warnings: [], cancelled: true };
      if (exportGoesToRecents(format)) await pushRecent(outcome.ref, outcome.name);
      const notices: (NotifyInput | null)[] = [downloadNotice(outcome)];
      try {
        const lossFormat = format === 'mspdi' ? 'MSPDI' : format.toUpperCase();
        const categories = warnings.flatMap(warning => warning.categories);
        const lossNotice = xerLoss ? exportXerLossNotice(xerLoss, categories)
          : format === 'p6' ? exportP6XmlLossNotice({
            project: state.project, calendars: [state.calendar, ...state.calendars.filter(cal => cal.id !== state.calendar.id)], tasks: state.tasks,
            sequences: state.sequences, resources: state.resources, assignments: state.assignments,
            baselineCount: state.baselines.length,
          }, categories) : null;
        if (xerLoss || format === 'p6') {
          notices.push(lossNotice);
        } else if (warnings.some(warning => warning.code === 'XER_ONLY_DATA_NOT_EXPRESSIBLE')) {
          notices.push({
            severity: 'info',
            messageKey: 'notifications.xerExportLoss',
            params: { format: lossFormat },
            dedupeKey: `xer-export-loss:${state.activeDocumentId}:${format}`,
            helpArticleId: XER_IMPORT_HELP_ARTICLE_ID,
          });
        } else if (warnings.some(warning => warning.code === 'EXPORT_DATA_NOT_EXPRESSIBLE')) {
          notices.push({
            severity: 'info',
            messageKey: 'notifications.exportDataLoss',
            params: { format: lossFormat },
            dedupeKey: `export-data-loss:${state.activeDocumentId}:${format}`,
            helpArticleId: EXPORT_LOSS_HELP_ARTICLE_ID,
          });
        }
        notices.push(exportSplitsLostNotice(format, state.tasks));
        notices.push(exportCostResourcesLostNotice(format, state.resources));
        notices.push(exportP6TruncatedNotice(format, p6Truncated));
        notices.push(exportInvalidXmlCharsNotice(format, invalidXmlChars));
        if (datedWorkTimesLost > 0) {
          notices.push({ severity: 'info', messageKey: 'notifications.exportDatedWorkTimesLost', params: { count: datedWorkTimesLost } });
        }
        if (contourWorkLost > 0) {
          notices.push({ severity: 'info', messageKey: 'notifications.exportContourWorkLost', params: { count: contourWorkLost } });
        }
        notices.push(exportCriticalHoursLostNotice(format, state.project));
        if (!lossNotice?.detailLines?.some(line => line.messageKey === 'notifications.exportXerLossItem.schedulingRules')) {
          notices.push(exportProfileNotice(format, state.project.schedulingProfile, name => (
            i18next.isInitialized ? i18next.t('profiles.modified', { ns: 'common', name }) : name)));
        }
      } finally {
        for (const notice of notices) if (notice) get().notify(notice);
      }
      return { ok: true, warnings };
    },

    exportLibrary: async (companyId) => {
      const state = get();
      const company = state.companies.find(c => c.id === companyId);
      const file = company ? await libraryFileOf(state, companyId, `bibliotheek-${company.name}`) : null;
      if (!file) return;
      noticeIfDownloaded(await saveLibraryFile(file));
    },

    hydrateRecentFiles: async () => {
      try {
        const list = await loadRecents();
        set((s) => { s.recentFiles = list; });
      } finally {
        set((s) => { s.recentFilesLoaded = true; });
      }
    },

    removeRecentFiles: async (ids) => {
      if (ids.length === 0) return;
      const list = await removeRecents(ids);
      set((s) => { s.recentFiles = list; });
    },

    openRecentFile: async (id: string, labels) => {
      const entry = get().recentFiles.find((e) => e.id === id);
      if (!entry) return;
      if (entry.ref.kind === 'site') {
        await openRecentSiteFile(entry, labels);
        return;
      }
      try {
        const opened = await readLocalRef(entry.ref, entry.name);
        if (!opened) return;
        await get().openOpenedFile(opened, labels);
      } catch (err) {
        console.error('Failed to open recent file:', err);
        for (const notice of openFailureNotices(err)) get().notify(notice);
      }
    },

    openFromSite: async (id, labels) => {
      try {
        await openSiteChoice({ kind: 'site', id }, labels);
        return true;
      } catch (err) {
        console.error('Openen van de site mislukt:', err);
        get().notify(importFailureNotice(err, siteErrorMessage(err)));
        return false;
      }
    },

    openExampleFromBytes: async (bytes: Uint8Array, name: string, labels) => {
      try {
        const parsed = await parseOpenedFile({ name, bytes }, labels);
        if (isMultiDocumentImport(parsed)) throw new Error(`Example "${name}" holds more than one project`);

        if (!isActivePristine(get())) get().newDocument();

        get().applyLoadedProject(parsed, {
          filePath: null,
          fileHandle: null,
          siteFileId: null,
          recompute: true,
          fit: true,
        });
        const archiveNotice = withOpenNoticeSticky(withXerArchiveIssueNotice(undefined, [parsed.xerArchiveIssue]));
        if (archiveNotice) get().notify(archiveNotice);
        return true;
      } catch (err) {
        console.error(`Failed to open example "${name}":`, err);
        get().notify({ severity: 'error', messageKey: 'notifications.openFailed', detail: saveErrorDetail(err) });
        return false;
      }
    },
  };
}
