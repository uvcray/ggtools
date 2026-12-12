export const imageTools = [
  { slug: "image-compressor", title: { en: "Image Compressor", tr: "Görsel Sıkıştırıcı" }, description: { en: "Reduce image file size with adjustable quality and output format.", tr: "Kalite ve çıktı formatını ayarlayarak görsel dosya boyutunu küçült." } },
  { slug: "image-resizer", title: { en: "Image Resizer", tr: "Görsel Boyutlandırıcı" }, description: { en: "Resize an image to exact pixel dimensions while preserving its aspect ratio.", tr: "En-boy oranını koruyarak görseli istediğin piksel boyutuna getir." } },
  { slug: "image-converter", title: { en: "Image Converter", tr: "Görsel Format Dönüştürücü" }, description: { en: "Convert supported image formats with compatibility-aware output options.", tr: "Desteklenen görsel formatlarını uyumlu çıktı seçenekleriyle dönüştür." } },
  { slug: "image-cropper", title: { en: "Image Cropper", tr: "Görsel Kırpıcı" }, description: { en: "Crop an image by dragging the selection handles or entering pixel values.", tr: "Seçim alanını sürükleyerek veya piksel değerleri girerek görseli kırp." } },
  { slug: "psd-ai-viewer", title: { en: "PSD & AI Viewer", tr: "PSD ve AI Görüntüleyici" }, description: { en: "Preview Photoshop PSD and PDF-compatible Illustrator AI files.", tr: "Photoshop PSD ve PDF uyumlu Illustrator AI dosyalarını önizle." } },
  { slug: "image-rotate-flip", title: { en: "Image Rotate & Flip", tr: "Görsel Döndürme ve Çevirme" }, description: { en: "Rotate images by 90-degree increments and flip horizontally or vertically.", tr: "Görselleri 90 derecelik adımlarla döndür veya yatay/dikey çevir." } },
  { slug: "color-picker", title: { en: "Color Picker", tr: "Renk Seçici" }, description: { en: "Pick a pixel from an image and copy its HEX or RGB color value.", tr: "Görseldeki bir pikseli seçerek HEX veya RGB renk kodunu kopyala." } },
  { slug: "qr-code-scanner", title: { en: "QR Code Scanner", tr: "QR Kod Okuyucu" }, description: { en: "Scan QR codes from an image or your device camera.", tr: "Görselden veya cihaz kamerandan QR kodları oku." } }
] as const;
export function getImageTool(slug:string) { return imageTools.find((tool)=>tool.slug===slug); }
