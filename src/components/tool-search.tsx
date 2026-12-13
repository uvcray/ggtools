"use client";
import {useEffect,useMemo,useRef,useState} from "react";
import {Search,ArrowUpRight} from "lucide-react";
import {useLocale,useTranslations} from "next-intl";
import {Link,useRouter} from "@/i18n/navigation";
import {textTools} from "@/config/text-tools";
import {calculatorTools} from "@/config/calculator-tools";
import {imageTools} from "@/config/image-tools";
import {pdfTools} from "@/config/pdf-tools";
import {developerTools} from "@/config/developer-tools";

function normalizeSearch(value:string,locale:"en"|"tr"|"ru"){
  const language=locale==="tr"?"tr-TR":locale==="ru"?"ru-RU":"en-US";
  return value.normalize("NFD").replace(/\p{M}/gu,"").toLocaleLowerCase(language).replace(/ı/g,"i");
}

export function ToolSearch(){
  const activeLocale=useLocale();
  const locale=activeLocale==="tr"?"tr":activeLocale==="ru"?"ru":"en";
  const t=useTranslations("Home");
  const router=useRouter();
  const [query,setQuery]=useState("");
  const [open,setOpen]=useState(false);
  const [activeIndex,setActiveIndex]=useState(0);
  const wrapperRef=useRef<HTMLDivElement>(null);
  const inputRef=useRef<HTMLInputElement>(null);
  const listId="tool-search-results";

  const tools=useMemo(()=>[
    ...textTools.map(tool=>({...tool,href:`/tools/${tool.slug}`})),
    ...calculatorTools.map(tool=>({...tool,href:`/calculators/${tool.slug}`})),
    ...imageTools.map(tool=>({...tool,href:`/images/${tool.slug}`})),
    ...pdfTools.map(tool=>({...tool,href:`/pdf/${tool.slug}`})),
    ...developerTools.map(tool=>({...tool,href:`/developer/${tool.slug}`}))
  ],[]);

  const results=useMemo(()=>{
    const normalized=normalizeSearch(query.trim(),locale);
    if(!normalized)return [];
    return tools.filter(tool=>normalizeSearch(`${tool.title[locale]} ${tool.description[locale]} ${tool.slug}`,locale).includes(normalized)).slice(0,6);
  },[locale,query,tools]);

  useEffect(()=>{
    const onKeyDown=(event:KeyboardEvent)=>{
      if((event.metaKey||event.ctrlKey)&&event.key.toLowerCase()==="k"){
        event.preventDefault();inputRef.current?.focus();setOpen(true);
      }
      if(event.key==="Escape")setOpen(false);
    };
    const onPointerDown=(event:PointerEvent)=>{
      if(event.target instanceof Node&&!wrapperRef.current?.contains(event.target))setOpen(false);
    };
    window.addEventListener("keydown",onKeyDown);
    document.addEventListener("pointerdown",onPointerDown);
    return()=>{
      window.removeEventListener("keydown",onKeyDown);
      document.removeEventListener("pointerdown",onPointerDown);
    };
  },[]);

  const effectiveActiveIndex=results.length?Math.min(activeIndex,results.length-1):-1;

  const selectResult=()=>{
    if(effectiveActiveIndex<0||!results[effectiveActiveIndex])return;
    router.push(results[effectiveActiveIndex].href);
    setOpen(false);setQuery("");setActiveIndex(-1);
  };

  return <div className="tool-search-wrap" ref={wrapperRef}>
    <div className="search-shell">
      <Search size={19} aria-hidden="true"/>
      <input
        ref={inputRef}
        role="combobox"
        aria-label={t("searchPlaceholder")}
        aria-autocomplete="list"
        aria-expanded={open&&Boolean(query.trim())}
        aria-controls={listId}
        aria-activedescendant={open&&effectiveActiveIndex>=0? `tool-search-option-${effectiveActiveIndex}`:undefined}
        placeholder={t("searchPlaceholder")}
        value={query}
        onChange={event=>{setQuery(event.target.value);setActiveIndex(0);setOpen(true);}}
        onFocus={()=>setOpen(true)}
        onKeyDown={event=>{
          if(event.key==="Escape"){setOpen(false);setActiveIndex(-1);}
          else if(event.key==="ArrowDown"&&results.length){event.preventDefault();setOpen(true);setActiveIndex(index=>Math.min(index+1,results.length-1));}
          else if(event.key==="ArrowUp"&&results.length){event.preventDefault();setOpen(true);setActiveIndex(index=>Math.max(index-1,0));}
          else if(event.key==="Enter"&&open){event.preventDefault();selectResult();}
        }}
      />
      <kbd aria-hidden="true">⌘ K</kbd>
    </div>
    <p className="search-hint">{t("searchHint")}</p>
    {open&&query.trim()?<div className="search-results" id={listId} role="listbox" aria-label={t("searchPlaceholder")}>
      {results.length?results.map((tool,index)=><Link
        href={tool.href}
        className={`search-result${index===effectiveActiveIndex?" search-result-active":""}`}
        key={tool.slug}
        id={`tool-search-option-${index}`}
        role="option"
        aria-selected={index===effectiveActiveIndex}
        onMouseEnter={()=>setActiveIndex(index)}
        onClick={()=>{setOpen(false);setQuery("");setActiveIndex(-1);}}
      >
        <span><strong>{tool.title[locale]}</strong><small>{tool.description[locale]}</small></span>
        <ArrowUpRight size={16} aria-hidden="true"/>
      </Link>):<p className="search-no-results" role="status">{t("noSearchResults")}</p>}
    </div>:null}
  </div>;
}
