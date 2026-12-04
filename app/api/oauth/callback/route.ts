import {NextResponse} from "next/server";
import {cookies} from "next/headers";
import {exchange,profile,type Provider,type Modules} from "../../../../lib/server/oauth";
import {unseal,origin,userId} from "../../../../lib/server/security";
import {openSession,pilotEnabled} from "../../../../lib/server/session";
import {connect} from "../../../../lib/server/connections";
type Flow={provider:Provider;login:boolean;uid:string|null;m:Modules;state:string;verifier:string;expires:number};
export async function GET(req:Request){const jar=await cookies();try{if(!pilotEnabled())throw Error("PILOT_DISABLED");const value=jar.get("nexus_oauth")?.value;jar.delete("nexus_oauth");if(!value)throw Error("STATE");const f=unseal<Flow>(value),q=new URL(req.url).searchParams,code=q.get("code");if(!code||q.get("state")!==f.state||f.expires<Date.now()||(!f.login&&(!f.uid||await userId()!==f.uid)))throw Error("STATE");const token=await exchange(f.provider,code,f.verifier),person=await profile(f.provider,token.access_token);if(f.login){if(f.provider!=="google")throw Error("PROVIDER");await openSession(person.subject,token,person.email);}else await connect(f.uid!,f.provider,person,f.m,token);return NextResponse.redirect(origin()+"/?oauth=success");}catch{console.warn("NEXUS_OAUTH_CALLBACK_FAILED");try{return NextResponse.redirect(origin()+"/?oauth=error");}catch{return NextResponse.json({error:"INTEGRATION_NOT_READY"},{status:503});}}}
