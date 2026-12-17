import { actualAutoSaveDelay, type ActualAutoSaveController } from './actualAutoSave';

interface AutoSaveTimers {
  setTimeout: (fn: () => void, ms: number) => unknown;
  clearTimeout: (id: unknown) => void;
  now: () => number;
}

const realTimers: AutoSaveTimers = {
  setTimeout: (fn, ms) => setTimeout(fn, ms),
  clearTimeout: id => clearTimeout(id as ReturnType<typeof setTimeout>),
  now: () => Date.now(),
};

interface FileAutoSaveSchedule {
  request: () => void;
  dispose: () => void;
}

export function scheduleFileAutoSave(controller: ActualAutoSaveController, timers: AutoSaveTimers = realTimers): FileAutoSaveSchedule {
  let timer: unknown = null;
  let lastRunAt = 0;
  return {
    request: () => {
      if (timer !== null) return;
      timer = timers.setTimeout(() => {
        timer = null;
        lastRunAt = timers.now();
        void controller.flush();
      }, actualAutoSaveDelay(lastRunAt, timers.now()));
    },
    dispose: () => {
      if (timer !== null) timers.clearTimeout(timer);
    },
  };
}
