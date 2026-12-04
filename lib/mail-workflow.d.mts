export type MailCategory="finance"|"approval"|"project"|"support"|"other";
export const mailCategories:Record<MailCategory,string>;
export function classifyMail(subject:unknown):MailCategory;
export function draftText(style:string):string;
export function draftSubject(subject:unknown,mode:string):string;
export function mailBillMatch(rows:Record<string,unknown>[],connection:string,messageId:string,fields:{description:string;due:string;amount_cents:number}):boolean;