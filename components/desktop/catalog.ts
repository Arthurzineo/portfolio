import {
  certifications,
  courses,
  education,
  experience,
  profile,
  projects,
  research,
  type Lang,
} from "@/content/portfolio";
import { scores } from "@/content/experiment";

export type Entry = {
  id: string;
  name: string;
  kind:
    | "folder"
    | "text"
    | "photo"
    | "terminal"
    | "browser"
    | "settings"
    | "contact"
    | "chart"
    | "sheet"
    | "project"
    | "badge"
    | "bin"
    | "guide";
  symbol?: "code" | "work" | "badge" | "flask" | "home" | "photo" | "cap";
  parent?: string;
  text?: string;
  src?: string;
  hint?: string;
};

export const shortcuts = ["about", "projects", "experience", "certifications", "research", "contact"];
export const folders = ["home", "projects", "experience", "certifications", "research", "photos"];
export const apps = ["terminal", "home", "about", "browser", "settings", "guide"];
export const aliases: Record<string, string> = {
  inicio: "terminal",
  core: "terminal",
  projetos: "projects",
  experiencia: "experience",
  certificacoes: "certifications",
  pesquisa: "research",
  formacao: "education",
  contato: "contact",
  cursos: "courses",
  "smart-recon": "courses",
  "software-engineering": "education",
  security: "projects",
  ai: "research",
  "ai-security": "openrmf",
  infrastructure: "inoichi",
  sobre: "about",
  curriculo: "resume",
  fotos: "photos",
  arquivos: "home",
  contatos: "contact",
};
export type Open = (id: string) => void;
export type Files = ReturnType<typeof catalog>;

export const fold = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim()
    .toLowerCase();
