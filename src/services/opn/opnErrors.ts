export type OpnErrorCode = 'not-opn' | 'newer-version' | 'corrupt' | 'sqlite-unavailable';

export class OpnError extends Error {
  readonly code: OpnErrorCode;

  constructor(code: OpnErrorCode, message: string) {
    super(message);
    this.name = 'OpnError';
    this.code = code;
  }
}
