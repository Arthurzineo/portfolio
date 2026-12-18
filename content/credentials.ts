import type { Loc, ProjectImage, ProjectId, Lang } from "./portfolio";

export type Credential = {
  id: string;
  name: string;
  issuer: string;
  detail: Loc;
  experience?: Loc;
  project?: ProjectId;
  issued?: string;
  status?: "progress";
  proof?: ProjectImage;
  reverse?: ProjectImage;
  source?: { url: string; label: Loc };
};

const comparison = {
  url: "https://pt.linkedin.com/pulse/comparando-security-e-cysa-aprendizados-de-cada-arthur-gon%C3%A7alves-cwmrc",
  label: { pt: "Como estudei para Security+ e CySA+", en: "How I studied for Security+ and CySA+" },
};

const verify = { pt: "Verificar com o emissor", en: "Verify with issuer" };

export const certifications: readonly Credential[] = [
  {
    id: "secai",
    name: "CompTIA SecAI+",
    issuer: "CompTIA",
    issued: "2026-07-13",
    project: "openrmf",
    experience: {
      pt: "Na preparação, estudei como identificar ameaças a modelos de linguagem e avaliar o risco de sistemas de IA. No OpenRMF, exploro a parte de governança com o framework de riscos do NIST.",
      en: "I studied how to identify threats to language models and assess AI system risks. My OpenRMF project explores governance using the NIST risk framework.",
    },
    detail: {
      pt: "Segurança de IA, modelagem de ameaças e aprendizado de máquina adversarial.",
      en: "AI security, threat modeling and adversarial machine learning.",
    },
    proof: {
      src: "/credentials/secai.jpg",
      width: 430,
      height: 421,
      alt: {
        pt: "Certificado de Arthur Gonçalves em CompTIA SecAI+.",
        en: "Arthur Gonçalves’s CompTIA SecAI+ certificate.",
      },
    },
  },
  {
    id: "pentest",
    name: "CompTIA PenTest+",
    issuer: "CompTIA",
    issued: "2026-02-23",
    experience: {
      pt: "Para quem trabalha na defesa, o teste começa na contratação. Aprendi a delimitar o escopo, combinar as regras de engajamento e definir quais evidências cobrar no relatório para orientar as correções.",
      en: "For a defender, the work starts when commissioning a test. I learned how to define its scope, agree on rules of engagement and specify what evidence the report should include to guide remediation.",
    },
    detail: {
      pt: "Planejamento e avaliação de testes de intrusão. Resultado de 808 em 900 pontos.",
      en: "Penetration test planning and assessment. Score of 808 out of 900.",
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
      label: { pt: "Ver fonte no LinkedIn", en: "View source on LinkedIn" },
    },
  },
  {
    id: "cysa",
    name: "CompTIA CySA+",
    issuer: "CompTIA",
    issued: "2025-08-06",
    project: "endpoint-receiver",
    experience: {
      pt: "Em três meses e meio, dediquei mais de 100 horas à preparação e criei mais de 20 mapas mentais para revisar os temas mais difíceis. Nos cenários de incidentes, eu precisava interpretar os indícios disponíveis e decidir qual ação tomar primeiro.",
      en: "Over three and a half months, I spent more than 100 hours studying and made over 20 mind maps to review difficult topics. Each exercise required interpreting the evidence and deciding what to do first.",
    },
    detail: {
      pt: "Análise de eventos, gestão de vulnerabilidades e resposta a incidentes. Obtive 811 de 900 pontos no exame CS0-003.",
      en: "Security event analysis, vulnerability management and incident response. I scored 811 out of 900 on the CS0-003 exam.",
    },
    proof: {
      src: "/credentials/cysa.jpg",
      width: 426,
      height: 410,
      alt: {
        pt: "Certificado de Arthur Gonçalves em CompTIA CySA+.",
        en: "Arthur Gonçalves’s CompTIA CySA+ certificate.",
      },
    },
    source: comparison,
  },
  {
    id: "security-plus",
    name: "CompTIA Security+",
    issuer: "CompTIA",
    issued: "2025-03-12",
    experience: {
      pt: "Usei um banco de mais de 2.000 questões da TestOut para identificar lacunas. Os erros dos simulados orientaram o que revisar ao longo de mais de um ano de preparação.",
      en: "I used a TestOut bank of over 2,000 questions to find gaps. Practice exam mistakes guided my reviews throughout more than a year of preparation.",
    },
    detail: {
      pt: "Fundamentos de segurança, controles de acesso e gestão de riscos. Exame SY0-701.",
      en: "Security fundamentals, access controls and risk management. Exam SY0-701.",
    },
    proof: {
      src: "/credentials/security.jpg",
      width: 426,
      height: 458,
      alt: {
        pt: "Certificado de Arthur Gonçalves em CompTIA Security+.",
        en: "Arthur Gonçalves’s CompTIA Security+ certificate.",
      },
    },
    source: comparison,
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
    issued: "2026-03-12",
    project: "web-attack-detection",
    experience: {
      pt: "Ao longo de nove dias, investiguei alertas de SOC e registros de servidores web. Os laboratórios cobriram falhas de autenticação com JWT e SAML, desserialização insegura e casos envolvendo Log4Shell, Text4Shell e Spring4Shell.",
      en: "Over nine days, I investigated SOC alerts and web server logs. Labs covered JWT and SAML authentication issues, insecure deserialization and cases involving Log4Shell, Text4Shell and Spring4Shell.",
    },
    detail: {
      pt: "Trilha prática de detecção e análise de ataques a aplicações web.",
      en: "Hands-on learning path in web application attack detection and analysis.",
    },
    proof: {
      src: "/credentials/letsdefend.jpg",
      width: 1280,
      height: 904,
      alt: {
        pt: "Certificado de Arthur Gonçalves em Web Attack Detection and Analysis (LetsDefend).",
        en: "Arthur Gonçalves’s Web Attack Detection and Analysis (LetsDefend) certificate.",
      },
    },
  },
  {
    id: "evasao",
    name: "Evasão de Defesas — Comando e Controle",
    issuer: "Desec Security",
    issued: "2025-03-04",
    detail: {
      pt: "Curso de 11 horas sobre evasão de mecanismos de defesa e infraestrutura de comando e controle.",
      en: "11 hours of training in defense evasion and command-and-control infrastructure.",
    },
    proof: {
      src: "/credentials/desec-evasao.jpg",
      width: 1052,
      height: 706,
      alt: {
        pt: "Certificado de Arthur Gonçalves em Evasão de Defesas, emitido pela Desec Security em março de 2025.",
        en: "Arthur Gonçalves’s defense evasion course certificate, issued by Desec Security in March 2025.",
      },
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
      src: "/credentials/desec-smart-recon.png",
      width: 1115,
      height: 788,
      alt: {
        pt: "Certificado de conclusão de Smart Recon para Pentest, da Desec Security.",
        en: "Smart Recon para Pentest course certificate from Desec Security.",
      },
    },
  },
  {
    id: "febraban",
    name: "Cyber Academy 2024",
    issuer: "FEBRABAN · Deloitte",
    issued: "2024-10-11",
    detail: {
      pt: "Concluí 40 horas de formação no Laboratório de Segurança Cibernética da FEBRABAN, em parceria com a Deloitte. Estudei ameaças cibernéticas, segurança de redes e comunicações e gestão de identidades e acessos (IAM).",
      en: "I completed 40 hours of training at FEBRABAN’s Cybersecurity Lab in partnership with Deloitte. Topics included cyber threats, network and communications security, and identity and access management (IAM).",
    },
    proof: {
      src: "/credentials/febraban.jpg",
      width: 1121,
      height: 794,
      alt: {
        pt: "Certificado de Arthur Gonçalves em Cyber Academy 2024 (FEBRABAN e Deloitte).",
        en: "Arthur Gonçalves’s Cyber Academy 2024 (FEBRABAN and Deloitte) certificate.",
      },
    },
  },
  {
    id: "google-cybersecurity",
    name: "Google Cybersecurity Certificate",
    issuer: "Google · Coursera",
    issued: "2023-12-31",
    detail: {
      pt: "Nos oito cursos do programa, usei Linux, SQL e Python para analisar dados de segurança. Também pratiquei a detecção e a investigação de incidentes com ferramentas de SIEM e sistemas de detecção de intrusão (IDS).",
      en: "Across eight courses, I used Linux, SQL and Python to analyze security data. I also practiced detecting and investigating incidents using SIEM tools and intrusion detection systems (IDS).",
    },
    proof: {
      src: "/credentials/google-cybersecurity.jpg",
      width: 1772,
      height: 928,
      alt: {
        pt: "Certificado de Arthur Gonçalves em Google Cybersecurity.",
        en: "Arthur Gonçalves’s Google Cybersecurity certificate.",
      },
    },
    source: { url: "https://www.coursera.org/account/accomplishments/professional-cert/W9VVTRZ28BYH", label: verify },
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
    issued: "2023-08-29",
    detail: {
      pt: "Curso de 2 horas sobre a metodologia e as etapas de um teste de intrusão.",
      en: "A two-hour introduction to the methodology and stages of a penetration test.",
    },
    proof: {
      src: "/credentials/desec-intro.jpg",
      width: 1052,
      height: 706,
      alt: {
        pt: "Certificado de Arthur Gonçalves em Introdução ao Pentest na Prática, emitido pela Desec Security em agosto de 2023.",
        en: "Arthur Gonçalves’s introductory penetration testing course certificate, issued by Desec Security in August 2023.",
      },
    },
  },
  {
    id: "nginx",
    name: "NGINX",
    issuer: "Alura",
    issued: "2023-04-17",
    detail: {
      pt: "Concluí as 40 atividades sobre o uso do NGINX como servidor web, proxy reverso e gateway de APIs. Carga horária estimada de 6 horas.",
      en: "I completed all 40 activities on using NGINX as a web server, reverse proxy and API gateway. Estimated study time was six hours.",
    },
    proof: {
      src: "/credentials/nginx.jpg",
      width: 726,
      height: 512,
      alt: {
        pt: "Certificado de Arthur Gonçalves em NGINX (Alura).",
        en: "Arthur Gonçalves’s NGINX (Alura) certificate.",
      },
    },
    source: {
      url: "https://cursos.alura.com.br/certificate/arthur-mariante134/nginx-servidor-web-proxy-reverso-api-gateway",
      label: verify,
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
    reverse: {
      src: "/credentials/alura-trilha.png",
      width: 1089,
      height: 384,
      alt: {
        pt: "Verso do certificado de Redes de computadores da Alura, com os cinco cursos da trilha.",
        en: "Back of the Alura computer networking certificate showing all five courses.",
      },
    },
    source: {
      url: "https://cursos.alura.com.br/degree/certificate/3ea14281-2a39-4354-a91a-897f6eb4fd34",
      label: verify,
    },
  },
  {
    id: "workspace",
    name: "Google Workspace Administrator",
    issuer: "Google · Coursera",
    issued: "2021-10-26",
    detail: {
      pt: "Formação de cinco cursos sobre administração de usuários, recursos e serviços do Google Workspace, governança de dados, segurança e resolução de problemas.",
      en: "Five courses on managing Google Workspace users, resources and services, data governance, security and troubleshooting.",
    },
    proof: {
      src: "/credentials/google-workspace.jpg",
      width: 1772,
      height: 928,
      alt: {
        pt: "Certificado de Arthur Gonçalves em Google Workspace Administrator.",
        en: "Arthur Gonçalves’s Google Workspace Administrator certificate.",
      },
    },
    source: { url: "https://www.coursera.org/account/accomplishments/specialization/DQTBT5PJXUWN", label: verify },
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
export const evidence = credentials.flatMap((credential) =>
  [credential.proof, credential.reverse].flatMap((image) => (image ? [{ credential, image }] : [])),
);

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
