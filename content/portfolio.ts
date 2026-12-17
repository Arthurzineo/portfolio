/** Shared bilingual content for the desktop and the reading view. */
export type Lang = "pt" | "en";
export type Loc = Readonly<Record<Lang, string>>;

export type ProjectId = "ksc-receiver" | "inoichi" | "recon-automation" | "web-attack-detection" | "openrmf";

export const profile = {
  name: "Arthur Gonçalves",
  handle: "Dr4g0nR00t",
  role: { pt: "Security Engineering e AI Security", en: "Security Engineering and AI Security" } as Loc,
  intro: {
    pt: "Desenvolvo ferramentas de detecção e resposta a incidentes e pesquiso como a IA identifica ataques web.",
    en: "I build tools for threat detection and incident response, and study how AI detects web attacks.",
  } as Loc,
  motto: "Security is a process, not a product.",
  mottoAuthor: "Bruce Schneier",
  signals: [
    { pt: "Detecção e automação", en: "Detection and automation" },
    { pt: "SIEM e EDR", en: "SIEM and EDR" },
    { pt: "IA aplicada à segurança", en: "AI applied to security" },
  ] as readonly Loc[],
  contact: {
    text: {
      pt: "Estou aberto a oportunidades e colaborações em engenharia de segurança, IA e pesquisa aplicada.",
      en: "I’m open to opportunities and collaborations in security engineering, AI security, and applied research.",
    } as Loc,
    github: "https://github.com/Arthurzineo",
    linkedin: "https://www.linkedin.com/in/arthur-goncalves-security",
  },
  portraits: {
    headshot: "/portrait/headshot.webp",
    standing: "/portrait/standing.webp",
    desk: "/portrait/desk-laptop.webp",
    monitors: "/portrait/desk-monitors.webp",
  },
  portraitAlt: { pt: "Retrato de Arthur Gonçalves", en: "Portrait of Arthur Gonçalves" } as Loc,
} as const;

export type ProjectImage = { src: string; width: number; height: number; alt: Loc };
export type Project = {
  id: ProjectId;
  title: string;
  description: Loc;
  question: Loc;
  category: Loc;
  repository?: string;
  tags: readonly string[];
  images: readonly ProjectImage[];
  note?: Loc;
};

