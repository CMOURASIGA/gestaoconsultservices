import {taskFields,billFields} from "./records.mjs";
const idOk=s=>typeof s==="string"&&(/^[0-9a-f]{64}$/i.test(s)||/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(s));
export function portableData(b){
 if(!b||b.format!=="nexus-export-v1"||!Array.isArray(b.tasks)||!Array.isArray(b.bills)||b.tasks.length>1000||b.bills.length>1000)throw Error("INVALID_EXPORT");
 const seen=new Set();function key(x,kind){if(!idOk(x.id)||seen.has(kind+":"+x.id))throw Error("INVALID_ID");seen.add(kind+":"+x.id);return x.id;}
 return {tasks:b.tasks.map(t=>({id:key(t,"task"),data:{...taskFields(t),connection_id:null,external_ref:null,updated_at:new Date().toISOString()}})),bills:b.bills.map(v=>{const amount=v.amount_cents;if(!Number.isSafeInteger(amount)||amount<0||amount>100000000000)throw Error("INVALID_AMOUNT");const paid=v.paid_at;if(paid!==null&&(typeof paid!=="string"||!Number.isFinite(Date.parse(paid))))throw Error("INVALID_PAYMENT_DATE");return {id:key(v,"bill"),data:{...billFields({description:v.description,due:v.due,amount:(amount/100).toFixed(2).replace(".",",")}),paid_at:paid}};})};
}
