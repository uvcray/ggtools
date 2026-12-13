export const textTools = [
  { slug: "word-counter", title: { en: "Word Counter", tr: "Kelime Sayacı", ru: "Счётчик слов" }, description: { en: "Count words, characters, sentences and paragraphs.", tr: "Kelime, karakter, cümle ve paragraf sayılarını hesapla.", ru: "Подсчитывайте слова, символы, предложения и абзацы." } },
  { slug: "case-converter", title: { en: "Case Converter", tr: "Büyük/Küçük Harf Dönüştürücü", ru: "Изменение регистра" }, description: { en: "Convert text to uppercase, lowercase, title case or sentence case.", tr: "Metni büyük harfe, küçük harfe, başlık biçimine veya cümle biçimine dönüştür.", ru: "Преобразуйте текст в верхний или нижний регистр, заголовок или формат предложения." } },
  { slug: "text-diff", title: { en: "Text Diff", tr: "Metin Karşılaştırma", ru: "Сравнение текста" }, description: { en: "Compare two texts and identify changed lines.", tr: "İki metni karşılaştır ve değişen satırları bul.", ru: "Сравнивайте два текста и находите изменённые строки." } }
] as const;

export type TextToolSlug = typeof textTools[number]["slug"];
export function getTextTool(slug: string) {
  return textTools.find((tool) => tool.slug === slug);
}
