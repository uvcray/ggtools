"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Search, ArrowUpRight } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { textTools } from "@/config/text-tools";
import { calculatorTools } from "@/config/calculator-tools";
import { imageTools } from "@/config/image-tools";
import { pdfTools } from "@/config/pdf-tools";

export function ToolSearch() {
  const locale = useLocale() === "tr" ? "tr" : "en";
  const t = useTranslations("Home");
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const tools = useMemo(() => [
    ...textTools.map((tool) => ({ ...tool, href: `/tools/${tool.slug}` })),
    ...calculatorTools.map((tool) => ({ ...tool, href: `/calculators/${tool.slug}` })),
    ...imageTools.map((tool) => ({ ...tool, href: `/images/${tool.slug}` })),
    ...pdfTools.map((tool) => ({ ...tool, href: `/pdf/${tool.slug}` }))
  ], []);
  const results = useMemo(() => {
    const normalized = query.trim().toLocaleLowerCase(locale === "tr" ? "tr-TR" : "en-US");
    if (!normalized) return [];
    return tools.filter((tool) => `${tool.title[locale]} ${tool.description[locale]} ${tool.slug}`
      .toLocaleLowerCase(locale === "tr" ? "tr-TR" : "en-US").includes(normalized)).slice(0, 6);
  }, [locale, query, tools]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        inputRef.current?.focus();
        setOpen(true);
      }
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return <div className="tool-search-wrap">
    <div className="search-shell">
      <Search size={19}/>
      <input ref={inputRef} aria-label={t("searchPlaceholder")} placeholder={t("searchPlaceholder")} value={query}
        onChange={(event) => { setQuery(event.target.value); setOpen(true); }}
        onFocus={() => setOpen(true)} onKeyDown={(event) => { if(event.key==="Escape") setOpen(false); }}/>
      <kbd>⌘ K</kbd>
    </div>
    <p className="search-hint">{t("searchHint")}</p>
    {open && query.trim() ? <div className="search-results" role="listbox">
      {results.length ? results.map((tool) => <Link href={tool.href} className="search-result" key={tool.slug} onClick={() => {setOpen(false);setQuery("");}}>
        <span><strong>{tool.title[locale]}</strong><small>{tool.description[locale]}</small></span><ArrowUpRight size={16}/>
      </Link>) : <p className="search-no-results">{t("noSearchResults")}</p>}
    </div> : null}
  </div>;
}
