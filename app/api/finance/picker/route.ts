import {NextResponse} from "next/server";
import {session} from "../../../../lib/server/session";
const headers={"Cache-Control":"no-store"};
export async function GET(){try{const s=await session();if(!s)return NextResponse.json({error:"LOGIN_REQUIRED"},{status:401,headers});const clientId=process.env.GOOGLE_CLIENT_ID,developerKey=process.env.GOOGLE_PICKER_API_KEY,appId=process.env.GOOGLE_CLOUD_PROJECT_NUMBER;if(!clientId||!developerKey||!appId||!/^\d+$/.test(appId))return NextResponse.json({available:false},{headers});return NextResponse.json({available:true,clientId,developerKey,appId,subject:s.subject},{headers});}catch{return NextResponse.json({error:"PICKER_UNAVAILABLE"},{status:503,headers});}}
