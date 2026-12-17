import { selectProfile } from '@/state/schedulingProfileDraft';
import type { Project, ProjectSchedulingOptions, SchedulingProfile } from '@/types/project';
import { freshPayload } from '@/state/documentContract';
import {
  builtInConventions, builtInProfile, resolveConventions,
} from '@/engine/scheduler/conventions/registry';
import { MAX_PROFILE_NAME_LENGTH, sanitizeSchedulingProfile } from '@/services/scheduleIo/schedulingOptionsRead';
import {
  SCHEDULING_PROFILES_KEY, deleteCustomProfile, loadCustomProfiles, saveCustomProfiles,
  upsertCustomProfileResult, MAX_CUSTOM_PROFILES, type ProfileStorage,
} from '@/services/schedulingProfiles/profileStore';
import { opnRoundTrip } from './opnRoundTrip';
import { checkVoltooid } from './checkKit';

const diffs: string[] = [];
let checks = 0;
const eq = (label: string, got: unknown, want: unknown) => {
  checks++;
  const g = JSON.stringify(got);
  const w = JSON.stringify(want);
  if (g !== w) diffs.push(`${label}: verwacht ${w}, kreeg ${g}`);
};
const ok = (label: string, cond: boolean) => eq(label, cond, true);
const canon = (value: unknown): string => JSON.stringify(value, (_k, v: unknown) =>
  (v && typeof v === 'object' && !Array.isArray(v))
    ? Object.fromEntries(Object.entries(v as Record<string, unknown>).sort(([a], [b]) => (a < b ? -1 : 1)))
    : v);
const same = (label: string, got: unknown, want: unknown) => eq(label, canon(got), canon(want));
const CUSTOM: SchedulingProfile = {
  baseId: 'p6', id: 'eigen-1', name: 'Kopie van P6',
  overrides: { resumeFromActualElapsed: true, p6OpenLoeTargetSpan: false },
};

async function reopened(project: Partial<Project>): Promise<Project> {
  const base = freshPayload();
  return (await opnRoundTrip({ ...base, project: { ...base.project, ...project } })).project;
}
const profileAfterReopen = async (profile: SchedulingProfile | undefined) => (await reopened({ schedulingProfile: profile })).schedulingProfile;

for (const id of ['p6', 'msproject'] as const) {
  same(`02 ${id}: round-trip`, await profileAfterReopen(builtInProfile(id)), builtInProfile(id));
}
const opsOverride: SchedulingProfile = { ...builtInProfile('ops'), overrides: { clampNegativeFreeFloat: true } };
same('07 ops mét afwijking: round-trip', await profileAfterReopen(opsOverride), opsOverride);
same('08 eigen profiel: round-trip (id, naam, basis, afwijkingen)', await profileAfterReopen(CUSTOM), CUSTOM);
{
  const opts: ProjectSchedulingOptions = { totalFloatMode: 'finish', useProjectEndDateForFloat: true };
  const read = await reopened({ schedulingProfile: builtInProfile('p6'), schedulingOptions: opts });
  eq('C2-02 P6: opties lezen terug', read.schedulingOptions, opts);
}
{
  const p6Adjusted: SchedulingProfile = { ...builtInProfile('p6'), overrides: { clampNegativeFreeFloat: false } };
  const underOps = selectProfile(p6Adjusted, 'builtin:ops', [], p6Adjusted);
  const back = selectProfile(await profileAfterReopen(underOps), 'builtin:p6', [], undefined);
  eq('C2b-01 P6{A13 uit} → OPS → opslaan → heropenen → P6: A13 blijft uit', resolveConventions(back).clampNegativeFreeFloat, false);
  same('C2b-01b …en is exact het origineel', back, p6Adjusted);
}
{
  const explicitOff: SchedulingProfile = { ...builtInProfile('p6'), overrides: { p6UseRemainingStartForProgress: false } };
  same('A19-04 expliciete A19 uit onder p6: round-trip als afwijking', await profileAfterReopen(explicitOff), explicitOff);
}
eq('42 sanitize(null) ⇒ undefined', sanitizeSchedulingProfile(null), undefined);

{
  const p6 = builtInConventions('p6');
  const partial = { ...p6 } as Record<string, boolean>;
  delete partial.p6OpenLoeTargetSpan;
  const read = sanitizeSchedulingProfile({ id: 'p6', baseId: 'p6', conventions: partial });
  same('50 ontbrekende conventie ⇒ legacyValue (uit), dus afwijking van p6', read?.overrides, { p6OpenLoeTargetSpan: false });
}

