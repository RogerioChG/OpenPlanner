import { promises as fsp } from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import type { BackupFs } from '@/services/mcp/backupService';

export function defaultDataDir(
  env: NodeJS.ProcessEnv = process.env,
  platform: NodeJS.Platform = process.platform,
  home: string = os.homedir(),
): string {
  const name = 'open-planner-studio-mcp';
  if (platform === 'win32') {
    const base = env.LOCALAPPDATA || env.APPDATA || path.join(home, 'AppData', 'Local');
    return path.join(base, name);
  }
  if (platform === 'darwin') return path.join(home, 'Library', 'Application Support', name);
  const xdg = env.XDG_DATA_HOME && path.isAbsolute(env.XDG_DATA_HOME) ? env.XDG_DATA_HOME : path.join(home, '.local', 'share');
  return path.join(xdg, name);
}

export function createNodeBackupFs(dataDir: string): BackupFs {
  return {
    appDataDir: async () => dataDir,
    join: async (...parts) => path.join(...parts),
    mkdir: async (dir) => { await fsp.mkdir(dir, { recursive: true }); },
    writeFile: async (p, bytes) => {
      const tmp = `${p}.${process.pid}.tmp`;
      await fsp.writeFile(tmp, bytes, { flag: 'wx' });
      try {
        await fsp.rename(tmp, p);
      } catch (err) {
        try { await fsp.unlink(tmp); } catch { }
        throw err;
      }
    },
    readDir: async (dir) => (await fsp.readdir(dir, { withFileTypes: true }))
      .map((entry) => ({ name: entry.name, isDirectory: entry.isDirectory() })),
    remove: async (p) => {
      const info = await fsp.lstat(p);
      if (info.isDirectory()) await fsp.rmdir(p);
      else await fsp.unlink(p);
    },
  };
}
