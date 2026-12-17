/** Shared bilingual content for the desktop and the reading view. */
export type Lang = "pt" | "en";
export type Loc = Readonly<Record<Lang, string>>;

export type ProjectId =
  | "megazord"
  | "scribrief"
  | "endpoint-receiver"
  | "inoichi"
  | "recon-automation"
  | "web-attack-detection"
  | "openrmf";

export const profile = {
  name: "Arthur Gonçalves",
  handle: "Dr4g0nR00t",
  role: { pt: "Security Engineering e AI Security", en: "Security Engineering and AI Security" } as Loc,
  intro: {
    pt: "Desenvolvo ferramentas que ajudam equipes de segurança a investigar alertas. Pesquiso a detecção de ataques web com aprendizado de máquina e estudo como proteger sistemas de IA.",
    en: "I build tools to help security teams investigate alerts. I research machine learning for web attack detection and study how to protect AI systems.",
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
      pt: "O download foi bloqueado ou o arquivo chegou à estação?",
      en: "Was the download blocked, or did the file reach the endpoint?",
    },
    description: {
      pt: "No Megazord, integrei o INOICHI a um portal que reúne alertas de EDR, inventário do GLPI e logs do Wazuh. No caso Aurora, duas estações acessam o mesmo destino. O grafo conecta os registros e o relatório mostra os bloqueios e a resposta 403 do proxy. As evidências não confirmam execução do arquivo.",
      en: "In Megazord, I integrated INOICHI into a portal that brings together EDR alerts, GLPI inventory and Wazuh logs. In the Aurora case, two endpoints contact the same destination. The graph connects the records and the report shows the blocks and the proxy’s 403 response. The evidence does not establish that the file ran.",
    },
    note: {
      pt: "O gateway verifica as permissões de cada consulta. A IA usa ferramentas MCP com acesso delimitado, e o PostgreSQL preserva as evidências para que outro analista possa retomar o caso.",
      en: "The gateway checks permissions for each query. The AI uses scoped MCP tools, and PostgreSQL stores the evidence so another analyst can resume the investigation.",
    },
    tags: ["React", "Node.js", "Go", "PostgreSQL", "MCP", "EDR", "Wazuh"],
    demo: true,
    images: [
      {
        src: "/projects/megazord-aurora.png",
        width: 1460,
        height: 1192,
        alt: {
          pt: "Caso Aurora · Estações, ativos do GLPI e eventos do proxy no grafo de evidências.",
          en: "Aurora case · Endpoints, GLPI assets and proxy events in the evidence graph.",
        },
      },
      {
        src: "/projects/megazord-edr.png",
        width: 1458,
        height: 402,
        alt: {
          pt: "Investigação EDR · Da abertura do navegador à quarentena de um arquivo de teste.",
          en: "EDR investigation · From browser launch to quarantine of a test file.",
        },
      },
      {
        src: "/projects/megazord-relatorio.png",
        width: 984,
        height: 425,
        alt: {
          pt: "Relatório Aurora · Linha do tempo dos bloqueios e limites da conclusão.",
          en: "Aurora report · Timeline of blocked requests and limits of the findings.",
        },
      },
    ],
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
    images: [
      {
        src: "/projects/scribrief-transcricao.png",
        width: 1600,
        height: 1223,
        alt: {
          pt: "Transcrição · Revisão de falas com áudio sincronizado e identificação dos participantes.",
          en: "Transcript · Reviewing speakers and their statements with synchronized audio.",
        },
      },
      {
        src: "/projects/scribrief-ata.png",
        width: 662,
        height: 814,
        alt: {
          pt: "Ata editável · Decisões, responsáveis e prazos do próximo trimestre.",
          en: "Editable minutes · Decisions, owners and deadlines for the next quarter.",
        },
      },
      {
        src: "/projects/scribrief-mapa.png",
        width: 1120,
        height: 674,
        alt: {
          pt: "Mapa mental exportado · Prioridades, indicadores e próximos passos da reunião.",
          en: "Exported mind map · Meeting priorities, metrics and next steps.",
        },
      },
    ],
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
      pt: "Treino modelos para detectar SQL Injection e avalio o desempenho em bases que ficaram de fora do treinamento. Assim, consigo medir quanto o resultado muda com a origem dos dados.",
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
    org: { pt: "Fundação Universidade de Caxias do Sul (FUCS)", en: "Fundação Universidade de Caxias do Sul (FUCS)" },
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

// review: expected graduation year carried over from the previous site.
export const education: Loc = {
  pt: "Engenharia de Software · Universidade de Caxias do Sul · 2022–2026 (previsão).",
  en: "Software Engineering · University of Caxias do Sul · 2022–2026 (expected).",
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
