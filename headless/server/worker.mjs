import { parentPort } from 'node:worker_threads';
import { openOpn, PlannerCoreError } from '@openaec/open-planner-core';

for (const method of ['log', 'info', 'warn', 'error', 'debug', 'trace']) console[method] = () => {};

parentPort.on('message', async ({ bytes, output }) => {
  try {
    const doc = await openOpn(new Uint8Array(bytes.buffer, bytes.byteOffset, bytes.byteLength));
    const summary = doc.schedule();
    parentPort.postMessage(output === 'opn' ? { ok: true, opn: await doc.toOpn() } : { ok: true, summary });
  } catch (err) {
    if (err instanceof PlannerCoreError) {
      parentPort.postMessage({ ok: false, code: err.code, message: err.message, details: { ...err.details } });
    } else {
      parentPort.postMessage({ ok: false, code: 'INTERNAL', message: 'Internal error during the calculation' });
    }
  }
});
