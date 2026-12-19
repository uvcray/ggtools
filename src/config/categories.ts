import { FileText, Image as ImageIcon, Calculator, Code2, type LucideIcon } from "lucide-react";
import { pdfTools } from "./pdf-tools";
import { imageTools } from "./image-tools";
import { textTools } from "./text-tools";
import { calculatorTools } from "./calculator-tools";
import { developerTools } from "./developer-tools";

export type Category = {
  id: "pdf" | "image" | "text" | "calculators" | "developer";
  count: number;
  icon: LucideIcon;
  accent: string;
};
export const categories: Category[] = [
  { id: "pdf", count: pdfTools.length, icon: FileText, accent: "red" },
  { id: "image", count: imageTools.length, icon: ImageIcon, accent: "violet" },
  { id: "text", count: textTools.length, icon: FileText, accent: "cyan" },
  { id: "calculators", count: calculatorTools.length, icon: Calculator, accent: "amber" },
  { id: "developer", count: developerTools.length, icon: Code2, accent: "green" },
];
export const totalToolCount = categories.reduce((sum, category) => sum + category.count, 0);
