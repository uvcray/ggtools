"use client";

import { useMemo, useState } from "react";
import { Copy, RotateCcw } from "lucide-react";

type Props = { slug: string; locale: "en" | "tr" };
const copy = {
  en: {
    input: "Input text", output: "Result", placeholder: "Type or paste your text here…",
    second: "Second text", secondPlaceholder: "Paste the text to compare…",
    copy: "Copy result", copied: "Copied", clear: "Clear", words: "Words", characters: "Characters",
    charactersNoSpaces: "Characters (no spaces)", sentences: "Sentences", paragraphs: "Paragraphs",
    upper: "UPPERCASE", lower: "lowercase", title: "Title Case", sentence: "Sentence case",
    removed: "Duplicate lines removed", changed: "Changed lines are highlighted below.",
    added: "Added", deleted: "Removed", empty: "Your result will appear here.",
    slugHint: "Use the result in page URLs, filenames or content management systems.",
    find: "Find", replaceWith: "Replace with", ascending: "A to Z", descending: "Z to A", charactersMode: "Characters", wordsMode: "Words", linesMode: "Lines"
  },
  tr: {
    input: "Giriş metni", output: "Sonuç", placeholder: "Metnini buraya yaz veya yapıştır…",
    second: "İkinci metin", secondPlaceholder: "Karşılaştırmak istediğin metni yapıştır…",
    copy: "Sonucu kopyala", copied: "Kopyalandı", clear: "Temizle", words: "Kelime", characters: "Karakter",
    charactersNoSpaces: "Karakter (boşluksuz)", sentences: "Cümle", paragraphs: "Paragraf",
    upper: "BÜYÜK HARF", lower: "küçük harf", title: "Başlık Biçimi", sentence: "Cümle biçimi",
    removed: "Tekrarlanan satır silindi", changed: "Değişen satırlar aşağıda vurgulanır.",
    added: "Eklendi", deleted: "Silindi", empty: "Sonuç burada görünecek.",
    slugHint: "Sonucu sayfa URL'lerinde, dosya adlarında veya içerik yönetim sistemlerinde kullan.",
    find: "Aranacak metin", replaceWith: "Yeni metin", ascending: "A'dan Z'ye", descending: "Z'den A'ya", charactersMode: "Karakterler", wordsMode: "Kelimeler", linesMode: "Satırlar"
  }
};

function makeSlug(value: string) {
  return value.toLocaleLowerCase("tr-TR").normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/ı/g, "i").replace(/ğ/g, "g").replace(/ü/g, "u")
    .replace(/ş/g, "s").replace(/ö/g, "o").replace(/ç/g, "c")
    .replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
}
function titleCase(value: string, locale: "en" | "tr") {
  const language = locale === "tr" ? "tr-TR" : "en-US";
  return value.toLocaleLowerCase(language).replace(/(^|[\s-])([\p{L}\p{N}])/gu, (m) => m.toLocaleUpperCase(language));
}
function diffLines(a: string, b: string) {
  const left = a.split("\n"); const right = b.split("\n");
  const rows: { kind: "same" | "added" | "removed"; text: string }[] = [];
  const max = Math.max(left.length, right.length);
  for (let i = 0; i < max; i++) {
    if (left[i] === right[i]) { if (left[i] !== undefined) rows.push({ kind: "same", text: left[i] }); }
    else {
      if (left[i] !== undefined) rows.push({ kind: "removed", text: left[i] });
      if (right[i] !== undefined) rows.push({ kind: "added", text: right[i] });
    }
  }
  return rows;
}

