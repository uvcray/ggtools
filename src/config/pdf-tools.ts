export const pdfTools = [
 {slug:"pdf-merger",title:{en:"PDF Merger",tr:"PDF Birleştirici"},description:{en:"Combine multiple PDF documents into one file.",tr:"Birden fazla PDF belgesini tek dosyada birleştir."}},
 {slug:"pdf-splitter",title:{en:"PDF Splitter",tr:"PDF Bölücü"},description:{en:"Split a PDF into separate single-page files in a ZIP archive.",tr:"PDF dosyasını ayrı sayfalardan oluşan dosyalara böl ve ZIP olarak indir."}},
 {slug:"pdf-compressor",title:{en:"PDF Compressor",tr:"PDF Sıkıştırıcı"},description:{en:"Recompress embedded images while preserving text, links and page layout.",tr:"Metin, bağlantı ve sayfa düzenini koruyarak PDF içindeki görselleri yeniden sıkıştır."}},
 {slug:"pdf-editor",title:{en:"PDF Editor",tr:"PDF Düzenleyici"},description:{en:"Reorder, remove, and insert pages from other PDF files.",tr:"PDF sayfalarını yeniden sırala, sil ve başka PDF dosyalarından sayfa ekle."}},
 {slug:"pdf-to-word",title:{en:"PDF to Word",tr:"PDF'den Word'e"},description:{en:"Extract PDF text into an editable Word document.",tr:"PDF metinlerini düzenlenebilir Word belgesine aktar."}},
 {slug:"pdf-to-excel",title:{en:"PDF to Excel",tr:"PDF'den Excel'e"},description:{en:"Extract text from PDF pages into an Excel workbook.",tr:"PDF sayfalarındaki metinleri Excel çalışma kitabına aktar."}},
 {slug:"word-to-pdf",title:{en:"Word to PDF",tr:"Word'den PDF'e"},description:{en:"Convert Word documents to PDF.",tr:"Word belgelerini PDF formatına dönüştür."}},
 {slug:"excel-to-pdf",title:{en:"Excel to PDF",tr:"Excel'den PDF'e"},description:{en:"Convert Excel spreadsheets to PDF.",tr:"Excel çalışma sayfalarını PDF formatına dönüştür."}},
 {slug:"pdf-rotate",title:{en:"PDF Rotate",tr:"PDF Döndürme"},description:{en:"Rotate every page in a PDF by 90 degrees.",tr:"PDF dosyasındaki tüm sayfaları 90 derece döndür."}},
 {slug:"pdf-to-image",title:{en:"PDF to Image",tr:"PDF'den Görsele"},description:{en:"Render PDF pages as PNG or JPEG images.",tr:"PDF sayfalarını PNG veya JPEG görsellerine dönüştür."}},
 {slug:"image-to-pdf",title:{en:"Image to PDF",tr:"Görselden PDF'ye"},description:{en:"Combine PNG, JPEG and WebP images into a PDF document.",tr:"PNG, JPEG ve WebP görsellerini tek bir PDF belgesinde birleştir."}}
] as const;
export function getPdfTool(slug:string){return pdfTools.find(tool=>tool.slug===slug);}
