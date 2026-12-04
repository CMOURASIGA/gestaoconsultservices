// Append-only, optimistic per-record version. No whole-sheet read/overwrite.
export function fold(rows){
 const states=new Map(),operations=new Map();
 for(const row of rows){const [op,id,action,base,when,raw]=row;if(typeof op!=="string"||typeof id!=="string"||typeof raw!=="string"||!Number.isInteger(base)||typeof when!=="string"||!["create","patch","archive"].includes(action))throw Error("INVALID_JOURNAL_ROW");if(operations.has(op))continue;let data;try{data=JSON.parse(raw)}catch{throw Error("INVALID_JOURNAL_JSON");}if(!data||typeof data!=="object"||Array.isArray(data))throw Error("INVALID_JOURNAL_DATA");const current=states.get(id);if(action==="create"&&base===0&&!current){states.set(id,{id,version:1,archived:false,data});operations.set(op,"applied");}else if(action!=="create"&&current&&!current.archived&&current.version===base){states.set(id,{id,version:current.version+1,archived:action==="archive",data:action==="patch"?{...current.data,...data}:current.data});operations.set(op,"applied");}else operations.set(op,"conflict");
 }
 return {states,operations};
}
export function event(op,id,action,base,data,when=new Date().toISOString()){return [op,id,action,base,when,JSON.stringify(data)];}
export function visible(rows){return [...fold(rows).states.values()].filter(r=>!r.archived).map(r=>({...r.data,id:r.id,version:r.version}));}
