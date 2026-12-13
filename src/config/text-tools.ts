export const textTools = [
  { slug: "text-diff", title: { en: "Text Diff", tr: "Metin Karşılaştırma" , ru: "Сравнение текста"}, description: { en: "Compare two texts and identify changed lines.", tr: "İki metni karşılaştır ve değişen satırları bul." , ru: "Сравнивайте два текста и находите изменённые строки."} },
  { slug: "slug-generator", title: { en: "Slug Generator", tr: "URL Slug Oluşturucu" , ru: "Генератор URL-slug"}, description: { en: "Turn a title into a clean, URL-friendly slug.", tr: "Bir başlığı temiz ve URL uyumlu bir slug değerine dönüştür." , ru: "Преобразуйте заголовок в аккуратный адресный slug."} },
  { slug: "markdown-editor", title: { en: "Markdown Editor", tr: "Markdown Düzenleyici" , ru: "Редактор Markdown"}, description: { en: "Write Markdown with a live preview and export your notes.", tr: "Canlı önizlemeyle Markdown yaz ve notlarını dışa aktar." , ru: "Пишите в Markdown с предварительным просмотром и экспортом заметок."} }
] as const;

export type TextToolSlug = typeof textTools[number]["slug"];
export function getTextTool(slug: string) {
  return textTools.find((tool) => tool.slug === slug);
}
