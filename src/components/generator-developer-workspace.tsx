"use client";
import { useState } from "react";
import { Copy, Download } from "lucide-react";

type Props={slug:string;locale:"en"|"tr"|"ru"};
const words={
 en:{input:"Input",output:"Output",copy:"Copy",copied:"Copied",download:"Download",generate:"Generate",clear:"Clear",format:"Pretty print",minify:"Minify",validate:"Validate JSON",valid:"Valid JSON",invalid:"Invalid JSON",encode:"Encode",decode:"Decode",mode:"Operation",length:"Password length",count:"Quantity",uppercase:"Uppercase",lowercase:"Lowercase",numbers:"Numbers",symbols:"Symbols",exclude:"Exclude ambiguous characters",qrSize:"QR size",qrHint:"Enter a URL or text to create a QR code.",placeholder:"Type or paste here…",empty:"Enter some input first.",secure:"Generated with the browser cryptographic random number generator. Passwords are not sent anywhere.",local:"All processing happens locally in your browser.",uuidHint:"UUID v4 identifiers are generated using the browser cryptographic API.",error:"Could not process the input. Check the content and try again.",copiedStatus:"Copied to clipboard.",jsonError:"The JSON input is not valid.",passwordError:"Select at least one character group.",limit:"Maximum output: 100 items."},
 tr:{input:"Girdi",output:"Çıktı",copy:"Kopyala",copied:"Kopyalandı",download:"İndir",generate:"Oluştur",clear:"Temizle",format:"Düzenle",minify:"Sıkıştır",validate:"JSON doğrula",valid:"Geçerli JSON",invalid:"Geçersiz JSON",encode:"Kodla",decode:"Çöz",mode:"İşlem",length:"Şifre uzunluğu",count:"Adet",uppercase:"Büyük harf",lowercase:"Küçük harf",numbers:"Sayılar",symbols:"Semboller",exclude:"Benzer karakterleri hariç tut",qrSize:"QR boyutu",qrHint:"QR kod oluşturmak için bağlantı veya metin gir.",placeholder:"Buraya yaz veya yapıştır…",empty:"Önce bir girdi yaz.",secure:"Tarayıcının kriptografik rastgele sayı üreteci kullanılır. Şifreler hiçbir yere gönderilmez.",local:"Tüm işlemler tarayıcında yerel olarak yapılır.",uuidHint:"UUID v4 kimlikleri tarayıcının kriptografik API'siyle oluşturulur.",error:"Girdi işlenemedi. İçeriği kontrol edip tekrar dene.",copiedStatus:"Panoya kopyalandı.",jsonError:"JSON girdisi geçerli değil.",passwordError:"En az bir karakter grubunu seç.",limit:"En fazla 100 çıktı oluşturulabilir."},
 ru:{input:"Входные данные",output:"Результат",copy:"Копировать",copied:"Скопировано",download:"Скачать",generate:"Создать",clear:"Очистить",format:"Форматировать",minify:"Минифицировать",validate:"Проверить JSON",valid:"Корректный JSON",invalid:"Некорректный JSON",encode:"Кодировать",decode:"Декодировать",mode:"Операция",length:"Длина пароля",count:"Количество",uppercase:"Заглавные буквы",lowercase:"Строчные буквы",numbers:"Цифры",symbols:"Символы",exclude:"Исключить неоднозначные символы",qrSize:"Размер QR-кода",qrHint:"Введите ссылку или текст для создания QR-кода.",placeholder:"Введите или вставьте текст…",empty:"Сначала введите данные.",secure:"Пароли создаются криптографическим генератором случайных чисел браузера и никуда не отправляются.",local:"Вся обработка выполняется локально в браузере.",uuidHint:"Идентификаторы UUID v4 создаются с помощью криптографического API браузера.",error:"Не удалось обработать данные. Проверьте содержимое и повторите попытку.",copiedStatus:"Скопировано в буфер обмена.",jsonError:"Введённые данные не являются корректным JSON.",passwordError:"Выберите хотя бы одну группу символов.",limit:"Максимум: 100 элементов."}
};
const symbols="!@#$%^&*()-_=+[]{};:,.?";
const ambiguous=new Set("0O1lI");
function randomInt(max:number){if(max<=0)throw new Error("range");const range=0x100000000;const limit=Math.floor(range/max)*max;const data=new Uint32Array(1);let n:number;do{crypto.getRandomValues(data);n=data[0];}while(n>=limit);return n%max;}
function secureShuffle<T>(items:T[]){for(let i=items.length-1;i>0;i--){const j=randomInt(i+1);[items[i],items[j]]=[items[j],items[i]];}return items;}
function makePassword(length:number,groups:string[]){const chars=groups.join("");const result=groups.map(group=>group[randomInt(group.length)]);while(result.length<length)result.push(chars[randomInt(chars.length)]);return secureShuffle(result).join("");}
function makeUuid(){if(typeof crypto.randomUUID==="function")return crypto.randomUUID();const b=new Uint8Array(16);crypto.getRandomValues(b);b[6]=(b[6]&15)|64;b[8]=(b[8]&63)|128;const h=[...b].map(x=>x.toString(16).padStart(2,"0")).join("");return h.slice(0,8)+"-"+h.slice(8,12)+"-"+h.slice(12,16)+"-"+h.slice(16,20)+"-"+h.slice(20);}
function downloadText(value:string,name:string,mime="text/plain"){const url=URL.createObjectURL(new Blob([value],{type:mime}));const a=document.createElement("a");a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}
export function GeneratorDeveloperWorkspace({slug,locale}:Props){
 const t=words[locale];const [input,setInput]=useState("");const [output,setOutput]=useState("");const [error,setError]=useState("");const [status,setStatus]=useState("");const [mode,setMode]=useState<"encode"|"decode">("encode");const [length,setLength]=useState(20);const [count,setCount]=useState(1);const [size,setSize]=useState(320);const [upper,setUpper]=useState(true);const [lower,setLower]=useState(true);const [numbers,setNumbers]=useState(true);const [useSymbols,setUseSymbols]=useState(true);const [exclude,setExclude]=useState(true);
 const copy=async()=>{try{await navigator.clipboard.writeText(output);setStatus(t.copiedStatus);}catch{setError(t.error);}};
 const process=async()=>{
  setError("");setStatus("");
  try{
   if(slug==="password-generator"){
    let groups=[upper?"ABCDEFGHIJKLMNOPQRSTUVWXYZ":"",lower?"abcdefghijklmnopqrstuvwxyz":"",numbers?"0123456789":"",useSymbols?symbols:""].filter(Boolean);
    if(exclude)groups=groups.map(g=>[...g].filter(c=>!ambiguous.has(c)).join(""));
    if(!groups.length||groups.some(g=>!g.length))throw new Error("groups");
    const n=Math.max(1,Math.min(100,count));const out=Array.from({length:n},()=>makePassword(Math.max(groups.length,Math.min(128,length)),groups));setOutput(out.join("\n"));return;
   }
   if(slug==="uuid-generator"){setOutput(Array.from({length:Math.max(1,Math.min(100,count))},makeUuid).join("\n"));return;}
   if(slug==="json-formatter"){
    if(!input.trim())throw new Error("empty");const parsed=JSON.parse(input);setOutput(JSON.stringify(parsed,null,mode==="encode"?2:undefined));setStatus(t.valid);return;
   }
   if(slug==="base64-encoder-decoder"){
    if(!input)throw new Error("empty");
    if(mode==="encode"){const bytes=new TextEncoder().encode(input);let binary="";bytes.forEach(b=>binary+=String.fromCharCode(b));setOutput(btoa(binary));}
    else {const binary=atob(input.trim());const bytes=Uint8Array.from(binary,c=>c.charCodeAt(0));setOutput(new TextDecoder("utf-8",{fatal:true}).decode(bytes));}return;
   }
   if(slug==="url-encoder-decoder"){if(!input)throw new Error("empty");setOutput(mode==="encode"?encodeURIComponent(input):decodeURIComponent(input));return;}
   if(slug==="qr-code-generator"){
    if(!input.trim())throw new Error("empty");const QRCode=(await import("qrcode")).default;const data=await QRCode.toDataURL(input,{width:size,margin:2,errorCorrectionLevel:"M"});setOutput(data);return;
   }
  }catch(e){setError(e instanceof Error&&e.message==="groups"?t.passwordError:e instanceof Error&&e.message==="empty"?t.empty:slug==="json-formatter"?t.jsonError:t.error);}
 };
 const isQr=slug==="qr-code-generator";const isPassword=slug==="password-generator";const isUuid=slug==="uuid-generator";const isJson=slug==="json-formatter";const isCodec=slug==="base64-encoder-decoder"||slug==="url-encoder-decoder";
 return <div className="workspace-card gen-workspace">
  {isPassword||isUuid?<div className="gen-settings">
   {isPassword?<><label className="gen-field"><span>{t.length}: {length}</span><input type="range" min="8" max="128" value={length} onChange={e=>setLength(Number(e.target.value))}/></label><label className="gen-field"><span>{t.count}</span><input type="number" min="1" max="100" value={count} onChange={e=>setCount(Math.max(1,Math.min(100,Number(e.target.value)||1)))}/></label><div className="gen-checks">{[{value:upper,set:setUpper,label:t.uppercase},{value:lower,set:setLower,label:t.lowercase},{value:numbers,set:setNumbers,label:t.numbers},{value:useSymbols,set:setUseSymbols,label:t.symbols},{value:exclude,set:setExclude,label:t.exclude}].map(item=><label key={item.label}><input type="checkbox" checked={item.value} onChange={e=>item.set(e.target.checked)}/>{item.label}</label>)}</div></>:<label className="gen-field"><span>{t.count}</span><input type="number" min="1" max="100" value={count} onChange={e=>setCount(Math.max(1,Math.min(100,Number(e.target.value)||1)))}/></label>}
  </div>:null}
  {isQr?<><label className="gen-field"><span>{t.input}</span><textarea className="tool-textarea gen-input" value={input} onChange={e=>setInput(e.target.value)} placeholder={t.placeholder}/></label><div className="gen-settings"><label className="gen-field"><span>{t.qrSize}: {size}px</span><input type="range" min="160" max="1024" step="32" value={size} onChange={e=>setSize(Number(e.target.value))}/></label></div><p className="tool-hint">{t.qrHint}</p></>:null}
  {isJson||isCodec?<><div className="gen-mode"><span>{t.mode}</span><button className={mode==="encode"?"active":""} onClick={()=>{setMode("encode");setOutput("");}}>{isJson?t.format:t.encode}</button><button className={mode==="decode"?"active":""} onClick={()=>{setMode("decode");setOutput("");}}>{isJson?t.minify:t.decode}</button>{isJson?<button onClick={()=>{try{JSON.parse(input);setError("");setStatus(t.valid);}catch{setError(t.jsonError);setStatus("");}}}>{t.validate}</button>:null}</div><label className="gen-field"><span>{t.input}</span><textarea className="tool-textarea gen-input" value={input} onChange={e=>setInput(e.target.value)} placeholder={t.placeholder}/></label></>:null}
  <div className="gen-actions"><button className="primary-button" onClick={process}>{isJson?(mode==="encode"?t.format:t.minify):isCodec?(mode==="encode"?t.encode:t.decode):t.generate}</button><button className="text-button" onClick={()=>{setInput("");setOutput("");setError("");setStatus("");}}>{t.clear}</button></div>
  {output?<div className="gen-output"><div className="workspace-heading"><span className="workspace-label">{t.output}</span><div><button className="text-button" onClick={copy}><Copy size={14}/>{t.copy}</button>{isQr?<button className="text-button" onClick={()=>{const a=document.createElement("a");a.href=output;a.download="explore-qr.png";a.click();}}><Download size={14}/>{t.download}</button>:<button className="text-button" onClick={()=>downloadText(output,"explore-output.txt")}><Download size={14}/>{t.download}</button>}</div></div>{isQr?/* eslint-disable-next-line @next/next/no-img-element */<img className="qr-preview" src={output} alt={locale==="tr"?"Oluşturulan QR kodu":locale==="ru"?"Созданный QR-код":"Generated QR code"}/>:<pre className="result-text">{output}</pre>}</div>:null}
  {isPassword?<p className="tool-hint">{t.secure}</p>:null}{isUuid?<p className="tool-hint">{t.uuidHint}</p>:null}
  {error?<p className="gen-error" role="alert">{error}</p>:null}{status?<p className="gen-status" role="status">{status}</p>:null}<p className="calc-local-note">{t.local}</p>
 </div>;
}
