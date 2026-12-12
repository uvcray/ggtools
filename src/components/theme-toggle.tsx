"use client";

import { useSyncExternalStore } from "react";
import { Monitor, Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

const subscribe = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(subscribe, getClientSnapshot, getServerSnapshot);
  if (!mounted) return <div className="theme-toggle" aria-hidden="true" />;

  const next = theme === "light" ? "dark" : theme === "dark" ? "system" : "light";
  const Icon = theme === "light" ? Sun : theme === "dark" ? Moon : Monitor;
  return (
    <button className="theme-toggle" type="button" onClick={() => setTheme(next)}
      aria-label={`Theme: ${theme}. Switch to ${next} theme.`} title={`Theme: ${theme}`}>
      <Icon size={17} strokeWidth={1.8} />
    </button>
  );
}
