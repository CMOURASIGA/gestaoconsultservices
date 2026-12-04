import {NextResponse} from "next/server";
import {session} from "../../../../../lib/server/session";
import {sameOrigin} from "../../../../../lib/server/security";
import {profile} from "../../../../../lib/server/oauth";
import {storedCredential,enableSkymailSmtp} from "../../../../../lib/server/connections";
import {verifySmtp} from "../../../../../lib/smtp-transport.mjs";
export const runtime="nodejs";export const maxDuration=60;
const json=(v:unknown,status=200)=>NextResponse.json(v,{status,headers:{"Cache-Control":"private, no-store"}});
export async function POST(req:Request,{params}:{params:Promise<{id:string}>}){try{const s=await session();if(!s)return json({error:"LOGIN_REQUIRED"},401);if(!sameOrigin(req))return json({error:"ORIGIN"},403);if(process.env.NEXUS_EXTERNAL_WRITES!=="true"||process.env.NEXUS_MAIL_SEND_ENABLED!=="true"||process.env.SKYMAIL_SMTP_ENABLED!=="true")return json({error:"SMTP_DISABLED"},403);const raw=await req.text();if(raw.length>2048)return json({error:"LIMIT"},413);if(JSON.parse(raw).confirmed!==true)return json({error:"CONFIRM_REQUIRED"},400);const {id}=await params,c=await storedCredential(s.uid,id);if(c.value.provider!=="skymail"||!c.value.enabled.mail)return json({error:"RESOURCE_NOT_ALLOWED"},403);const owner=await profile("google",s.token.access_token);if(owner.subject!==s.subject||owner.email.toLowerCase()!==process.env.SKYMAIL_PILOT_OWNER?.toLowerCase()||c.value.email.toLowerCase()!==process.env.SKYMAIL_PILOT_EMAIL?.toLowerCase())return json({error:"RESOURCE_NOT_ALLOWED"},403);await verifySmtp(c.value.email,c.value.password);const updated=await enableSkymailSmtp(s.uid,id,c.file,c.value.password);return json({connection:updated,verified:true,sent:false});}catch{return json({error:"SMTP_UNAVAILABLE"},503);}}
