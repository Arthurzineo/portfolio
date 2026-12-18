"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, ChartColumn, ExternalLink, Images, ZoomIn } from "lucide-react";
import type { Chapter } from "@/content/guides";
import type { Lang, Project } from "@/content/portfolio";
import type { Files, Open } from "./catalog";
import { Lightbox } from "./Lightbox";
import { galleryUI } from "./labels";
import { Comparison, Holdout } from "./Experiment";

type Props = { chapters: Chapter[]; project: Project; open: Open; fs: Files };
export function ProjectGuide({ chapters, project, open, fs }: Props) {
  const { tr, lang } = fs;
  const [page, change] = useState(0);
  const [zoom, setZoom] = useState<number | null>(null);
  const article = useRef<HTMLDivElement>(null);
  const chapter = chapters[page];
  const thesis = project.id === "web-attack-detection";
  const steps = useRef<Array<HTMLElement | null>>([]);
  function choose(i: number) {
    change(i);
    if (article.current) article.current.scrollTop = 0;
    article.current?.focus({ preventScroll: true });
  }
  const navName = tr("Seções de ", "Sections of ") + project.title;
  return (
    <div className="casebook">
      <nav aria-label={navName}>
        {chapters.map((ch, i) => (
          <button key={ch.label.en} onClick={() => choose(i)} aria-current={page === i ? "page" : undefined}>
            {ch.label[lang]}
          </button>
        ))}
      </nav>
      <div className="reader scroll" ref={article} tabIndex={-1} aria-label={chapter.heading[lang]} role="region">
        <div className="case-content" key={page}>
          <div className="trail">
            <button onClick={() => open("projects")}>{fs.get("projects").name}</button> / {project.title} / 0{page + 1}
          </div>
          <h2>{chapter.heading[lang]}</h2>
          {page === 0 && (
            <>
              <p>{project.description[lang]}</p>
              {thesis && (
                <button className="summary-stat" onClick={() => choose(2)}>
                  <span>
                    <b>20 / 21</b>
                    {tr("combinações com F1 maior após decodificar", "combinations with higher F1 after decoding")}
                  </span>
                  <span>
                    <b>111 / 240</b>
                    {tr(
                      "comparações com F1 maior ao retirar uma fonte",
                      "comparisons with higher F1 after dropping a source",
                    )}
                  </span>
                  <ArrowRight size={19} />
                </button>
              )}
              <div className="case-actions">
                {project.images.length > 0 && (
                  <button className="action gallery-open" onClick={() => setZoom(0)}>
                    <Images size={16} />
                    {tr("Ver as " + project.images.length + " telas", "View all " + project.images.length + " screens")}
                  </button>
                )}
                {thesis && (
                  <button className="action" onClick={() => choose(2)}>
                    <ChartColumn size={16} />
                    {tr("Comparar modelos", "Compare models")}
                  </button>
                )}
                {project.id === "megazord" && (
                  <button className="action" onClick={() => open("inoichi")}>
                    {tr("Abrir INOICHI v3", "Open INOICHI v3")}
                    <ArrowRight size={15} />
                  </button>
                )}
                {project.repository && (
                  <a className="action" href={project.repository} target="_blank" rel="noreferrer">
                    {tr("Código no GitHub", "Code on GitHub")}
                    <ExternalLink size={15} />
                  </a>
                )}
              </div>
            </>
          )}
          {project.demo && (
            <p className="lab-label">{tr("Demonstração com dados fictícios", "Demo with simulated data")}</p>
          )}
          {thesis && page === 2 && <Comparison lang={lang} />}
          {chapter.steps.length > 3 && (
            <div className="jump-list">
              {chapter.steps.map((s, i) => (
                <button
                  key={s.title.en}
                  onClick={() => {
                    const el = steps.current[i];
                    el?.focus({ preventScroll: true });
                    el?.scrollIntoView({ block: "start" });
                  }}
                >
                  {i + 1} · {s.title[lang].split(" · ")[0]}
                </button>
              ))}
            </div>
          )}
          <ol className="story">
            {chapter.steps.map((s, i) => {
              const image = s.image;
              const idx = image ? project.images.indexOf(image) : -1;
              return (
                <li
                  key={s.title.en}
                  tabIndex={-1}
                  ref={(el) => {
                    steps.current[i] = el;
                  }}
                  className={image ? "illustrated" : ""}
                >
                  <div>
                    <span className="step-index" aria-hidden="true">
                      0{i + 1}
                    </span>
                    <h3>{s.title[lang]}</h3>
                    <p>{s.body[lang]}</p>
                    {thesis && page === 1 && i === 1 && <Holdout lang={lang} />}
                  </div>
                  {image && (
                    <button
                      className="case-shot"
                      onClick={() => setZoom(idx)}
                      aria-label={tr("Ampliar · ", "Enlarge · ") + image.alt[lang]}
                    >
                      <Image
                        unoptimized
                        loading="lazy"
                        src={image.src}
                        alt={image.alt[lang]}
                        width={image.width}
                        height={image.height}
                      />
                      <span>
                        {idx + 1} / {project.images.length}　{image.alt[lang].split(" · ")[0]} <ZoomIn size={16} />
                      </span>
                    </button>
                  )}
                </li>
              );
            })}
          </ol>
          {page === 0 && (
            <ul className="tags">
              {project.tags.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          )}
          {thesis && (
            <button className="action" onClick={() => open("experiment")}>
              <ChartColumn size={16} />
              {tr("Gráficos e tabelas originais", "Charts and source tables")}
            </button>
          )}
          <footer>
            {page > 0 && (
              <button onClick={() => choose(page - 1)}>
                <ArrowLeft size={15} />
                {chapters[page - 1].label[lang]}
              </button>
            )}
            <button onClick={() => choose((page + 1) % chapters.length)}>
              {chapters[(page + 1) % chapters.length].label[lang]}
              <ArrowRight size={15} />
            </button>
          </footer>
        </div>
      </div>
      {zoom !== null && (
        <Lightbox project={project} start={zoom} lang={lang} t={galleryUI[lang]} onClose={() => setZoom(null)} />
      )}
    </div>
  );
}

export function ReadingGuide({ chapters, lang }: { chapters: Chapter[]; lang: Lang }) {
  return (
    <>
      {chapters.map((ch) => (
        <details className="read-guide" key={ch.label.en}>
          <summary>
            {ch.label[lang]} · {ch.heading[lang]}
          </summary>
          {ch.steps.map((s) => (
            <div key={s.title.en}>
              <h4>{s.title[lang]}</h4>
              <p>{s.body[lang]}</p>
              {s.image && <a href={s.image.src}>{s.image.alt[lang]}</a>}
            </div>
          ))}
        </details>
      ))}
    </>
  );
}