export const projects: readonly Project[] = [
  {
    id: "ksc-receiver",
    title: "KSC Receiver",
    category: { pt: "Integração de SIEM", en: "SIEM integration" },
    question: {
      pt: "Como investigar eventos do Kaspersky diretamente no Wazuh?",
      en: "How can analysts investigate Kaspersky events directly in Wazuh?",
    },
    description: {
      pt: "O KSC Receiver usa IA para sugerir decoders a partir dos logs do Kaspersky Security Center. Após a revisão, os eventos ficam disponíveis para busca no Wazuh e no OpenSearch.",
      en: "An AI-assisted pipeline that transforms Kaspersky Security Center logs into decoders and searchable Wazuh/OpenSearch events.",
    },
    tags: ["Python", "Wazuh", "OpenSearch", "AI"],
    images: [
      {
        src: "/ksc-receiver-events.png",
        width: 550,
        height: 448,
        alt: { pt: "Listagem de eventos processados pelo KSC Receiver", en: "Events processed by KSC Receiver" },
      },
      {
        src: "/ksc-receiver-artifact.png",
        width: 824,
        height: 500,
        alt: {
          pt: "Tela de aprovação de artefato decoder no KSC Receiver",
          en: "Decoder artifact approval screen in KSC Receiver",
        },
      },
      {
        src: "/ksc-receiver-decoder-session.png",
        width: 509,
        height: 550,
        alt: {
          pt: "Sessão de decodificação e extração JSON no KSC Receiver",
          en: "Decode session and JSON extraction in KSC Receiver",
        },
      },
      {
        src: "/ksc-receiver-event-review.png",
        width: 344,
        height: 538,
        alt: {
          pt: "Revisão de evento e histórico de tentativas no KSC Receiver",
          en: "Event review and attempt history in KSC Receiver",
        },
      },
    ],
  },
  {
    id: "inoichi",
    title: "INOICHI",
    category: { pt: "Segurança de endpoints", en: "Endpoint security" },
    question: {
      pt: "Quais máquinas estão na rede, mas ficaram sem proteção?",
      en: "Which machines are on the network without protection?",
    },
    repository: "https://github.com/Arthurzineo/inoichi",
    description: {
      pt: "O INOICHI reúne descobertas de rede no OpenSearch e ajuda a identificar ativos sem antivírus ou EDR ativo para priorizar a correção.",
      en: "A visibility and response system for finding unprotected assets, correlating evidence, and supporting remediation.",
    },
    tags: ["Python", "Nmap", "OpenSearch", "Asset Security"],
    images: [
      {
        src: "/inoichi-dashboard.png",
        width: 1568,
        height: 745,
        alt: { pt: "Dashboard operacional do INOICHI", en: "INOICHI operational dashboard" },
      },
    ],
  },
  {
    id: "recon-automation",
    title: "Recon Automation",
    category: { pt: "Automação", en: "Automation" },
    question: {
      pt: "Como comparar descobertas de ferramentas que geram saídas diferentes?",
      en: "How can we compare findings across tools with different output formats?",
    },
    description: {
      pt: "Um serviço em Go coordena a execução das ferramentas, padroniza os resultados e mantém um histórico para análise.",
      en: "Go-based orchestration for reconnaissance tools, structured parsers, and continuous analysis storage.",
    },
    tags: ["Go", "Nmap", "httpx", "Docker"],
    images: [
      {
        src: "/recon-automation-smart-recon-certificate.png",
        width: 1115,
        height: 788,
        alt: {
          pt: "Certificado Smart Recon para Pentest de Arthur Gonçalves",
          en: "Arthur Gonçalves Smart Recon for Pentest certificate",
        },
      },
    ],
  },
  {
    id: "web-attack-detection",
    title: "Web Attack Detection",
    category: { pt: "Pesquisa aplicada", en: "Applied research" },
    question: {
      pt: "O detector reconhece o ataque ou apenas os padrões da base de treino?",
      en: "Does the model recognize attacks or just patterns in the training data?",
    },
    repository: "https://github.com/Arthurzineo/sqli-cross-dataset-generalization-clean",
    description: {
      pt: "Estudo de generalização na detecção de SQL Injection com machine learning: treina detectores em um conjunto de bases e mede o desempenho em bases nunca vistas.",
      en: "A study of generalization in machine-learning detection of SQL Injection: detectors are trained on a set of datasets and measured on datasets never seen.",
    },
    tags: ["Machine Learning", "SQL Injection", "Generalization", "Leave-one-dataset-out"],
    images: [],
  },
  {
    id: "openrmf",
    title: "OpenRMF",
    category: { pt: "Governança de IA", en: "AI governance" },
    question: {
      pt: "Como acompanhar os riscos de sistemas de IA em um só lugar?",
      en: "How can we track AI system risks in one place?",
    },
    // Corrected by the owner on 2026-11-14: it manages the NIST AI RMF, it is not an agent orchestrator.
    description: {
      pt: "Plataforma open source para gerenciar o padrão NIST AI Risk Management Framework (AI RMF).",
      en: "An open-source platform for managing the NIST AI Risk Management Framework (AI RMF).",
    },
    // review: release window carried over from the previous site.
    note: { pt: "Disponibilização prevista até o fim de 2026.", en: "Planned for release by the end of 2026." },
    tags: ["Open Source", "NIST AI RMF", "AI Governance", "Risk Management"],
    images: [
      {
        src: "/openrmf-project.png",
        width: 1905,
        height: 888,
        alt: { pt: "Dashboard de governança e riscos do OpenRMF", en: "OpenRMF governance and risk dashboard" },
      },
    ],
  },
];

export type Course = { id: "smart-recon"; name: string; detail: Loc };
// review: only the course evidenced in the previous site (its certificate is in the Recon Automation
// gallery) is listed. Add the others here; provider and year are unknown and left out on purpose.
export const courses: readonly Course[] = [
  {
    id: "smart-recon",
    name: "Smart Recon para Pentest",
    detail: {
      pt: "Curso de reconhecimento para testes de intrusão, com certificado.",
      en: "Reconnaissance course for penetration testing, with certificate.",
    },
  },
];

export type Role = {
  id: string;
  start: number;
  end: number | null;
  period: Loc;
  role: Loc;
  org: Loc;
  description: Loc;
};

