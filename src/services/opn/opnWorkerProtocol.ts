import type { OpnDocument, OpnWriteOptions } from './opnDocument';
import type { OpnErrorCode } from './opnErrors';

export interface OpnWorkerRequest {
  readonly id: number;
  readonly document: OpnDocument;
  readonly options: OpnWriteOptions;
}

export type OpnWorkerResponse =
  | { readonly id: number; readonly bytes: Uint8Array }
  | { readonly id: number; readonly error: string; readonly code?: OpnErrorCode };
