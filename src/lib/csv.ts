function detectDelimiter(text:string){
  const firstLine=text.split(/\r?\n/,1)[0]??"";
  const counts={",":0,";":0,"\t":0};
  let quoted=false;
  for(let i=0;i<firstLine.length;i++){
    const ch=firstLine[i];
    if(ch==='"'&&quoted&&firstLine[i+1]==='"'){i++;continue;}
    if(ch==='"'){quoted=!quoted;continue;}
    if(!quoted&&(ch===","||ch===";"||ch==="\t"))counts[ch]++;
  }
  return Object.entries(counts).sort((a,b)=>b[1]-a[1])[0]?.[0]||",";
}

export function parseCsv(text:string){
  const source=text.replace(/^\uFEFF/,"");
  const delimiter=detectDelimiter(source);
  const rows:string[][]=[];
  let row:string[]=[];
  let cell="";
  let quoted=false;
  for(let i=0;i<source.length;i++){
    const ch=source[i];
    if(quoted){
      if(ch==='"'&&source[i+1]==='"'){cell+='"';i++;}
      else if(ch==='"')quoted=false;
      else cell+=ch;
    }else if(ch==='"'&&cell==="")quoted=true;
    else if(ch===delimiter){row.push(cell);cell="";}
    else if(ch==="\n"){row.push(cell);rows.push(row);row=[];cell="";}
    else if(ch!=="\r")cell+=ch;
  }
  if(quoted)throw new Error("Unclosed quoted field");
  row.push(cell);
  rows.push(row);
  return rows.filter(r=>r.some(v=>v!==""));
}

function safeSpreadsheetValue(value:string){
  return /^[\u0000-\u0020\uFEFF]*[=+\-@]/.test(value)?"'"+value:value;
}

export function encodeCsv(rows:string[][],delimiter:string){
  return rows.map(row=>row.map(raw=>{
    const value=safeSpreadsheetValue(raw);
    return value.includes('"')||value.includes(delimiter)||/[\r\n]/.test(value)?'"'+value.replace(/"/g,'""')+'"':value;
  }).join(delimiter)).join("\r\n");
}

export function csvToJson(text:string){
  const rows=parseCsv(text);
  if(rows.length<2)throw new Error("CSV must include a header and at least one data row");
  const headers=rows[0].map((header,index)=>header.trim()||"column_"+(index+1));
  if(new Set(headers).size!==headers.length)throw new Error("Duplicate CSV headers are not supported");
  return rows.slice(1).map(row=>Object.fromEntries(headers.map((header,index)=>[header,row[index]??""])));
}

export function jsonToCsv(input:string,delimiter:string){
  const parsed:unknown=JSON.parse(input);
  if(!Array.isArray(parsed)||parsed.some(item=>!item||typeof item!=="object"||Array.isArray(item)))throw new Error("Expected an array of objects");
  const records=parsed as Record<string,unknown>[];
  const headers=Array.from(new Set(records.flatMap(item=>Object.keys(item))));
  if(!headers.length)throw new Error("No columns to export");
  const rows=[headers,...records.map(item=>headers.map(header=>{
    const value=item[header];
    return value==null?"":typeof value==="object"?JSON.stringify(value):String(value);
  }))];
  return encodeCsv(rows,delimiter);
}
