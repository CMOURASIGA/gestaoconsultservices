import {NextResponse} from "next/server";
import {session} from "../../../../lib/server/session";
import {sameOrigin} from "../../../../lib/server/security";
import {store} from "../../../../lib/server/store";
import {receivablePrefix} from "../../../../lib/finance-ledger.mjs";
import {settlementPatch} from "../../../../lib/finance-settlements.mjs";
import {dayKey} from "../../../../lib/workspace-view.mjs";
const json=(v:unknown,status=200)=>NextResponse.json(v,{status,headers:{"Cache-Control":"private, no-store"}});
export async function POST(req:Request){try{const s=await session();if(!s)return json({error:"LOGIN_REQUIRED"},401);if(!sameOrigin(req))return json({error:"ORIGIN"},403);const raw=await req.text();if(raw.length>4096)return json({error:"LIMIT"},413);const b=JSON.parse(raw);if(b.confirmed!==true||typeof b.id!=="string"||!Number.isInteger(b.version)||b.version<1||!["income","expense"].includes(b.direction))return json({error:"INVALID_ACTION"},400);if(b.direction==="income"&&!b.id.startsWith(receivablePrefix)||b.direction==="expense"&&!/^[a-f0-9-]{36,64}$/i.test(b.id))return json({error:"INVALID_ID"},400);const db=await store(s.uid),tab=b.direction==="income"?"Configuracoes":"Financeiro",old=await db.get(tab,b.id);if(!old||old.archived)return json({error:"NOT_FOUND"},404);if(old.version!==b.version)return json({error:"CONFLICT"},409);const data=settlementPatch(old.data,b.direction,b.action,b,dayKey());const [res]=await db.apply(tab,[{id:b.id,action:"patch",base:b.version,data}]);return res.status==="applied"?json({ok:true}):json({error:"CONFLICT"},409);}catch{return json({error:"SETTLEMENT_INVALID_OR_UNAVAILABLE"},422);}}