{
  const memory = (initial?: string): ProfileStorage & { value: string | null } => {
    const s = {
      value: initial ?? null,
      getItem: (key: string) => (key === SCHEDULING_PROFILES_KEY ? s.value : null),
      setItem: (key: string, v: string) => { if (key === SCHEDULING_PROFILES_KEY) s.value = v; },
    };
    return s;
  };
  const warn = console.warn;
  const warnings: unknown[] = [];
  console.warn = (...args: unknown[]) => { warnings.push(args); };
  try {
    eq('60 leeg ⇒ lege lijst', loadCustomProfiles(memory()), []);
    eq('61 geen opslag (Node) ⇒ lege lijst', loadCustomProfiles(undefined), []);
    const corrupt = memory('{niet json');
    eq('62 corrupte JSON ⇒ lege lijst', loadCustomProfiles(corrupt), []);
    eq('63 corrupte JSON ⇒ één waarschuwing', warnings.length, 1);
    eq('64 te grote opslag ⇒ lege lijst', loadCustomProfiles(memory(`["${'a'.repeat(300 * 1024)}"]`)), []);
    eq('65 geen array ⇒ lege lijst', loadCustomProfiles(memory('{"a":1}')), []);
    const mixed = memory(JSON.stringify([
      CUSTOM,
      { baseId: 'onbekend', id: 'x', name: 'x', overrides: {} },
      { baseId: 'ops', id: 'p6', name: 'ingebouwde id', overrides: {} },
      { baseId: 'ops', id: 'z', name: 'n'.repeat(MAX_PROFILE_NAME_LENGTH + 1), overrides: {} },
      { baseId: 'ops', id: 'w', name: 'Wel', overrides: { clampNegativeFreeFloat: false, onzin: true, preserveActualDatesInBackwardPass: 'ja' } },
      { ...CUSTOM, name: 'dubbele id' },
    ]));
    same('66 alleen geldige items, overrides geminimaliseerd, dubbele id weg', loadCustomProfiles(mixed), [
      CUSTOM, { baseId: 'ops', id: 'w', name: 'Wel', overrides: {} },
    ]);
    const store = memory();
    ok('67 upsert nieuw', upsertCustomProfileResult(CUSTOM, store) === 'saved');
    ok('68 upsert ingebouwde id geweigerd', upsertCustomProfileResult({ ...CUSTOM, id: 'ops' }, store) !== 'saved');
    ok('69 upsert vervangt op id', upsertCustomProfileResult({ ...CUSTOM, name: 'Hernoemd' }, store) === 'saved');
    same('70 na upserts', loadCustomProfiles(store), [{ ...CUSTOM, name: 'Hernoemd' }]);
    deleteCustomProfile('eigen-1', store);
    eq('71 na verwijderen leeg', loadCustomProfiles(store), []);
    saveCustomProfiles([CUSTOM, { ...CUSTOM, id: '' }], store);
    same('72 save filtert ongeldige items', loadCustomProfiles(store), [CUSTOM]);
    const quota: ProfileStorage = {
      getItem: () => JSON.stringify([CUSTOM]),
      setItem: () => { throw new DOMException('vol', 'QuotaExceededError'); },
    };
    let threw = false;
    let upserted: boolean | undefined;
    try { upserted = upsertCustomProfileResult({ ...CUSTOM, id: 'nieuw' }, quota) === 'saved'; } catch { threw = true; }
    eq('73 upsert bij QuotaExceeded: geen throw', threw, false);
    eq('74 upsert bij QuotaExceeded: false', upserted, false);
    eq('75 save bij QuotaExceeded: false', saveCustomProfiles([CUSTOM], quota), false);
    eq('76 delete bij QuotaExceeded: false', deleteCustomProfile('eigen-1', quota), false);
    eq('76a uitkomst bij QuotaExceeded: storage', upsertCustomProfileResult({ ...CUSTOM, id: 'nieuw' }, quota), 'storage');
    {
      const full = memory(JSON.stringify(Array.from({ length: MAX_CUSTOM_PROFILES }, (_, i) => ({ ...CUSTOM, id: `p-${i}` }))));
      eq('76b uitkomst bij de limiet: limit', upsertCustomProfileResult({ ...CUSTOM, id: 'nieuw' }, full), 'limit');
      eq('76c bijwerken van een bestaand sjabloon mag op de limiet', upsertCustomProfileResult({ ...CUSTOM, id: 'p-3', name: 'X' }, full), 'saved');
      eq('76d ingebouwde id: invalid', upsertCustomProfileResult({ ...CUSTOM, id: 'ops' }, full), 'invalid');
      eq('76e geen opslag: storage', upsertCustomProfileResult(CUSTOM, undefined), 'storage');
    }
    const blocked: ProfileStorage = {
      getItem: () => { throw new DOMException('geblokkeerd', 'SecurityError'); },
      setItem: () => { throw new DOMException('geblokkeerd', 'SecurityError'); },
    };
    let loadThrew = false;
    let loaded: SchedulingProfile[] | undefined;
    try { loaded = loadCustomProfiles(blocked); } catch { loadThrew = true; }
    eq('77 load bij gooiende getItem: geen throw', loadThrew, false);
    eq('78 load bij gooiende getItem: lege lijst', loaded, []);
    eq('79 save naar werkende opslag: true', saveCustomProfiles([CUSTOM], memory()), true);
  } finally {
    console.warn = warn;
  }
}

{
  const hostile = sanitizeSchedulingProfile({
    id: 'ops', baseId: 'ops', conventions: builtInConventions('ops'),
    overrides: { clampNegativeFreeFloat: false, preserveActualDatesInBackwardPass: true, onzin: true, p6OpenLoeTargetSpan: 'ja' },
  });
  same('C2b-04 vijandige overrides: alleen de consistente letterlijke afwijking blijft', hostile?.overrides, { clampNegativeFreeFloat: false });
  same('C2b-05 zonder overrides-veld (ouder bestand) ⇒ alleen het verschil met de basis',
    sanitizeSchedulingProfile({ id: 'ops', baseId: 'ops', conventions: builtInConventions('ops') }), builtInProfile('ops'));
  const oldBlankPset = sanitizeSchedulingProfile({
    id: 'p6', baseId: 'p6', conventions: { ...builtInConventions('p6'), p6UseRemainingStartForProgress: false },
  });
  same('A19-03 oud leeg/N-pset (conventions.A19 = false): expliciete afwijking blijft',
    oldBlankPset?.overrides, { p6UseRemainingStartForProgress: false });
}

if (diffs.length > 0) {
  for (const d of diffs) console.log(`XX  ${d}`);
  console.log(`XX  scheduling-profile-roundtrip: ${diffs.length} van ${checks} checks rood`);
  process.exit(1);
}
console.log(`OK  scheduling-profile-roundtrip: alle checks groen (${checks})`);
checkVoltooid();
