import { guideImages } from "./guides";

/** Shared bilingual content for the desktop and the reading view. */
export type Lang = "pt" | "en";
export type Loc = Readonly<Record<Lang, string>>;

export type ProjectId = "megazord" | "scribrief" | "endpoint-receiver" | "inoichi" | "web-attack-detection" | "openrmf";

export const profile = {
  name: "Arthur Gonçalves",
  handle: "Dr4g0nR00t",
  role: { pt: "Security Engineering e AI Security", en: "Security Engineering and AI Security" } as Loc,
  intro: {
    pt: "Desenvolvo ferramentas que ajudam equipes de segurança a investigar alertas. No meu TCC, estudei como detectar injeção de SQL quando muda a origem dos dados. Também pesquiso segurança de sistemas de IA.",
    en: "I build tools to help security teams investigate alerts. My thesis examined how SQL injection detection holds up across data sources. I also study AI security.",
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
  demo?: boolean;
};

export const projects: readonly Project[] = [
  {
    id: "megazord",
    title: "Megazord",
    category: { pt: "Investigação de incidentes", en: "Incident investigation" },
    question: {
      pt: "Como descobrir quais máquinas estão envolvidas em um alerta?",
      en: "How do you find the devices involved in an alert?",
    },
    description: {
      pt: "Criei o Megazord para reunir inventário, proteção de estações e investigação de incidentes em um portal. O INOICHI v3 é o módulo que compara as máquinas cadastradas no GLPI com as que a central de endpoints protege. A partir dessa lista, o analista consegue relacionar alertas de EDR aos registros do Wazuh e reconstruir o que aconteceu.",
      en: "I built Megazord to bring inventory, endpoint protection and incident investigation into one portal. Its INOICHI v3 module compares computers registered in GLPI with devices covered by endpoint protection. Analysts can then connect EDR alerts with Wazuh logs to reconstruct events.",
    },
    tags: ["React", "Node.js", "Go", "PostgreSQL", "MCP", "EDR", "Wazuh"],
    demo: true,
    images: guideImages("megazord"),
  },
  {
    id: "scribrief",
    title: "Scribrief",
    category: { pt: "IA aplicada a reuniões", en: "AI for meetings" },
    question: {
      pt: "Quem ficou responsável por cada decisão da reunião?",
      en: "Who is responsible for each decision from the meeting?",
    },
    description: {
      pt: "Desenvolvi o Scribrief para transformar gravações autorizadas em transcrições por falante, atas editáveis e mapas mentais. Quem revisa pode ouvir um trecho, corrigir a identificação de quem falou e registrar responsáveis e prazos.",
      en: "I built Scribrief to turn authorized recordings into speaker transcripts, editable minutes and mind maps. Reviewers can play a segment, correct the speaker’s name and assign owners and deadlines.",
    },
    note: {
      pt: "O processamento externo exige consentimento. O áudio é dividido em blocos com pontos de retomada, e cada setor pode definir limites para o consumo de IA.",
      en: "External processing requires consent. Audio is split into resumable chunks, and each department can set limits on AI usage.",
    },
    repository: "https://github.com/Arthurzineo/Scribrief-OSS",
    tags: ["React", "Django", "Celery", "FFmpeg", "PostgreSQL", "Valkey"],
    demo: true,
    images: guideImages("scribrief"),
  },
  {
    id: "endpoint-receiver",
    title: "Endpoint Receiver",
    category: { pt: "Integração de SIEM", en: "SIEM integration" },
    question: {
      pt: "Como investigar um alerta que o Wazuh recebe como texto bruto?",
      en: "How can an analyst investigate an alert that reaches Wazuh as raw text?",
    },
    description: {
      pt: "Na disciplina de Integração de Aplicações, desenvolvi uma prova de conceito em Go. O serviço recebe eventos da central de endpoints por Syslog e mantém as mensagens em cache antes de processá-las.",
      en: "I built this proof of concept in Go for an application integration course. The service receives events from a central endpoint management system over Syslog and caches them before processing.",
    },
    note: {
      pt: "Quando o formato é desconhecido, a IA sugere um decoder. O analista compara os campos extraídos com o registro original e revisa a regra antes de usá-la no Wazuh. Os campos estruturados podem então ser pesquisados no OpenSearch.",
      en: "For unfamiliar formats, AI suggests a decoder. An analyst checks the extracted fields against the original event and reviews the rule before using it in Wazuh. The structured fields can then be searched in OpenSearch.",
    },
    tags: ["Go", "Syslog", "Wazuh", "OpenSearch", "AI"],
    images: [],
  },
  {
    id: "inoichi",
    title: "INOICHI v3",
    category: { pt: "Módulo do Megazord", en: "Megazord module" },
    question: {
      pt: "Quais máquinas estão na rede, mas ficaram sem proteção?",
      en: "Which machines are on the network without protection?",
    },
    description: {
      pt: "O INOICHI v3 é o módulo de inventário do Megazord. Ele cruza os ativos do GLPI com os registros da central de endpoints para identificar máquinas sem proteção e acompanhar a correção do agente.",
      en: "INOICHI v3 is the inventory module in Megazord. It compares GLPI assets with central endpoint records to identify unprotected devices and track agent remediation.",
    },
    note: {
      pt: "Uma máquina que aparece no tráfego de saída do firewall e não consta na central pode ter um agente inativo, um registro desatualizado ou uma exceção autorizada. O painel separa os candidatos das exceções e mostra o avanço das verificações. Antes de intervir, o operador confirma a identidade do ativo e a situação do agente.",
      en: "A device seen in outbound firewall traffic but missing from the management console may have an inactive agent, an outdated record or an approved exception. The dashboard separates candidates from exceptions and tracks checks. The operator verifies the asset identity and agent status before taking action.",
    },
    tags: ["Megazord", "GLPI", "EDR", "Redis"],
    demo: true,
    images: [
      {
        src: "/projects/inoichi-painel.png",
        width: 1466,
        height: 610,
        alt: {
          pt: "INOICHI v3 · Cobertura dos endpoints, filas e processamento no laboratório integrado.",
          en: "INOICHI v3 · Endpoint coverage, queues and processing in the integrated lab.",
        },
      },
    ],
  },
  {
    id: "web-attack-detection",
    title: "TCC · SQL Injection",
    category: { pt: "Engenharia de Software · UCS", en: "Software Engineering · UCS" },
    question: {
      pt: "O que faz um detector de injeção de SQL generalizar?",
      en: "What makes a SQL injection detector generalize?",
    },
    repository: "https://github.com/Arthurzineo/sqli-cross-dataset-generalization-clean",
    description: {
      pt: "Treinei detectores de injeção de SQL e testei cada um em dados de uma origem que ele nunca tinha visto. No TCC de Engenharia de Software da UCS, quis descobrir quais bases vale a pena combinar e se decodificar o texto melhora a detecção. Usei o F1 para medir o equilíbrio entre encontrar ataques e acertar ao emitir um alerta.",
      en: "I trained SQL injection detectors and evaluated each on data from an unseen source. For my Software Engineering thesis at UCS, I studied which datasets to combine and whether decoding requests improves detection. I used F1 to capture the balance between finding attacks and raising accurate alerts.",
    },
    note: {
      pt: "O estudo comparou três modelos em sete bases. A decodificação melhorou o F1 em 20 das 21 combinações de modelo e base. Retirar uma fonte de treino melhorou o F1 em 111 das 240 comparações controladas.",
      en: "The study compared three models on seven datasets. Decoding improved F1 for 20 of 21 model and dataset combinations. Removing a training source improved F1 in 111 of 240 controlled comparisons.",
    },
    tags: ["SQLi", "Machine Learning", "LODO", "CatBoost", "MLP", "Web Attack Detection"],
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
      pt: "Desenvolvo o OpenRMF para organizar a gestão de riscos de IA com o NIST AI Risk Management Framework. A equipe registra os projetos, compara o perfil atual com a meta e acompanha lacunas nas quatro funções do framework. O painel reúne os riscos por gravidade, ações em atraso e evidências pendentes.",
      en: "I am building OpenRMF to organize AI risk management around the NIST AI Risk Management Framework. Teams register projects, compare their current and target profiles and track gaps across the four functions. The dashboard groups risks by severity and shows overdue actions and outstanding evidence.",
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
    id: "ucs-analyst",
    start: 2026,
    end: null,
    period: { pt: "dez/2026 — presente", en: "Dec 2026 — present" },
    role: {
      pt: "Analista de Cibersegurança e Infraestrutura Júnior",
      en: "Junior Cybersecurity and Infrastructure Analyst",
    },
    org: { pt: "Fundação Universidade de Caxias do Sul (FUCS)", en: "Fundação Universidade de Caxias do Sul (FUCS)" },
    description: {
      pt: "Tempo integral · Presencial em Caxias do Sul, RS.",
      en: "Full-time · On-site in Caxias do Sul, Brazil.",
    },
  },
  {
    id: "ucs-senior",
    start: 2025,
    end: 2026,
    period: { pt: "set/2025 — dez/2026", en: "Sep 2025 — Dec 2026" },
    role: { pt: "Técnico de TI Sênior", en: "Senior IT Technician" },
    org: { pt: "Fundação Universidade de Caxias do Sul (FUCS)", en: "Fundação Universidade de Caxias do Sul (FUCS)" },
    description: {
      pt: "Segurança de endpoints, SIEM/EDR, análise de vulnerabilidades, integrações, automação e suporte à infraestrutura crítica.",
      en: "Endpoint security, SIEM/EDR, vulnerability analysis, integrations, automation, and critical infrastructure support.",
    },
  },
  {
    id: "ucs-mid",
    start: 2023,
    end: 2025,
    period: { pt: "abr/2023 — set/2025", en: "Apr 2023 — Sep 2025" },
    role: { pt: "Técnico de TI Pleno", en: "Mid-level IT Technician" },
    org: { pt: "Universidade de Caxias do Sul", en: "University of Caxias do Sul" },
    description: {
      pt: "• Gerenciamento de 4.000 dispositivos com proteção corporativa de endpoints e EDR.\n• Implementação de EDR para proteção avançada.\n• Implementação e gestão do Wazuh (regras e integração SIEM).\n• Monitoramento básico de SIEM.\n• Resposta a incidentes com análise de logs no Wazuh.\n• Uso do OpenSearch para automatizar a busca por dispositivos sem antivírus.\n• Apoio na análise e aquisição de ativos de TI e infraestrutura.",
      en: "• Managed 4,000 devices with enterprise endpoint protection and EDR.\n• Deployed EDR for advanced protection.\n• Implemented and managed Wazuh, including rules and SIEM integration.\n• Performed basic SIEM monitoring.\n• Responded to incidents by analyzing Wazuh logs.\n• Automated searches for unprotected devices with OpenSearch.\n• Assisted in assessment and procurement of IT assets and infrastructure.",
    },
  },
  {
    id: "ucs-junior",
    start: 2022,
    end: 2023,
    period: { pt: "set/2022 — mar/2023", en: "Sep 2022 — Mar 2023" },
    role: { pt: "Técnico de TI Júnior", en: "Junior IT Technician" },
    org: { pt: "Universidade de Caxias do Sul", en: "University of Caxias do Sul" },
    description: {
      pt: "• Atendimento de chamados externos.\n• Suporte em demandas de help desk.\n• Atendimento a chamados de nível 1 (N1).\n• Manutenção e configuração de computadores.",
      en: "• Handled external service requests.\n• Supported help desk operations.\n• Resolved first-level (L1) tickets.\n• Maintained and configured computers.",
    },
  },
  {
    id: "introduce-analyst",
    start: 2022,
    end: 2022,
    period: { pt: "abr/2022 — ago/2022", en: "Apr 2022 — Aug 2022" },
    role: { pt: "Analista de Suporte de TI Júnior", en: "Junior IT Support Analyst" },
    org: { pt: "Introduce – Tecnologia para Crescer", en: "Introduce – Tecnologia para Crescer" },
    description: {
      pt: "• Atendimento técnico em switches, firewalls e endpoints Sophos e Google Workspace.\n• Projetos de outsourcing de TI.\n• Colaboração em adequação à LGPD.\n• Especialização Privally (LGPD).\n• Certificação Sophos Engineer.",
      en: "• Provided technical support for switches, Sophos firewalls and endpoints, and Google Workspace.\n• Worked on IT outsourcing projects.\n• Assisted with Brazilian data protection law (LGPD) compliance.\n• Completed Privally specialization in LGPD.\n• Earned the Sophos Engineer certification.",
    },
  },
  {
    id: "introduce-intern",
    start: 2021,
    end: 2022,
    period: { pt: "jun/2021 — mar/2022", en: "Jun 2021 — Mar 2022" },
    role: { pt: "Estagiário de TI", en: "IT Intern" },
    org: { pt: "Introduce – Tecnologia para Crescer", en: "Introduce – Tecnologia para Crescer" },
    description: {
      pt: "Início da trajetória profissional com suporte técnico, preparação de equipamentos e atendimento a usuários.",
      en: "Started a professional career with technical support, equipment preparation, and user assistance.",
    },
  },
];

// review: expected graduation year carried over from the previous site.
export const education: Loc = {
  pt: "Engenharia de Software · Universidade de Caxias do Sul · 2022–2026 (previsão).",
  en: "Software Engineering · University of Caxias do Sul · 2022–2026 (expected).",
};

export const projectById = Object.fromEntries(projects.map((p) => [p.id, p])) as Record<ProjectId, Project>;
