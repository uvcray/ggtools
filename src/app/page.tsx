import Link from "next/link";
import { ArrowUpRight, Languages } from "lucide-react";
const languages = [
  {code:"en",native:"English",name:"English",region:"Global",flag:"🇬🇧"},
  {code:"tr",native:"Türkçe",name:"Turkish",region:"Türkiye",flag:"🇹🇷"},
  {code:"es",native:"Español",name:"Spanish",region:"Español",flag:"🇪🇸"},
  {code:"ar",native:"العربية",name:"Arabic",region:"العربية",flag:"🇸🇦",dir:"rtl"},
  {code:"ru",native:"Русский",name:"Russian",region:"Русский",flag:"🇷🇺"},
  {code:"fr",native:"Français",name:"French",region:"Français",flag:"🇫🇷"}
];
export default function LanguageLandingPage(){
 return <main className="language-landing">
  <div className="language-grid-bg" aria-hidden="true"/>
  <div className="language-landing-inner">
   <div className="language-brand"><span className="brand-mark brand-monogram">gg</span><span>ggtools</span></div>
   <div className="language-intro"><span className="language-eyebrow"><Languages size={14}/> YOUR EVERYDAY TOOLKIT</span><h1>Useful tools.<br/><span>Your language.</span></h1><p>Choose your language to continue. You can change it anytime.</p></div>
   <section className="language-cards" aria-label="Choose your language">
    {languages.map((language,index)=><Link key={language.code} href={`/${language.code}`} lang={language.code} dir="ltr" className={`language-card language-card-${index+1}`}>
      <span className="language-flag" aria-hidden="true">{language.flag}</span><span className="language-card-copy" dir={language.dir||"ltr"}><strong>{language.native}</strong><small>{language.name} · {language.region}</small></span><ArrowUpRight size={18} className="language-card-arrow"/>
    </Link>)}
   </section>
   <p className="language-footnote">PDF · IMAGE · TEXT · CALCULATORS · DEVELOPER TOOLS</p>
  </div>
 </main>;
}