export function TextToolWorkspace({ slug, locale }: Props) {
  const t = copy[locale];
  const [value, setValue] = useState("");
  const [second, setSecond] = useState("");
  const [mode, setMode] = useState<"upper" | "lower" | "title" | "sentence">("upper");
  const [copied, setCopied] = useState(false);
  const [findText, setFindText] = useState("");
  const [replaceText, setReplaceText] = useState("");
  const [descending, setDescending] = useState(false);
  const [reverseMode, setReverseMode] = useState<"characters"|"words"|"lines">("characters");
  const stats = useMemo(() => {
    const trimmed = value.trim();
    return {
      words: trimmed ? (trimmed.match(/\S+/g) || []).length : 0,
      chars: Array.from(value).length,
      noSpaces: Array.from(value.replace(/\\s/g, "")).length,
      sentences: (value.match(/[^.!?]+[.!?]+|[^.!?]+$/g) || []).filter((s) => s.trim()).length,
      paragraphs: trimmed ? trimmed.split(/\n\s*\n/).filter((s) => s.trim()).length : 0
    };
  }, [value]);

  const result = useMemo(() => {
    if (slug === "case-converter") {
      if (mode === "upper") return value.toLocaleUpperCase(locale === "tr" ? "tr-TR" : "en-US");
      if (mode === "lower") return value.toLocaleLowerCase(locale === "tr" ? "tr-TR" : "en-US");
      if (mode === "title") return titleCase(value, locale);
      return value.toLocaleLowerCase(locale === "tr" ? "tr-TR" : "en-US").replace(/(^\s*\p{L}|[.!?]\s+\p{L})/gu, (m) => m.toLocaleUpperCase(locale === "tr" ? "tr-TR" : "en-US"));
    }
    if (slug === "remove-extra-spaces") return value.split("\n").map((line) => line.replace(/[\t ]+/g, " ").trim()).join("\n").replace(/\n{3,}/g, "\n\n");
    if (slug === "duplicate-line-remover") {
      const seen = new Set<string>();
      return value.split("\n").filter((line) => {
        const key = line.trim();
        if (!key || seen.has(key)) return false;
        seen.add(key); return true;
      }).join("\n");
    }
    if (slug === "slug-generator") return makeSlug(value);
    if (slug === "find-replace") return findText ? value.split(findText).join(replaceText) : value;
    if (slug === "line-sorter") return value.split("\n").sort((a,b) => a.localeCompare(b, locale==="tr"?"tr":"en",{sensitivity:"base"}) * (descending ? -1 : 1)).join("\n");
    if (slug === "text-reverser") {
      if (reverseMode === "words") return value.split(/(\s+)/).filter(Boolean).reverse().join("");
      if (reverseMode === "lines") return value.split("\n").reverse().join("\n");
      return Array.from(value).reverse().join("");
    }
    return value;
  }, [slug, value, mode, locale, findText, replaceText, descending, reverseMode]);

  const handleCopy = async () => {
    const text = slug === "text-diff" ? diffLines(value, second).map((r) => (r.kind === "added" ? "+ " : r.kind === "removed" ? "- " : "  ") + r.text).join("\n") : result;
    await navigator.clipboard.writeText(text);
    setCopied(true); window.setTimeout(() => setCopied(false), 1600);
  };

  return <div className="workspace-card">
    <div className="workspace-heading"><div><span className="workspace-label">{t.input}</span><p>{slug === "text-diff" ? t.changed : t.placeholder}</p></div><button className="text-button" onClick={() => { setValue(""); setSecond(""); }}>{<RotateCcw size={14}/>} {t.clear}</button></div>
    <label className="sr-only" htmlFor="primary-text">{t.input}</label>
    <textarea id="primary-text" className="tool-textarea" value={value} onChange={(e) => setValue(e.target.value)} placeholder={t.placeholder} spellCheck={false}/>
    {slug === "text-diff" ? <>
      <div className="workspace-heading second-heading"><div><span className="workspace-label">{t.second}</span></div></div>
      <textarea className="tool-textarea" value={second} onChange={(e) => setSecond(e.target.value)} placeholder={t.secondPlaceholder} spellCheck={false}/>
      <div className="diff-result">{diffLines(value, second).map((row, i) => <div className={`diff-row diff-${row.kind}`} key={i}><span>{row.kind === "added" ? "+" : row.kind === "removed" ? "−" : " "}</span><code>{row.text || " "}</code></div>)}</div>
    </> : null}
    {slug === "word-counter" ? <div className="stats-grid">{[[t.words,stats.words],[t.characters,stats.chars],[t.charactersNoSpaces,stats.noSpaces],[t.sentences,stats.sentences],[t.paragraphs,stats.paragraphs]].map(([label,n])=><div className="stat-box" key={label}><strong>{n}</strong><span>{label}</span></div>)}</div> : null}
    {slug === "case-converter" ? <div className="mode-row">{(["upper","lower","title","sentence"] as const).map((m)=><button key={m} className={mode===m?"mode-button active":"mode-button"} onClick={()=>setMode(m)}>{t[m]}</button>)}</div> : null}
    {slug === "find-replace" ? <div className="calc-fields text-transform-fields"><label className="calc-field"><span>{t.find}</span><input value={findText} onChange={e=>setFindText(e.target.value)}/></label><label className="calc-field"><span>{t.replaceWith}</span><input value={replaceText} onChange={e=>setReplaceText(e.target.value)}/></label></div> : null}
    {slug === "line-sorter" ? <div className="mode-row"><button className={!descending?"mode-button active":"mode-button"} onClick={()=>setDescending(false)}>{t.ascending}</button><button className={descending?"mode-button active":"mode-button"} onClick={()=>setDescending(true)}>{t.descending}</button></div> : null}
    {slug === "text-reverser" ? <div className="mode-row">{(["characters","words","lines"] as const).map(m=><button key={m} className={reverseMode===m?"mode-button active":"mode-button"} onClick={()=>setReverseMode(m)}>{t[`${m}Mode` as keyof typeof t]}</button>)}</div> : null}
    {slug !== "word-counter" && slug !== "text-diff" ? <div className="result-area"><div className="workspace-heading"><span className="workspace-label">{t.output}</span><button className="text-button" onClick={handleCopy}><Copy size={14}/>{copied?t.copied:t.copy}</button></div><pre className="result-text">{result || t.empty}</pre>{slug==="slug-generator"?<p className="tool-hint">{t.slugHint}</p>:null}</div> : null}
    {slug === "text-diff" ? <div className="workspace-actions"><button className="primary-button" onClick={handleCopy}><Copy size={15}/>{copied?t.copied:t.copy}</button></div> : null}
  </div>;
}
