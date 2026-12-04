export const pickerScope="https://www.googleapis.com/auth/drive.file";
export const pickerScopes=pickerScope+" openid email";
export function pickerScopesOnly(value){const scopes=new Set(typeof value==="string"?value.trim().split(/\s+/).filter(Boolean):[]);const allowed=new Set([pickerScope,"openid","email","https://www.googleapis.com/auth/userinfo.email"]);return scopes.has(pickerScope)&&scopes.has("openid")&&(scopes.has("email")||scopes.has("https://www.googleapis.com/auth/userinfo.email"))&&[...scopes].every(s=>allowed.has(s));}
export function sameDriveAccount(primary,selected){return typeof primary?.permissionId==="string"&&primary.permissionId.length>0&&selected?.permissionId===primary.permissionId&&primary.me===true&&selected.me===true;}
export function eligibleAccount(primary,linked,selected){return typeof selected==="string"&&(selected===primary||linked.some(c=>c.provider==="google"&&c.id===selected));}
export function validPickerGrant(g,s,now=Date.now()){return !!g&&g.kind==="picker-source-v1"&&g.uid===s.uid&&g.sid===s.sid&&typeof g.account==="string"&&typeof g.token==="string"&&g.token.length>0&&g.token.length<=4096&&Number.isFinite(g.expires)&&g.expires>now;}
export const pickerPrompt="select_account consent";
