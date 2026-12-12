import { FileText, Image as ImageIcon, Type, Calculator, WandSparkles, Code2, type LucideIcon } from "lucide-react";
export type Category = { id:"pdf"|"image"|"text"|"calculators"|"generators"|"developer"; count:number; icon:LucideIcon; accent:string };
export const categories:Category[]=[
{id:"pdf",count:6,icon:FileText,accent:"blue"},
{id:"image",count:6,icon:ImageIcon,accent:"violet"},
{id:"text",count:6,icon:Type,accent:"cyan"},
{id:"calculators",count:6,icon:Calculator,accent:"amber"},
{id:"generators",count:3,icon:WandSparkles,accent:"pink"},
{id:"developer",count:3,icon:Code2,accent:"green"}
];