import {NextResponse} from "next/server";
import {sameOrigin,origin} from "../../../../lib/server/security";
import {closeSession} from "../../../../lib/server/session";
export async function POST(req:Request){try{if(!sameOrigin(req))return NextResponse.json({error:"ORIGIN"},{status:403});await closeSession();return NextResponse.redirect(origin()+"/",303);}catch{return NextResponse.json({error:"LOGOUT_FAILED"},{status:503});}}
