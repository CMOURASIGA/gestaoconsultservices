import {createHash,randomBytes,createCipheriv,createDecipheriv} from "node:crypto";
import {cookies} from "next/headers";
import {originAllowed} from "../session-state.mjs";

export const random=()=>randomBytes(32).toString("base64url");
export const hash=(v:string)=>createHash("sha256").update(v).digest("base64url");
export function origin(){const v=process.env.NEXUS_ORIGIN;if(!v)throw Error("ORIGIN_NOT_CONFIGURED");const u=new URL(v);if(u.protocol!=="https:"&&!(u.protocol==="http:"&&u.hostname==="localhost"))throw Error("INVALID_ORIGIN");return u.origin;}
function key(){const k=Buffer.from(process.env.NEXUS_TOKEN_KEY||"","base64");if(k.length!==32)throw Error("TOKEN_KEY_NOT_CONFIGURED");return k;}
export function seal(value:unknown){const iv=randomBytes(12),c=createCipheriv("aes-256-gcm",key(),iv);const encrypted=Buffer.concat([c.update(JSON.stringify(value),"utf8"),c.final()]);return [iv,c.getAuthTag(),encrypted].map(x=>x.toString("base64url")).join(".");}
export function unseal<T>(v:string):T{const [iv,tag,data]=v.split(".").map(x=>Buffer.from(x,"base64url"));const d=createDecipheriv("aes-256-gcm",key(),iv);d.setAuthTag(tag);return JSON.parse(Buffer.concat([d.update(data),d.final()]).toString("utf8")) as T;}
export function cookieOptions(maxAge:number){return {httpOnly:true,secure:origin().startsWith("https:"),sameSite:"lax" as const,path:"/",maxAge};}
export async function userId(){return (await (await import("./session")).session())?.uid??null;}
export function sameOrigin(req:Request){return originAllowed(req.headers.get("origin"),origin());}
