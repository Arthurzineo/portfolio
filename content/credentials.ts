import type { Loc, ProjectImage, Lang } from "./portfolio";

export type Credential = {
  id: string;
  name: string;
  issuer: string;
  detail: Loc;
  issued?: string;
  status?: "progress";
  proof?: ProjectImage;
  source?: { url: string; label: Loc };
};

export const article = {
  url: "https://pt.linkedin.com/pulse/comparando-security-e-cysa-aprendizados-de-cada-arthur-gon%C3%A7alves-cwmrc",
  label: { pt: "Ler artigo no LinkedIn", en: "Read article on LinkedIn" },
  title: { pt: "Comparando Security+ e CySA+", en: "Comparing Security+ and CySA+" },
  date: "2025-08-25",
  summary: {
    pt: "Na Security+, usei simulados para descobrir quais fundamentos precisava revisar. Na CySA+, passei a aplicar essa base em cenários de investigação. No artigo, conto como organizei os estudos para cada exame e quais materiais usei.",
    en: "For Security+, I used practice exams to identify gaps in my understanding of the fundamentals. For CySA+, I put that foundation to work in investigation scenarios. In the article, I share my study plan and the resources I used for both exams.",
  },
};

const verify = { pt: "Verificar com o emissor", en: "Verify with issuer" };

export const certifications: readonly Credential[] = [
  {
    id: "secai",
    name: "CompTIA SecAI+",
    issuer: "CompTIA",
    detail: {
      pt: "Modelagem de ameaças para IA, segurança de modelos de linguagem, aprendizado de máquina adversarial e governança de sistemas de IA.",
      en: "AI threat modeling, language model security, adversarial machine learning and governance of AI systems.",
    },
  },
  {
    id: "pentest",
    name: "CompTIA PenTest+",
    issuer: "CompTIA",
    issued: "2026-02-23",
    detail: {
      pt: "Planejamento, escopo e comunicação de resultados de testes de intrusão. Na defesa, uso essa perspectiva para avaliar riscos e priorizar correções.",
      en: "Planning, scoping and reporting penetration tests. I apply this perspective to risk assessment and remediation priorities in defensive security.",
    },
    proof: {
      src: "/credentials/pentest-preview.webp",
      width: 428,
      height: 420,
      alt: {
        pt: "Recorte do certificado PenTest+ de Arthur Gonçalves, sem os identificadores pessoais.",
        en: "Excerpt from Arthur Gonçalves’s PenTest+ certificate, excluding personal identifiers.",
      },
    },
    source: {
      url: "https://pt.linkedin.com/posts/arthur-goncalves-security_cybersecurity-pentest-comptia-activity-7432769728009572352-yPvj",
      label: { pt: "Ver publicação no LinkedIn", en: "View LinkedIn post" },
    },
  },
  {
    id: "cysa",
    name: "CompTIA CySA+",
    issuer: "CompTIA",
    detail: {
      pt: "Análise de eventos de segurança, gestão de vulnerabilidades e resposta a incidentes.",
      en: "Security event analysis, vulnerability management and incident response.",
    },
    source: article,
  },
  {
    id: "security-plus",
    name: "CompTIA Security+",
    issuer: "CompTIA",
    detail: {
      pt: "Fundamentos de segurança, controles de acesso, gestão de riscos e proteção de infraestrutura. Exame SY0-701.",
      en: "Security fundamentals, access controls, risk management and infrastructure protection. Exam SY0-701.",
    },
    source: article,
  },
  {
    id: "sophos",
    name: "Sophos Engineer",
    issuer: "Sophos",
    issued: "2021-07",
    detail: {
      pt: "ET15 · Sophos Central Endpoint and Server v3.0 – Engineer. Proteção de estações e servidores pelo Sophos Central.",
      en: "ET15 · Sophos Central Endpoint and Server v3.0 – Engineer. Endpoint and server protection with Sophos Central.",
    },
  },
  {
    id: "securityx",
    name: "CompTIA SecurityX",
    issuer: "CompTIA",
    status: "progress",
    detail: {
      pt: "Próximo objetivo de certificação. Estudos em arquitetura e engenharia de segurança avançadas.",
      en: "My next certification goal. Studying advanced security architecture and engineering.",
    },
  },
];

