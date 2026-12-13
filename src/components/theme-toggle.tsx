"use client";

import { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useLocale } from "next-intl";

const subscribe = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const locale = useLocale();
  const mounted = useSyncExternalStore(subscribe, getClientSnapshot, getServerSnapshot);
  if (!mounted) return <div className="theme-toggle" aria-hidden="true" />;

  const next = theme === "dark" ? "light" : "dark";
  const Icon = theme === "dark" ? Moon : Sun;
  return (
    <button className="theme-toggle" type="button" onClick={() => setTheme(next)}
      aria-label={locale==="tr"?`Tema: ${theme}. ${next} temaya geç.`:locale==="ru"?`Тема: ${theme}. Переключить на тему «${next}».`:`Theme: ${theme}. Switch to ${next} theme.`} title={locale==="tr"?`Tema: ${theme}`:locale==="ru"?`Тема: ${theme}`:`Theme: ${theme}`}>
      <Icon size={17} strokeWidth={1.8} />
    </button>
  );
}
