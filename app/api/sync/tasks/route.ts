import {NextResponse} from "next/server";
import {randomUUID} from "node:crypto";
import {userDatabase} from "../../../../lib/server/db";
import {userId,sameOrigin} from "../../../../lib/server/security";
import {readProvider} from "../../../../lib/server/provider-read";
import {syncCandidate} from "../../../../lib/alerts.mjs";
export const maxDuration=60;
const json=(v:unknown,status=200)=>NextResponse.json(v,{status,headers:{"Cache-Control":"no-store"}});
export async function POST(req:Request){try{const uid=await userId();if(!uid)return json({error:"LOGIN_REQUIRED"},401);if(!sameOrigin(req))return json({error:"ORIGIN"},403);const body=await req.json();if(typeof body.connection!=="string")return json({error:"INVALID_CONNECTION"},400);
const db=userDatabase(uid),c=await db.query("select id from nexus_connections where id=$1 and user_id=$2 and disconnected_at is null and enabled->>'tasks'='true'",[body.connection,uid]);if(!c.rowCount)return json({error:"NOT_FOUND"},404);
const read=await readProvider(uid,body.connection,"tasks");const rows=(read.items??[]).map(syncCandidate).filter((x:ReturnType<typeof syncCandidate>)=>x!==null).slice(0,500) as NonNullable<ReturnType<typeof syncCandidate>>[];
const tx=await db.connect();try{await tx.query("begin");const lock=await tx.query("select id from nexus_connections where id=$1 and user_id=$2 and disconnected_at is null and enabled->>'tasks'='true' for update",[body.connection,uid]);if(!lock.rowCount){await tx.query("rollback");return json({error:"CONNECTION_CHANGED"},409);}
let inserted=0;for(const row of rows){const q=await tx.query("insert into nexus_tasks(id,user_id,connection_id,title,due,external_ref) select $1,$2,$3,$4,$5,$6 where not exists(select 1 from nexus_task_exclusions where user_id=$2 and connection_id=$3 and external_ref=$6) on conflict(user_id,connection_id,external_ref) do nothing",[randomUUID(),uid,body.connection,row.title,row.due,row.ref]);inserted+=q.rowCount??0;}
await tx.query("update nexus_connections set last_sync_at=now() where id=$1 and user_id=$2",[body.connection,uid]);await tx.query("insert into nexus_audit(user_id,action,object_id) values($1,'sync_tasks',$2)",[uid,body.connection]);await tx.query("commit");return json({inserted,seen:rows.length,partial:Boolean(read.partial),mode:"import_only"});}catch{await tx.query("rollback");throw Error("SYNC_FAILED");}finally{tx.release();}
}catch{return json({error:"SYNC_FAILED"},503);}}
