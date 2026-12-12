export const calculatorTools = [
  { slug: "percentage-calculator", title: { en: "Percentage Calculator", tr: "Yüzde Hesaplama" }, description: { en: "Calculate a percentage of a value or find what percentage one value is of another.", tr: "Bir sayının yüzdesini hesapla veya bir değerin diğerinin yüzde kaçı olduğunu bul." } },
  { slug: "discount-calculator", title: { en: "Discount Calculator", tr: "İndirim Hesaplama" }, description: { en: "Calculate the final price and savings after a discount.", tr: "İndirim sonrası fiyatı ve kazancını hesapla." } },
  { slug: "vat-calculator", title: { en: "VAT Calculator", tr: "KDV Hesaplama" }, description: { en: "Calculate VAT from a net price or extract it from a gross price.", tr: "Net fiyata KDV ekle veya brüt fiyattan KDV tutarını ayır." } },
  { slug: "tip-calculator", title: { en: "Tip Calculator", tr: "Bahşiş Hesaplama" }, description: { en: "Calculate a tip, total bill and split amount per person.", tr: "Bahşişi, toplam hesabı ve kişi başı tutarı hesapla." } },
  { slug: "date-difference-calculator", title: { en: "Date Difference Calculator", tr: "İki Tarih Arası Hesaplama" }, description: { en: "Find the elapsed number of days between two dates.", tr: "İki tarih arasında geçen gün sayısını bul." } },
  { slug: "compound-interest-calculator", title: { en: "Compound Interest Calculator", tr: "Bileşik Faiz Hesaplama" }, description: { en: "Estimate compound growth using a rate and compounding frequency.", tr: "Faiz oranı ve bileşikleşme sıklığıyla birikimin büyümesini hesapla." } },
  { slug: "unit-converter", title: { en: "Unit Converter", tr: "Birim Dönüştürücü" }, description: { en: "Convert length, weight, volume, area, speed and digital storage units.", tr: "Uzunluk, ağırlık, hacim, alan, hız ve dijital depolama birimlerini dönüştür." } }
] as const;
export function getCalculatorTool(slug:string) { return calculatorTools.find((tool)=>tool.slug===slug); }
