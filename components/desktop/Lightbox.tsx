"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { Lang, Project } from "@/content/portfolio";
import type { UI } from "@/components/desktop/labels";
import { Icon } from "./Icon";

type Props = { project: Pick<Project, "title" | "images">; start: number; lang: Lang; t: UI; onClose: () => void };

export function Lightbox({ project, start, lang, t, onClose }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(start);
  const count = project.images.length;
  const image = project.images[index];
  const step = (d: number) => setIndex((i) => (i + d + count) % count);
  useEffect(() => {
    const el = dialog.current!;
    el.showModal();
    return () => el.close();
  }, []);
  return (
    <dialog
      ref={dialog}
      className="lightbox"
      aria-label={`${project.title} · ${t.gallery}`}
      onCancel={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") step(-1);
        if (e.key === "ArrowRight") step(1);
      }}
    >
      <div className="lightbox-box">
        <header>
          <p>
            {project.title}{" "}
            <span className="quiet">
              {index + 1} / {count}
            </span>
          </p>
          <button className="icon-button" onClick={onClose} aria-label={t.close} autoFocus>
            <Icon name="close" />
          </button>
        </header>
        <a href={image.src} target="_blank" rel="noreferrer" title={t.enlarge}>
          <Image unoptimized src={image.src} width={image.width} height={image.height} alt={image.alt[lang]} />
        </a>
        <footer>
          {count > 1 && (
            <button className="icon-button" aria-label={t.previous} onClick={() => step(-1)}>
              <Icon name="left" />
            </button>
          )}
          <p aria-live="polite">{image.alt[lang]}</p>
          {count > 1 && (
            <button className="icon-button" aria-label={t.next} onClick={() => step(1)}>
              <Icon name="right" />
            </button>
          )}
        </footer>
      </div>
    </dialog>
  );
}
