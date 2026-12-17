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

function Proofs({ fs, initial, close }: { fs: Files; initial: number; close: () => void }) {
  return (
    <Lightbox
      project={{ title: fs.get("evidence").name, images: evidence.map((e) => e.image) }}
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
  return (
    <div className="reader scroll certificates">
      <div className="location">
        <button onClick={() => open("certifications")}>{fs.get("certifications").name}</button> / {item.name}
      </div>
      <div className="evidence">
        {evidence.map(({ credential: c, image }, i) => (
          <section key={c.id}>
            <button className="proof" aria-label={tr("Ampliar ", "Enlarge ") + c.name} onClick={() => setZoom(i)}>
              <Image unoptimized alt={image.alt[lang]} src={image.src} width={image.width} height={image.height} />
              <ZoomIn size={17} />
            </button>
            <button className="proof-label" onClick={() => open(c.id)}>
              {c.name} <span aria-hidden="true">→</span>
            </button>
            <small>{c.issuer}</small>
          </section>
        ))}
      </div>
      {zoom !== null && <Proofs fs={fs} initial={zoom} close={() => setZoom(null)} />}
    </div>
  );
}

export function CredentialView({ fs, open, item }: Props) {
  const { tr, lang } = fs;
  const [zoom, setZoom] = useState(false);
  const c = credentials.find((entry) => entry.id === item.id)!;
  const parent = fs.get(item.parent!);
  const image = c.proof;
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
      {zoom && (
        <Proofs fs={fs} initial={evidence.findIndex((e) => e.credential.id === item.id)} close={() => setZoom(false)} />
      )}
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
          {c.source && <a href={c.source.url}>{c.source.label[lang]}</a>}
        </li>
      ))}
    </ul>
  );
}
