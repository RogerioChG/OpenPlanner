import { documentDataFromImport } from '@/services/documentData';
import {
  decodeXerSourceArchive,
  sha256Hex,
} from '@/services/xerSourceArchive';
import { readXER } from '@/services/xer/xerReader';
import { opnRoundTrip } from './opnRoundTrip';
import { checkVoltooid } from './checkKit';

declare const process: { exit(code: number): never };
const failures: string[] = [];
const expect = (label: string, condition: boolean) => { if (!condition) failures.push(label); };

const sourceText = [
  'ERMHDR\t23.12\t2026-08-01\t\t\t\t\t\tEUR',
  '%T\tPROJECT',
  '%F\tproj_id\tproj_short_name\tclndr_id\tlast_recalc_date',
  '%R\tP6-ARCHIVE\tContainerfixture\tC\t2026-08-01 08:00',
  '%T\tSCHEDOPTIONS',
  '%F\tschedoptions_id\tproj_id\tsched_use_expect_end_flag',
  '%R\tSO\tP6-ARCHIVE\tY',
  '%T\tCALENDAR',
  '%F\tclndr_id\tclndr_name\tday_hr_cnt\tweek_hr_cnt\tclndr_data',
  '%R\tC\tStandaard\t8\t40\t',
  '%T\tTASK',
  '%F\ttask_id\tproj_id\ttask_code\ttask_name\tclndr_id\ttarget_start_date\ttarget_end_date\ttarget_drtn_hr_cnt\ttask_type\tduration_type\tstatus_code',
  '%R\tA\tP6-ARCHIVE\tA-1\tArchieftaak\tC\t2026-08-01 08:00\t2026-08-01 16:00\t8\tTT_Task\tDT_FixedDUR2\tTK_NotStart',
  '%T\tRSRC',
  '%F\trsrc_id\trsrc_name\trsrc_type\tclndr_id\tdef_qty_per_hr',
  '%R\tR\tVakman\tRT_Labor\tC\t1',
  '%T\tTASKRSRC',
  '%F\ttaskrsrc_id\tproj_id\ttask_id\trsrc_id\trole_id\ttarget_qty_per_hr\tremain_qty\ttarget_qty',
  '%R\tAS\tP6-ARCHIVE\tA\tR\t\t1\t8\t8',
  '%T\tUNKNOWN',
  '%F\tpayload',
  `%R\t${'x'.repeat(196_608)}`,
  '%E',
].join('\r\n');
const bytes = new TextEncoder().encode(sourceText);
const opened = readXER(bytes);
if ('kind' in opened) throw new Error('Containerfixture moet één XER-document openen');
const archive = opened.xerSourceArchive;
if (!archive || !opened.xer) throw new Error('Containerfixture mist XER-bronarchief');
const read = await opnRoundTrip(documentDataFromImport(opened));
expect('4 archief wordt na opslaan en heropenen herlezen', read.xerSourceArchive !== undefined);
if (read.xerSourceArchive) {
  expect('5 bytes zijn exact gelijk', sha256Hex(decodeXerSourceArchive(read.xerSourceArchive)) === sha256Hex(bytes));
  expect('6 projectselector herleeft naast het archief', read.xerSourceProjectId === 'P6-ARCHIVE');
  expect('6a X5- en X6-bronmateriaal herleeft na opslaan en heropenen',
    read.xer?.sourceProjectId === 'P6-ARCHIVE'
    && (read.xer.scheduleOptions.sourceRows.length ?? 0) > 0
    && read.xer.resources?.assignments.length === 1
    && read.xer.resources.assignments[0]?.sourceId === 'AS'
    && read.xer.resources.assignments[0]?.rawRow.cells.taskrsrc_id === 'AS');
}
expect('20 een bruikbaar archief draagt nooit een xerArchiveIssue', read.xerArchiveIssue === undefined);

{
  const cp1256 = new TextDecoder('windows-1256');
  const byChar = new Map<string, number>();
  for (let byte = 0; byte < 256; byte++) byChar.set(cp1256.decode(Uint8Array.of(byte)), byte);
  const names = ['أعمال الحفر', 'صب الخرسانة', 'أعمال التشطيب', 'تركيب الأبواب', 'أعمال الكهرباء', 'العزل المائي', 'تسليم المشروع', 'أعمال السباكة', 'تجهيز الموقع'];
  const arabicText = [
    'ERMHDR\t23.12\t2026-08-01\t\t\t\t\t\tEUR',
    '%T\tPROJECT', '%F\tproj_id\tproj_short_name\tclndr_id\tlast_recalc_date', '%R\tP-AR\tمشروع الرحاب\tC\t2026-08-01 08:00',
    '%T\tCALENDAR', '%F\tclndr_id\tclndr_name\tday_hr_cnt\tweek_hr_cnt\tclndr_data', '%R\tC\tStandaard\t8\t40\t',
    '%T\tTASK', '%F\ttask_id\tproj_id\ttask_code\ttask_name\tclndr_id\ttarget_start_date\ttarget_end_date\ttarget_drtn_hr_cnt\ttask_type\tduration_type\tstatus_code',
    ...names.map((name, index) => `%R\tT${index}\tP-AR\tA-${index}\t${name}\tC\t2026-08-01 08:00\t2026-08-01 16:00\t8\tTT_Task\tDT_FixedDUR2\tTK_NotStart`),
    '%E',
  ].join('\r\n');
  const arabicBytes = Uint8Array.from([...arabicText].map(char => byChar.get(char) ?? 0x3f));
  const arabicOpened = readXER(arabicBytes);
  if ('kind' in arabicOpened) throw new Error('Arabische fixture moet één document openen');
  expect('22 Arabische XER: archiefcodering windows-1256', arabicOpened.xerSourceArchive?.encoding === 'windows-1256');
  const arabicRead = await opnRoundTrip(documentDataFromImport(arabicOpened));
  expect('23 Arabische XER: archief overleeft opslaan en heropenen (niet weggelaten)',
    arabicRead.xerSourceArchive?.encoding === 'windows-1256' && arabicRead.xerArchiveIssue === undefined);
  expect('24 Arabische XER: taaknamen leesbaar na opslaan en heropenen', arabicRead.tasks.some(task => task.name === 'تجهيز الموقع'));
}

if (failures.length === 0) { console.log('OK  ifc-xer-archive-container: alle checks groen'); checkVoltooid(); process.exit(0); }
console.log(`XX  ifc-xer-archive-container: ${failures.length} afwijking(en)`);
for (const failure of failures) console.log(`   - ${failure}`);
process.exit(1);
