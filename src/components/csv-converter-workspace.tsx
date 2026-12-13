"use client";
import {useState} from "react";
import {Copy,Download,ArrowLeftRight} from "lucide-react";
type Props={slug:string;locale:"en"|"tr"|"ru"};
const labels={en:{input:"Input",output:"Converted data",placeholder:"Paste CSV or a JSON array of objects…",convert:"Convert",copy:"Copy",download:"Download",clear:"Clear",empty:"Enter data to convert.",csvHint:"The first CSV row is used as the column header.",jsonHint:"Provide a JSON array containing objects.",success:"Conversion completed.",error:"Could not parse this data. Check the format and try again.",local:"Your data is converted locally in this browser."},tr:{input:"Girdi",output:"Dönüştürülmüş veri",placeholder:"CSV veya nesne dizisi içeren JSON yapıştır…",convert:"Dönüştür",copy:"Kopyala",download:"İndir",clear:"Temizle",empty:"Dönüştürmek için veri gir.",csvHint:"CSV dosyasının ilk satırı sütun başlığı olarak kullanılır.",jsonHint:"Nesneler içeren bir JSON dizisi gir.",success:"Dönüşüm tamamlandı.",error:"Veri çözümlenemedi. Biçimi kontrol edip tekrar dene.",local:"Verilerin bu tarayıcıda yerel olarak dönüştürülür."},ru:{input:"Входные данные",output:"Преобразованные данные",placeholder:"Вставьте CSV или массив объектов JSON…",convert:"Преобразовать",copy:"Копировать",download:"Скачать",clear:"Очистить",empty:"Введите данные для преобразования.",csvHint:"Первая строка CSV используется как заголовок столбцов.",jsonHint:"Укажите массив JSON, содержащий объекты.",success:"Преобразование завершено.",error:"Не удалось разобрать данные. Проверьте формат и повторите попытку.",local:"Данные преобразуются локально в этом браузере."}};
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
function parseCsv(text:string){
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
  return /^[\t\r ]*[=+\-@]/.test(value)?"'"+value:value;
}
function encodeCsv(rows:string[][],delimiter:string){
  return rows.map(row=>row.map(raw=>{
    const value=safeSpreadsheetValue(raw);
    return value.includes('"')||value.includes(delimiter)||/[\r\n]/.test(value)?'"'+value.replace(/"/g,'""')+'"':value;
  }).join(delimiter)).join("\r\n");
}
export function CsvConverterWorkspace({slug,locale}:Props){
  const t=labels[locale];
  const [input,setInput]=useState("");
  const [output,setOutput]=useState("");
  const [error,setError]=useState("");
  const [status,setStatus]=useState("");
  const toJson=slug==="csv-to-json";
  const outputDelimiter=locale==="en"?",":";";
  const convert=()=>{
    setError("");setStatus("");setOutput("");
    if(!input.trim()){setError(t.empty);return;}
    try{
      if(toJson){
        const rows=parseCsv(input);
        if(rows.length<2)throw new Error("rows");
        const headers=rows[0].map((h,i)=>h.trim()||"column_"+(i+1));
        if(new Set(headers).size!==headers.length)throw new Error("duplicate headers");
        const result=rows.slice(1).map(row=>Object.fromEntries(headers.map((h,i)=>[h,row[i]??""])));
        setOutput(JSON.stringify(result,null,2));
      }else{
        const parsed=JSON.parse(input);
        if(!Array.isArray(parsed)||parsed.some(x=>!x||typeof x!=="object"||Array.isArray(x)))throw new Error("array");
        const headers=Array.from(new Set(parsed.flatMap((item:Record<string,unknown>)=>Object.keys(item))));
        if(!headers.length)throw new Error("headers");
        const rows=[headers,...parsed.map((item:Record<string,unknown>)=>headers.map(h=>{
          const v=item[h];
          return v==null?"":typeof v==="object"?JSON.stringify(v):String(v);
        }))];
        setOutput(encodeCsv(rows,outputDelimiter));
      }
      setStatus(t.success);
    }catch{setError(t.error);}
  };
  const copy=async()=>navigator.clipboard.writeText(output);
  const download=()=>{
    const content=toJson?output:"\uFEFF"+output;
    const url=URL.createObjectURL(new Blob([content],{type:toJson?"application/json;charset=utf-8":"text/csv;charset=utf-8"}));
    const a=document.createElement("a");a.href=url;a.download=toJson?"converted.json":"converted.csv";a.click();
    setTimeout(()=>URL.revokeObjectURL(url),1000);
  };
  return <div className="workspace-card gen-workspace">
    <div className="workspace-heading"><span className="workspace-label">{t.input}</span><span className="tool-hint">{toJson?t.csvHint:t.jsonHint}</span></div>
    <textarea className="tool-textarea gen-input" value={input} onChange={e=>setInput(e.target.value)} placeholder={t.placeholder} aria-label={t.input} spellCheck={false}/>
    <div className="gen-actions"><button className="primary-button" onClick={convert}><ArrowLeftRight size={15}/>{t.convert}</button><button className="text-button" onClick={()=>{setInput("");setOutput("");setError("");setStatus("");}}>{t.clear}</button></div>
    {output?<div className="gen-output"><div className="workspace-heading"><span className="workspace-label">{t.output}</span><div><button className="text-button" onClick={copy}><Copy size={14}/>{t.copy}</button><button className="text-button" onClick={download}><Download size={14}/>{t.download}</button></div></div><pre className="result-text csv-output">{output}</pre></div>:null}
    {error?<p className="gen-error" role="alert">{error}</p>:null}{status?<p className="gen-status" role="status">{status}</p>:null}
    <p className="calc-local-note">{t.local}</p>
  </div>;
}
