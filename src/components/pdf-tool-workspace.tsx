"use client";

import { useState } from "react";
import { FILE_LIMITS, validateFileCount, validatePdfMetadata, hasPdfSignature, validatePdfPageCount, validateImageDimensions, hasCommonImageSignature } from "@/lib/file-validation";
import { Download, FilePlus2, FileText, LoaderCircle, Trash2 } from "lucide-react";

type Props={slug:string;locale:"en"|"tr"|"ru"};
const copy={
 en:{choose:"Choose files",pdfHint:"PDF files, up to 50 MB each. Maximum 20 files.",imageHint:"PNG, JPEG or WebP images. Maximum 20 files.",addMore:"Add more files",run:"Process files",working:"Processing…",download:"Download result",remove:"Remove",pages:"Pages",pageLimit:"PDF rendering is limited to 30 pages per file.",splitHint:"Each page will become a separate PDF inside a ZIP archive.",rotate:"Rotation",left:"Rotate 90° left",right:"Rotate 90° right",compressHint:"This performs lossless structural optimization. Image-heavy PDFs may show little or no size reduction.",format:"Image format",png:"PNG",jpeg:"JPEG",quality:"JPEG quality",input:"Selected files",result:"Your result is ready",local:"Files are processed locally in your browser. They are not uploaded.",errorType:"One or more files have an unsupported or invalid format.",errorSize:"File size or file count exceeds the supported limit.",errorPassword:"This PDF may be encrypted or password protected. Remove the password and try again.",errorProcess:"Could not process these files. The PDF may be damaged, unsupported or contain restricted content.",empty:"Select files to get started.",total:"Total size",before:"Original size",after:"Result size",saved:"Size change",selectPdf:"Select PDF files",selectImages:"Select image files",pdf:"PDF",images:"Images"},
 tr:{choose:"Dosya seç",pdfHint:"PDF dosyaları, her biri en fazla 50 MB. En fazla 20 dosya.",imageHint:"PNG, JPEG veya WebP görseller. En fazla 20 dosya.",addMore:"Dosya ekle",run:"Dosyaları işle",working:"İşleniyor…",download:"Sonucu indir",remove:"Kaldır",pages:"Sayfa",pageLimit:"PDF görüntüleme dosya başına 30 sayfayla sınırlıdır.",splitHint:"Her sayfa ZIP arşivinde ayrı bir PDF dosyası olarak hazırlanır.",rotate:"Döndürme",left:"Sola 90° döndür",right:"Sağa 90° döndür",compressHint:"Kayıpsız yapısal optimizasyon uygular. Görsel ağırlıklı PDF'lerde boyut azalması sınırlı olabilir veya hiç olmayabilir.",format:"Görsel formatı",png:"PNG",jpeg:"JPEG",quality:"JPEG kalitesi",input:"Seçilen dosyalar",result:"Sonucun hazır",local:"Dosyaların tarayıcında yerel olarak işlenir. Sunucuya yüklenmez.",errorType:"Bir veya daha fazla dosyanın formatı desteklenmiyor veya dosya geçersiz.",errorSize:"Dosya boyutu veya dosya sayısı desteklenen sınırı aşıyor.",errorPassword:"PDF şifreli veya parola korumalı olabilir. Parolayı kaldırıp tekrar dene.",errorProcess:"Dosyalar işlenemedi. PDF hasarlı, desteklenmeyen veya kısıtlı içerik barındırıyor olabilir.",empty:"Başlamak için dosya seç.",total:"Toplam boyut",before:"İlk boyut",after:"Sonuç boyutu",saved:"Boyut değişimi",selectPdf:"PDF dosyalarını seç",selectImages:"Görsel dosyalarını seç",pdf:"PDF",images:"Görseller"},
 ru:{choose:"Выбрать файлы",pdfHint:"PDF-файлы до 50 МБ каждый. Максимум 20 файлов.",imageHint:"Изображения PNG, JPEG или WebP. Максимум 20 файлов.",addMore:"Добавить файлы",run:"Обработать файлы",working:"Обработка…",download:"Скачать результат",remove:"Удалить",pages:"Страницы",pageLimit:"Преобразование PDF ограничено 30 страницами на файл.",splitHint:"Каждая страница будет сохранена отдельным PDF-файлом в ZIP-архиве.",rotate:"Поворот",left:"Повернуть влево на 90°",right:"Повернуть вправо на 90°",compressHint:"Выполняется оптимизация структуры без потерь. PDF с большим количеством изображений могут уменьшиться незначительно или не уменьшиться вовсе.",format:"Формат изображения",png:"PNG",jpeg:"JPEG",quality:"Качество JPEG",input:"Выбранные файлы",result:"Результат готов",local:"Файлы обрабатываются локально в браузере и не загружаются на сервер.",errorType:"Один или несколько файлов имеют неподдерживаемый или недопустимый формат.",errorSize:"Размер или количество файлов превышает допустимый предел.",errorPassword:"Возможно, PDF зашифрован или защищён паролем. Удалите пароль и повторите попытку.",errorProcess:"Не удалось обработать файлы. PDF может быть повреждён, не поддерживаться или содержать ограниченный контент.",empty:"Выберите файлы, чтобы начать.",total:"Общий размер",before:"Исходный размер",after:"Размер результата",saved:"Изменение размера",selectPdf:"Выбрать PDF-файлы",selectImages:"Выбрать изображения",pdf:"PDF",images:"Изображения"}
};
const MAX_TOTAL=FILE_LIMITS.totalBytes,MAX_FILES=FILE_LIMITS.fileCount;
function sizeLabel(bytes:number){return bytes<1024*1024?`${(bytes/1024).toFixed(1)} KB`:`${(bytes/1024/1024).toFixed(2)} MB`;}
function downloadBlob(blob:Blob,name:string){const url=URL.createObjectURL(blob);const a=document.createElement("a");a.href=url;a.download=name;a.click();window.setTimeout(()=>URL.revokeObjectURL(url),1500);}
async function canvasBlob(canvas:HTMLCanvasElement,type:string,quality:number){return new Promise<Blob>((resolve,reject)=>canvas.toBlob(blob=>blob?resolve(blob):reject(new Error("Canvas export failed")),type,quality));}
function isPdf(bytes:Uint8Array){return new TextDecoder().decode(bytes.slice(0,5))==="%PDF-";}
export function PdfToolWorkspace({slug,locale}:Props){
 const t=copy[locale];const imageMode=slug==="image-to-pdf";
 const [files,setFiles]=useState<File[]>([]);const [busy,setBusy]=useState(false);const [error,setError]=useState("");const [status,setStatus]=useState("");const [result,setResult]=useState<Blob|null>(null);const [resultName,setResultName]=useState("");
 const [angle,setAngle]=useState(90);const [format,setFormat]=useState<"png"|"jpeg">("png");const [quality,setQuality]=useState(88);
 const total=files.reduce((n,f)=>n+f.size,0);
 const addFiles=async(incoming:FileList|null)=>{
  if(!incoming)return;setError("");setStatus("");setResult(null);
  const list=Array.from(incoming);const next=[...files,...list];
  if(!validateFileCount(next,MAX_FILES,MAX_TOTAL).ok){setError(t.errorSize);return;}
  const allowed=(await Promise.all(list.map(async f=>imageMode?["image/png","image/jpeg","image/webp"].includes(f.type)&&f.size<=FILE_LIMITS.imageBytes&&await hasCommonImageSignature(f):validatePdfMetadata(f).ok))).every(Boolean);
  if(!allowed){setError(t.errorType);return;}
  setFiles(next);
 };
 const removeFile=(index:number)=>{setFiles(files.filter((_,i)=>i!==index));setResult(null);setError("");};
 const process=async()=>{
  if(!files.length)return;setBusy(true);setError("");setStatus("");setResult(null);
  try{
   const {PDFDocument,degrees}=await import("pdf-lib");
   if(!imageMode){for(const file of files){if(!validatePdfMetadata(file).ok||!(await hasPdfSignature(file)))throw new Error("format");const inspected=await PDFDocument.load(await file.arrayBuffer());if(!validatePdfPageCount(inspected.getPageCount()).ok)throw new Error("pages");}}
   else {for(const file of files){const bitmap=await createImageBitmap(file);const valid=validateImageDimensions(bitmap.width,bitmap.height);bitmap.close();if(!valid.ok)throw new Error("pages");}}
   let blob:Blob;let filename="explore-result.pdf";
   if(slug==="pdf-merger"){
    if(files.length<2)throw new Error("files");
    const merged=await PDFDocument.create();
    for(const file of files){const bytes=new Uint8Array(await file.arrayBuffer());if(!isPdf(bytes))throw new Error("format");const source=await PDFDocument.load(bytes);const pages=await merged.copyPages(source,source.getPageIndices());pages.forEach(p=>merged.addPage(p));}
    const bytes=await merged.save({useObjectStreams:true});blob=new Blob([bytes.slice().buffer as ArrayBuffer],{type:"application/pdf"});
   }else if(slug==="pdf-splitter"){
    const JSZip=(await import("jszip")).default;const zip=new JSZip();
    for(let f=0;f<files.length;f++){const bytes=new Uint8Array(await files[f].arrayBuffer());if(!isPdf(bytes))throw new Error("format");const source=await PDFDocument.load(bytes);for(let i=0;i<source.getPageCount();i++){const part=await PDFDocument.create();const [page]=await part.copyPages(source,[i]);part.addPage(page);const out=await part.save({useObjectStreams:true});zip.file(`${files[f].name.replace(/\.pdf$/i,"")}-page-${i+1}.pdf`,out);}}
    blob=await zip.generateAsync({type:"blob"});filename="explore-split-pages.zip";
   }else if(slug==="pdf-compressor"){
    if(files.length!==1)throw new Error("files");const bytes=new Uint8Array(await files[0].arrayBuffer());if(!isPdf(bytes))throw new Error("format");const doc=await PDFDocument.load(bytes,{updateMetadata:false});const out=await doc.save({useObjectStreams:true,addDefaultPage:false});blob=new Blob([out.slice().buffer as ArrayBuffer],{type:"application/pdf"});filename=`${files[0].name.replace(/\.pdf$/i,"")}-optimized.pdf`;
   }else if(slug==="pdf-rotate"){
    if(files.length!==1)throw new Error("files");const bytes=new Uint8Array(await files[0].arrayBuffer());if(!isPdf(bytes))throw new Error("format");const doc=await PDFDocument.load(bytes);doc.getPages().forEach(page=>page.setRotation(degrees((page.getRotation().angle+angle+360)%360)));const out=await doc.save({useObjectStreams:true});blob=new Blob([out.slice().buffer as ArrayBuffer],{type:"application/pdf"});filename=`${files[0].name.replace(/\.pdf$/i,"")}-rotated.pdf`;
   }else if(slug==="pdf-to-image"){
    if(files.length!==1)throw new Error("files");const bytes=new Uint8Array(await files[0].arrayBuffer());if(!isPdf(bytes))throw new Error("format");
    const pdfjs=await import("pdfjs-dist/legacy/build/pdf.mjs");pdfjs.GlobalWorkerOptions.workerSrc=new URL("pdfjs-dist/legacy/build/pdf.worker.min.mjs",import.meta.url).toString();const pdf=await pdfjs.getDocument({data:bytes}).promise;
    if(pdf.numPages>FILE_LIMITS.renderedPdfPages)throw new Error("pages");const JSZip=(await import("jszip")).default;const zip=new JSZip();
    for(let pageNo=1;pageNo<=pdf.numPages;pageNo++){const page=await pdf.getPage(pageNo);const viewport=page.getViewport({scale:1.5});if(viewport.width*viewport.height>40_000_000)throw new Error("pages");const canvas=document.createElement("canvas");canvas.width=Math.ceil(viewport.width);canvas.height=Math.ceil(viewport.height);const ctx=canvas.getContext("2d");if(!ctx)throw new Error("canvas");await page.render({canvasContext:ctx,viewport}).promise;const mime=format==="png"?"image/png":"image/jpeg";const image=await canvasBlob(canvas,mime,quality/100);zip.file(`page-${pageNo}.${format}`,image);canvas.width=0;canvas.height=0;page.cleanup();}
    await pdf.destroy();blob=await zip.generateAsync({type:"blob"});filename=`pdf-pages-${format}.zip`;
   }else if(slug==="image-to-pdf"){
    const doc=await PDFDocument.create();
    for(const file of files){let bytes=new Uint8Array(await file.arrayBuffer());let image;
      if(file.type==="image/png")image=await doc.embedPng(bytes);
      else if(file.type==="image/jpeg")image=await doc.embedJpg(bytes);
      else {const url=URL.createObjectURL(file);try{const img=new Image();img.src=url;await img.decode();const canvas=document.createElement("canvas");canvas.width=img.naturalWidth;canvas.height=img.naturalHeight;const ctx=canvas.getContext("2d");if(!ctx)throw new Error("canvas");ctx.drawImage(img,0,0);const converted=await canvasBlob(canvas,"image/jpeg",0.92);bytes=new Uint8Array(await converted.arrayBuffer());image=await doc.embedJpg(bytes);}finally{URL.revokeObjectURL(url);}}
      const scale=Math.min(1,1440/Math.max(image.width,image.height));const page=doc.addPage([image.width*scale,image.height*scale]);page.drawImage(image,{x:0,y:0,width:image.width*scale,height:image.height*scale});
    }
    const out=await doc.save({useObjectStreams:true});blob=new Blob([out.slice().buffer as ArrayBuffer],{type:"application/pdf"});filename="images-to-pdf.pdf";
   }else throw new Error("tool");
   setResult(blob);setResultName(filename);setStatus(t.result);
  }catch(err){
   const message=err instanceof Error?err.message:"";
   setError(message.toLowerCase().includes("encrypt")?t.errorPassword:message==="files"||message==="pages"||message==="format"||message==="canvas"?t.errorProcess:t.errorProcess);
  }finally{setBusy(false);}
 };
 const isMulti=slug==="pdf-merger"||slug==="pdf-splitter"||imageMode;
 const canRun=files.length>0&&(isMulti||files.length===1);
 return <div className="workspace-card pdf-workspace">
  <label className="pdf-upload"><FilePlus2 size={27}/><strong>{files.length?t.addMore:imageMode?t.selectImages:t.selectPdf}</strong><span>{imageMode?t.imageHint:t.pdfHint}</span><input type="file" multiple={isMulti} accept={imageMode?"image/png,image/jpeg,image/webp":"application/pdf,.pdf"} onChange={e=>{void addFiles(e.target.files);}}/></label>
  {files.length?<div className="pdf-file-list"><div className="pdf-list-heading"><strong>{t.input} ({files.length})</strong><span>{t.total}: {sizeLabel(total)}</span></div>{files.map((file,index)=><div className="pdf-file-row" key={`${file.name}-${index}`}><FileText size={17}/><span>{file.name}</span><small>{sizeLabel(file.size)}</small><button type="button" onClick={()=>removeFile(index)} aria-label={t.remove}><Trash2 size={15}/></button></div>)}</div>:<p className="pdf-empty">{t.empty}</p>}
  {slug==="pdf-splitter"?<p className="pdf-note">{t.splitHint}</p>:null}
  {slug==="pdf-compressor"?<p className="pdf-note">{t.compressHint}</p>:null}
  {slug==="pdf-rotate"?<div className="pdf-settings"><label>{t.rotate}<select value={angle} onChange={e=>setAngle(Number(e.target.value))}><option value={-90}>{t.left}</option><option value={90}>{t.right}</option></select></label></div>:null}
  {slug==="pdf-to-image"?<div className="pdf-settings"><label>{t.format}<select value={format} onChange={e=>setFormat(e.target.value as "png"|"jpeg")}><option value="png">{t.png}</option><option value="jpeg">{t.jpeg}</option></select></label>{format==="jpeg"?<label>{t.quality}: {quality}%<input type="range" min="40" max="100" value={quality} onChange={e=>setQuality(Number(e.target.value))}/></label>:null}<p>{t.pageLimit}</p></div>:null}
  <div className="pdf-actions"><button className="primary-button" disabled={!canRun||busy} onClick={process}>{busy?<><LoaderCircle size={15} className="spin"/> {t.working}</>:t.run}</button>{result?<button className="primary-button" onClick={()=>downloadBlob(result,resultName)}><Download size={15}/>{t.download}</button>:null}</div>
  {error?<p className="pdf-error" role="alert">{error}</p>:null}{status?<p className="pdf-status" role="status">{status}</p>:null}
  {result&&slug==="pdf-compressor"?<p className="pdf-note">{t.before}: {sizeLabel(total)} · {t.after}: {sizeLabel(result.size)} · {t.saved}: {((1-result.size/total)*100).toFixed(1)}%</p>:null}
  <p className="calc-local-note">{t.local}</p>
 </div>;
}
