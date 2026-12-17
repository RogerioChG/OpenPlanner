import { createSerialQueue } from '@/services/asyncUtil';
import type { OpnDocument, OpnWriteOptions } from './opnDocument';
import { OpnError } from './opnErrors';
import { writeOpn } from './opnWriter';
import type { OpnWorkerRequest, OpnWorkerResponse } from './opnWorkerProtocol';

export type OpnWorker = Pick<Worker, 'postMessage' | 'terminate' | 'onmessage' | 'onerror' | 'onmessageerror'>;

export const OPN_WORKER_TIMEOUT_MS = 60_000;

class OpnWorkerContentError extends Error {}

export interface OpnWriter {
  write(document: OpnDocument, options: OpnWriteOptions): Promise<Uint8Array>;
  dispose(): void;
}

const browserWorker = (): OpnWorker | null => typeof Worker === 'undefined' ? null
  : new Worker(new URL('./opn.worker.ts', import.meta.url), { type: 'module' });

export function createOpnWriter(createWorker: () => OpnWorker | null = browserWorker): OpnWriter {
  let worker: OpnWorker | null = null;
  let unavailable = false;
  let nextId = 0;
  const queue = createSerialQueue();

  const retire = (failed: OpnWorker) => {
    failed.terminate();
    if (worker === failed) worker = null;
    unavailable = true;
  };

  const inWorker = (active: OpnWorker, document: OpnDocument, options: OpnWriteOptions) => {
    const id = ++nextId;
    let timeout: ReturnType<typeof setTimeout> | undefined;
    return new Promise<Uint8Array>((resolve, reject) => {
      timeout = setTimeout(() => reject(new Error('OPN worker did not answer in time.')), OPN_WORKER_TIMEOUT_MS);
      active.onmessage = ({ data }: MessageEvent<OpnWorkerResponse>) => {
        if (data.id !== id) return;
        if ('bytes' in data) resolve(data.bytes);
        else if (data.code === 'sqlite-unavailable') reject(new Error(data.error));
        else reject(data.code ? new OpnError(data.code, data.error) : new OpnWorkerContentError(data.error));
      };
      active.onerror = (event) => { event.preventDefault(); reject(new Error(event.message)); };
      active.onmessageerror = () => reject(new Error('OPN worker answer could not be read.'));
      active.postMessage({ id, document, options } satisfies OpnWorkerRequest);
    }).finally(() => {
      clearTimeout(timeout);
      active.onmessage = null;
      active.onerror = null;
      active.onmessageerror = null;
    });
  };

  return {
    write: (document, options) => queue.run(async () => {
      if (!worker && !unavailable) {
        try { worker = createWorker(); } catch { worker = null; }
        if (!worker) unavailable = true;
      }
      const active = worker;
      if (!active) return writeOpn(document, options);
      try {
        return await inWorker(active, document, options);
      } catch (error) {
        if (error instanceof OpnError || error instanceof OpnWorkerContentError) throw error;
        retire(active);
        return writeOpn(document, options);
      }
    }),
    dispose: () => {
      worker?.terminate();
      worker = null;
      unavailable = true;
    },
  };
}
