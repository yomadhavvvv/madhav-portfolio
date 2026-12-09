"use client";

import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const [theme, setTheme] = useState<"paper" | "ink">("paper");
  useEffect(() => {
    let saved: string | null = null;
    try { saved = window.localStorage.getItem("madhav-theme"); } catch {}
    const initial = saved === "ink" ? "ink" : "paper";
    setTheme(initial);
    document.documentElement.dataset.theme = initial;
  }, []);
  function toggle() {
    const next = theme === "paper" ? "ink" : "paper";
    setTheme(next);
    document.documentElement.dataset.theme = next;
    try { window.localStorage.setItem("madhav-theme", next); } catch {}
  }
  return <button className="theme-toggle" type="button" aria-label={theme === "paper" ? "Switch to ink mode" : "Switch to paper mode"} title={theme === "paper" ? "Switch to ink mode" : "Switch to paper mode"} onClick={toggle}>
    <span className={`theme-glyph ${theme === "paper" ? "is-sun" : "is-moon"}`} aria-hidden="true">
      <svg viewBox="0 0 32 32">
        <g className="sun-shape" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><circle cx="16" cy="16" r="5.2" fill="currentColor" stroke="none"/><path d="M16 2.8v3.1M16 26.1v3.1M2.8 16h3.1M26.1 16h3.1M6.7 6.7l2.2 2.2M23.1 23.1l2.2 2.2M25.3 6.7l-2.2 2.2M8.9 23.1l-2.2 2.2"/></g>
        <path className="moon-shape" d="M23.8 20.7A11.2 11.2 0 0 1 11.3 8.2 11.3 11.3 0 1 0 23.8 20.7Z" fill="currentColor"/>
      </svg>
    </span>
  </button>;
}
