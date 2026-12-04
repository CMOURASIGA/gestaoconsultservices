export const skymailProfile=Object.freeze({imapHost:"imap.skymail.net.br",imapPort:993,smtpHost:"smtp.skymail.net.br",smtpPort:465,calendarHost:"calendar.skymail.net.br",calendarPort:443,contactsHost:"skybox.skymail.net.br",contactsPort:443});
export function validSkymailEmail(value){return typeof value==="string"&&value.length<=254&&/^[A-Za-z0-9.!#$%&'*+/=?^_{|}~-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(value);}
export function validSkymailPassword(value){return typeof value==="string"&&value.length>0&&value.length<=512&&!/[\u0000\r\n]/.test(value);}
export function skymailMessageId(validity,uid){const v=String(validity),n=String(uid);if(!/^[1-9]\d{0,9}$/.test(v)||!/^[1-9]\d{0,9}$/.test(n)||Number(v)>4294967295||Number(n)>4294967295)throw Error("INVALID_IMAP_ID");return "INBOX:"+v+":"+n;}
