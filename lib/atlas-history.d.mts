export type Turn={question:string;answer:string;skill:string;mode:string;when:string};
export const prefix:string;
export function historyName(when:number,id:string):string;
export function isHistoryName(name:unknown):boolean;
export function normalizeTurn(turn:unknown):Turn;
