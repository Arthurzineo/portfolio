import Image from "next/image";
import { useState } from "react";
import { ExternalLink, ZoomIn } from "lucide-react";
import { credentials, credentialInfo, evidence, type Credential } from "@/content/credentials";
import { profile, type Lang } from "@/content/portfolio";
import type { Files } from "./catalog";
import type { Props } from "./Files";
import { Art } from "./Artwork";
import { Lightbox } from "./Lightbox";
import { galleryUI } from "./labels";

function Source({ entry, lang }: { entry: Credential; lang: Lang }) {
  return entry.source ? (
    <a className="action" href={entry.source.url} target="_blank" rel="noreferrer">
      {entry.source.label[lang]} <ExternalLink size={14} />
    </a>
  ) : null;
}

function Proofs({
  fs,
  initial,
  close,
  items = evidence,
}: {
  fs: Files;
  initial: number;
  close: () => void;
  items?: typeof evidence;
}) {
  return (
    <Lightbox
      project={{ title: fs.get("evidence").name, images: items.map((e) => e.image) }}
      start={initial}
      lang={fs.lang}
      t={galleryUI[fs.lang]}
      onClose={close}
    />
  );
}

export function EvidenceView({ fs, open, item }: Props) {
  const [zoom, setZoom] = useState<number | null>(null);
  const { lang, tr } = fs;
  const groups = {
    all: evidence,
    certifications: evidence.filter(({ credential }) => fs.get(credential.id).parent === "certifications"),
    courses: evidence.filter(({ credential }) => fs.get(credential.id).parent === "courses"),
  };
  const [filter, setFilter] = useState<keyof typeof groups>("all");
  const filtered = groups[filter];
  return (
    <div className="reader scroll certificates">
      <div className="location">
        <button onClick={() => open("certifications")}>{fs.get("certifications").name}</button> / {item.name}
      </div>
      <div className="proof-filters" role="group" aria-label={tr("Filtrar imagens", "Filter images")}>
        {(["all", "certifications", "courses"] as const).map((key) => (
          <button key={key} className="action" aria-pressed={filter === key} onClick={() => setFilter(key)}>
            {key === "all" ? tr("Todas", "All") : fs.get(key).name} ({groups[key].length})
          </button>
        ))}
      </div>
      <div className="evidence">
        {filtered.map(({ credential: c, image }, i) => (
          <section key={image.src}>
            <button
              className="proof"
              aria-label={tr("Ampliar ", "Enlarge ") + image.alt[lang]}
              onClick={() => setZoom(i)}
            >
              <Image unoptimized alt={image.alt[lang]} src={image.src} width={image.width} height={image.height} />
              <ZoomIn size={17} />
            </button>
            <button className="proof-label" onClick={() => open(c.id)}>
              {image === c.reverse ? tr("Redes · Cursos da trilha", "Networking · Course list") : c.name}{" "}
              <span aria-hidden="true">→</span>
            </button>
            <small>
              {c.issuer}
              {c.issued && " · " + c.issued.slice(0, 4)}
            </small>
          </section>
        ))}
      </div>
      {zoom !== null && <Proofs fs={fs} items={filtered} initial={zoom} close={() => setZoom(null)} />}
    </div>
  );
}

export function CredentialView({ fs, open, item }: Props) {
  const { tr, lang } = fs;
  const [zoom, setZoom] = useState(false);
  const c = credentials.find((entry) => entry.id === item.id)!;
  const parent = fs.get(item.parent!);
  const [reverse, flip] = useState(false);
  const image = reverse && c.reverse ? c.reverse : c.proof;
  return (
    <div className="reader scroll credential">
      <div className="location">
        <button onClick={() => open(parent.id)}>{parent.name}</button> / {c.issuer}
      </div>
      <div className="credential-title">
        <Art item={item} size={53} />
        <div>
          <h2>{c.name}</h2>
          <span>{credentialInfo(c, lang, false)}</span>
        </div>
      </div>
      <p>{c.detail[lang]}</p>
      {c.experience && <p>{c.experience[lang]}</p>}
      {c.reverse && (
        <div role="group" aria-label={tr("Lado do certificado", "Certificate side")}>
          <button className="action" aria-pressed={!reverse} onClick={() => flip(false)}>
            {tr("Certificado", "Certificate")}
          </button>
          <button className="action" aria-pressed={reverse} onClick={() => flip(true)}>
            {tr("Verso · 5 cursos", "Back · 5 courses")}
          </button>
        </div>
      )}
      {image && (
        <button
          className="proof"
          aria-label={tr("Ampliar certificado", "Enlarge certificate")}
          onClick={() => setZoom(true)}
        >
          <Image unoptimized alt={image.alt[lang]} src={image.src} width={image.width} height={image.height} />
          <ZoomIn size={18} />
        </button>
      )}
      <Source entry={c} lang={lang} />
      {image && (
        <button className="action" onClick={() => open("evidence")}>
          {tr("Todos os comprovantes", "All certificates")}
        </button>
      )}
      {c.project && (
        <button className="action" onClick={() => open(c.project!)}>
          {tr("Projeto relacionado", "Related project")} · {fs.get(c.project).name} →
        </button>
      )}
      {!c.source && !image && c.status !== "progress" && (
        <a className="action" href={profile.contact.linkedin} target="_blank" rel="noreferrer">
          LinkedIn <ExternalLink size={14} />
        </a>
      )}
      {zoom && <Proofs fs={fs} initial={evidence.findIndex((e) => e.image === image)} close={() => setZoom(false)} />}
    </div>
  );
}

export function ReadingCredentials({ entries, fs }: { entries: readonly Credential[]; fs: Files }) {
  const { lang, tr } = fs;
  return (
    <ul className="reading-credentials">
      {entries.map((c) => (
        <li key={c.id}>
          <strong>{c.name}</strong>
          <div>{credentialInfo(c, lang)}</div>
          <p>{[c.detail[lang], c.experience?.[lang]].filter(Boolean).join(" ")}</p>
          {c.proof && <a href={c.proof.src}>{tr("Ver comprovante", "View certificate")}</a>}
          {c.reverse && <a href={c.reverse.src}>{tr("Ver verso com os cursos", "View course list on back")}</a>}
          {c.source && <a href={c.source.url}>{c.source.label[lang]}</a>}
        </li>
      ))}
    </ul>
  );
}
