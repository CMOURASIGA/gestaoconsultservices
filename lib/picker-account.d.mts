export const pickerScope:string;
export const pickerPrompt:string;
export function pickerScopesOnly(value:unknown):boolean;
export function sameDriveAccount(primary:unknown,selected:unknown):boolean;
export const pickerScopes:string;
export function eligibleAccount(primary:string,linked:{provider:string;id:string}[],selected:unknown):boolean;
export function validPickerGrant(g:unknown,s:{uid:string;sid:string},now?:number):boolean;
