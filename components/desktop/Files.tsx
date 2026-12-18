import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Check,
  ChevronRight,
  Copy,
  Download,
  ExternalLink,
  Grid2X2,
  Home,
  Paperclip,
  List,
  Search,
  ZoomIn,
} from "lucide-react";
import { certifications, courses, evidence } from "@/content/credentials";
import { CredentialView, EvidenceView, ReadingCredentials } from "./Credentials";
import { experience, profile, projects, type Project } from "@/content/portfolio";
import { scores } from "@/content/experiment";
import { Art } from "./Artwork";
import { guides } from "@/content/guides";
import { ProjectGuide, ReadingGuide } from "./ProjectGuide";
import { Comparison, Experiment } from "./Experiment";
import { Icon } from "./Icon";
import { ReceiverExample } from "./ReceiverExample";
import { Lightbox } from "./Lightbox";
import { galleryUI } from "./labels";
import { fold, folders, type Files, type Open, type Entry } from "./catalog";

import type { Navigation } from "./layout";
export type Props = {
  fs: Files;
  open: Open;
  item: Entry;
  navigation?: Navigation;
  navigate: (next: Navigation) => void;
};
export function Folder({ fs, open, item, navigation = { list: [item.id], at: 0 }, navigate }: Props) {
  const { tr } = fs;

  const [query, setQuery] = useState("");
  const [rows, setRows] = useState(false);
  const current = fs.get(navigation.list[navigation.at]);
  const list = fs.children(current.id).filter((e) => fold(e.name + " " + (e.hint ?? "")).includes(fold(query)));
  function move(id: string) {
    if (id === current.id) return;
    setQuery("");
    const { list, at } = navigation;
    navigate({ list: [...list.slice(0, at + 1), id], at: at + 1 });
  }
  function step(d: number) {
    setQuery("");
    navigate({ ...navigation, at: navigation.at + d });
  }
  return (
    <div className="explorer">
      <div className="toolbar">
        <button title={tr("Voltar", "Back")} disabled={navigation.at === 0} onClick={() => step(-1)}>
          <ArrowLeft />
        </button>
        <button
          title={tr("Avançar", "Forward")}
          disabled={navigation.at === navigation.list.length - 1}
          onClick={() => step(1)}
        >
          <ArrowRight />
        </button>
        <button
          title={tr("Pasta acima", "Parent folder")}
          disabled={!current.parent}
          onClick={() => move(current.parent ?? "home")}
        >
          <ArrowUp />
        </button>
        <div className="crumb">
          <button title={fs.get("home").name} onClick={() => move("home")}>
            <Home /> arthur
          </button>
          {current.id !== "home" && (
            <>
              <ChevronRight size={14} />
              <span>{current.name}</span>
            </>
          )}
        </div>
        <button title={rows ? tr("Ícones", "Icons") : tr("Lista", "List")} onClick={() => setRows((v) => !v)}>
          {rows ? <Grid2X2 /> : <List />}
        </button>
      </div>
      <div className="file-zone">
        <aside>
          <small>{tr("Locais", "Places")}</small>
          {[...folders, "bin"].map((id) => (
            <button key={id} onClick={() => move(id)} aria-current={id === current.id}>
              <Art item={fs.get(id)} size={21} />
              {fs.get(id).name}
            </button>
          ))}
        </aside>
        <div className="file-main" key={item.id + "-" + current.id}>
          <label className="filter">
            <Search size={16} />
            <input
              type="search"
              aria-label={tr("Filtrar nesta pasta", "Filter this folder")}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={tr("Filtrar nesta pasta", "Filter this folder")}
            />
          </label>
          <div className={"file-list" + (rows ? " rows" : "")} key={current.id}>
            {list.map((e) => (
              <button
                key={e.id}
                onClick={() => (e.kind === "folder" ? move(e.id) : open(e.id))}
                title={e.hint || e.name}
              >
                {e.kind === "photo" ? (
                  <Image unoptimized src={e.src!} width={960} height={1200} alt="" />
                ) : (
                  <Art item={e} size={rows ? 30 : 49} />
                )}
                <span>{e.name}</span>
                {e.kind === "badge" && (
                  <small>
                    {e.hint?.split(" · ")[0]}
                    {evidence.some((x) => x.credential.id === e.id) && (
                      <span title={tr("Comprovante disponível", "Certificate available")} className="paper-mark">
                        <Paperclip size={12} aria-hidden="true" />
                      </span>
                    )}
                  </small>
                )}
                {e.kind === "gallery" && (
                  <small>
                    {evidence.length} {tr("imagens", "images")}
                  </small>
                )}
                {e.id === "courses" && (
                  <small>
                    {courses.length} {tr("cursos", "courses")}
                  </small>
                )}
                {((rows && e.kind !== "badge" && e.kind !== "gallery" && e.id !== "courses") ||
                  e.parent === "experience" ||
                  e.kind === "project") && <small>{e.hint?.split(" · ")[0]}</small>}
              </button>
            ))}
            {!list.length && <p>{tr("Nenhum arquivo encontrado.", "No files found.")}</p>}
          </div>
        </div>
      </div>
      <div className="status">
        <span>
          {list.length} {tr(list.length === 1 ? "item" : "itens", list.length === 1 ? "item" : "items")}
        </span>
        <span>{fs.path(current.id).replace("~", "/home/arthur")}</span>
      </div>
    </div>
  );
}

