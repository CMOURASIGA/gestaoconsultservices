import {NextResponse} from "next/server";
import {session} from "../../../../../lib/server/session";
import {sameOrigin} from "../../../../../lib/server/security";
import {profile} from "../../../../../lib/server/oauth";
import {storedCredential,enableSkymailCalendar} from "../../../../../lib/server/connections";
import {readSkymailCalendar} from "../../../../../lib/server/caldav";
export const runtime="nodejs";export const maxDuration=60;
const json=(v:unknown,status=200)=>NextResponse.json(v,{status,headers:{"Cache-Control":"private, no-store"}});
export async function POST(req:Request,{params}:{params:Promise<{id:string}>}){try{const s=await session();if(!s)return json({error:"LOGIN_REQUIRED"},401);if(!sameOrigin(req))return json({error:"ORIGIN"},403);const raw=await req.text();if(raw.length>2048)return json({error:"LIMIT"},413);const b=JSON.parse(raw);if(b.confirmed!==true)return json({error:"CONFIRM_REQUIRED"},400);const {id}=await params,c=await storedCredential(s.uid,id);if(c.value.provider!=="skymail")return json({error:"RESOURCE_NOT_ALLOWED"},403);const owner=await profile("google",s.token.access_token);if(owner.subject!==s.subject||owner.email.toLowerCase()!==process.env.SKYMAIL_PILOT_OWNER?.toLowerCase()||c.value.email.toLowerCase()!==process.env.SKYMAIL_PILOT_EMAIL?.toLowerCase())return json({error:"RESOURCE_NOT_ALLOWED"},403);const result=await readSkymailCalendar(c.value.email,c.value.password,true);const updated=await enableSkymailCalendar(s.uid,id,c.file);return json({connection:updated,count:result.count});}catch(e){const code=e instanceof Error?e.message:"";return json({error:["CALDAV_AUTH_FAILED","CALDAV_NO_CALENDARS","CONNECTION_CHANGED"].includes(code)?code:"CALDAV_UNAVAILABLE"},503);}}
