export function executeOnce(a:{claim:()=>Promise<boolean>;execute:()=>Promise<unknown>;finish:(state:"unknown"|"succeeded")=>Promise<unknown>}):Promise<{state:string;reason?:string}>;
export function validWindow(start:unknown,end:unknown):boolean;
export function editableGoogleEvent(e:any):boolean;