function DownloadFile({ item, fs }: { item: Entry; fs: Files }) {
  const type = item.kind === "sheet" ? "text/csv" : "text/plain";
  return (
    <a
      className="tool"
      href={"data:" + type + ";charset=utf-8," + encodeURIComponent(item.text ?? "")}
      download={item.name}
    >
      <Download />
      {fs.tr("Baixar", "Download")}
    </a>
  );
}

function TextFile({ fs, open, item }: Props) {
  const { tr } = fs;
  const [copied, setCopy] = useState(false);
  const article = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopy(false), 1800);
    return () => clearTimeout(t);
  }, [copied]);
  async function copy() {
    try {
      await navigator.clipboard.writeText(item.text ?? "");
      setCopy(true);
    } catch {
      if (article.current) {
        const range = document.createRange();
        range.selectNodeContents(article.current);
        window.getSelection()?.removeAllRanges();
        window.getSelection()?.addRange(range);
      }
    }
  }
  return (
    <div className="editor">
      <div className="toolbar">
        <DownloadFile item={item} fs={fs} />
        <button className="tool" onClick={copy}>
          {copied ? <Check /> : <Copy />}
          {copied ? tr("Copiado", "Copied") : tr("Copiar", "Copy")}
        </button>
        {item.id === "about" && (
          <button className="tool right" onClick={() => open("resume")}>
            {fs.get("resume").name}
          </button>
        )}
      </div>
      <div className="sheet scroll">
        {item.id === "about" && (
          <button className="avatar" title={fs.get("photos").name} onClick={() => open("photos")}>
            <Image
              unoptimized
              src={profile.portraits.headshot}
              width={960}
              height={1200}
              alt={profile.portraitAlt[fs.lang]}
            />
          </button>
        )}
        <div className="txt" ref={article}>
          {item.text?.split("\n").map((line, i) => (
            <div key={i} data-line={i + 1}>
              {line.startsWith("https://") ? (
                <a href={line} target="_blank" rel="noreferrer">
                  {line}
                </a>
              ) : (
                line || "\u00a0"
              )}
            </div>
          ))}
        </div>
        {item.id === "course-list" && (
          <button className="link" onClick={() => open("evidence")}>
            {tr("Ver comprovantes", "View certificates")} →
          </button>
        )}
      </div>
      <div className="status">
        <span>{tr("Somente leitura", "Read only")}</span>
        <span>{tr("Texto simples", "Plain text")}　 UTF-8</span>
      </div>
    </div>
  );
}

