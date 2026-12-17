"use client";

import {
  certifications,
  courses,
  degrees,
  experience,
  issuerOf,
  ISSUER_LOGO,
  profile,
  projects,
  type Lang,
  type Project,
} from "@/content/portfolio";
import type { UI } from "@/content/ui";
import type { OpenImage } from "../content/blocks";
import { Icon } from "../os/Icon";
import { Horizon } from "./Horizon";
import { Experiment } from "./Experiment";

type Props = { lang: Lang; t: UI; webgl: boolean; onOpenImage: OpenImage };

function SectionTitle({ index, title }: { index: string; title: string }) {
  return (
    <h2>
      <span className="number">{index}</span>
      {title}
    </h2>
  );
}

function Case({ project, index, lang, t, onOpenImage }: Omit<Props, "webgl"> & { project: Project; index: number }) {
  const p = project;
  return (
    <details className="case" id={p.id} open={index === 0}>
      <summary>
        <span className="case-number">0{index + 1}</span>
        <span className="case-title">{p.title}</span>
        <span className="category">{p.category[lang]}</span>
        <span className="plus">
          <Icon name="plus" />
        </span>
      </summary>
      <div className="case-body">
        <div className="case-info">
          <h3>{p.question[lang]}</h3>
          <p>{p.description[lang]}</p>
          {p.note && <p>{p.note[lang]}</p>}
          <ul className="tags" aria-label={t.technologies}>
            {p.tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
          {p.repository && (
            <a className="inline-link" href={p.repository} target="_blank" rel="noreferrer">
              <Icon name="github" />
              {t.code}
              <Icon name="arrow" size={16} />
            </a>
          )}
        </div>
        {p.images.length ? (
          <div className="shots">
            {p.images.map((image, i) => (
              <a
                key={image.src}
                href={image.src}
                target="_blank"
                rel="noreferrer"
                onClick={(e) => {
                  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
                  e.preventDefault();
                  onOpenImage(p, i);
                }}
                aria-label={`${t.enlarge} · ${image.alt[lang]}`}
              >
                <img src={image.src} alt={image.alt[lang]} loading="lazy" decoding="async" />
                {i === 0 && (
                  <span>
                    <Icon name="expand" size={18} />
                  </span>
                )}
              </a>
            ))}
          </div>
        ) : (
          <a className="study-link" href="#pesquisa">
            <span>SQLi / CatBoost</span>
            <strong>
              Leave-one-
              <br />
              dataset-out
            </strong>
            <span>
              {t.viewResearch} <Icon name="down" size={17} />
            </span>
          </a>
        )}
      </div>
    </details>
  );
}

export function FocusMode({ lang, t, webgl, onOpenImage }: Props) {
  return (
    <main className="portfolio" id="content" tabIndex={-1}>
      <Horizon lang={lang} t={t} webgl={webgl} />
      <section id="projetos" className="chapter frame" aria-label={t.projects} tabIndex={-1}>
        <SectionTitle index="01" title={t.featured} />
        {projects.map((project, index) => (
          <Case key={project.id} {...{ project, index, lang, t, onOpenImage }} />
        ))}
      </section>
      <section id="pesquisa" className="chapter frame" aria-label={t.research} tabIndex={-1}>
        <SectionTitle index="02" title={t.applied} />
        <Experiment lang={lang} />
      </section>
      <section id="experiencia" className="chapter frame" aria-label={t.experience} tabIndex={-1}>
        <SectionTitle index="03" title={t.career} />
        <div className="career">
          <figure>
            <img
              src={profile.portraits.desk}
              alt={profile.portraitAlt[lang]}
              width={960}
              height={1200}
              loading="lazy"
            />
            <figcaption id="formacao" tabIndex={-1}>
              <span className="small-title">{t.education}</span>
              {degrees.map((d) => (
                <div id={d.id} key={d.id}>
                  <h3>{d.name[lang]}</h3>
                  <p>{d.detail[lang]}</p>
                </div>
              ))}
            </figcaption>
          </figure>
          <ol className="timeline">
            {experience.map((role) => (
              <li key={role.id}>
                <span className="small-title">{role.period[lang]}</span>
                <h3>{role.role[lang]}</h3>
                <p className="org">{role.org[lang]}</p>
                <p>{role.description[lang]}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section id="certificacoes" className="chapter frame" aria-label={t.certifications} tabIndex={-1}>
        <SectionTitle index="04" title={t.certifications} />
        <ul className="credentials">
          {certifications.map((cert) => (
            <li key={cert.id} id={cert.id} tabIndex={-1}>
              <div>
                <img src={ISSUER_LOGO[issuerOf(cert)]} alt={issuerOf(cert)} loading="lazy" />
                <span data-done={cert.status === "done"}>{cert.status === "done" ? t.done : t.progress}</span>
              </div>
              <h3>{cert.name}</h3>
              <p>{cert.detail}</p>
            </li>
          ))}
        </ul>
        <div id="cursos" className="course">
          <span className="small-title">{t.courses}</span>
          {courses.map((c) => (
            <a key={c.id} id={c.id} className="inline-link" href="#recon-automation">
              {c.name}
              <Icon name="arrow" size={16} />
            </a>
          ))}
        </div>
      </section>
      <section id="contato" className="outro" aria-label={t.contact}>
        <div className="frame">
          <div className="specialties">
            <span className="dash" />
            {t.contact}
          </div>
          <h2>{t.talk}</h2>
          <p>{profile.contact.text[lang]}</p>
          <div className="intro-actions">
            <a className="primary" href={profile.contact.linkedin} target="_blank" rel="noreferrer">
              {t.linkedin}
              <Icon name="arrow" />
            </a>
            <a className="social" href={profile.contact.github} aria-label="GitHub" target="_blank" rel="noreferrer">
              <Icon name="github" size={21} />
            </a>
          </div>
          <footer>
            <span>
              © Arthur Gonçalves <span className="handle">/ {profile.handle}</span>
            </span>
            <a href="#inicio">
              {t.toTop} <Icon name="up" size={16} />
            </a>
          </footer>
        </div>
      </section>
    </main>
  );
}
