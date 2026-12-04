import {randomUUID,createHash} from "node:crypto";
import {requireSession} from "./session";
import {readRows,appendRows,type Tab} from "./google-storage";
import {fold,event,visible} from "../journal.mjs";
export const stableId=(value:string)=>createHash("sha256").update(value).digest("hex");
export async function store(uid?:string){const s=await requireSession(uid),token=s.token.access_token;
async function rows(tab:Tab){return readRows(token,s.sheet,tab);}
return {session:s,async list(tab:Tab){return visible(await rows(tab));},async allIds(tab:Tab){return new Set(fold(await rows(tab)).states.keys());},async get(tab:Tab,id:string){return fold(await rows(tab)).states.get(id);},async apply(tab:Tab,changes:{id:string;action:"create"|"patch"|"archive";base:number;data:Record<string,unknown>;op?:string}[]){const ops=changes.map(c=>({ ...c,op:c.op||randomUUID()}));await appendRows(token,s.sheet,tab,ops.map(c=>event(c.op,c.id,c.action,c.base,c.data)));const f=fold(await rows(tab));return ops.map(c=>({id:c.id,status:f.operations.get(c.op)||"unknown",state:f.states.get(c.id)}));}};
}
