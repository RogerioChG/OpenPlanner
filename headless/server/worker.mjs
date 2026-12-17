import { parentPort } from 'node:worker_threads';
import { openIfc, openOpn, PlannerCoreError } from '@openaec/open-planner-core';

for (const method of ['log', 'info', 'warn', 'error', 'debug', 'trace']) console[method] = () => {};

const SQLITE_HEADER = Buffer.from('SQLite format 3\0', 'latin1');

function open(bytes) {
  const body = Buffer.from(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  if (body.subarray(0, SQLITE_HEADER.length).equals(SQLITE_HEADER)) return openOpn(new Uint8Array(body));
  return openIfc(body.toString('utf8'));
}

parentPort.on('message', async ({ bytes, output }) => {
  try {
    const doc = await open(bytes);
    const summary = doc.schedule();
    if (output === 'opn') {
      const opn = await doc.toOpn();
      parentPort.postMessage({ ok: true, opn });
    } else {
      parentPort.postMessage(output === 'ifc' ? { ok: true, ifc: doc.toIfc() } : { ok: true, summary });
    }
  } catch (err) {
    if (err instanceof PlannerCoreError) {
      parentPort.postMessage({ ok: false, code: err.code, message: err.message, details: { ...err.details } });
    } else {
      parentPort.postMessage({ ok: false, code: 'INTERNAL', message: 'Internal error during the calculation' });
    }
  }
});
