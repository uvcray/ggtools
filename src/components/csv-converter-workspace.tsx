"use client";
import {useState} from "react";
import {Copy,Download,ArrowLeftRight} from "lucide-react";
import {csvToJson,jsonToCsv} from "@/lib/csv";
type Props={slug:string;locale:"en"|"tr"|"ru"};
const labels={en:{input:"Input",output:"Converted data",placeholder:"Paste CSV or a JSON array of objects…",convert:"Convert",copy:"Copy",download:"Download",clear:"Clear",empty:"Enter data to convert.",csvHint:"The first CSV row is used as the column header.",jsonHint:"Provide a JSON array containing objects.",success:"Conversion completed.",error:"Could not parse this data. Check the format and try again.",local:"Your data is converted locally in this browser."},tr:{input:"Girdi",output:"Dönüştürülmüş veri",placeholder:"CSV veya nesne dizisi içeren JSON yapıştır…",convert:"Dönüştür",copy:"Kopyala",download:"İndir",clear:"Temizle",empty:"Dönüştürmek için veri gir.",csvHint:"CSV dosyasının ilk satırı sütun başlığı olarak kullanılır.",jsonHint:"Nesneler içeren bir JSON dizisi gir.",success:"Dönüşüm tamamlandı.",error:"Veri çözümlenemedi. Biçimi kontrol edip tekrar dene.",local:"Verilerin bu tarayıcıda yerel olarak dönüştürülür."},ru:{input:"Входные данные",output:"Преобразованные данные",placeholder:"Вставьте CSV или массив объектов JSON…",convert:"Преобразовать",copy:"Копировать",download:"Скачать",clear:"Очистить",empty:"Введите данные для преобразования.",csvHint:"Первая строка CSV используется как заголовок столбцов.",jsonHint:"Укажите массив JSON, содержащий объекты.",success:"Преобразование завершено.",error:"Не удалось разобрать данные. Проверьте формат и повторите попытку.",local:"Данные преобразуются локально в этом браузере."}};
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
        setOutput(JSON.stringify(csvToJson(input),null,2));
      }else{
        setOutput(jsonToCsv(input,outputDelimiter));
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
