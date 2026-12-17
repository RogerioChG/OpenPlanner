import type { TaskTimeComputed, TaskTimeInput } from '@/types/task';

export type WithheldTaskTimeField =
  | 'earlyStart' | 'earlyFinish' | 'lateStart' | 'lateFinish' | 'totalFloat' | 'freeFloat' | 'isCritical';

export const RECORDED_SLOT_KEYS = [
  'earlyStart', 'earlyFinish', 'lateStart', 'lateFinish', 'freeFloat', 'totalFloat', 'isCritical',
] as const satisfies readonly (keyof TaskTimeComputed)[];

type RecordedSlotKey = typeof RECORDED_SLOT_KEYS[number];

type _Expect<T extends true> = T;
type _IsNever<T> = [T] extends [never] ? true : false;
const _assertAlleRekenslots: _Expect<_IsNever<Exclude<keyof TaskTimeComputed, RecordedSlotKey>>> = true;
void _assertAlleRekenslots;

export const RECORDED_INPUT_SLOT_KEYS = ['scheduleStart', 'scheduleFinish'] as const satisfies readonly (keyof TaskTimeInput)[];

type RecordedInputSlotKey = typeof RECORDED_INPUT_SLOT_KEYS[number];

export const RECORDED_SPAN_SLOT_KEYS = ['scheduleDuration'] as const satisfies readonly (keyof TaskTimeInput)[];

export type RecordedFieldKey = RecordedSlotKey | RecordedInputSlotKey | typeof RECORDED_SPAN_SLOT_KEYS[number];

export const ALL_RECORDED_SLOT_KEYS: readonly RecordedFieldKey[] = [...RECORDED_SLOT_KEYS, ...RECORDED_INPUT_SLOT_KEYS];
