import {randomUUID} from "node:crypto";
import {requireSession} from "./session";
import {seal,unseal} from "./security";
import {createPrivate,listFiles,readPrivate,removePrivate} from "./google-storage";
import {historyName,isHistoryName,normalizeTurn,prefix,type Turn} from "../atlas-history.mjs";
async function filesFor(uid:string){const s=await requireSession(uid),token=s.token.access_token,files=(await listFiles(token,"appDataFolder","trashed = false and name contains '"+prefix+"'")).filter(f=>isHistoryName(f.name));return {token,files};}
export async function saveTurn(uid:string,turn:unknown){const {token,files}=await filesFor(uid);if(files.length>=200)throw Error("HISTORY_LIMIT");const data=normalizeTurn(turn),id=randomUUID();const file=await createPrivate(token,historyName(Date.now(),id),seal({uid,id,data}));return {id:file,...data};}
export async function loadTurns(uid:string){const {token,files}=await filesFor(uid);const recent=files.sort((a,b)=>b.name.localeCompare(a.name)).slice(0,30);const turns=await Promise.all(recent.map(async f=>{const v=unseal<{uid:string;id:string;data:Turn}>(await readPrivate(token,f.id));if(v.uid!==uid||!f.name.endsWith(v.id))throw Error("HISTORY_OWNER");return {id:f.id,...v.data};}));return {items:turns.reverse(),partial:files.length>30,count:files.length};}
export async function deleteTurn(uid:string,id:string){const {token,files}=await filesFor(uid),f=files.find(x=>x.id===id);if(!f)return false;const v=unseal<{uid:string;id:string;data:Turn}>(await readPrivate(token,f.id));if(v.uid!==uid||!f.name.endsWith(v.id))throw Error("HISTORY_OWNER");await removePrivate(token,id);return true;}