function Links({ fs, open, item }: Props) {
  const { tr, lang } = fs;
  const browser = item.kind === "browser";
  return (
    <div className="reader scroll">
      {browser && (
        <div className="location">
          <Home size={16} /> portfolio://arthur/{tr("favoritos", "bookmarks")}
        </div>
      )}
      <div className="profile">
        <button onClick={() => open("photos")} title={fs.get("photos").name}>
          <Image
            unoptimized
            src={profile.portraits.headshot}
            width={960}
            height={1200}
            alt={profile.portraitAlt[lang]}
          />
        </button>
        <div>
          <h2>{profile.name}</h2>
          <p>{profile.role[lang]}</p>
        </div>
      </div>
      <p>{profile.contact.text[lang]}</p>
      <div className="links">
        <a href={profile.contact.linkedin} target="_blank" rel="noreferrer">
          <Icon name="linkedin" size={26} /> LinkedIn <ExternalLink />
        </a>
        <a href={profile.contact.github} target="_blank" rel="noreferrer">
          <Icon name="github" size={26} /> GitHub · Arthurzineo <ExternalLink />
        </a>
        {browser &&
          projects
            .filter((p) => p.repository)
            .map((p) => (
              <a key={p.id} href={p.repository} target="_blank" rel="noreferrer">
                <Icon name="github" size={26} />
                {p.title}
                <ExternalLink />
              </a>
            ))}
      </div>
      <DownloadFile item={fs.get("resume")} fs={fs} />
    </div>
  );
}

