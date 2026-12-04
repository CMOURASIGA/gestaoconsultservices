import {alerts} from "./alerts.mjs";
import {dayKey,sortMessages} from "./workspace-view.mjs";
import {classifyMail} from "./mail-workflow.mjs";
const datePattern=/^\d{4}-\d{2}-\d{2}$/;
const key=i=>JSON.stringify([i.connection.id,i.id]);
const daysFrom=(today,n)=>{const d=new Date(today+"T12:00:00Z");d.setUTCDate(d.getUTCDate()+n);return d.toISOString().slice(0,10);};
function interval(i){if(!i.when||!i.end||datePattern.test(i.when)||datePattern.test(i.end)||!/(?:Z|[+-]\d\d:\d\d)$/.test(i.when)||!/(?:Z|[+-]\d\d:\d\d)$/.test(i.end))return null;const a=Date.parse(i.when),b=Date.parse(i.end);return Number.isFinite(a)&&Number.isFinite(b)&&b>a?[a,b]:null;}
export function executiveOverview({tasks,bills,items,selection,today,days=7}){const scopedTasks=tasks.filter(t=>selection==="all"||t.connection_id===selection),open=scopedTasks.filter(t=>t.stage!==4),scopedItems=[...new Map(items.filter(i=>selection==="all"||i.connection.id===selection).map(i=>[JSON.stringify([i.resource,key(i)]),i])).values()];const globalBills=bills.filter(b=>!b.paid_at),taskAlerts=alerts(scopedTasks,[],today,{showTasks:true,showBills:false,days}),billAlerts=alerts([],globalBills,today,{showTasks:false,showBills:true,days});
const ordered=[...open].sort((a,b)=>String(a.due||"9999").localeCompare(String(b.due||"9999"))||a.id.localeCompare(b.id));
const high=ordered.filter(t=>t.priority==="high"),waiting=ordered.filter(t=>t.stage===3),undated=high.filter(t=>!t.due);
const cutoff=daysFrom(today,days),events=scopedItems.filter(i=>i.resource==="calendar"&&i.when),eventDay=i=>dayKey(i.when),touchesToday=i=>{const start=eventDay(i),end=i.end?dayKey(i.end):start;return start===today||start<today&&!!end&&(datePattern.test(i.end||"")?end>today:end>=today);};
const agenda=events.filter(touchesToday).sort((a,b)=>String(a.when).localeCompare(String(b.when))),upcoming=events.filter(i=>eventDay(i)>today&&eventDay(i)<=cutoff).sort((a,b)=>String(a.when).localeCompare(String(b.when)));
const conflicts=[];const timed=agenda.map(i=>({i,t:interval(i)})).filter(x=>x.t).sort((a,b)=>a.t[0]-b.t[0]);for(let i=0;i<timed.length;i++){for(let j=i+1;j<timed.length&&timed[j].t[0]<timed[i].t[1];j++){if(conflicts.length<20)conflicts.push({first:timed[i].i,second:timed[j].i});}}
const recent=sortMessages(scopedItems.filter(i=>i.resource==="mail")),unread=recent.filter(i=>i.unread===true),followups=recent.filter(i=>open.some(t=>t.connection_id===i.connection.id&&t.external_ref==="mail:"+i.id)),suggestions=unread.filter(i=>!followups.some(f=>key(f)===key(i))&&["finance","approval","project","support"].includes(classifyMail(i.title)));
return {open,taskAlerts,billAlerts,globalBills:globalBills.slice().sort((a,b)=>String(a.due||"9999").localeCompare(String(b.due||"9999"))),high,waiting,undated,agenda,upcoming,conflicts,recent,unread,followups,suggestions};}
