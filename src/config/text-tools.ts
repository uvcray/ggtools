export const textTools = [
  { slug: "word-counter", title: { en: "Word Counter", tr: "Kelime Sayacı" }, description: { en: "Count words, characters, sentences and paragraphs.", tr: "Kelime, karakter, cümle ve paragraf sayılarını hesapla." } },
  { slug: "case-converter", title: { en: "Case Converter", tr: "Büyük/Küçük Harf Dönüştürücü" }, description: { en: "Convert text to uppercase, lowercase, title case or sentence case.", tr: "Metni büyük harfe, küçük harfe, başlık biçimine veya cümle biçimine dönüştür." } },
  { slug: "text-diff", title: { en: "Text Diff", tr: "Metin Karşılaştırma" }, description: { en: "Compare two texts and identify changed lines.", tr: "İki metni karşılaştır ve değişen satırları bul." } },
  { slug: "remove-extra-spaces", title: { en: "Remove Extra Spaces", tr: "Fazla Boşlukları Temizle" }, description: { en: "Normalize repeated spaces and clean line spacing.", tr: "Tekrarlanan boşlukları ve satır aralıklarını düzenle." } },
  { slug: "duplicate-line-remover", title: { en: "Duplicate Line Remover", tr: "Tekrarlanan Satırları Sil" }, description: { en: "Remove duplicate lines while preserving their first occurrence.", tr: "İlk karşılaşılan satırı koruyarak tekrarları kaldır." } },
  { slug: "slug-generator", title: { en: "Slug Generator", tr: "URL Slug Oluşturucu" }, description: { en: "Turn a title into a clean, URL-friendly slug.", tr: "Bir başlığı temiz ve URL uyumlu bir slug değerine dönüştür." } },
  { slug: "markdown-editor", title: { en: "Markdown Editor", tr: "Markdown Düzenleyici" }, description: { en: "Write Markdown with a live preview and export your notes.", tr: "Canlı önizlemeyle Markdown yaz ve notlarını dışa aktar." } },
  { slug: "find-replace", title: { en: "Find & Replace", tr: "Bul ve Değiştir" }, description: { en: "Find text and replace every matching occurrence.", tr: "Metin içinde aradığın ifadeyi bul ve eşleşen tüm kullanımları değiştir." } },
  { slug: "line-sorter", title: { en: "Line Sorter", tr: "Satır Sıralayıcı" }, description: { en: "Sort lines alphabetically in ascending or descending order.", tr: "Satırları alfabetik olarak artan veya azalan sırada düzenle." } },
  { slug: "text-reverser", title: { en: "Text Reverser", tr: "Metin Ters Çevirici" }, description: { en: "Reverse characters, words or lines.", tr: "Metni karakter, kelime veya satır sırasına göre ters çevir." } }
] as const;

export type TextToolSlug = typeof textTools[number]["slug"];
export function getTextTool(slug: string) {
  return textTools.find((tool) => tool.slug === slug);
}
