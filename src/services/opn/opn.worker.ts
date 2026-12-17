import { errorText } from '@/utils/errors';
import { provideAppSqliteWasm } from './appSqliteWasm';
import { OpnError } from './opnErrors';
import { writeOpn } from './opnWriter';
import type { OpnWorkerRequest, OpnWorkerResponse } from './opnWorkerProtocol';

provideAppSqliteWasm();

const reply = (response: OpnWorkerResponse, transfer: Transferable[] = []) =>
  (self as unknown as Worker).postMessage(response, transfer);

self.onmessage = ({ data }: MessageEvent<OpnWorkerRequest>) => {
  writeOpn(data.document, data.options).then(
    bytes => reply({ id: data.id, bytes }, [bytes.buffer]),
    (error: unknown) => reply({
      id: data.id, error: errorText(error), ...(error instanceof OpnError ? { code: error.code } : {}),
    }),
  );
};
