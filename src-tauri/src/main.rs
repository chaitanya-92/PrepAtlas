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
fn main() {
    tauri::Builder::default()
        .invoke_handler(tauri::generate_handler![frontend_ready, confirm_exit])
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
 use super::should_review;
 #[test] fn quit_gate_states() { assert!(!should_review(false,false)); assert!(should_review(true,false)); assert!(!should_review(true,true)); assert!(!should_review(false,true)); }
}
