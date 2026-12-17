import type { AppState } from '@/state/appStore';

export const PROEF_BIBLIOTHEEK = 'Proefbibliotheek';

type LibraryActions = Pick<AppState, 'companies' | 'addCompany' | 'addPoolCalendar' | 'addPoolResource'>;

export function seedTestLibrary(store: { getState(): LibraryActions }): string {
  const existing = store.getState().companies.find((c) => c.name === PROEF_BIBLIOTHEEK);
  if (existing) return existing.id;
  const id = store.getState().addCompany(PROEF_BIBLIOTHEEK);
  store.getState().addPoolCalendar(id, {
    name: 'Standard calendar NL', description: 'Monday to Friday, 07:00-16:00.',
    workDays: [1, 2, 3, 4, 5], workStartHour: 7, workEndHour: 16, hoursPerDay: 8, holidays: [],
  });
  for (const [name, maxUnits, costPerHour] of [['Mechanics', 6, 45], ['Electricians', 4, 48], ['Operators', 8, 38]] as const) {
    store.getState().addPoolResource(id, { name, type: 'LABOR', description: '', maxUnits, costPerHour });
  }
  store.getState().addPoolResource(id, { name: 'Lubricant', type: 'MATERIAL', description: '', maxUnits: 999, unitOfMeasure: 'l' });
  return id;
}
