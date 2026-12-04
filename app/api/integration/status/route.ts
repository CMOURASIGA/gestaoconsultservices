import {NextResponse} from "next/server";
import {pilotEnabled} from "../../../../lib/server/session";
export const dynamic="force-dynamic";
export function GET(){const ready=pilotEnabled();return NextResponse.json({configured:ready,google:ready,microsoft:ready&&Boolean(process.env.MICROSOFT_CLIENT_ID&&process.env.MICROSOFT_CLIENT_SECRET),externalWrites:ready&&process.env.NEXUS_EXTERNAL_WRITES==="true",storage:"google-sheets",mode:ready?"pilot":"demo"},{headers:{"Cache-Control":"no-store"}});}
