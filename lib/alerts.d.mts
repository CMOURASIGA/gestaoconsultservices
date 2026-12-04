export type Alert={id:string;title:string;kind:string;due:string;days:number};
export function alerts(tasks:{id:string;title:string;stage:number;due?:string|null}[],bills:{id:string;description:string;due:string;paid_at?:unknown}[],today:string,prefs?:{showTasks:boolean;showBills:boolean;days:number}):Alert[];
export function syncCandidate(item:{title?:unknown;id?:unknown;when?:unknown}):{title:string;ref:string;due:string|null}|null;
