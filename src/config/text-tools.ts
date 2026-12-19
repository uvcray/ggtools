export const textTools = [
  {
    slug: "word-counter",
    title: { en: "Word Counter", tr: "Kelime Sayacı" },
    description: {
      en: "Count words, characters, sentences and paragraphs.",
      tr: "Kelime, karakter, cümle ve paragraf sayılarını hesapla.",
    },
  },
  {
    slug: "case-converter",
    title: { en: "Case Converter", tr: "Büyük/Küçük Harf Dönüştürücü" },
    description: {
      en: "Convert text to uppercase, lowercase, title case or sentence case.",
      tr: "Metni büyük harfe, küçük harfe, başlık biçimine veya cümle biçimine dönüştür.",
    },
  },
  {
    slug: "text-diff",
    title: { en: "Text Diff", tr: "Metin Karşılaştırma" },
    description: {
      en: "Compare two texts and identify changed lines.",
      tr: "İki metni karşılaştır ve değişen satırları bul.",
    },
  },
  {
    slug: "text-cleaner",
    title: { en: "Text Cleaner", tr: "Metin Temizleyici" },
    description: {
      en: "Normalize whitespace, remove blank or duplicate lines and clean invisible characters.",
      tr: "Boşlukları düzenle, boş veya yinelenen satırları ve görünmeyen karakterleri temizle.",
    },
  },
] as const;
export type TextToolSlug = (typeof textTools)[number]["slug"];
export function getTextTool(slug: string) {
  return textTools.find((tool) => tool.slug === slug);
}
