"use client";
/* eslint-disable @typescript-eslint/no-explicit-any -- PDF.js text item transforms are exposed through a dynamic page-content API. */
import {useRef,useState} from "react";
import {Download,FilePlus2,LoaderCircle} from "lucide-react";
import type {PDFFont} from "pdf-lib";
import notoSansLatin from "@fontsource/noto-sans/files/noto-sans-latin-400-normal.woff2";
import notoSansLatinExt from "@fontsource/noto-sans/files/noto-sans-latin-ext-400-normal.woff2";
import notoSansCyrillic from "@fontsource/noto-sans/files/noto-sans-cyrillic-400-normal.woff2";
import {FILE_LIMITS,hasPdfSignature,validatePdfMetadata,validatePdfPageCount,validateZipMetadata} from "@/lib/file-validation";

type Props={slug:string;locale:"en"|"tr"|"ru"};
const tx={
 en:{choose:"Choose a file",run:"Convert file",working:"Converting…",download:"Download result",local:"Documents are processed in your browser. Files are not uploaded.",hint:"PDF, DOCX or XLSX depending on the selected conversion.",error:"Conversion failed. The file may be encrypted, damaged, oversized or unsupported.",ready:"Conversion complete.",limit:"PDF files are limited to 50 MB and 500 pages. Office files are limited to 25 MB compressed and 100 MB expanded.",cancel:"Cancel conversion",cancelled:"Conversion cancelled."},
 tr:{choose:"Dosya seç",run:"Dönüştür",working:"Dönüştürülüyor…",download:"Sonucu indir",local:"Belgeler tarayıcında işlenir. Dosyalar sunucuya yüklenmez.",hint:"Seçilen dönüşüme göre PDF, DOCX veya XLSX.",error:"Dönüştürme başarısız. Dosya şifreli, hasarlı, sınırları aşıyor veya desteklenmiyor olabilir.",ready:"Dönüştürme tamamlandı.",limit:"PDF dosyaları en fazla 50 MB ve 500 sayfa olabilir. Office dosyaları 25 MB sıkıştırılmış ve 100 MB açılmış boyutla sınırlıdır.",cancel:"Dönüştürmeyi iptal et",cancelled:"Dönüştürme iptal edildi."},
 ru:{choose:"Выберите файл",run:"Преобразовать файл",working:"Преобразование…",download:"Скачать результат",local:"Документы обрабатываются в браузере. Файлы не загружаются на сервер.",hint:"PDF, DOCX или XLSX в зависимости от выбранного преобразования.",error:"Не удалось преобразовать файл. Возможно, он зашифрован, повреждён, слишком велик или не поддерживается.",ready:"Преобразование завершено.",limit:"PDF-файлы ограничены размером 50 МБ и 500 страницами. Для файлов Office пределы составляют 25 МБ в сжатом виде и 100 МБ после распаковки.",cancel:"Отменить преобразование",cancelled:"Преобразование отменено."}
};
function save(blob:Blob,name:string){
  const url=URL.createObjectURL(blob),a=document.createElement("a");
  a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1200);
}
function zipSignature(bytes:Uint8Array){
  return bytes.length>=4&&bytes[0]===0x50&&bytes[1]===0x4b&&
    ((bytes[2]===0x03&&bytes[3]===0x04)||(bytes[2]===0x05&&bytes[3]===0x06)||(bytes[2]===0x07&&bytes[3]===0x08));
}
async function inspectOfficeFile(file:File,kind:"docx"|"xlsx"){
  if(file.size<=0||file.size>FILE_LIMITS.zipBytes||!file.name.toLowerCase().endsWith("."+kind))throw new Error("office-file");
  const signature=new Uint8Array(await file.slice(0,4).arrayBuffer());
  if(!zipSignature(signature))throw new Error("office-signature");
  const JSZip=(await import("jszip")).default;
  const archive=await JSZip.loadAsync(file,{checkCRC32:false});
  const entries=Object.values(archive.files).filter(entry=>!entry.dir);
  const expanded=entries.reduce((sum,entry)=>sum+Number((entry as unknown as {_data?:{uncompressedSize?:number}})._data?.uncompressedSize??0),0);
  if(!validateZipMetadata(file,entries.length,expanded).ok)throw new Error("office-limits");
  const required=kind==="docx"?"word/document.xml":"xl/workbook.xml";
  if(!archive.file(required))throw new Error("office-structure");
}
function fontSegments(text:string,fontSets:{font:PDFFont;characters:Set<number>}[]){
  const segments:{text:string;font:PDFFont}[]=[];
  let currentFont:typeof fontSets[number]["font"]|undefined;
  let currentText="";
  for(const character of Array.from(text)){
    const codePoint=character.codePointAt(0)??0;
    const match=fontSets.find(set=>set.characters.has(codePoint));
    const font=match?.font??fontSets[0].font;
    const rendered=match?character:"?";
    if(currentFont!==font&&currentText){
      segments.push({text:currentText,font:currentFont!});
      currentText="";
    }
    currentFont=font;
    currentText+=rendered;
  }
  if(currentText&&currentFont)segments.push({text:currentText,font:currentFont});
  return segments;
}
export function PdfConversionWorkspace({slug,locale}:Props){
  const t=tx[locale];
  const cancelRef=useRef(false);
  const [status,setStatus]=useState("");
  const [file,setFile]=useState<File|null>(null);
  const [busy,setBusy]=useState(false);
  const [result,setResult]=useState<Blob|null>(null);
  const [outName,setOutName]=useState("converted");
  const [error,setError]=useState("");

  const convert=async()=>{
    if(!file||busy)return;
    cancelRef.current=false;setBusy(true);setError("");setStatus("");setResult(null);
    try{
      const base=file.name.replace(/\.[^.]+$/,"");
      if(slug==="pdf-to-word"||slug==="pdf-to-excel"){
        if(!validatePdfMetadata(file).ok||!(await hasPdfSignature(file)))throw new Error("pdf-file");
        const pdfjs=await import("pdfjs-dist/legacy/build/pdf.mjs");
        pdfjs.GlobalWorkerOptions.workerSrc=new URL("pdfjs-dist/legacy/build/pdf.worker.min.mjs",import.meta.url).toString();
        const pdf=await pdfjs.getDocument({data:new Uint8Array(await file.arrayBuffer())}).promise;
        if(!validatePdfPageCount(pdf.numPages).ok){await pdf.destroy();throw new Error("pdf-pages");}
        const rows:string[][]=[];
        try{
        for(let pageNo=1;pageNo<=pdf.numPages;pageNo++){
          if(cancelRef.current)throw new Error("cancelled");
          const page=await pdf.getPage(pageNo);
          const content=await page.getTextContent();
          const items=(content.items as any[]).filter(item=>typeof item.str==="string");
          let line="",lastY:number|undefined;
          for(const item of items){
            const y=item.transform?.[5]??0;
            if(lastY!==undefined&&Math.abs(y-lastY)>3){if(line.trim())rows.push([line.trim()]);line="";}
            line+=(line?" ":"")+item.str;
            lastY=y;
          }
          if(line.trim())rows.push([line.trim()]);
          page.cleanup();
        }
        }finally{await pdf.destroy();}
        if(cancelRef.current)throw new Error("cancelled");
        if(slug==="pdf-to-word"){
          const {Document,Packer,Paragraph}=await import("docx");
          const doc=new Document({sections:[{children:rows.map(row=>new Paragraph(row[0]))}]});
          setResult(await Packer.toBlob(doc));setOutName(base+".docx");
        }else{
          const ExcelJS=(await import("exceljs-community/dist/exceljs.min.js")).default;
          const workbook=new ExcelJS.Workbook();
          const sheet=workbook.addWorksheet("PDF text");
          rows.forEach(row=>sheet.addRow(row));
          const bytes=await workbook.xlsx.writeBuffer();
          setResult(new Blob([new Uint8Array(bytes).buffer],{type:"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"}));
          setOutName(base+".xlsx");
        }
      }else{
        const officeKind=slug==="word-to-pdf"?"docx":"xlsx";
        await inspectOfficeFile(file,officeKind);
        if(cancelRef.current)throw new Error("cancelled");
        const textRows:string[]=[];
        if(officeKind==="docx"){
          const mammoth=await import("mammoth");
          const extracted=await mammoth.extractRawText({arrayBuffer:await file.arrayBuffer()});
          textRows.push(...extracted.value.split(/\r?\n/).filter(Boolean));
        }else{
          const ExcelJS=(await import("exceljs-community/dist/exceljs.min.js")).default;
          const workbook=new ExcelJS.Workbook();
          await workbook.xlsx.load(await file.arrayBuffer());
          workbook.eachSheet(sheet=>{
            if(cancelRef.current)throw new Error("cancelled");
            textRows.push(sheet.name);
            sheet.eachRow({includeEmpty:false},row=>{
              const values:string[]=[];
              row.eachCell({includeEmpty:true},(cell,column)=>{values[column-1]=cell.text;});
              textRows.push(values.join("   |   "));
            });
            textRows.push("");
          });
        }
        if(cancelRef.current)throw new Error("cancelled");
        const {PDFDocument}=await import("pdf-lib");
        const fontkit=(await import("@pdf-lib/fontkit")).default;
        const fontAssets=await Promise.all([notoSansLatin,notoSansLatinExt,notoSansCyrillic].map(async asset=>{
          const response=await fetch(asset);
          if(!response.ok)throw new Error("font");
          return new Uint8Array(await response.arrayBuffer());
        }));
        const pdf=await PDFDocument.create();
        pdf.registerFontkit(fontkit);
        // pdf-lib/fontkit 1.1.1 can throw "Index out of range" while subsetting WOFF2
        // fonts containing non-ASCII glyphs. Embed the full small font files to preserve
        // Turkish and Cyrillic text reliably.
        const embeddedFonts=await Promise.all(fontAssets.map(bytes=>pdf.embedFont(bytes,{subset:false})));
        const fontSets=fontAssets.map((bytes,index)=>({
          font:embeddedFonts[index],
          characters:new Set<number>(fontkit.create(bytes).characterSet)
        }));
        let page=pdf.addPage([595,842]),y=800;
        for(const line of textRows){
          if(cancelRef.current)throw new Error("cancelled");
          const chunks=line.match(/.{1,88}(?:\s|$)|.{1,88}/g)||[""];
          for(const chunk of chunks){
            if(cancelRef.current)throw new Error("cancelled");
            if(y<50){page=pdf.addPage([595,842]);y=800;}
            let x=42;
            for(const segment of fontSegments(chunk,fontSets)){
              page.drawText(segment.text,{x,y,size:9,font:segment.font});
              x+=segment.font.widthOfTextAtSize(segment.text,9);
            }
            y-=14;
          }
        }
        const bytes=await pdf.save();
        if(cancelRef.current)throw new Error("cancelled");
        setResult(new Blob([bytes.slice().buffer as ArrayBuffer],{type:"application/pdf"}));
        setOutName(base+".pdf");
      }
    }catch(err){
      if(err instanceof Error&&err.message==="cancelled")setStatus(t.cancelled);
      else setError(t.error);
    }finally{
      setBusy(false);
    }
  };

  const accept=slug==="pdf-to-word"||slug==="pdf-to-excel"
    ?"application/pdf,.pdf"
    :slug==="word-to-pdf"
      ?".docx,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
      :".xlsx,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";

  return <div className="workspace-card pdf-workspace">
    <label className="pdf-upload">
      <FilePlus2 size={26}/>
      <strong>{file?file.name:t.choose}</strong>
      <span>{t.hint}</span>
      <input type="file" accept={accept} disabled={busy} onChange={event=>{setFile(event.target.files?.[0]??null);setResult(null);setError("");}}/>
    </label>
    <p className="pdf-note">{t.limit}</p>
    <div className="pdf-actions">
      <button className="primary-button" disabled={!file||busy} onClick={convert}>
        {busy?<><LoaderCircle size={15} className="spin"/>{t.working}</>:t.run}
      </button>
      {busy?<button className="secondary-button" onClick={()=>{cancelRef.current=true;}}>{t.cancel}</button>:null}
      {result?<button className="primary-button" onClick={()=>save(result,outName)}><Download size={15}/>{t.download}</button>:null}
    </div>
    {result?<p className="pdf-status" role="status">{t.ready}</p>:null}
    {error?<p className="pdf-error" role="alert">{error}</p>:null}
    {status?<p className="pdf-status" role="status">{status}</p>:null}
    <p className="calc-local-note">{t.local}</p>
  </div>;
}
