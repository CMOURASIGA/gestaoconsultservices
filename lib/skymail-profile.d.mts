export const skymailProfile:Readonly<{imapHost:string;imapPort:number;smtpHost:string;smtpPort:number;calendarHost:string;calendarPort:number;contactsHost:string;contactsPort:number}>;
export function validSkymailEmail(value:unknown):value is string;
export function validSkymailPassword(value:unknown):value is string;
export function skymailMessageId(validity:unknown,uid:unknown):string;