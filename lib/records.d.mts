export function taskFields(b:unknown,partial?:boolean):Record<string,unknown>;
export function billFields(b:unknown):{description:string;due:string;amount_cents:number};
export type Preferences={autoRefresh:boolean;showTasks:boolean;showBills:boolean;days:number};
export function preferences(b:unknown):Preferences;
export const defaults:Preferences;