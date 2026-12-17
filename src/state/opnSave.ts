import { writeOpnLib } from '@/services/library/libraryOpn';
import type { CompanyPool } from '@/types/library';
import { createOpnWriter, type OpnWriter } from '@/services/opn/opnWorkerClient';
import { saveTargetRef, type SaveTargetFields } from '@/services/fileAccess';
import { opnEnabled, type FeatureFlagValues } from '@/utils/featureFlags';
import { isOpnName } from '@/utils/filePath';
import { opnDocumentOf, type OpnSource } from './opnDocumentOf';
import type { DocumentFileFormat } from './documentContractTypes';

type FormatOwner = { readonly fileFormat: DocumentFileFormat } & Pick<SaveTargetFields, 'filePath' | 'fileHandle'>;

function appVersion(): string {
  return typeof __APP_VERSION__ === 'string' ? __APP_VERSION__ : '0.0.0';
}

let writer: OpnWriter | null = null;

export function opnBytesOf(source: OpnSource): Promise<Uint8Array> {
  writer ??= createOpnWriter();
  return writer.write(opnDocumentOf(source), { appVersion: appVersion() });
}

export function opnLibBytesOf(pool: CompanyPool): Promise<Uint8Array> {
  return writeOpnLib(pool, { appVersion: appVersion() });
}

export function isOpnDocument(document: FormatOwner): boolean {
  return document.fileFormat === 'opn' || isOpnName(document.fileHandle?.name ?? document.filePath);
}

export function savesAsOpn(document: FormatOwner & SaveTargetFields, featureFlags: Readonly<FeatureFlagValues>): boolean {
  return isOpnDocument(document) || (opnEnabled(featureFlags) && saveTargetRef(document) === null);
}

export function saveAsWritesOpn(document: FormatOwner, featureFlags: Readonly<FeatureFlagValues>): boolean {
  return isOpnDocument(document) || opnEnabled(featureFlags);
}
