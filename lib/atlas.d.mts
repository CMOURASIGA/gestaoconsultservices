export type AtlasData={tasks:{title:string;stage:number;due?:string|null}[];bills:{description:string;due:string;paid_at?:unknown}[];partial?:boolean};
export function classify(message:string):string;
export function analyze(message:string,data:AtlasData,today:string):{skill:string;answer:string};