export function catalog(lang: Lang) {
  const tr = (pt: string, en: string) => (lang === "pt" ? pt : en);
  const contact = [profile.contact.github, profile.contact.linkedin].join("\n");
  const about = [
    profile.name,
    "Security Engineering & AI Security",
    tr("Caxias do Sul, Brasil", "Caxias do Sul, Brazil"),
    "",
    profile.intro[lang],
    "",
    tr(
      "Trabalho na Universidade de Caxias do Sul com segurança de endpoints, integração de eventos de SIEM e automação de tarefas de defesa.",
      "I work at the University of Caxias do Sul on endpoint security, SIEM integrations and defensive automation.",
    ),
    "",
    tr(
      "Na minha pesquisa, investigo se os modelos que detectam SQL Injection continuam funcionando quando muda a origem dos dados.",
      "My research explores whether SQL injection classifiers keep working when the source of the data changes.",
    ),
    "",
    profile.contact.text[lang],
    "",
    contact,
  ].join("\n");
  const roleTexts = experience.map((r) =>
    [r.role[lang], r.org[lang], r.period[lang], "", r.description[lang]].join("\n"),
  );
  const creds = certifications.map((c) =>
    [c.name, c.detail, c.status === "done" ? tr("Concluída", "Completed") : tr("Em preparação", "In progress")].join(
      "\n",
    ),
  );
  const resume = [
    about,
    tr("EXPERIÊNCIA", "EXPERIENCE"),
    ...roleTexts,
    tr("FORMAÇÃO", "EDUCATION"),
    education[lang],
    tr("CERTIFICAÇÕES", "CERTIFICATIONS"),
    ...creds,
    tr("PROJETOS", "PROJECTS"),
    ...projects.map((p) => [p.title, p.description[lang], p.repository].filter(Boolean).join("\n")),
  ].join("\n\n");
  const entries: Entry[] = [
    { id: "terminal", name: "Terminal", kind: "terminal", hint: "fastfetch shell" },
    {
      id: "home",
      name: tr("Pasta pessoal", "Home"),
      kind: "folder",
      symbol: "home",
      hint: tr("Gerenciador de arquivos", "File manager"),
    },
    { id: "browser", name: tr("Navegador", "Browser"), kind: "browser", hint: "GitHub LinkedIn" },
    {
      id: "settings",
      name: tr("Configurações", "Settings"),
      kind: "settings",
      hint: tr("Papel de parede, idioma, organizar ícones", "Wallpaper, language, arrange icons"),
    },
    { id: "guide", name: tr("Ajuda", "Help"), kind: "guide" },
    { id: "bin", name: tr("Lixeira", "Trash"), kind: "bin" },
    {
      id: "about",
      name: tr("Sobre mim.txt", "About me.txt"),
      kind: "text",
      parent: "home",
      text: about,
      hint: profile.name,
    },
    { id: "projects", name: tr("Projetos", "Projects"), kind: "folder", symbol: "code", parent: "home" },
    { id: "experience", name: tr("Experiência", "Experience"), kind: "folder", symbol: "work", parent: "home" },
    {
      id: "certifications",
      name: tr("Certificações", "Certifications"),
      kind: "folder",
      symbol: "badge",
      parent: "home",
    },
    {
      id: "research",
      name: tr("Pesquisa", "Research"),
      kind: "folder",
      symbol: "flask",
      parent: "home",
      hint: "TCC SQLi",
    },
    { id: "contact", name: tr("Contato", "Contact"), kind: "contact", parent: "home", hint: "LinkedIn GitHub" },
    { id: "photos", name: tr("Fotos", "Photos"), kind: "folder", symbol: "photo", parent: "home" },
    { id: "resume", name: tr("Currículo.txt", "Resume.txt"), kind: "text", parent: "home", text: resume, hint: "CV" },
    {
      id: "education",
      name: tr("Formação.txt", "Education.txt"),
      kind: "text",
      parent: "experience",
      text: education[lang],
    },
    {
      id: "courses",
      name: tr("Cursos.txt", "Courses.txt"),
      kind: "text",
      parent: "certifications",
      text: courses.map((c) => c.name + "\n" + c.detail[lang]).join("\n\n"),
    },
    {
      id: "experiment",
      name: tr("Resultados SQLi.html", "SQLi results.html"),
      kind: "chart",
      parent: "research",
      hint: "F1 CatBoost machine learning",
    },
    {
      id: "protocol",
      name: tr("Metodologia.txt", "Methodology.txt"),
      kind: "text",
      parent: "research",
      text: [
        research.focus[lang],
        research.datasets[lang],
        research.protocolName,
        ...research.protocol.map((s, i) => i + 1 + ". " + s[lang]),
        research.metrics[lang],
        projects.find((p) => p.id === "web-attack-detection")?.repository,
      ].join("\n\n"),
    },
    {
      id: "scores",
      name: "CatBoost.csv",
      kind: "sheet",
      parent: "research",
      text: [
        "dataset,f1_raw,f1_canonicalized",
        ...scores.map((r) => [r.label, r.raw.toFixed(3), r.canonical.toFixed(3)].join(",")),
      ].join("\n"),
    },
    {
      id: "note",
      name: tr("Lembrete.txt", "Reminder.txt"),
      kind: "text",
      parent: "bin",
      text: profile.motto + "\n— " + profile.mottoAuthor,
    },
    ...projects.map(
      (p): Entry => ({
        id: p.id,
        name: p.title,
        kind: "project",
        parent: "projects",
        hint: [p.category[lang], ...p.tags].join(" · "),
      }),
    ),
    ...experience.map(
      (r, i): Entry => ({
        id: r.id,
        name: r.role[lang] + ".txt",
        kind: "text",
        parent: "experience",
        hint: r.period[lang] + " · " + r.org[lang],
        text: roleTexts[i],
      }),
    ),
    ...certifications.map(
      (c, i): Entry => ({
        id: c.id,
        name: c.name,
        kind: "badge",
        parent: "certifications",
        hint: c.detail,
        text: creds[i],
      }),
    ),
    ...Object.entries(profile.portraits).map(
      ([key, src]): Entry => ({ id: key, name: key + ".webp", kind: "photo", src, parent: "photos" }),
    ),
  ];
  const byId = new Map(entries.map((e) => [e.id, e]));
  const get = (id: string) => byId.get(id) ?? byId.get("home")!;
  const children = (parent: string) => entries.filter((e) => e.parent === parent);
  function find(s: string) {
    const key = fold(s)
      .replace(/\.txt$/, "")
      .replace(/[-_ ]/g, "");
    return entries.find((e) =>
      [e.id, e.name, ...Object.keys(aliases).filter((k) => aliases[k] === e.id)].some(
        (label) =>
          fold(label)
            .replace(/\.txt$/, "")
            .replace(/[-_ ]/g, "") === key,
      ),
    );
  }
  return { entries, byId, get, children, find, tr, lang };
}
