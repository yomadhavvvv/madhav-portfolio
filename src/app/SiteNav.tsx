"use client";

import Link from "next/link";
import { type CSSProperties, useMemo, useState } from "react";
import ThemeToggle from "./ThemeToggle";

function WobbleText({ children }: { children: string }) {
  return (
    <span className="wobble-text" aria-label={children}>
      {Array.from(children).map((char, index) => (
        <span
          aria-hidden="true"
          className="wobble-char"
          style={{ "--char-index": index } as CSSProperties}
          key={`${char}-${index}`}
        >
          {char === " " ? "\u00a0" : char}
        </span>
      ))}
    </span>
  );
}

function Doodle({ kind }: { kind: "work" | "stack" | "about" | "contact" }) {
  const common = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2.1,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  return (
    <svg className={`doodle doodle-${kind}`} viewBox="0 0 32 32" aria-hidden="true">
      {kind === "work" && (
        <g {...common}>
          <path d="M7 7.5 23.5 5l2 5.2L9 13z" />
          <path d="m15 11 2.8 16.5M18 11.5l-2.8 16" />
        </g>
      )}
      {kind === "stack" && (
        <g {...common}>
          <path d="m16 3 2.1 8.1L26 7l-4.2 7.7 7.7 2.1-8 2.1 4.1 7.7-7.5-4.2L16 30l-2.1-8.1L6 26l4.2-7.7L2.5 16l8-2.1L6.4 6.2l7.5 4.2z" />
        </g>
      )}
      {kind === "about" && (
        <g {...common}>
          <path d="M3.5 12.5c1.8-2.1 8.2-2.6 11-.5 1.2 1.1 1.2 6.8-.1 8-2.2 2-8.2 1.8-10.1-.2-1.1-1.2-1.8-5.9-.8-7.3Z" />
          <path d="M17.5 12c2.1-2 8.5-2.1 10.7.1 1.1 1.2.7 6.8-.7 7.9-2.2 1.8-8.1 1.4-9.7-.7-1-1.3-1.2-5.9-.3-7.3Z" />
          <path d="m14.7 15.5 2.7-.2M3 11 1.5 8.5M28.5 10.5 30 8M10 22l-1 3M23 21.5l1 3" />
        </g>
      )}
      {kind === "contact" && (
        <g {...common}>
          <path d="M4.5 8.5 16 18l11.5-9.5" />
          <path d="M5.5 7h21a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-21a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2Z" />
          <path d="m4 24 8-7M28 24l-8-7" />
        </g>
      )}
    </svg>
  );
}

export default function SiteNav({ compact = false }: { compact?: boolean }) {
  const [open, setOpen] = useState(false);
  const items = useMemo(
    () => [
      { href: "/#work", label: "WORK", kind: "work" as const },
      { href: "/#toolkit", label: "STACK", kind: "stack" as const },
      { href: "/#about", label: "ABOUT", kind: "about" as const },
      { href: "/#contact", label: "CONTACT", kind: "contact" as const },
    ],
    []
  );

  return (
    <header className={`site-nav-wrap${compact ? " compact" : ""}`}>
      <nav className="site-nav wrap" aria-label="Primary navigation">
        <Link className="wordmark" href="/">
          MK<span>°</span>
        </Link>
        <button className="nav-menu-toggle" type="button" onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-controls="primary-nav-list">
          MENU
        </button>
        <div className={`nav-cluster${open ? " is-open" : ""}`} id="primary-nav-list">
          <div className="navlinks">
            {items.map((item) => (
              <a className="nav-pill" href={item.href} key={item.label} onClick={() => setOpen(false)}>
                <Doodle kind={item.kind} />
                <WobbleText>{item.label}</WobbleText>
              </a>
            ))}
          </div>
          <div className="nav-actions">
            <ThemeToggle />
            <a className="nav-resume" href="/Resume.pdf" target="_blank" rel="noopener noreferrer">
              RESUME ↗
            </a>
          </div>
        </div>
      </nav>
    </header>
  );
}
