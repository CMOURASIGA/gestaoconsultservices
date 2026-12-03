import {NextResponse} from "next/server";
import {cookies} from "next/headers";
import {database} from "../../../../lib/server/db";
import {hash,sameOrigin,origin} from "../../../../lib/server/security";
export async function POST(req:Request){try{if(!sameOrigin(req))return NextResponse.json({error:"ORIGIN"},{status:403});const jar=await cookies(),token=jar.get("nexus_session")?.value;if(token)await database().query("delete from nexus_sessions where token_hash=$1",[hash(token)]);jar.delete("nexus_session");return NextResponse.redirect(origin()+"/",303);}catch{return NextResponse.json({error:"LOGOUT_FAILED"},{status:503});}}
