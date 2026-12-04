export type FinanceRow={description:string;due:string;amount:number;sourceKey:string};
export function csvRows(input:string):string[][];
export function validDate(value:string):string|null;
export function cents(value:string):number|null;
export function parseFinanceCsv(raw:string):{items:FinanceRow[];errors:{line:number;reason:string}[]};
export function dueStatus(due:string,paid:unknown,today:string):"paid"|"late"|"soon"|"open";
