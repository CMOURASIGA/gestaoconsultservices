import {NextResponse} from "next/server";
import {userId,sameOrigin} from "../../../../lib/server/security";
import {loadTurns,deleteTurn} from "../../../../lib/server/atlas-history";
const json=(v:unknown,status=200)=>NextResponse.json(v,{status,headers:{"Cache-Control":"no-store"}});
export async function GET(){try{const uid=await userId();if(!uid)return json({error:"LOGIN_REQUIRED"},401);return json(await loadTurns(uid));}catch{return json({error:"HISTORY_UNAVAILABLE"},503);}}
export async function DELETE(req:Request){try{const uid=await userId();if(!uid)return json({error:"LOGIN_REQUIRED"},401);if(!sameOrigin(req))return json({error:"ORIGIN"},403);const raw=await req.text();if(raw.length>2000)return json({error:"LIMIT"},413);const b=JSON.parse(raw);if(b.confirmed!==true||typeof b.id!=="string"||b.id.length>200)return json({error:"CONFIRM_REQUIRED"},400);return await deleteTurn(uid,b.id)?json({ok:true}):json({error:"NOT_FOUND"},404);}catch{return json({error:"DELETE_FAILED"},503);}}
