export function sheetId(input){if(typeof input!=="string")return null;const s=input.trim();if(/^[a-zA-Z0-9_-]{15,200}$/.test(s))return s;try{const u=new URL(s);if(u.protocol!=="https:"||u.hostname!=="docs.google.com"||u.username||u.password||u.port)return null;const m=/^\/spreadsheets\/d\/([a-zA-Z0-9_-]{15,200})(?:\/|$)/.exec(u.pathname);return m?m[1]:null;}catch{return null;}}
export function quoteTab(title){if(typeof title!=="string"||!title||title.length>100)throw Error("INVALID_TAB");return "'"+title.replaceAll("'","''")+"'";}
export function sourceRange(title,rows,cols){if(!Number.isInteger(rows)||rows<1||!Number.isInteger(cols)||cols<1)throw Error("INVALID_GRID");let n=Math.min(cols,52),col="";while(n){n--;col=String.fromCharCode(65+n%26)+col;n=Math.floor(n/26);}return quoteTab(title)+"!A1:"+col+Math.min(rows,1002);}

export function normalizeSourceRows(rows,map,locale){
 const br=locale==="pt_BR"||locale==="pt-BR";
 return rows.map((row,i)=>{if(i===0||!row.some(v=>v!==null&&v!==undefined&&String(v).trim()!==""))return row;const next=[...row],date=next[map.due],amount=next[map.amount];if(typeof date==="number"){if(!Number.isInteger(date)||date<2||date>73415)next[map.due]="";else next[map.due]=new Date(Date.UTC(1899,11,30)+date*86400000).toISOString().slice(0,10);}else if(typeof date==="string"&&!br&&!/^\d{4}-\d{2}-\d{2}$/.test(date.trim()))next[map.due]="";if(typeof amount==="string"&&!br&&!/^\d+$/.test(amount.trim()))next[map.amount]="";return next;});
}
