"use client";

import { useEffect, useRef, useState } from "react";
import type { Lang } from "@/content/portfolio";
import type { UI } from "@/content/ui";
import { setLang, type Mode } from "@/lib/stores";
import { Icon } from "./Icon";

type Props = { lang: Lang; t: UI; mode: Mode; onSearch: () => void };
const anchors = ["inicio", "projetos", "pesquisa", "experiencia", "certificacoes", "contato"];

export function TopBar({ lang, t, mode, onSearch }: Props) {
  const [current, setCurrent] = useState("inicio");
  const menu = useRef<HTMLDetailsElement>(null);
  const header = useRef<HTMLElement>(null);
  const neural = mode === "neural";
  useEffect(() => {
    const sections = anchors.map((id) => document.getElementById(id));
    function track() {
      const visible = sections.filter(
        (section) => section && section.getBoundingClientRect().top <= innerHeight * 0.35,
      );
      setCurrent(visible.at(-1)?.id ?? "inicio");
      header.current?.toggleAttribute("data-scrolled", window.scrollY > 32);
    }
    function dismiss(e: Event) {
      if (menu.current && !menu.current.contains(e.target as Node)) menu.current.open = false;
    }
    track();
    window.addEventListener("scroll", track, { passive: true });
    window.addEventListener("resize", track);
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    return () => {
      window.removeEventListener("scroll", track);
      window.removeEventListener("resize", track);
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
    };
  }, [mode]);
  const links = [t.start, t.projects, t.research, t.experience, t.certifications].map((label, i) => (
    <a key={label} href={`#${anchors[i]}`} aria-current={current === anchors[i] ? "location" : undefined}>
      {label}
    </a>
  ));
  return (
    <header ref={header} className="mast">
      <div className="frame mast-inner">
        <a className="mark" href="#inicio" aria-label={`Arthur Gonçalves · ${t.start}`}>
          <svg width="60" height="32" viewBox="0 0 64 32" fill="currentColor" aria-hidden="true">
            <path d="M0 29 16 3h8l8 26h-7.8l-1.4-5.2h-9l3.4-5.9h4.1l-1.9-7L8.2 29Z" />
            <path d="M53.6 8.5a15 15 0 0 0-12.4-6C32.8 2.5 26.9 8 26.9 16c0 8.3 6.2 13.6 14.8 13.6 5.4 0 9.2-1.8 12.5-4.4V13.6H41v5.5h6.4v3a11 11 0 0 1-5.5 1.3c-4.7 0-7.8-3-7.8-7.5 0-4.1 3.1-7.3 7.4-7.3a9.1 9.1 0 0 1 7.2 3.4Z" />
            <circle cx="60.5" cy="25.9" r="3.4" fill="var(--accent)" />
          </svg>
        </a>
        {neural ? (
          <a className="back-site" href="#inicio">
            <Icon name="left" size={16} />
            {t.returnSite}
          </a>
        ) : (
          <nav className="site-links" aria-label={t.navigation}>
            {links}
          </nav>
        )}
        <div className="tools">
          <button
            className="search-trigger js"
            aria-label={t.search}
            aria-keyshortcuts="Control+K Meta+K"
            title={`${t.searchShort} (Ctrl K)`}
            onClick={onSearch}
          >
            <Icon name="search" size={20} />
          </button>
          <div className="language js" role="group" aria-label={t.langLabel}>
            <button aria-pressed={lang === "pt"} lang="pt-BR" onClick={() => setLang("pt")}>
              PT
            </button>
            <span aria-hidden="true">/</span>
            <button aria-pressed={lang === "en"} lang="en" onClick={() => setLang("en")}>
              EN
            </button>
          </div>
          {!neural && (
            <>
              <a className="contact-link" href="#contato">
                {t.contact}
                <Icon name="arrow" size={16} />
              </a>
              <details
                className="mobile-menu"
                ref={menu}
                onKeyDown={(e) => {
                  if (e.key === "Escape") {
                    e.currentTarget.open = false;
                    e.currentTarget.querySelector("summary")?.focus();
                  }
                }}
              >
                <summary aria-label={t.menu}>
                  <Icon name="menu" size={23} />
                  <Icon name="close" size={23} />
                </summary>
                <nav
                  aria-label={t.navigation}
                  onClick={() => {
                    if (menu.current) menu.current.open = false;
                  }}
                >
                  {links}
                  <a href="#contato">{t.contact}</a>
                </nav>
              </details>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
