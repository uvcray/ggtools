export const calculatorTools = [
  {
    slug: "financial-calculators",
    title: { en: "Financial Calculators", tr: "Finansal Hesaplayıcılar" },
    description: {
      en: "Calculate percentages, discounts, VAT and tips in one tabbed workspace.",
      tr: "Yüzde, indirim, KDV ve bahşiş işlemlerini tek sekmeli çalışma alanında hesapla.",
    },
  },
  {
    slug: "date-difference-calculator",
    title: { en: "Date Difference Calculator", tr: "İki Tarih Arası Hesaplama" },
    description: {
      en: "Find the elapsed number of days between two dates.",
      tr: "İki tarih arasında geçen gün sayısını bul.",
    },
  },
  {
    slug: "compound-interest-calculator",
    title: { en: "Compound Interest Calculator", tr: "Bileşik Faiz Hesaplama" },
    description: {
      en: "Estimate compound growth using a rate and compounding frequency.",
      tr: "Faiz oranı ve bileşikleşme sıklığıyla birikimin büyümesini hesapla.",
    },
  },
  {
    slug: "unit-converter",
    title: { en: "Unit Converter", tr: "Birim Dönüştürücü" },
    description: {
      en: "Convert length, weight, volume, area, speed and digital storage units.",
      tr: "Uzunluk, ağırlık, hacim, alan, hız ve dijital depolama birimlerini dönüştür.",
    },
  },
  {
    slug: "age-calculator",
    title: { en: "Age Calculator", tr: "Yaş Hesaplama" },
    description: {
      en: "Calculate your exact age in years, months and days.",
      tr: "Yaşını yıl, ay ve gün olarak ayrıntılı hesapla.",
    },
  },
  {
    slug: "loan-calculator",
    title: { en: "Loan Calculator", tr: "Kredi Hesaplama" },
    description: {
      en: "Estimate monthly loan payments, total repayment and interest.",
      tr: "Aylık kredi taksitini, toplam geri ödemeyi ve faizi tahmin et.",
    },
  },
  {
    slug: "business-days-calculator",
    title: { en: "Business Days Calculator", tr: "İş Günü Hesaplama" },
    description: {
      en: "Count weekdays between two dates, excluding weekends.",
      tr: "İki tarih arasındaki hafta sonları hariç iş günlerini hesapla.",
    },
  },
  {
    slug: "time-duration-calculator",
    title: { en: "Time Duration Calculator", tr: "Saat Aralığı Hesaplama" },
    description: {
      en: "Calculate the duration between two times, including overnight shifts.",
      tr: "Gece yarısını aşan vardiyalar dahil iki saat arasındaki süreyi hesapla.",
    },
  },
] as const;
export function getCalculatorTool(slug: string) {
  return calculatorTools.find((tool) => tool.slug === slug);
}
