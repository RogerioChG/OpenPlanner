const FORK_REVISION_BASE = 100;

export function displayVersion(version: string): string {
  const match = /^(\d+)\.(\d+)\.(\d+)$/.exec(version);
  if (!match) return version;
  const patch = Number(match[3]);
  if (patch < FORK_REVISION_BASE) return version;
  return `${match[1]}.${match[2]}.${Math.floor(patch / FORK_REVISION_BASE)}.${patch % FORK_REVISION_BASE}`;
}
