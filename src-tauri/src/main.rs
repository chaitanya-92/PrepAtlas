#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]
use std::sync::atomic::{AtomicBool, Ordering};
use tauri::{Manager, RunEvent, WindowEvent};
static READY: AtomicBool = AtomicBool::new(false);
static EXITING: AtomicBool = AtomicBool::new(false);
#[tauri::command]
fn frontend_ready() {
    READY.store(true, Ordering::SeqCst);
    // Opt-in test acknowledgement; never overwrite an existing file.
    if let Some(path) = std::env::var_os("PREPATLAS_SMOKE_READY_FILE") {
        use std::io::Write;
        if let Ok(mut file) = std::fs::OpenOptions::new().write(true).create_new(true).open(path) {
            let _ = file.write_all(b"prepatlas-frontend-ready-v1\n");
        }
    }
}
#[tauri::command]
fn confirm_exit(app: tauri::AppHandle) {
    EXITING.store(true, Ordering::SeqCst);
    app.exit(0);
}
fn should_review(ready: bool, exiting: bool) -> bool { ready && !exiting }
fn request_review(app: &tauri::AppHandle) -> bool {
    if !should_review(READY.load(Ordering::SeqCst), EXITING.load(Ordering::SeqCst)) { return false; }
    if let Some(window) = app.get_webview_window("main") {
        return window.eval("window.dispatchEvent(new Event('prepatlas-close-request'))").is_ok();
    }
    false
}
fn video_root(app: &tauri::AppHandle) -> Result<std::path::PathBuf, String> {
    let doc = app.path().document_dir().map_err(|e| e.to_string())?;
    let root = doc.join("PrepAtlas").join("Videos").join("Rodha Quant");
    // Do not follow symlinked library components into unrelated folders.
    let mut current = doc;
    for part in ["PrepAtlas", "Videos", "Rodha Quant"] {
        current.push(part);
        match std::fs::symlink_metadata(&current) {
            Ok(m) if m.file_type().is_symlink() || !m.is_dir() => return Err("Video library path must contain real directories.".into()),
            Ok(_) => (),
            Err(e) if e.kind() == std::io::ErrorKind::NotFound => std::fs::create_dir(&current).map_err(|e| e.to_string())?,
            Err(e) => return Err(e.to_string())
        }
    }
    Ok(root)
}
fn video_extension(path: &std::path::Path) -> bool {
    matches!(path.extension().and_then(|x| x.to_str()).map(|x| x.to_ascii_lowercase()).as_deref(), Some("mp4" | "m4v" | "mov" | "webm" | "mkv"))
}
fn scan_video_dir(root: &std::path::Path, dir: &std::path::Path, rows: &mut Vec<(String,String,u64)>, depth: usize) -> Result<(),String> {
    if depth > 16 || rows.len() >= 10000 { return Ok(()); }
    for entry in std::fs::read_dir(dir).map_err(|e| e.to_string())? {
        let entry = entry.map_err(|e| e.to_string())?;
        let path = entry.path();
        let m = std::fs::symlink_metadata(&path).map_err(|e| e.to_string())?;
        if m.file_type().is_symlink() { continue; }
        let canonical = path.canonicalize().map_err(|e| e.to_string())?;
        if !canonical.starts_with(root) { continue; }
        if m.is_dir() { scan_video_dir(root, &path, rows, depth+1)?; }
        else if m.is_file() && video_extension(&path) {
            if let (Ok(relative),Some(full)) = (canonical.strip_prefix(root),path.to_str()) {
                if let Some(relative)=relative.to_str() { rows.push((relative.replace('\\',"/"),full.to_string(),m.len())); }
            }
        }
        if rows.len() >= 10000 { break; }
    }
    Ok(())
}
#[tauri::command]
fn scan_rodha_videos(app: tauri::AppHandle) -> Result<(String,Vec<(String,String,u64)>),String> {
    let root = video_root(&app)?;
    let canonical = root.canonicalize().map_err(|e| e.to_string())?;
    let mut rows = Vec::new();
    scan_video_dir(&canonical,&root,&mut rows,0)?;
    rows.sort_by(|a,b| a.0.to_lowercase().cmp(&b.0.to_lowercase()));
    Ok((root.to_string_lossy().to_string(),rows))
}
fn main() {
    tauri::Builder::default()
        .invoke_handler(tauri::generate_handler![frontend_ready, confirm_exit, scan_rodha_videos])
        .on_window_event(|window,event| {
            if let WindowEvent::CloseRequested { api, .. } = event {
                if request_review(window.app_handle()) { api.prevent_close(); }
            }
        })
        .build(tauri::generate_context!()).expect("error building PrepAtlas")
        .run(|app,event| {
            if let RunEvent::ExitRequested { api, .. } = event {
                if request_review(app) { api.prevent_exit(); }
            }
        });
}

#[cfg(test)]
mod tests {
 use super::{should_review,video_extension,scan_video_dir};
 #[test] fn video_scan_filters_extensions_and_keeps_relative_paths() { let root=std::env::temp_dir().join(format!("prepatlas-video-test-{}",std::process::id())); std::fs::create_dir_all(root.join("Arithmetic")).unwrap(); std::fs::write(root.join("Arithmetic").join("Percentages.MP4"),b"test").unwrap(); std::fs::write(root.join("ignore.txt"),b"ignore").unwrap(); assert!(video_extension(std::path::Path::new("test.MP4"))); assert!(!video_extension(std::path::Path::new("test.exe"))); let root=root.canonicalize().unwrap(); let mut rows=Vec::new(); scan_video_dir(&root,&root,&mut rows,0).unwrap(); assert_eq!(rows.len(),1); assert_eq!(rows[0].0,"Arithmetic/Percentages.MP4"); assert_eq!(rows[0].2,4); std::fs::remove_dir_all(root).unwrap(); }
 #[test] fn quit_gate_states() { assert!(!should_review(false,false)); assert!(should_review(true,false)); assert!(!should_review(true,true)); assert!(!should_review(false,true)); }
}
