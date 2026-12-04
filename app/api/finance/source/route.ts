import {NextResponse} from "next/server";
import {sameOrigin,unseal} from "../../../../lib/server/security";
import {session} from "../../../../lib/server/session";
import {listConnections} from "../../../../lib/server/connections";
import {stableId} from "../../../../lib/server/store";
import {eligibleAccount,validPickerGrant} from "../../../../lib/picker-account.mjs";
import {google} from "../../../../lib/server/google-storage";
import {sheetId,sourceRange} from "../../../../lib/sheets-source.mjs";
const json=(v:unknown,status=200)=>NextResponse.json(v,{status,headers:{"Cache-Control":"no-store"}});
export async function POST(req:Request){try{const s=await session();if(!s)return json({error:"LOGIN_REQUIRED"},401);if(!sameOrigin(req))return json({error:"ORIGIN"},403);const raw=await req.text();if(raw.length>20000)return json({error:"LIMIT"},413);const b=JSON.parse(raw),id=sheetId(b.source);if(!id||id===s.sheet)return json({error:"INVALID_SOURCE"},400);
let token=s.token.access_token;
if(b.grant!==undefined){try{if(typeof b.grant!=="string"||b.grant.length>16000)throw Error();const g=unseal<{kind:string;uid:string;sid:string;account:string;token:string;expires:number}>(b.grant);if(!validPickerGrant(g,s)||!eligibleAccount(stableId("google:"+s.subject),await listConnections(s.uid),g.account))throw Error();token=g.token;}catch{return json({error:"PICKER_GRANT_EXPIRED"},403);}}
const url="https://sheets.googleapis.com/v4/spreadsheets/"+encodeURIComponent(id);
const meta=await (await google(token,url+"?fields=spreadsheetId,properties(title,locale),sheets(properties(sheetId,title,sheetType,gridProperties(rowCount,columnCount)) )".replaceAll(" ",""))).json();
if(meta.spreadsheetId!==id)return json({error:"INVALID_SOURCE"},400);
const tabs=(meta.sheets??[]).map((x:any)=>x.properties).filter((x:any)=>x.sheetType==="GRID"&&x.gridProperties&&typeof x.title==="string");
if(b.tab===undefined)return json({title:meta.properties?.title??"Planilha",locale:meta.properties?.locale??"",tabs:tabs.slice(0,100).map((x:any)=>({id:x.sheetId,title:x.title})),partial:tabs.length>100});
if(!Number.isInteger(b.tab))return json({error:"INVALID_TAB"},400);
const t=tabs.slice(0,100).find((x:any)=>x.sheetId===b.tab);if(!t)return json({error:"INVALID_TAB"},400);
const range=sourceRange(t.title,t.gridProperties.rowCount,t.gridProperties.columnCount);
const d=await (await google(token,url+"/values/"+encodeURIComponent(range)+"?valueRenderOption=UNFORMATTED_VALUE&dateTimeRenderOption=SERIAL_NUMBER")).json();
const rows=d.values??[];if(!Array.isArray(rows)||rows.length>1001||JSON.stringify(rows).length>1048576)return json({error:"SOURCE_TOO_LARGE"},413);
return json({sheet:t.title,data:rows,limitedColumns:t.gridProperties.columnCount>52,locale:meta.properties?.locale??""});}catch{return json({error:"SOURCE_UNAVAILABLE_OR_NOT_AUTHORIZED"},403);}}
