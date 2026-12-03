import {NextResponse} from "next/server";
import {userId} from "../../../../../lib/server/security";
import {readProvider} from "../../../../../lib/server/provider-read";
export async function GET(_:Request,{params}:{params:Promise<{id:string;resource:string}>}){try{const uid=await userId();if(!uid)return NextResponse.json({error:"LOGIN_REQUIRED"},{status:401});const {id,resource}=await params;if(resource!=="mail"&&resource!=="calendar"&&resource!=="tasks")return NextResponse.json({error:"INVALID_RESOURCE"},{status:400});return NextResponse.json(await readProvider(uid,id,resource),{headers:{"Cache-Control":"no-store"}});}catch{return NextResponse.json({error:"RESOURCE_UNAVAILABLE"},{status:503});}}
