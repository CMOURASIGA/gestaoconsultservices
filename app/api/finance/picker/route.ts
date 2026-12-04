import {NextResponse} from "next/server";
import {session} from "../../../../lib/server/session";
import {sameOrigin} from "../../../../lib/server/security";
import {google} from "../../../../lib/server/google-storage";
import {sameDriveAccount} from "../../../../lib/picker-account.mjs";
const headers={"Cache-Control":"no-store"};
const json=(body:unknown,status=200)=>NextResponse.json(body,{status,headers});
const about="https://www.googleapis.com/drive/v3/about?fields=user(me,permissionId,emailAddress)";
async function driveUser(token:string){const r=await google(token,about);return (await r.json()).user;}
export async function GET(){try{const s=await session();if(!s)return json({error:"LOGIN_REQUIRED"},401);const clientId=process.env.GOOGLE_CLIENT_ID,developerKey=process.env.GOOGLE_PICKER_API_KEY,appId=process.env.GOOGLE_CLOUD_PROJECT_NUMBER;if(!clientId||!developerKey||!appId||!/^\d+$/.test(appId))return json({available:false});const user=await driveUser(s.token.access_token);if(!user?.me||typeof user.permissionId!=="string")return json({error:"PICKER_IDENTITY_UNAVAILABLE"},503);return json({available:true,clientId,developerKey,appId,email:user.emailAddress||""});}catch{return json({error:"PICKER_UNAVAILABLE"},503);}}
export async function POST(req:Request){try{const s=await session();if(!s)return json({error:"LOGIN_REQUIRED"},401);if(!sameOrigin(req))return json({error:"ORIGIN"},403);const raw=await req.text();if(raw.length>8192)return json({error:"LIMIT"},413);const b=JSON.parse(raw);if(typeof b.token!=="string"||!b.token||b.token.length>4096||/[\r\n]/.test(b.token))return json({error:"INVALID_TOKEN"},400);const [primary,selected]=await Promise.all([driveUser(s.token.access_token),driveUser(b.token)]);if(!sameDriveAccount(primary,selected))return json({error:"ACCOUNT_MISMATCH"},409);return json({ok:true});}catch{return json({error:"PICKER_IDENTITY_UNAVAILABLE"},503);}}
