import { createSerialQueue } from '@/services/asyncUtil';
import { sameSaveSource, type SaveSource } from '@/state/saveSource';
import {
  sameRecoverySiteMeta, siteMetaFields,
  type RecoveryArchiveSupplier, type RecoveryDocContent, type RecoveryDocMetadata, type RecoverySaveInput,
} from './recoveryStore';
import { decodeXerSourceArchive } from '@/services/xerSourceArchive';

export interface RecoverySourceDocument extends RecoveryDocMetadata {
  source: SaveSource;
}

interface PersistedRecoveryState {
  activeDocumentId: string | null;
  documents: RecoveryDocMetadata[];
  sources: ReadonlyMap<string, SaveSource>;
}

interface RecoveryDelta {
  changedDocuments: RecoverySourceDocument[];
  manifestChanged: boolean;
  needsPersist: boolean;
}

function metadataOf(document: RecoverySourceDocument): RecoveryDocMetadata {
  const { id, filePath, isDirty, datesAsRecorded } = document;
  const sha = document.source.xerSourceArchive?.sha256;
  return {
    id, filePath, isDirty, datesAsRecorded,
    ...(sha ? { xerArchive: sha } : {}),
    ...siteMetaFields(document),
  };
}

function archiveSuppliers(documents: readonly RecoverySourceDocument[]): Map<string, RecoveryArchiveSupplier> {
  const out = new Map<string, RecoveryArchiveSupplier>();
  for (const document of documents) {
    const archive = document.source.xerSourceArchive;
    if (archive?.sha256 && !out.has(archive.sha256)) out.set(archive.sha256, () => decodeXerSourceArchive(archive));
  }
  return out;
}

function sameMetadata(a: readonly RecoveryDocMetadata[], b: readonly RecoveryDocMetadata[]): boolean {
  return a.length === b.length && a.every((value, index) => {
    const other = b[index];
    return other !== undefined
      && value.id === other.id
      && value.filePath === other.filePath
      && value.isDirty === other.isDirty
      && value.datesAsRecorded === other.datesAsRecorded
      && (value.xerArchive ?? null) === (other.xerArchive ?? null)
      && sameRecoverySiteMeta(value, other);
  });
}

export function planRecoveryDelta(
  activeDocumentId: string | null,
  documents: readonly RecoverySourceDocument[],
  persisted: PersistedRecoveryState | null,
): RecoveryDelta {
  const metadata = documents.map(metadataOf);
  const changedDocuments = documents.filter((document) => {
    const previous = persisted?.sources.get(document.id);
    return previous === undefined || !sameSaveSource(previous, document.source);
  });
  const manifestChanged = persisted === null
    || persisted.activeDocumentId !== activeDocumentId
    || !sameMetadata(persisted.documents, metadata);
  return {
    changedDocuments,
    manifestChanged,
    needsPersist: manifestChanged || changedDocuments.length > 0,
  };
}

export function persistedRecoveryState(
  activeDocumentId: string | null,
  documents: readonly RecoverySourceDocument[],
): PersistedRecoveryState {
  return {
    activeDocumentId,
    documents: documents.map(metadataOf),
    sources: new Map(documents.map((document) => [document.id, document.source])),
  };
}

type SerializeRecovery = (source: SaveSource) => Promise<string>;

export class RecoveryDeltaTracker {
  private persisted: PersistedRecoveryState | null = null;
  private readonly serialized = new Map<string, { source: SaveSource; ifc: string }>();
  private readonly queue = createSerialQueue();

  runExclusive<T>(action: () => Promise<T>): Promise<T> {
    return this.queue.run(action);
  }

  async prepareAsync(
    activeDocumentId: string | null,
    documents: readonly RecoverySourceDocument[],
    serialize: SerializeRecovery,
  ): Promise<RecoverySaveInput | null> {
    const delta = planRecoveryDelta(activeDocumentId, documents, this.persisted);
    if (!delta.needsPersist) return null;
    for (const document of delta.changedDocuments) {
      if (this.cachedSnapshot(document) === undefined) {
        this.serialized.set(document.id, { source: document.source, ifc: await serialize(document.source) });
      }
    }
    return this.prepare(activeDocumentId, documents, () => { throw new Error('Crashherstel-cache ontbreekt.'); });
  }

  private cachedSnapshot(document: RecoverySourceDocument): string | undefined {
    const cached = this.serialized.get(document.id);
    return cached && sameSaveSource(cached.source, document.source) ? cached.ifc : undefined;
  }

  get hasPersistedSnapshot(): boolean {
    return this.persisted !== null;
  }

  forgetPersisted(): void {
    this.persisted = null;
  }

  prepare(
    activeDocumentId: string | null,
    documents: readonly RecoverySourceDocument[],
    serialize: (source: SaveSource) => string,
  ): RecoverySaveInput | null {
    const delta = planRecoveryDelta(activeDocumentId, documents, this.persisted);
    if (!delta.needsPersist) return null;
    const upserts: RecoveryDocContent[] = delta.changedDocuments.map((document) => {
      const ifc = this.cachedSnapshot(document) ?? serialize(document.source);
      this.serialized.set(document.id, { source: document.source, ifc });
      return { ...metadataOf(document), ifc };
    });
    const archives = archiveSuppliers(documents);
    return {
      activeDocumentId,
      documents: documents.map(metadataOf),
      upserts,
      ...(archives.size > 0 ? { archives } : {}),
    };
  }

  commit(activeDocumentId: string | null, documents: readonly RecoverySourceDocument[]): void {
    this.persisted = persistedRecoveryState(activeDocumentId, documents);
    const openIds = new Set(documents.map((document) => document.id));
    for (const id of this.serialized.keys()) if (!openIds.has(id)) this.serialized.delete(id);
  }
}
