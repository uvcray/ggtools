import type {MetadataRoute} from "next";
import {textTools} from "@/config/text-tools";
import {calculatorTools} from "@/config/calculator-tools";
import {imageTools} from "@/config/image-tools";
import {pdfTools} from "@/config/pdf-tools";
import {developerTools} from "@/config/developer-tools";
import {routing} from "@/i18n/routing";
const base="https://raykit.online";
const translatedPaths=["","/about","/privacy","/terms"];
const toolListingPaths=["/tools","/tools/text","/calculators","/images","/pdf","/developer"];
const toolPaths=[...textTools.map(x=>"/tools/"+x.slug),...calculatorTools.map(x=>"/calculators/"+x.slug),...imageTools.map(x=>"/images/"+x.slug),...pdfTools.map(x=>"/pdf/"+x.slug),...developerTools.map(x=>"/developer/"+x.slug)];
export const dynamic="force-static";
export default function sitemap():MetadataRoute.Sitemap{
 const locales=["en","tr"] as const;
 const make=(path:string,priority:number)=>locales.map(locale=>({url:base+"/"+locale+path,changeFrequency:"monthly" as const,priority,alternates:{languages:{en:base+"/en"+path,tr:base+"/tr"+path,"x-default":base+"/en"+path}}}));
 return [...translatedPaths.flatMap(path=>make(path,path===""?1:0.8)),...toolListingPaths.flatMap(path=>make(path,0.8)),...toolPaths.flatMap(path=>make(path,0.65))];
}
