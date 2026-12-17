export interface FileFilter {
  name: string;
  extensions: string[];
}

import type { FileRef } from './fileRef';
export type { FileRef } from './fileRef';

export interface SaveTargetFields {
  filePath: string | null;
  fileHandle: FileSystemFileHandle | null;
  siteFileId: string | null;
}

export interface OpenedFile {
  name: string;
  content: string;
  bytes?: Uint8Array;
  ref: FileRef | null;
}

export interface OpenDialogOpts {
  binaryExtensions?: string[];
  beforeRead?: (ref: Extract<FileRef, { kind: 'handle' }>) => void;
}

export interface SaveDialogOpts {
  preferDownloads?: boolean;
  mime?: string;
  refuseTarget?: SaveTargetCheck | null;
  refuseDownload?: (() => boolean) | null;
  refuseBeforePlace?: RefuseBeforePlace | null;
}

export type SaveTargetCheck = (target: FileRef) => Promise<boolean>;

export type RefuseBeforePlace = (() => boolean) & { readonly ready?: Promise<unknown> };

export type FileData = string | Uint8Array;

export interface SaveOutcome {
  ref: FileRef | null;
  name: string;
  viaDownload?: boolean;
}

export interface SiteFileInfo {
  id: string;
  name: string;
  version?: string;
  modified?: string;
  size?: number;
}

export interface SiteVersionInfo {
  version: string;
  modified?: string;
  author?: string;
  label?: string;
}

export interface SiteStorage {
  list(query?: { extensions?: string[] }): Promise<SiteFileInfo[]>;
  open(id: string, version?: string): Promise<{ file: SiteFileInfo; data: Blob | ArrayBuffer | Uint8Array | string; readOnly?: boolean }>;
  save(request: { id?: string; name: string; data: Blob; baseVersion?: string }): Promise<SiteFileInfo>;
  versions(id: string): Promise<SiteVersionInfo[]>;
}

export const SITE_CONFLICT_CODE = 'conflict';
