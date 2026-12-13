"use client";

import { useSyncExternalStore } from "react";

type Theme = "paper" | "ink";

const THEME_KEY = "madhav-theme";
const THEME_EVENT = "madhav-theme-change";

function getTheme(): Theme {
  return document.documentElement.dataset.theme === "ink"
    ? "ink"
    : "paper";
}

function getServerTheme(): Theme {
  return "paper";
}

function subscribe(callback: () => void) {
  function syncTheme() {
    try {
      const saved = window.localStorage.getItem(THEME_KEY);

      document.documentElement.dataset.theme =
        saved === "ink" ? "ink" : "paper";
    } catch {}

    callback();
  }

  window.addEventListener("storage", syncTheme);
  window.addEventListener(THEME_EVENT, callback);

  syncTheme();

  return () => {
    window.removeEventListener("storage", syncTheme);
    window.removeEventListener(THEME_EVENT, callback);
  };
}

export default function ThemeToggle() {
  const theme = useSyncExternalStore(
    subscribe,
    getTheme,
    getServerTheme
  );

  function toggle() {
    const next: Theme =
      theme === "paper" ? "ink" : "paper";

    document.documentElement.dataset.theme = next;

    try {
      window.localStorage.setItem(THEME_KEY, next);
    } catch {}

    window.dispatchEvent(new Event(THEME_EVENT));
  }

  return (
    <button
      className="theme-toggle"
      type="button"
      aria-label={
        theme === "paper"
          ? "Switch to ink mode"
          : "Switch to paper mode"
      }
      title={
        theme === "paper"
          ? "Switch to ink mode"
          : "Switch to paper mode"
      }
      onClick={toggle}
    >
      <span
        className={`theme-glyph ${
          theme === "paper" ? "is-sun" : "is-moon"
        }`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 32 32">
          <g
            className="sun-shape"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          >
            <circle
              cx="16"
              cy="16"
              r="5.2"
              fill="currentColor"
              stroke="none"
            />
            <path d="M16 2.8v3.1M16 26.1v3.1M2.8 16h3.1M26.1 16h3.1M6.7 6.7l2.2 2.2M23.1 23.1l2.2 2.2M25.3 6.7l-2.2 2.2M8.9 23.1l-2.2 2.2" />
          </g>

          <path
            className="moon-shape"
            d="M23.8 20.7A11.2 11.2 0 0 1 11.3 8.2 11.3 11.3 0 1 0 23.8 20.7Z"
            fill="currentColor"
          />
        </svg>
      </span>
    </button>
  );
}