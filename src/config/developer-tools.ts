export const developerTools = [
  {
    slug: "json-formatter",
    title: { en: "JSON Formatter", tr: "JSON Biçimlendirici" },
    description: {
      en: "Format, minify and validate JSON data.",
      tr: "JSON verilerini biçimlendir, küçült ve doğrula.",
    },
  },
  {
    slug: "base64-encoder-decoder",
    title: { en: "Base64 Encoder / Decoder", tr: "Base64 Kodlayıcı / Çözücü" },
    description: {
      en: "Encode and decode UTF-8 text with Base64.",
      tr: "UTF-8 metinleri Base64 ile kodla ve çöz.",
    },
  },
  {
    slug: "url-encoder-decoder",
    title: { en: "URL Encoder / Decoder", tr: "URL Kodlayıcı / Çözücü" },
    description: {
      en: "Encode or decode URL components safely.",
      tr: "URL bileşenlerini güvenli biçimde kodla veya çöz.",
    },
  },
  {
    slug: "csv-json-converter",
    title: { en: "CSV ⇄ JSON", tr: "CSV ⇄ JSON" },
    description: {
      en: "Convert CSV to JSON or JSON to CSV in one workspace.",
      tr: "Tek çalışma alanında CSV'yi JSON'a veya JSON'ı CSV'ye dönüştür.",
    },
  },
  {
    slug: "qr-code-generator",
    title: { en: "QR Code Generator", tr: "QR Kod Oluşturucu" },
    description: {
      en: "Create a downloadable QR code from text or a URL.",
      tr: "Metin veya bağlantıdan indirilebilir QR kod oluştur.",
    },
  },
  {
    slug: "password-generator",
    title: { en: "Password Generator", tr: "Şifre Oluşturucu" },
    description: {
      en: "Generate strong random passwords in your browser.",
      tr: "Tarayıcında güçlü ve rastgele şifreler oluştur.",
    },
  },
  {
    slug: "uuid-generator",
    title: { en: "UUID Generator", tr: "UUID Oluşturucu" },
    description: {
      en: "Generate one or many UUID v4 identifiers.",
      tr: "Bir veya birden fazla UUID v4 kimliği oluştur.",
    },
  },
  {
    slug: "sha256-hash",
    title: { en: "SHA-256 Hash", tr: "SHA-256 Hash" },
    description: {
      en: "Generate SHA-256 hashes from text or files locally.",
      tr: "Metin veya dosyalardan yerel olarak SHA-256 özeti üret.",
    },
  },
  {
    slug: "jwt-decoder",
    title: { en: "JWT Decoder", tr: "JWT Çözücü" },
    description: {
      en: "Decode JWT header and payload locally without verifying the signature.",
      tr: "JWT başlığını ve yükünü imza doğrulaması yapmadan yerel olarak çöz.",
    },
  },
  {
    slug: "timestamp-converter",
    title: { en: "Timestamp Converter", tr: "Zaman Damgası Dönüştürücü" },
    description: {
      en: "Convert Unix timestamps between seconds, milliseconds and readable dates.",
      tr: "Unix zaman damgalarını saniye, milisaniye ve okunabilir tarihler arasında dönüştür.",
    },
  },
  {
    slug: "regex-tester",
    title: { en: "Regex Tester", tr: "Regex Test Aracı" },
    description: {
      en: "Test regular expressions, flags, matches and capture groups.",
      tr: "Düzenli ifadeleri, bayrakları, eşleşmeleri ve yakalama gruplarını test et.",
    },
  },
] as const;
export function getDeveloperTool(slug: string) {
  return developerTools.find((tool) => tool.slug === slug);
}
