import { FileText, Image as ImageIcon, Type, Calculator, WandSparkles, Code2, type LucideIcon } from "lucide-react";
export type Category = { id:"pdf"|"image"|"text"|"calculators"|"generators"|"developer"; count:number; icon:LucideIcon; accent:string };
export const categories:Category[]=[
{id:"pdf",count:11,icon:FileText,accent:"blue"},
{id:"image",count:8,icon:ImageIcon,accent:"violet"},
{id:"text",count:10,icon:Type,accent:"cyan"},
{id:"calculators",count:11,icon:Calculator,accent:"amber"},
{id:"generators",count:3,icon:WandSparkles,accent:"pink"},
{id:"developer",count:5,icon:Code2,accent:"green"}
];