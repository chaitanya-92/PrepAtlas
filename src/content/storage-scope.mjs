// Guest data remains at the original keys. Account data is namespaced by UUID.
let account='';
export function setStorageAccount(id){account=id||'';}
export function scopedStorageKey(key){return account?'prepatlas.account.'+account+'.'+key:key;}
