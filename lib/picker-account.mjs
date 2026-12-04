export const pickerScope="https://www.googleapis.com/auth/drive.file";
export function pickerScopesOnly(value){const scopes=typeof value==="string"?value.trim().split(/\s+/).filter(Boolean):[];return scopes.length===1&&scopes[0]===pickerScope;}
export function sameDriveAccount(primary,selected){return typeof primary?.permissionId==="string"&&primary.permissionId.length>0&&selected?.permissionId===primary.permissionId&&primary.me===true&&selected.me===true;}
export const pickerPrompt="select_account consent";
