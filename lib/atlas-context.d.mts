export type ExternalSummary={resource:"mail"|"calendar";accounts:number;failed:number;partial:boolean;items:{title:string;when:string;account:string}[]};
export function externalSummary(resource:"mail"|"calendar",results:{items?:{title?:unknown;when?:unknown;account?:unknown}[];failed?:boolean;partial?:boolean}[]):ExternalSummary;
export function summarizeExternal(s:ExternalSummary):string;
export function modelInput(skill:string,question:string,summary:string,history?:{role:string;content:string}[]):{role:string;content:string}[];
export const specialistPrompts:Record<string,string>;
