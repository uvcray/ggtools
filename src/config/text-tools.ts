export const textTools = [
  { slug: "text-diff", title: { en: "Text Diff", tr: "Metin Karşılaştırma" }, description: { en: "Compare two texts and identify changed lines.", tr: "İki metni karşılaştır ve değişen satırları bul." } },
  { slug: "slug-generator", title: { en: "Slug Generator", tr: "URL Slug Oluşturucu" }, description: { en: "Turn a title into a clean, URL-friendly slug.", tr: "Bir başlığı temiz ve URL uyumlu bir slug değerine dönüştür." } },
  { slug: "markdown-editor", title: { en: "Markdown Editor", tr: "Markdown Düzenleyici" }, description: { en: "Write Markdown with a live preview and export your notes.", tr: "Canlı önizlemeyle Markdown yaz ve notlarını dışa aktar." } }
] as const;

export type TextToolSlug = typeof textTools[number]["slug"];
export function getTextTool(slug: string) {
  return textTools.find((tool) => tool.slug === slug);
}
