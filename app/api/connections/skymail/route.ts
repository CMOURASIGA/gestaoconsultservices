import {NextResponse} from "next/server";
import {session} from "../../../../lib/server/session";
import {sameOrigin} from "../../../../lib/server/security";
import {profile} from "../../../../lib/server/oauth";
import {connectSkymail} from "../../../../lib/server/connections";
import {readSkymail} from "../../../../lib/server/skymail";
import {skymailProfile,validSkymailEmail,validSkymailPassword} from "../../../../lib/skymail-profile.mjs";
export const runtime="nodejs";
export const maxDuration=60;
const json=(b:unknown,status=200)=>NextResponse.json(b,{status,headers:{"Cache-Control":"no-store"}});
async function preset(){const s=await session();if(!s)return null;const owner=process.env.SKYMAIL_PILOT_OWNER,email=process.env.SKYMAIL_PILOT_EMAIL;if(!validSkymailEmail(owner)||!validSkymailEmail(email))return {s,email:null};const identity=await profile("google",s.token.access_token);return {s,email:identity.subject===s.subject&&identity.email.toLowerCase()===owner.toLowerCase()?email:null};}
export async function GET(){try{const p=await preset();if(!p)return json({error:"LOGIN_REQUIRED"},401);return json(p.email?{available:true,email:p.email,profile:skymailProfile}:{available:false});}catch{return json({error:"IMAP_UNAVAILABLE"},503);}}
export async function POST(req:Request){try{const p=await preset();if(!p)return json({error:"LOGIN_REQUIRED"},401);if(!sameOrigin(req))return json({error:"ORIGIN"},403);if(!p.email)return json({error:"IMAP_NOT_AVAILABLE"},403);if(Number(req.headers.get("content-length")||0)>4096)return json({error:"LIMIT"},413);const raw=await req.text();if(raw.length>4096)return json({error:"LIMIT"},413);const b=JSON.parse(raw);if(b.confirmed!==true||!validSkymailPassword(b.password))return json({error:"INVALID_CREDENTIAL"},400);await readSkymail(p.email,b.password,true);const id=await connectSkymail(p.s.uid,p.email,b.password);return json({ok:true,id},201);}catch(e){const code=e instanceof Error?e.message:"";return json({error:code==="IMAP_AUTH_FAILED"?code:"IMAP_UNAVAILABLE"},503);}}
