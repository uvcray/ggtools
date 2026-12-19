export const imageTools = [
  {
    slug: "image-compressor",
    title: { en: "Image Compressor", tr: "Görsel Sıkıştırıcı" },
    description: {
      en: "Reduce image file size with adjustable quality and output format.",
      tr: "Kalite ve çıktı formatını ayarlayarak görsel dosya boyutunu küçült.",
    },
  },
  {
    slug: "image-resizer",
    title: { en: "Image Resizer", tr: "Görsel Boyutlandırıcı" },
    description: {
      en: "Resize an image to exact pixel dimensions while preserving its aspect ratio.",
      tr: "En-boy oranını koruyarak görseli istediğin piksel boyutuna getir.",
    },
  },
  {
    slug: "image-converter",
    title: { en: "Image Converter", tr: "Görsel Format Dönüştürücü" },
    description: {
      en: "Convert supported image formats with compatibility-aware output options.",
      tr: "Desteklenen görsel formatlarını uyumlu çıktı seçenekleriyle dönüştür.",
    },
  },
  {
    slug: "image-cropper",
    title: { en: "Image Cropper", tr: "Görsel Kırpıcı" },
    description: {
      en: "Crop an image by dragging selection handles or entering pixel values.",
      tr: "Seçim alanını sürükleyerek veya piksel değerleri girerek görseli kırp.",
    },
  },
  {
    slug: "psd-editor",
    title: { en: "PSD Editor", tr: "PSD Düzenleyici" },
    description: {
      en: "Edit PSD layers, adjust dimensions and export layered Photoshop files.",
      tr: "PSD katmanlarını düzenle, boyutları ayarla ve katmanlı Photoshop dosyası olarak dışa aktar.",
    },
  },
  {
    slug: "color-picker",
    title: { en: "Color Picker", tr: "Renk Seçici" },
    description: {
      en: "Pick a pixel from an image and copy its HEX or RGB color value.",
      tr: "Görseldeki bir pikseli seçerek HEX veya RGB renk kodunu kopyala.",
    },
  },
  {
    slug: "qr-code-scanner",
    title: { en: "QR Code Scanner", tr: "QR Kod Okuyucu" },
    description: {
      en: "Scan QR codes from an image or your device camera.",
      tr: "Görselden veya cihaz kamerandan QR kodları oku.",
    },
  },
  {
    slug: "image-metadata-cleaner",
    title: { en: "Image Metadata Cleaner", tr: "Görsel EXIF ve Konum Temizleyici" },
    description: {
      en: "Remove EXIF metadata, GPS coordinates and embedded location information from images.",
      tr: "Görsellerden EXIF verilerini, GPS koordinatlarını ve konum bilgilerini kaldır.",
    },
  },
  {
    slug: "heic-to-jpg",
    title: { en: "HEIC to JPG", tr: "HEIC → JPG" },
    description: {
      en: "Convert HEIC and HEIF photos to widely compatible JPG images.",
      tr: "HEIC ve HEIF fotoğraflarını yaygın uyumlu JPG görsellerine dönüştür.",
    },
  },
] as const;
export function getImageTool(slug: string) {
  return imageTools.find((tool) => tool.slug === slug);
}
