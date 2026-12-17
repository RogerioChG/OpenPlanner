// Eén app-instantie mag nooit twee schrijfroutes tegelijk naar projectbestanden sturen. De lock
// omvat ook de handmatige opslaan-dialoog: tijdens die blokkerende keuze mag een timer niet nog
// een tweede write voorbereiden. Het is app-runtime, geen document- of IFC-data.
import { createSerialQueue } from '@/services/asyncUtil';

const writeQueue = createSerialQueue();
/** Hoeveel afsluitfasen de poort dicht houden (afsluiten en de updater kunnen elkaar overlappen). */
let closers = 0;
let manual = 0;
/** Hoeveel schrijfbeurten er begonnen zijn (elke soort). Alleen om te zien óf er sinds een moment geschreven is. */
let turnsStarted = 0;

/** Het aantal begonnen schrijfbeurten. Een bestand dat bij het starten is meegegeven (#1091), leest de app opnieuw als
 *  dit getal tussen lezen en activeren veranderde: misschien schreef *Opslaan* in de sluitvraag intussen een nieuwere
 *  versie naar hetzelfde bestand (review ronde 4 van #1116). */
export function projectFileWriteTurns(): number {
  return turnsStarted;
}

export function isProjectFileWriteBusy(): boolean {
  return writeQueue.isBusy();
}

export function isManualProjectFileWriteQueued(): boolean {
  return manual > 0;
}

export function whenProjectFileWritesIdle(): Promise<void> | null {
  const last = writeQueue.idle();
  return last && last.then(() => whenProjectFileWritesIdle() ?? undefined);
}

/**
 * #804 stap 3, fixronde 1: de laatste fase van afsluiten en van de updater. Vanaf de aanroep (in dezelfde beurt) laat
 * `runProjectFileWrite` niets nieuws meer toe; wat al was toegelaten, loopt af en wordt hier afgewacht. Een lege rij
 * alleen is geen garantie: zonder deze poort kon na het wachten nog een Ctrl+S of een ronde van Automatisch opslaan
 * beginnen terwijl het venster dichtging of de updater installeerde. De poort blijft dicht tot en met `destroy` of
 * `relaunch`; daarna (of als die stap mislukt) zet de teruggegeven functie hem weer open (één keer telt).
 */
export async function closeProjectFileWrites(): Promise<() => void> {
  closers++;
  let open = false;
  const reopen = () => {
    if (open) return;
    open = true;
    closers--;
  };
  await whenProjectFileWritesIdle();
  return reopen;
}

/**
 * Schrijft onder de lock. `closed` is wat deze route teruggeeft als de laatste fase (`closeProjectFileWrites`) al
 * begonnen is: dan loopt `work` niet, er wordt niets geschreven en het document blijft zoals het was (niet als
 * opgeslagen gemarkeerd). Elke route kiest die uitkomst zelf, zodat een weigering nooit als mislukte opslag meldt.
 */
export async function runProjectFileWrite<T>(work: () => Promise<T>, closed: () => T): Promise<T> {
  return enqueue(work, closed, 'manual');
}

export async function runAutoSaveTickWrite<T>(work: () => Promise<T>, closed: () => T): Promise<T> {
  return enqueue(work, closed, 'tick');
}

async function enqueue<T>(work: () => Promise<T>, closed: () => T, kind: 'manual' | 'tick'): Promise<T> {
  if (closers > 0) return closed();
  if (kind === 'manual') manual++;
  try {
    return await writeQueue.run(async () => {
      turnsStarted++;
      return work();
    });
  } finally {
    if (kind === 'manual') manual--;
  }
}
