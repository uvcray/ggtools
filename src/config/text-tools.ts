export const textTools = [
  { slug: "word-counter", title: { en: "Word Counter", tr: "Kelime Sayacı" }, description: { en: "Count words, characters, sentences and paragraphs.", tr: "Kelime, karakter, cümle ve paragraf sayılarını hesapla." } },
  { slug: "case-converter", title: { en: "Case Converter", tr: "Büyük/Küçük Harf Dönüştürücü" }, description: { en: "Convert text to uppercase, lowercase, title case or sentence case.", tr: "Metni büyük harfe, küçük harfe, başlık biçimine veya cümle biçimine dönüştür." } },
  { slug: "text-diff", title: { en: "Text Diff", tr: "Metin Karşılaştırma" }, description: { en: "Compare two texts and identify changed lines.", tr: "İki metni karşılaştır ve değişen satırları bul." } },
  { slug: "remove-extra-spaces", title: { en: "Remove Extra Spaces", tr: "Fazla Boşlukları Temizle" }, description: { en: "Normalize repeated spaces and clean line spacing.", tr: "Tekrarlanan boşlukları ve satır aralıklarını düzenle." } },
  { slug: "duplicate-line-remover", title: { en: "Duplicate Line Remover", tr: "Tekrarlanan Satırları Sil" }, description: { en: "Remove duplicate lines while preserving their first occurrence.", tr: "İlk karşılaşılan satırı koruyarak tekrarları kaldır." } },
  { slug: "slug-generator", title: { en: "Slug Generator", tr: "URL Slug Oluşturucu" }, description: { en: "Turn a title into a clean, URL-friendly slug.", tr: "Bir başlığı temiz ve URL uyumlu bir slug değerine dönüştür." } },
  { slug: "markdown-editor", title: { en: "Markdown Editor", tr: "Markdown Düzenleyici" }, description: { en: "Write Markdown with a live preview and export your notes.", tr: "Canlı önizlemeyle Markdown yaz ve notlarını dışa aktar." } }
] as const;

export type TextToolSlug = typeof textTools[number]["slug"];
export function getTextTool(slug: string) {
  return textTools.find((tool) => tool.slug === slug);
}
