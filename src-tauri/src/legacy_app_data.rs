use std::fs;
use std::io;
use std::path::{Path, PathBuf};

const LEGACY_IDENTIFIER: &str = "org.openaec.planner";

const NOT_CARRIED: &[&str] = &["mcp", "WebKitCache", "CacheStorage"];

pub fn carry_over(identifier: &str) {
    if identifier == LEGACY_IDENTIFIER || std::env::var_os("OPS_DEV_INSTANCE").is_some() {
        return;
    }
    for base in data_bases() {
        let _ = carry_over_in(&base, identifier);
    }
}

fn carry_over_in(base: &Path, identifier: &str) -> io::Result<bool> {
    let from = base.join(LEGACY_IDENTIFIER);
    let to = base.join(identifier);
    if !from.is_dir() || fs::symlink_metadata(&to).is_ok() {
        return Ok(false);
    }
    let staging = base.join(format!("{identifier}.carry-over-{}", std::process::id()));
    let _ = fs::remove_dir_all(&staging);
    let carried = copy_tree(&from, &staging, true).and_then(|()| fs::rename(&staging, &to));
    if carried.is_err() {
        let _ = fs::remove_dir_all(&staging);
    }
    carried.map(|()| true)
}

fn copy_tree(from: &Path, to: &Path, top: bool) -> io::Result<()> {
    fs::create_dir_all(to)?;
    for entry in fs::read_dir(from)? {
        let entry = entry?;
        let name = entry.file_name();
        if top && NOT_CARRIED.iter().any(|skipped| name == *skipped) {
            continue;
        }
        let kind = entry.file_type()?;
        let target = to.join(&name);
        if kind.is_dir() {
            copy_tree(&entry.path(), &target, false)?;
        } else if kind.is_file() {
            fs::copy(entry.path(), &target)?;
        }
    }
    Ok(())
}

#[cfg(target_os = "linux")]
fn data_bases() -> Vec<PathBuf> {
    std::env::var_os("XDG_DATA_HOME")
        .map(PathBuf::from)
        .filter(|path| path.is_absolute())
        .or_else(|| std::env::var_os("HOME").map(|home| PathBuf::from(home).join(".local/share")))
        .into_iter()
        .collect()
}

#[cfg(target_os = "windows")]
fn data_bases() -> Vec<PathBuf> {
    ["APPDATA", "LOCALAPPDATA"]
        .iter()
        .filter_map(|var| std::env::var_os(var))
        .map(PathBuf::from)
        .collect()
}

#[cfg(target_os = "macos")]
fn data_bases() -> Vec<PathBuf> {
    std::env::var_os("HOME")
        .map(PathBuf::from)
        .map(|home| vec![home.join("Library/Application Support"), home.join("Library/WebKit")])
        .unwrap_or_default()
}

#[cfg(not(any(target_os = "linux", target_os = "windows", target_os = "macos")))]
fn data_bases() -> Vec<PathBuf> {
    Vec::new()
}

#[cfg(test)]
mod tests {
    use super::*;

    fn temp_dir(name: &str) -> PathBuf {
        let dir = std::env::temp_dir().join(format!("ops-legacy-{name}-{}", std::process::id()));
        let _ = fs::remove_dir_all(&dir);
        fs::create_dir_all(&dir).unwrap();
        dir
    }

    #[test]
    fn copies_legacy_data_once_without_runtime_files() {
        let base = temp_dir("copy");
        let legacy = base.join(LEGACY_IDENTIFIER);
        fs::create_dir_all(legacy.join("localstorage")).unwrap();
        fs::create_dir_all(legacy.join("mcp")).unwrap();
        fs::write(legacy.join("localstorage/tauri.sqlite"), b"settings").unwrap();
        fs::write(legacy.join("mcp/runtime.json"), b"{}").unwrap();

        assert!(carry_over_in(&base, "new.id").unwrap());
        assert_eq!(fs::read(base.join("new.id/localstorage/tauri.sqlite")).unwrap(), b"settings");
        assert!(!base.join("new.id/mcp").exists());
        assert!(legacy.join("mcp/runtime.json").exists());

        fs::write(base.join("new.id/localstorage/tauri.sqlite"), b"changed").unwrap();
        assert!(!carry_over_in(&base, "new.id").unwrap());
        assert_eq!(fs::read(base.join("new.id/localstorage/tauri.sqlite")).unwrap(), b"changed");
        let _ = fs::remove_dir_all(&base);
    }

    #[test]
    fn does_nothing_without_legacy_data() {
        let base = temp_dir("empty");
        assert!(!carry_over_in(&base, "new.id").unwrap());
        assert!(!base.join("new.id").exists());
        let _ = fs::remove_dir_all(&base);
    }
}