export const courses: readonly Credential[] = [
  {
    id: "letsdefend",
    name: "Web Attack Detection and Analysis",
    issuer: "LetsDefend",
    detail: {
      pt: "Trilha prática de SOC. Investiguei alertas e logs de aplicações e servidores web em laboratórios sobre JWT, SAML, Log4Shell, Spring4Shell e desserialização insegura.",
      en: "Hands-on SOC learning path. I investigated web application and server alerts and logs in labs covering JWT, SAML, Log4Shell, Spring4Shell and insecure deserialization.",
    },
  },
  {
    id: "evasao",
    name: "Evasão de Defesas Comando e Controle",
    issuer: "Desec Security",
    issued: "2025-03",
    detail: {
      pt: "Curso sobre evasão de mecanismos de defesa e infraestrutura de comando e controle.",
      en: "Training in defense evasion and command-and-control infrastructure.",
    },
  },
  {
    id: "smart-recon",
    name: "Smart Recon para Pentest",
    issuer: "Desec Security",
    issued: "2024-12-01",
    detail: {
      pt: "Curso de 15 horas sobre reconhecimento e organização de informações em testes de intrusão.",
      en: "15 hours of training on reconnaissance and organizing information for penetration tests.",
    },
    proof: {
      src: "/recon-automation-smart-recon-certificate.png",
      width: 1115,
      height: 788,
      alt: {
        pt: "Certificado de conclusão de Smart Recon para Pentest, da Desec Security.",
        en: "Smart Recon para Pentest course certificate from Desec Security.",
      },
    },
  },
  {
    id: "google-cybersecurity",
    name: "Google Cybersecurity Certificate",
    issuer: "Google · Coursera",
    issued: "2023-12",
    detail: {
      pt: "Programa profissional do Google em fundamentos de cibersegurança, análise de riscos e operações de segurança.",
      en: "Google professional program in cybersecurity fundamentals, risk analysis and security operations.",
    },
  },
  {
    id: "csharp",
    name: "Foundational C# with Microsoft",
    issuer: "freeCodeCamp",
    issued: "2023-10",
    detail: {
      pt: "Fundamentos da programação em C# em uma formação da Microsoft com o freeCodeCamp.",
      en: "Fundamentals of C# programming in a Microsoft and freeCodeCamp program.",
    },
  },
  {
    id: "intro-pentest",
    name: "Introdução ao Pentest na Prática",
    issuer: "Desec Security",
    issued: "2023-08",
    detail: {
      pt: "Introdução à metodologia e às etapas de um teste de intrusão.",
      en: "Introduction to the methodology and stages of a penetration test.",
    },
  },
  {
    id: "nginx",
    name: "NGINX",
    issuer: "Alura",
    issued: "2023-04",
    detail: {
      pt: "Servidor web, proxy reverso e API gateway com NGINX.",
      en: "Using NGINX as a web server, reverse proxy and API gateway.",
    },
  },
  {
    id: "networks",
    name: "Redes de computadores",
    issuer: "Alura",
    issued: "2021-12-07",
    detail: {
      pt: "Formação de 5 cursos, com carga estimada de 41 horas. Projeto de redes, controles de acesso, protocolos de roteamento, IPv6 e Wi-Fi.",
      en: "A five-course program with an estimated 41 hours of study. Network design, access controls, routing protocols, IPv6 and Wi-Fi.",
    },
    proof: {
      src: "/credentials/alura.webp",
      width: 1089,
      height: 770,
      alt: {
        pt: "Certificado de conclusão da trilha Redes de computadores da Alura.",
        en: "Alura certificate of completion for the computer networking path.",
      },
    },
    source: {
      url: "https://cursos.alura.com.br/degree/certificate/3ea14281-2a39-4354-a91a-897f6eb4fd34",
      label: verify,
    },
  },
  {
    id: "workspace",
    name: "Google Workspace Administration",
    issuer: "Google · Coursera",
    issued: "2021-10",
    detail: {
      pt: "Administração de ambientes Google Workspace.",
      en: "Administration of Google Workspace environments.",
    },
  },
  {
    id: "uwashington",
    name: "Introduction to Cybersecurity",
    issuer: "University of Washington · edX",
    issued: "2021-09-03",
    detail: {
      pt: "Curso introdutório de cibersegurança da University of Washington, com certificado verificado pelo edX. Código CYB001x.",
      en: "University of Washington introductory cybersecurity course with an edX verified certificate. Course CYB001x.",
    },
    proof: {
      src: "/credentials/edx.webp",
      width: 1944,
      height: 1230,
      alt: {
        pt: "Certificado verificado do curso CYB001x da University of Washington no edX.",
        en: "Verified edX certificate for the University of Washington course CYB001x.",
      },
    },
    source: { url: "https://courses.edx.org/certificates/7dbca4a196114b85b98af62b98f0d5f1", label: verify },
  },
];

export const credentials = [...certifications, ...courses];
export const evidence = credentials.flatMap((c) => (c.proof ? [{ credential: c, image: c.proof }] : []));

// Keep month-only dates at the precision supplied by the issuer.
export function issueDate(iso: string, lang: Lang) {
  const exact = iso.length === 10;
  return new Date((exact ? iso : iso + "-01") + "T00:00:00Z").toLocaleDateString(lang === "pt" ? "pt-BR" : "en-US", {
    month: "long",
    year: "numeric",
    day: exact ? "numeric" : undefined,
    timeZone: "UTC",
  });
}
export function credentialInfo(c: Credential, lang: Lang, includeIssuer = true) {
  const stage =
    c.status === "progress" ? { pt: "Em preparação", en: "In progress" } : { pt: "Concluída", en: "Completed" };
  return [includeIssuer ? c.issuer : null, stage[lang], c.issued ? issueDate(c.issued, lang) : null]
    .filter(Boolean)
    .join(" · ");
}
export function credentialText(c: Credential, lang: Lang) {
  return [c.name, credentialInfo(c, lang), c.detail[lang], c.source?.url].filter(Boolean).join("\n");
}
