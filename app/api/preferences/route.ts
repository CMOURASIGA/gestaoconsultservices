import {NextResponse} from "next/server";
import {userId,sameOrigin} from "../../../lib/server/security";
import {store} from "../../../lib/server/store";
import {preferences,defaults} from "../../../lib/records.mjs";
const json=(v:unknown,status=200)=>NextResponse.json(v,{status,headers:{"Cache-Control":"no-store"}});
export async function GET(){try{const uid=await userId();if(!uid)return json({error:"LOGIN_REQUIRED"},401);const db=await store(uid),r=await db.get("Configuracoes","preferences");return json({...(r?preferences(r.data):defaults),version:r?.version??0});}catch{return json({error:"PREFERENCES_UNAVAILABLE"},503);}}
export async function PUT(req:Request){try{const uid=await userId();if(!uid)return json({error:"LOGIN_REQUIRED"},401);if(!sameOrigin(req))return json({error:"ORIGIN"},403);const b=await req.json();let data;try{data=preferences(b);}catch{return json({error:"INVALID_PREFERENCES"},400);}const db=await store(uid),old=await db.get("Configuracoes","preferences");if(b.version!==(old?.version??0))return json({error:"CONFLICT"},409);const [res]=await db.apply("Configuracoes",[{id:"preferences",action:old?"patch":"create",base:old?.version??0,data}]);return res.status==="applied"?json({...data,version:res.state?.version}):json({error:"CONFLICT"},409);}catch{return json({error:"WRITE_FAILED"},503);}}
