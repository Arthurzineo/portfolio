import { education, experience, profile, projects, projectById, type Lang } from "@/content/portfolio";
import { certifications, courses, credentialText } from "@/content/credentials";
import { guides } from "@/content/guides";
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
    | "gallery"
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
export const folders = ["home", "projects", "experience", "certifications", "courses", "research", "photos"];
export const apps = ["terminal", "home", "about", "browser", "settings", "guide"];
export const aliases: Record<string, string> = {
  inicio: "terminal",
  core: "terminal",
  projetos: "projects",
  experiencia: "experience",
  certificacoes: "certifications",
  pesquisa: "research",
  tcc: "web-attack-detection",
  sqli: "web-attack-detection",
  formacao: "education",
  contato: "contact",
  cursos: "courses",
  comprovantes: "evidence",
  proofs: "evidence",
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
  const aboutLines = [
    profile.name,
    "Security Engineering & AI Security",
    tr("Caxias do Sul, Brasil", "Caxias do Sul, Brazil"),
    "",
    profile.intro[lang],
    "",
    tr(
      `Sou ${experience[0].role.pt} na ${experience[0].org.pt}. Minha experiência inclui segurança de endpoints, integração de eventos de SIEM e automação de tarefas de defesa.`,
      `I work as a ${experience[0].role.en} at ${experience[0].org.en}. My background includes endpoint security, SIEM integrations and defensive automation.`,
    ),
    "",
    tr(
      "Na pesquisa, construí duas aplicações de laboratório, um fórum de SQL e um site de culinária. Investiguei por que palavras legítimas em ambos podem provocar alarmes falsos e como a seleção das bases de treino afeta o detector.",
      "For my research I built two lab applications, a SQL forum and a cooking site. I investigated why legitimate words in both can trigger false alarms and how training source selection affects the detector.",
    ),
    "",
    tr(
      "Tenho as certificações CompTIA Security+, CySA+, PenTest+ e SecAI+. Estudo segurança de modelos de linguagem, modelagem de ameaças e governança de IA.",
      "I hold CompTIA Security+, CySA+, PenTest+ and SecAI+. I study language model security, threat modeling and AI governance.",
    ),
    "",
  ];
  const closing = [profile.contact.text[lang], "", contact];
  const community = tr(
    "Na BSides São Paulo, acompanhei palestras e troquei experiências com o pessoal do GRIS da UFRJ.",
    "At BSides São Paulo, I attended talks and exchanged ideas with members of GRIS at UFRJ.",
  );
  const about = [...aboutLines, community, "", ...closing].join("\n");
  const roleTexts = experience.map((r) =>
    [r.role[lang], r.org[lang], r.period[lang], "", r.description[lang]].join("\n"),
  );
  const courseSummary = courses.map((c) => credentialText(c, lang)).join("\n\n");
  const resume = [
    [...aboutLines, ...closing].join("\n"),
    tr("EXPERIÊNCIA", "EXPERIENCE"),
    ...roleTexts,
    tr("FORMAÇÃO", "EDUCATION"),
    education[lang],
    tr("CERTIFICAÇÕES", "CERTIFICATIONS"),
    ...certifications.filter((c) => c.status !== "progress").map((c) => credentialText(c, lang)),
    tr("CURSOS E TRILHAS", "COURSES AND LEARNING PATHS"),
    courseSummary,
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
      hint: profile.name + " · BSides São Paulo",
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
      name: tr("Cursos", "Courses"),
      kind: "folder",
      parent: "certifications",
      symbol: "cap",
      hint: tr("Cursos e trilhas", "Courses and learning paths"),
    },
    {
      id: "evidence",
      name: tr("Comprovantes", "Certificates"),
      kind: "gallery",
      parent: "certifications",
      hint: tr("Galeria de certificados", "Certificate gallery"),
    },
    { id: "course-list", name: tr("Cursos.txt", "Courses.txt"), kind: "text", parent: "courses", text: courseSummary },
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
        projectById["web-attack-detection"].question[lang],
        projectById["web-attack-detection"].description[lang],
        ...guides["web-attack-detection"]!.flatMap((chapter, i) => [
          i + 1 + ". " + chapter.heading[lang],
          ...chapter.steps.map((step) => step.title[lang] + "\n" + step.body[lang]),
        ]),
        projectById["web-attack-detection"].repository,
      ].join("\n\n"),
    },
    {
      id: "scores",
      name: tr("CatBoost-histórico.csv", "CatBoost-historical.csv"),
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
    ...[...certifications, ...courses].map(
      (c): Entry => ({
        id: c.id,
        name: c.name,
        kind: "badge",
        parent: courses.includes(c) ? "courses" : "certifications",
        symbol: courses.includes(c) ? "cap" : "badge",
        hint: [
          c.status === "progress"
            ? tr("Em preparação", "In progress")
            : courses.includes(c)
              ? c.issuer
              : tr("Concluída", "Completed"),
          c.issued,
          c.detail[lang],
        ]
          .filter(Boolean)
          .join(" · "),
        text: [credentialText(c, lang), c.experience?.[lang]].filter(Boolean).join("\n\n"),
      }),
    ),
    ...Object.entries(profile.portraits).map(
      ([key, src]): Entry => ({ id: key, name: key + ".webp", kind: "photo", src, parent: "photos" }),
    ),
  ];
  const byId = new Map(entries.map((e) => [e.id, e]));
  const get = (id: string) => byId.get(id) ?? byId.get("home")!;
  const children = (parent: string) => entries.filter((e) => e.parent === parent);
  function path(id: string): string {
    const e = get(id);
    return e.parent ? path(e.parent) + "/" + e.name : id === "home" ? "~" : "~/" + e.name;
  }
  function find(s: string) {
    if (fold(s) === fold(get("course-list").name)) return get("course-list");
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
  return { entries, byId, get, children, find, path, tr, lang };
}
