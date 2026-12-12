"use client";
import { useEffect, useState } from "react";
import { Monitor, Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted,setMounted]=useState(false);
  useEffect(()=>setMounted(true),[]);
  if(!mounted) return <div className="theme-toggle" aria-hidden="true"/>;
  const next=theme==="light"?"dark":theme==="dark"?"system":"light";
  const Icon=theme==="light"?Sun:theme==="dark"?Moon:Monitor;
  return <button className="theme-toggle" type="button" onClick={()=>setTheme(next)} aria-label={`Theme: ${theme}. Switch to ${next} theme.`} title={`Theme: ${theme}`}><Icon size={17}/></button>;
}