"use client";

import { useEffect, useRef, useState } from "react";
import { profile, type Lang } from "@/content/portfolio";
import type { UI } from "@/content/ui";
import { useReducedMotion } from "@/lib/stores";
import { Icon } from "../os/Icon";

function LocalTime({ t }: { t: UI }) {
  const [time, setTime] = useState("");
  useEffect(() => {
    const clock = new Intl.DateTimeFormat("pt-BR", {
      timeZone: "America/Sao_Paulo",
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23",
    });
    const update = () => setTime(clock.format(new Date()));
    update();
    const timer = setInterval(update, 15000);
    return () => clearInterval(timer);
  }, []);
  return (
    <span className="place">
      <Icon name="pin" size={16} />
      Caxias do Sul, BR {time && <time title={t.localTime}>{time} BRT</time>}
    </span>
  );
}

export function Horizon({ lang, t, webgl }: { lang: Lang; t: UI; webgl: boolean }) {
  const sky = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  return (
    <section
      id="inicio"
      className="horizon"
      aria-labelledby="name"
      onPointerMove={(event) => {
        if (reduced || event.pointerType !== "mouse" || !sky.current) return;
        const box = event.currentTarget.getBoundingClientRect();
        const dx = event.clientX / box.width - 0.5;
        const dy = (event.clientY - box.top) / box.height - 0.5;
        sky.current.style.transform = `translate3d(${-dx * 17}px,${-dy * 19}px,0) rotate(${dy * 4}deg)`;
      }}
      onPointerLeave={() => {
        if (sky.current) sky.current.style.transform = "";
      }}
    >
      <div className="sky" ref={sky}>
        <picture>
          <source media="(max-width: 760px)" srcSet="/horizon-small.webp" />
          <img src="/horizon.webp" fetchPriority="high" alt="" width="2000" height="1563" />
        </picture>
        <svg viewBox="0 0 1000 781.25" fill="none" aria-hidden="true">
          <g stroke="currentColor" strokeWidth=".6">
            <circle cx="500" cy="390.625" r="223" strokeDasharray="1 9" />
            <circle cx="500" cy="390.625" r="272" strokeOpacity=".2" />
            <path d="M500 111v15m0 529v15M221 391h15m528 0h15M309 200l-9-9m392 392 9 9m-9-392 9-9M309 583l-9 9" />
          </g>
          <g className="orbit">
            <path d="M335.6 240A223 223 0 0 1 450 173" stroke="url(#trail)" strokeWidth="1" />
            <circle cx="450" cy="173" r="2.8" fill="#ff9556" />
            <circle cx="450" cy="173" r="6.5" stroke="#ff9556" strokeWidth=".6" />
            <circle cx="550" cy="608" r="2" fill="#fff" />
          </g>
          <defs>
            <linearGradient id="trail">
              <stop stopColor="#ff793e" stopOpacity="0" />
              <stop offset="1" stopColor="#ff793e" />
            </linearGradient>
          </defs>
        </svg>
        {webgl && (
          <a className="portal" href="#/core" aria-label={t.switchToNeural}>
            <span>
              <Icon name="map" size={22} />
              {t.map}
            </span>
          </a>
        )}
      </div>
      <div className="frame intro">
        <div className="specialties">
          <span className="dash" /> Security Engineering <span className="slash">/</span> AI Security
        </div>
        <h1 id="name">
          Arthur
          <br /> Gonçalves<span>.</span>
        </h1>
        <p>{profile.intro[lang]}</p>
        <div className="intro-actions">
          <a className="primary" href="#projetos">
            {t.viewProjects}
            <Icon name="down" size={18} />
          </a>
          <a
            className="social"
            href={profile.contact.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            title="GitHub"
          >
            <Icon name="github" size={22} />
          </a>
          <a
            className="social"
            href={profile.contact.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            title="LinkedIn"
          >
            <Icon name="linkedin" size={21} />
          </a>
        </div>
      </div>
      <div className="frame horizon-meta">
        <LocalTime t={t} />
        <a className="explore" href="#projetos" aria-label={t.exploreProjects}>
          <Icon name="down" size={20} />
        </a>
        {webgl && (
          <a href="#/core" className="map-link" title={t.switchToNeural}>
            <Icon name="map" size={20} />
            {t.map}
            <Icon name="arrow" size={15} />
          </a>
        )}
      </div>
    </section>
  );
}
