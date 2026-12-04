import {NextResponse} from "next/server";
import {userId,sameOrigin} from "../../../../lib/server/security";
import {store,stableId} from "../../../../lib/server/store";
import {readProvider} from "../../../../lib/server/provider-read";
import {syncCandidate} from "../../../../lib/alerts.mjs";
export const maxDuration=60;
const json=(v:unknown,status=200)=>NextResponse.json(v,{status,headers:{"Cache-Control":"no-store"}});
export async function POST(req:Request){try{const uid=await userId();if(!uid)return json({error:"LOGIN_REQUIRED"},401);if(!sameOrigin(req))return json({error:"ORIGIN"},403);const b=await req.json();if(typeof b.connection!=="string")return json({error:"INVALID_CONNECTION"},400);const read=await readProvider(uid,b.connection,"tasks"),db=await store(uid);const rows=(read.items??[]).map(syncCandidate).filter((x:ReturnType<typeof syncCandidate>)=>x!==null).slice(0,500) as NonNullable<ReturnType<typeof syncCandidate>>[];const unique=new Map(rows.map(row=>[stableId(b.connection+":"+row.ref),row]));const changes=[...unique].map(([id,row])=>({id,action:"create" as const,base:0,data:{title:row.title,due:row.due,stage:0,priority:"normal",description:"",connection_id:b.connection,external_ref:row.ref,updated_at:new Date().toISOString()}}));const results=await db.apply("Atividades",changes);if(results.some(x=>x.status==="unknown"))return json({error:"CHECK_BEFORE_RETRY"},502);return json({inserted:results.filter(x=>x.status==="applied").length,seen:rows.length,partial:Boolean(read.partial),mode:"import_only"});}catch{return json({error:"SYNC_FAILED"},503);}}
