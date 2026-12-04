import {NextResponse} from "next/server";
import {userId,sameOrigin} from "../../../lib/server/security";
// Deliberately fail closed: Sheets append logs do not provide an atomic reservation
// across concurrent serverless invocations. Re-enable only after a durable one-shot claim.
export async function POST(req:Request){try{if(!await userId())return NextResponse.json({error:"LOGIN_REQUIRED"},{status:401});if(!sameOrigin(req))return NextResponse.json({error:"ORIGIN"},{status:403});return NextResponse.json({error:"WRITES_DISABLED_PENDING_ATOMIC_CONFIRMATION"},{status:503});}catch{return NextResponse.json({error:"ACTION_NOT_AVAILABLE"},{status:503});}}
