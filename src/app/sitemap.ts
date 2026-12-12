import type { MetadataRoute } from "next";
import { textTools } from "@/config/text-tools";
import { calculatorTools } from "@/config/calculator-tools";
import { imageTools } from "@/config/image-tools";
import { pdfTools } from "@/config/pdf-tools";
import { generatorTools } from "@/config/generator-tools";
import { developerTools } from "@/config/developer-tools";
const base="https://gunestools.vercel.app";
const paths=["","/tools","/tools/text","/calculators","/images","/pdf","/generators","/developer","/about","/privacy","/terms",...textTools.map(x=>"/tools/"+x.slug),...calculatorTools.map(x=>"/calculators/"+x.slug),...imageTools.map(x=>"/images/"+x.slug),...pdfTools.map(x=>"/pdf/"+x.slug),...generatorTools.map(x=>"/generators/"+x.slug),...developerTools.map(x=>"/developer/"+x.slug)];
export default function sitemap():MetadataRoute.Sitemap{return paths.flatMap(path=>[{url:base+path,changeFrequency:"monthly" as const,priority:path===""?1:path.split("/").length<=2?.8:.65},{url:base+"/tr"+path,changeFrequency:"monthly" as const,priority:path===""?1:path.split("/").length<=2?.8:.65}]);}
