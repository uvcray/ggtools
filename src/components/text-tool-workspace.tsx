"use client";

import { useMemo, useState } from "react";
import { Copy, RotateCcw } from "lucide-react";
import { diffLines } from "@/lib/text-diff";

type Props = { slug: string; locale: "en" | "tr" | "ru" };
const copy = {
  en: { input: "Input text", output: "Result", placeholder: "Type or paste your text here…", second: "Second text", secondPlaceholder: "Paste the text to compare…", copy: "Copy result", copied: "Copied", clear: "Clear", changed: "Changed lines are highlighted below.", empty: "Your result will appear here.", slugHint: "Use the result in page URLs, filenames or content management systems." },
  tr: { input: "Giriş metni", output: "Sonuç", placeholder: "Metnini buraya yaz veya yapıştır…", second: "İkinci metin", secondPlaceholder: "Karşılaştırmak istediğin metni yapıştır…", copy: "Sonucu kopyala", copied: "Kopyalandı", clear: "Temizle", changed: "Değişen satırlar aşağıda vurgulanır.", empty: "Sonuç burada görünecek.", slugHint: "Sonucu sayfa URL'lerinde, dosya adlarında veya içerik yönetim sistemlerinde kullan." },
   ru: { input:"Исходный текст", output:"Результат", placeholder:"Введите или вставьте текст…", second:"Второй текст", secondPlaceholder:"Вставьте текст для сравнения…", copy:"Скопировать результат", copied:"Скопировано", clear:"Очистить", changed:"Изменённые строки выделены ниже.", empty:"Здесь появится результат.", slugHint:"Используйте результат в URL страниц, именах файлов или системах управления контентом." }
};

function makeSlug(value: string, locale: "en" | "tr" | "ru") {
  return value.toLocaleLowerCase(locale === "tr" ? "tr-TR" : locale === "ru" ? "ru-RU" : "en-US").normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/ı/g, "i").replace(/ğ/g, "g").replace(/ü/g, "u")
    .replace(/ş/g, "s").replace(/ö/g, "o").replace(/ç/g, "c")
    .replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
}
export function TextToolWorkspace({ slug, locale }: Props) {
  const t = copy[locale];
  const [value, setValue] = useState("");
  const [second, setSecond] = useState("");
  const [copied, setCopied] = useState(false);
  const result = useMemo(() => slug === "slug-generator" ? makeSlug(value, locale) : "", [slug, value, locale]);
  const diff = useMemo(() => diffLines(value, second), [value, second]);
  const handleCopy = async () => {
    const text = slug === "text-diff" ? diff.map((row) => (row.kind === "added" ? "+ " : row.kind === "removed" ? "- " : "  ") + row.text).join("\n") : result;
    await navigator.clipboard.writeText(text);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  };

  return <div className="workspace-card">
    <div className="workspace-heading"><div><span className="workspace-label">{t.input}</span><p>{slug === "text-diff" ? t.changed : t.placeholder}</p></div><button className="text-button" onClick={() => { setValue(""); setSecond(""); }}>{<RotateCcw size={14}/>} {t.clear}</button></div>
    <label className="sr-only" htmlFor="primary-text">{t.input}</label>
    <textarea id="primary-text" className="tool-textarea" value={value} onChange={(e) => setValue(e.target.value)} placeholder={t.placeholder} spellCheck={false}/>
    {slug === "text-diff" ? <>
      <div className="workspace-heading second-heading"><div><span className="workspace-label">{t.second}</span></div></div>
      <textarea className="tool-textarea" value={second} onChange={(e) => setSecond(e.target.value)} placeholder={t.secondPlaceholder} spellCheck={false}/>
      <div className="diff-result">{diff.map((row, i) => <div className={`diff-row diff-${row.kind}`} key={i}><span>{row.kind === "added" ? "+" : row.kind === "removed" ? "−" : " "}</span><code>{row.text || " "}</code></div>)}</div>
      <div className="workspace-actions"><button className="primary-button" onClick={handleCopy}><Copy size={15}/>{copied?t.copied:t.copy}</button></div>
    </> : <div className="result-area"><div className="workspace-heading"><span className="workspace-label">{t.output}</span><button className="text-button" onClick={handleCopy}><Copy size={14}/>{copied?t.copied:t.copy}</button></div><pre className="result-text">{result || t.empty}</pre><p className="tool-hint">{t.slugHint}</p></div>}
  </div>;
}