export const experience: readonly Role[] = [
  {
    id: "ucs-senior",
    start: 2026,
    end: null,
    period: { pt: "2026 — presente", en: "2026 — present" },
    role: { pt: "Técnico de TI Sênior", en: "Senior IT Technician" },
    org: { pt: "Universidade de Caxias do Sul", en: "University of Caxias do Sul" },
    description: {
      pt: "Segurança de endpoints, SIEM/EDR, análise de vulnerabilidades, integrações, automação e suporte à infraestrutura crítica.",
      en: "Endpoint security, SIEM/EDR, vulnerability analysis, integrations, automation, and critical infrastructure support.",
    },
  },
  {
    id: "ucs-mid",
    start: 2023,
    end: 2026,
    period: { pt: "2023 — 2026", en: "2023 — 2026" },
    role: { pt: "Técnico de TI Pleno", en: "Mid-level IT Technician" },
    org: { pt: "Universidade de Caxias do Sul", en: "University of Caxias do Sul" },
    description: {
      pt: "Atuação em segurança operacional, gestão de endpoints, observabilidade e desenvolvimento de automações para o ambiente corporativo.",
      en: "Operational security, endpoint management, observability, and automation development for the corporate environment.",
    },
  },
  {
    id: "ucs-junior",
    start: 2022,
    end: 2023,
    period: { pt: "2022 — 2023", en: "2022 — 2023" },
    role: { pt: "Técnico de TI Júnior", en: "Junior IT Technician" },
    org: { pt: "Universidade de Caxias do Sul", en: "University of Caxias do Sul" },
    description: {
      pt: "Administração de ambientes Windows e Linux, troubleshooting, redes e evolução de controles operacionais de segurança.",
      en: "Windows and Linux administration, troubleshooting, networking, and continuous improvement of operational security controls.",
    },
  },
  {
    id: "introduce-analyst",
    start: 2022,
    end: 2022,
    period: { pt: "2022", en: "2022" },
    role: { pt: "Analista de Suporte de TI Júnior", en: "Junior IT Support Analyst" },
    org: { pt: "Introduce", en: "Introduce" },
    description: {
      pt: "Atendimento e suporte técnico a usuários, diagnóstico de incidentes e sustentação de sistemas.",
      en: "User support, incident diagnosis, and day-to-day system operations.",
    },
  },
  {
    id: "introduce-intern",
    start: 2021,
    end: 2021,
    period: { pt: "2021", en: "2021" },
    role: { pt: "Estagiário de TI", en: "IT Intern" },
    org: { pt: "Introduce", en: "Introduce" },
    description: {
      pt: "Início da trajetória profissional com suporte técnico, preparação de equipamentos e atendimento a usuários.",
      en: "Started a professional career with technical support, equipment preparation, and user assistance.",
    },
  },
];

export type CertId = "cysa" | "pentest" | "security-plus" | "sophos" | "secai" | "securityx";
export type Certification = {
  id: CertId;
  name: string;
  detail: string;
  status: "done" | "progress";
};

// SecAI+ confirmed as completed by the owner on 2026-11-14. review: SecurityX still in progress?
export const certifications: readonly Certification[] = [
  { id: "cysa", name: "CompTIA CySA+", detail: "Cybersecurity Analyst", status: "done" },
  { id: "pentest", name: "CompTIA PenTest+", detail: "Penetration Testing", status: "done" },
  { id: "security-plus", name: "CompTIA Security+", detail: "Security Foundations", status: "done" },
  { id: "sophos", name: "Sophos Engineer", detail: "Endpoint & Network Security", status: "done" },
  { id: "secai", name: "CompTIA SecAI+", detail: "AI Security", status: "done" },
  { id: "securityx", name: "CompTIA SecurityX", detail: "Advanced Security Architecture", status: "progress" },
];

// review: expected graduation year carried over from the previous site.
export const education: Loc = {
  pt: "Engenharia de Software, UCS. Conclusão prevista em 2026.",
  en: "Software Engineering, UCS. Expected graduation in 2026.",
};

// review: rewritten on 2026-11-14 from what the owner said about the current scope of the thesis.
// The old paper title and the stacking pipeline were removed because the thesis changed focus.
export const research = {
  focus: {
    pt: "A pergunta central é se um detector de SQL Injection continua funcionando fora dos dados em que foi treinado.",
    en: "The central question is whether a SQL Injection detector keeps working outside the data it was trained on.",
  } as Loc,
  datasets: {
    pt: "No experimento LODO C, cada uma das sete bases serve como teste uma vez. As demais são usadas para treinar o modelo.",
    en: "In the LODO C experiment, each of the seven datasets serves as the test set once. The remaining datasets are used for training.",
  } as Loc,
  protocol: [
    { pt: "Reunir as sete bases de dados", en: "Gather the seven datasets" },
    { pt: "Treinar o detector em seis delas", en: "Train the detector on six of them" },
    { pt: "Testar na base que ficou de fora", en: "Test on the one left out" },
    { pt: "Repetir até cada base ter sido a de teste", en: "Repeat until each dataset has been the test set" },
  ] as readonly Loc[],
  protocolName: "leave-one-dataset-out",
  metrics: {
    pt: "Avaliação orientada por precision, recall, F1-score e AUC-PR.",
    en: "Evaluation focused on precision, recall, F1-score, and AUC-PR.",
  } as Loc,
  publication: {
    pt: "Código e tabelas disponíveis no GitHub.",
    en: "Code and tables are available on GitHub.",
  } as Loc,
} as const;

export const projectById = Object.fromEntries(projects.map((p) => [p.id, p])) as Record<ProjectId, Project>;
