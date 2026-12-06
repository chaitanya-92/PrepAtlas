type Native={core:{invoke:(command:string)=>Promise<unknown>}};
export const native=()=> (window as Window&{__TAURI__?:Native}).__TAURI__;
export async function exitNative(){const t=native();if(t)await t.core.invoke('confirm_exit');}
