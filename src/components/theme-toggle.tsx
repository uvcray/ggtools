"use client";

import { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useLocale } from "next-intl";

const subscribe = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

export function ThemeToggle() {
  const { theme, resolvedTheme, setTheme } = useTheme();
  const locale = useLocale();
  const mounted = useSyncExternalStore(subscribe, getClientSnapshot, getServerSnapshot);
  if (!mounted) return <div className="theme-toggle" aria-hidden="true" />;

  const current = resolvedTheme ?? theme;
  const next = current === "dark" ? "light" : "dark";
  const currentLabel = locale === "tr" ? (current === "dark" ? "koyu" : "açık") : locale === "ru" ? (current === "dark" ? "тёмная" : "светлая") : current;
  const nextLabel = locale === "tr" ? (next === "dark" ? "koyu" : "açık") : locale === "ru" ? (next === "dark" ? "тёмная" : "светлая") : next;
  const Icon = current === "dark" ? Moon : Sun;
  return (
    <button className="theme-toggle" type="button" onClick={() => setTheme(next)}
      aria-label={locale==="tr"?`Tema: ${currentLabel}. ${nextLabel} temaya geç.`:locale==="ru"?`Тема: ${currentLabel}. Переключить на ${nextLabel} тему.`:`Theme: ${currentLabel}. Switch to ${nextLabel} theme.`} title={locale==="tr"?`Tema: ${currentLabel}`:locale==="ru"?`Тема: ${currentLabel}`:`Theme: ${currentLabel}`}>
      <Icon size={17} strokeWidth={1.8} />
    </button>
  );
}
