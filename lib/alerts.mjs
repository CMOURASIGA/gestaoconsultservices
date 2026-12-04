export function alerts(tasks,bills,today,prefs={showTasks:true,showBills:true,days:7}){
 const result=[];const delta=d=>(Date.parse(String(d).slice(0,10)+"T00:00:00Z")-Date.parse(today+"T00:00:00Z"))/86400000;
 for(const t of (prefs.showTasks?tasks:[])){if(t.stage===4||!t.due)continue;const d=delta(t.due);if(!Number.isFinite(d)||d>prefs.days)continue;result.push({id:"task:"+t.id,title:t.title,kind:"Atividade",due:String(t.due).slice(0,10),days:d});}
 for(const b of (prefs.showBills?bills:[])){if(b.paid_at||!b.due)continue;const d=delta(b.due);if(!Number.isFinite(d)||d>prefs.days)continue;result.push({id:"bill:"+b.id,title:b.description,kind:"Financeiro",due:String(b.due).slice(0,10),days:d});}
 return result.sort((a,b)=>a.days-b.days||a.id.localeCompare(b.id));
}
export function syncCandidate(item){const title=typeof item.title==="string"?item.title.trim().slice(0,150):"",ref=typeof item.id==="string"?"tasks:"+item.id:"";const d=String(item.when||"").slice(0,10);const t=new Date(d+"T00:00:00Z");const due=/^\d{4}-\d{2}-\d{2}$/.test(d)&&Number.isFinite(t.valueOf())&&t.toISOString().slice(0,10)===d?d:null;return title&&ref&&ref.length<=500?{title,ref,due}:null;}
