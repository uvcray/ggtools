export const pdfTools = [
  {
    slug: "pdf-merger",
    title: { en: "PDF Merger", tr: "PDF Birleştirici" },
    description: {
      en: "Combine multiple PDF documents into one file.",
      tr: "Birden fazla PDF belgesini tek dosyada birleştir.",
    },
  },
  {
    slug: "pdf-splitter",
    title: { en: "PDF Splitter", tr: "PDF Bölücü" },
    description: {
      en: "Split a PDF into separate single-page files in a ZIP archive.",
      tr: "PDF dosyasını ayrı sayfalardan oluşan dosyalara böl ve ZIP olarak indir.",
    },
  },
  {
    slug: "pdf-compressor",
    title: { en: "PDF Compressor", tr: "PDF Sıkıştırıcı" },
    description: {
      en: "Recompress embedded images while preserving text, links and page layout.",
      tr: "Metin, bağlantı ve sayfa düzenini koruyarak PDF içindeki görselleri yeniden sıkıştır.",
    },
  },
  {
    slug: "pdf-editor",
    title: { en: "PDF Editor", tr: "PDF Düzenleyici" },
    description: {
      en: "Reorder, remove and insert pages, then add drawn or typed signatures, watermarks and page numbers.",
      tr: "PDF sayfalarını sırala, sil ve ekle; çizilmiş veya yazılmış imza, filigran ve sayfa numarası ekle.",
    },
  },
  {
    slug: "pdf-text-extractor",
    title: { en: "Extract Text from PDF", tr: "PDF'den Metin Çıkar" },
    description: {
      en: "Extract text page by page, preview it, copy it or download it as TXT.",
      tr: "PDF metnini sayfa sayfa çıkar, önizle, kopyala veya TXT olarak indir.",
    },
  },
  {
    slug: "text-to-pdf",
    title: { en: "Plain Text to PDF", tr: "Düz Metni PDF Yap" },
    description: {
      en: "Turn plain text into a paginated PDF with typography and page layout controls.",
      tr: "Düz metni yazı tipi ve sayfa düzeni seçenekleriyle çok sayfalı PDF'ye dönüştür.",
    },
  },
  {
    slug: "pdf-rotate",
    title: { en: "PDF Rotate", tr: "PDF Döndürme" },
    description: {
      en: "Rotate every page in a PDF by 90 degrees.",
      tr: "PDF dosyasındaki tüm sayfaları 90 derece döndür.",
    },
  },
  {
    slug: "pdf-to-image",
    title: { en: "PDF to Image", tr: "PDF'den Görsele" },
    description: {
      en: "Render PDF pages as PNG or JPEG images.",
      tr: "PDF sayfalarını PNG veya JPEG görsellerine dönüştür.",
    },
  },
  {
    slug: "image-to-pdf",
    title: { en: "Image to PDF", tr: "Görselden PDF'ye" },
    description: {
      en: "Combine PNG, JPEG and WebP images into a PDF document.",
      tr: "PNG, JPEG ve WebP görsellerini tek bir PDF belgesinde birleştir.",
    },
  },
] as const;
export function getPdfTool(slug: string) {
  return pdfTools.find((tool) => tool.slug === slug);
}