function ProjectView({ project, open, fs }: { project: Project; open: Open; fs: Files }) {
  const { lang, tr } = fs;
  const [zoom, setZoom] = useState<number | null>(null);
  const chapters = guides[project.id];
  if (chapters) return <ProjectGuide key={project.id} chapters={chapters} project={project} open={open} fs={fs} />;
  return (
    <div className="reader scroll">
      <div className="location">
        <button onClick={() => open("projects")}>{fs.get("projects").name}</button> / {project.title} / README.md
      </div>
      <h2>{project.title}</h2>
      <h3>{project.question[lang]}</h3>
      <p>{project.description[lang]}</p>

      <ul className="tags">
        {project.tags.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
      {project.repository && (
        <a className="action" href={project.repository} target="_blank" rel="noreferrer">
          <Icon name="github" /> {tr("Código no GitHub", "Code on GitHub")}
          <ExternalLink size={15} />
        </a>
      )}

      {project.id === "endpoint-receiver" && <ReceiverExample fs={fs} />}
      {project.demo && (
        <p className="lab-label">{tr("Demonstração com dados fictícios", "Demo with simulated data")}</p>
      )}
      {project.images.length > 0 && (
        <div className="shots">
          {project.images.map((image, i) => (
            <button key={image.src} onClick={() => setZoom(i)} title={image.alt[lang]}>
              <Image unoptimized src={image.src} width={image.width} height={image.height} alt={image.alt[lang]} />
              <ZoomIn size={19} />
              {project.demo && <span aria-hidden="true">{image.alt[lang].split(" · ")[0]}</span>}
            </button>
          ))}
        </div>
      )}
      {project.note && <p>{project.note[lang]}</p>}

      {project.id === "inoichi" && (
        <button className="action" onClick={() => open("megazord")}>
          {tr("Investigar no Megazord", "Investigate with Megazord")} →
        </button>
      )}
      {zoom !== null && (
        <Lightbox project={project} start={zoom} lang={lang} t={galleryUI[lang]} onClose={() => setZoom(null)} />
      )}
    </div>
  );
}

export function DocumentView(props: Props) {
  const { fs, item, open } = props;
  const { tr, lang } = fs;
  switch (item.kind) {
    case "folder":
    case "bin":
      return <Folder key={props.navigation ? "browsing" : "initial"} {...props} />;
    case "project":
      return <ProjectView fs={fs} project={projects.find((p) => p.id === item.id)!} open={open} />;
    case "text":
      return <TextFile {...props} />;
    case "photo":
      return (
        <a className="photo" href={item.src} target="_blank" rel="noreferrer">
          <Image unoptimized src={item.src!} width={960} height={1200} alt={profile.portraitAlt[lang]} />
        </a>
      );
    case "browser":
    case "contact":
      return <Links {...props} />;
    case "badge":
      return <CredentialView {...props} />;
    case "gallery":
      return <EvidenceView {...props} />;
    case "sheet":
      return (
        <div className="reader scroll">
          <h2>CatBoost · LODO C</h2>
          <p>
            {tr(
              "Série histórica do F1 por base de teste. As amostras diferem da avaliação controlada.",
              "Historical F1 by test dataset. Samples differ from the controlled evaluation.",
            )}
          </p>
          <table>
            <thead>
              <tr>
                <th>dataset</th>
                <th>raw</th>
                <th>canonicalized</th>
              </tr>
            </thead>
            <tbody>
              {scores.map((r) => (
                <tr key={r.label}>
                  <td>{r.label}</td>
                  <td>{r.raw.toFixed(3)}</td>
                  <td>{r.canonical.toFixed(3)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <DownloadFile item={item} fs={fs} />
          <button className="action" onClick={() => open("experiment")}>
            {tr("Abrir gráfico", "Open chart")}
          </button>
        </div>
      );
    case "chart":
      return (
        <div className="reader scroll">
          <h2>{tr("Generalização na detecção de injeção de SQL", "Generalization in SQL injection detection")}</h2>
          <button className="action" onClick={() => open("web-attack-detection")}>
            {tr("Ler o estudo", "Read the study")} →
          </button>
          <Comparison lang={lang} />
          <Experiment lang={lang} />
          <DownloadFile item={fs.get("scores")} fs={fs} />
        </div>
      );
    case "guide":
      return (
        <div className="reader scroll">
          <h2>{tr("Como explorar", "Getting started")}</h2>
          <p>
            {tr(
              "Clique ou toque uma vez para abrir. Arraste os ícones para organizá-los. No computador, arraste uma janela pela barra de título e redimensione pelo canto inferior direito.",
              "Click or tap once to open. Drag icons to arrange them. On a computer, drag the title bar to move a window or the bottom-right corner to resize it.",
            )}
          </p>
          <p>
            {tr(
              "A barra superior reúne as janelas abertas. Use o ícone de monitor para mostrar a área de trabalho ou restaurar as janelas.",
              "The top panel shows open windows. Use the monitor icon to show the desktop or restore windows.",
            )}
          </p>
          <p>
            {tr(
              "Ctrl + K abre a busca. No terminal, experimente help, ls, whoami e open Projetos. Os comandos são simulados localmente.",
              "Ctrl + K opens search. In the terminal, try help, ls, whoami and open Projects. Commands are simulated locally.",
            )}
          </p>
          <button className="action" onClick={() => open("terminal")}>
            Terminal
          </button>
          <button className="action" onClick={() => open("resume")}>
            {fs.get("resume").name}
          </button>
        </div>
      );
  }
}

export function PlainView({ fs, back }: { fs: Files; back: () => void }) {
  const { lang, tr } = fs;
  return (
    <article className="plain">
      <nav>
        <button className="action js" onClick={back}>
          ← {tr("Área de trabalho", "Desktop")}
        </button>
        <DownloadFile fs={fs} item={fs.get("resume")} />
      </nav>
      <h1>{profile.name}</h1>
      <h3>{profile.role[lang]}</h3>
      <p>{profile.intro[lang]}</p>
      <p>
        <a href={profile.contact.github}>GitHub</a> · <a href={profile.contact.linkedin}>LinkedIn</a>
      </p>
      <h2>{fs.get("projects").name}</h2>
      {projects.map((p) => (
        <section key={p.id} id={"list-" + p.id}>
          <h3>{p.title}</h3>
          <p>{p.description[lang]}</p>
          {p.note && <p>{p.note[lang]}</p>}
          {p.demo && (
            <small className="lab-label">{tr("Demonstração com dados fictícios", "Demo with simulated data")}</small>
          )}
          {p.repository && <a href={p.repository}>{tr("Código no GitHub", "Code on GitHub")}</a>}
          {guides[p.id] ? (
            <ReadingGuide chapters={guides[p.id]!} lang={lang} />
          ) : (
            p.images.map((im) => (
              <a key={im.src} href={im.src}>
                {im.alt[lang]}
              </a>
            ))
          )}
        </section>
      ))}
      <h2>{fs.get("experience").name}</h2>
      {experience.map((r) => (
        <section key={r.id}>
          <h3>{r.role[lang]}</h3>
          <p>
            {r.period[lang]} · {r.org[lang]}
          </p>
          <p className="job-description">{r.description[lang]}</p>
        </section>
      ))}
      <p>{fs.get("education").text}</p>
      <h2>{fs.get("certifications").name}</h2>
      <ReadingCredentials entries={certifications} fs={fs} />
      <h2>{fs.get("courses").name}</h2>
      <ReadingCredentials entries={courses} fs={fs} />
      <h2>{fs.get("research").name}</h2>
      <Comparison lang={lang} />
      <Experiment lang={lang} />
    </article>
  );
}
