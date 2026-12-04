import {NextResponse} from "next/server";
import {pilotEnabled} from "../../../../lib/server/session";
import {origin} from "../../../../lib/server/security";
export const dynamic="force-dynamic";
export function GET(){const requested=process.env.NEXUS_LIVE_ENABLED==="true",ready=pilotEnabled();let canonicalOrigin:null|string=null;try{if(requested)canonicalOrigin=origin();}catch{}return NextResponse.json({configured:ready&&!!canonicalOrigin,google:ready&&!!canonicalOrigin,microsoft:ready&&Boolean(process.env.MICROSOFT_CLIENT_ID&&process.env.MICROSOFT_CLIENT_SECRET),externalWrites:ready&&process.env.NEXUS_EXTERNAL_WRITES==="true",mailSendEnabled:ready&&process.env.NEXUS_EXTERNAL_WRITES==="true"&&process.env.NEXUS_MAIL_SEND_ENABLED==="true",storage:"google-sheets",mode:requested?(ready&&canonicalOrigin?"pilot":"unavailable"):"demo",canonicalOrigin},{headers:{"Cache-Control":"no-store"}});}
