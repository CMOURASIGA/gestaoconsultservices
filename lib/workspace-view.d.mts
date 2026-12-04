export function dayKey(v?:string|Date):string;
export function localTime(v?:string):string;
export function dateLabel(v?:string|null):string;
export function messageTime(v?:string,today?:string):string;
export function dayLabel(key:string,today?:string):string;
export function accountColor(id?:string|null):string;
export function sortMessages<T extends {when?:string}>(rows:T[]):T[];
export function safeSourceUrl(value:unknown):string|null;
export function taskOrigin(ref?:string|null):string;