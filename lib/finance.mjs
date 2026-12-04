// Shared deterministic CSV parser. No spreadsheet formulas are executed.
export function csvRows(input){
 const rows=[];let row=[],cell="",quoted=false,closed=false;
 const push=()=>{row.push(cell);cell="";closed=false;};
 const line=()=>{push();if(row.some(v=>v.trim()))rows.push(row);row=[];};
 for(let i=0;i<input.length;i++){let c=input[i];if(quoted){if(c==='"'){if(input[i+1]==='"'){cell+='"';i++;}else{quoted=false;closed=true;}}else cell+=c;continue;}
 if(c===";"){push();continue;}if(c==="\n"||c==="\r"){if(c==="\r"&&input[i+1]==="\n")i++;line();continue;}if(closed)throw Error("Conteúdo após aspas de fechamento.");if(c==='"'){if(cell)throw Error("Aspas inválidas.");quoted=true;}else cell+=c;}
 if(quoted)throw Error("Aspas não fechadas.");line();return rows;
}
export function validDate(value){const s=String(value).trim(),m=/^(\d{2})\/(\d{2})\/(\d{4})$/.exec(s),d=m?m[3]+"-"+m[2]+"-"+m[1]:s;if(!/^\d{4}-\d{2}-\d{2}$/.test(d)||d.slice(0,4)==="0000")return null;const t=new Date(d+"T00:00:00Z");return Number.isFinite(t.valueOf())&&t.toISOString().slice(0,10)===d?d:null;}
export function cents(value){const s=String(value).trim().replace(/^R\$\s*/,"").replace(/\s/g,"");if(!/^(?:\d+|\d{1,3}(?:\.\d{3})+)(?:,\d{1,2})?$/.test(s))return null;const [whole,frac=""]=s.replace(/\./g,"").split(",");const n=Number(whole)*100+Number(frac.padEnd(2,"0"));return Number.isSafeInteger(n)&&n<=100000000000?n:null;}
const norm=v=>v.trim().normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
export function parseFinanceCsv(raw){
 if(typeof raw!=="string"||raw.length>1048576)throw Error("CSV excede o limite.");
 const [header,...rows]=csvRows(raw.replace(/^\uFEFF/,""));if(!header)throw Error("CSV vazio.");
 const cols=header.map(norm),di=cols.indexOf("descricao"),vi=cols.indexOf("valor"),ti=cols.indexOf("vencimento"),si=cols.indexOf("id");if([di,vi,ti].some(i=>i<0)||new Set(cols).size!==cols.length)throw Error("Cabeçalho obrigatório: descricao;valor;vencimento. ID opcional.");
 if(rows.length>1000)throw Error("Limite de 1000 registros.");
 const items=[],errors=[],seen=new Set();
 rows.forEach((row,i)=>{const description=(row[di]||"").trim(),due=validDate(row[ti]||""),amount=cents(row[vi]||""),sourceId=si>=0?(row[si]||"").trim():"";if(row.length!==header.length||!description||description.length>150||!due||amount===null||(si>=0&&(!sourceId||sourceId.length>120))){errors.push({line:i+2,reason:"Campos inválidos."});return;}
 const sourceKey=sourceId?JSON.stringify(["id",sourceId]):JSON.stringify(["fields",norm(description),due,amount]);if(seen.has(sourceKey)){errors.push({line:i+2,reason:"Identificador duplicado no arquivo."});return;}seen.add(sourceKey);items.push({description,due,amount,sourceKey});});return {items,errors};
}
export function dueStatus(due,paid,today){if(paid)return "paid";if(due<today)return "late";const diff=(Date.parse(due+"T00:00:00Z")-Date.parse(today+"T00:00:00Z"))/86400000;return diff<=7?"soon":"open";}
