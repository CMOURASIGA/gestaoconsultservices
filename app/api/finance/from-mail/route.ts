import {NextResponse} from "next/server";
import {userId,sameOrigin} from "../../../../lib/server/security";
import {storedCredential} from "../../../../lib/server/connections";
import {readMailDetail} from "../../../../lib/server/mail-detail";
import {store,stableId} from "../../../../lib/server/store";
import {billFields} from "../../../../lib/records.mjs";
import {mailBillMatch} from "../../../../lib/mail-workflow.mjs";
import {gmailOrigin} from "../../../../lib/gmail-origin.mjs";
export const runtime="nodejs";export const maxDuration=60;
const json=(v:unknown,status=200)=>NextResponse.json(v,{status,headers:{"Cache-Control":"private, no-store"}});
export async function POST(req:Request){try{const uid=await userId();if(!uid)return json({error:"LOGIN_REQUIRED"},401);if(!sameOrigin(req))return json({error:"ORIGIN"},403);const raw=await req.text();if(raw.length>5000)return json({error:"LIMIT"},413);const b=JSON.parse(raw);if(b.confirmed!==true||typeof b.connection!=="string"||typeof b.messageId!=="string"||!b.messageId||b.messageId.length>500)return json({error:"INVALID_REFERENCE"},400);const c=await storedCredential(uid,b.connection);if(c.value.provider!=="google"||!c.value.enabled.mail)return json({error:"RESOURCE_NOT_ALLOWED"},403);let fields;try{fields=billFields(b);}catch{return json({error:"INVALID_BILL"},400);}const db=await store(uid),id=stableId("mail-bill:"+JSON.stringify([b.connection,b.messageId])),old=await db.get("Financeiro",id);if(old||mailBillMatch(await db.list("Financeiro"),b.connection,b.messageId,fields))return json({error:"POSSIBLE_DUPLICATE"},409);const detail=await readMailDetail(uid,b.connection,b.messageId);const [res]=await db.apply("Financeiro",[{id,action:"create",base:0,data:{...fields,paid_at:null,mail_connection:b.connection,mail_message:b.messageId,mail_url:gmailOrigin(c.value.email,detail.view.messageHeader)}}]);return res.status==="applied"?json({id},201):json({error:"POSSIBLE_DUPLICATE"},409);}catch{return json({error:"MAIL_BILL_UNAVAILABLE"},503);}}
