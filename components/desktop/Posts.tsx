import { ExternalLink, ArrowUpRight } from "lucide-react";
import { article, certifications } from "@/content/credentials";
import { profile, type Loc } from "@/content/portfolio";
import { Icon } from "./Icon";
import type { Files, Open } from "./catalog";

type Post = { title: Loc; summary: Loc; item?: string; link?: { url: string; label: Loc } };

// Summaries of the author's posts. Only use individual links confirmed on LinkedIn.
const posts: readonly Post[] = [
  {
    title: { pt: "De eventos brutos a alertas no Wazuh", en: "From raw events to Wazuh alerts" },
    summary: {
      pt: "Alguns eventos do Kaspersky chegavam ao Wazuh sem campos estruturados. Na disciplina de Integração de Aplicações, transformei esse problema no KSC Receiver. O protótipo recebe os logs por Syslog, armazena as mensagens em cache e propõe decoders para os formatos desconhecidos.",
      en: "Some Kaspersky events reached Wazuh without structured fields. I used this problem as the starting point for KSC Receiver in my application integration course. The prototype receives Syslog data, caches incoming messages and suggests decoders for unknown formats.",
    },
    item: "ksc-receiver",
  },
  {
    title: { pt: "Segurança de IA na prática", en: "Studying AI security" },
    summary: {
      pt: "Durante a preparação para a SecAI+, estudei como identificar ameaças a modelos de linguagem e avaliar os riscos de sistemas de IA. Com a aprovação, passei a me preparar para a SecurityX.",
      en: "While preparing for SecAI+, I studied threats to language models and risk assessment for AI systems. After passing, I turned my attention to SecurityX.",
    },
    item: "secai",
  },
  {
    title: { pt: "Nove dias de laboratórios na LetsDefend", en: "Nine days of hands-on labs with LetsDefend" },
    summary: {
      pt: "Na trilha Web Attack Detection and Analysis, acompanhei alertas de um SOC e investiguei registros de servidores web. Os cenários incluíram incidentes com tokens JWT e autenticação SAML.",
      en: "The Web Attack Detection and Analysis path had me reviewing SOC alerts and investigating web server logs. The scenarios covered JWT tokens and SAML authentication.",
    },
    item: "letsdefend",
  },
  {
    title: { pt: "O que a PenTest+ ensina a quem trabalha com defesa", en: "What PenTest+ teaches defenders" },
    summary: {
      pt: "A prova me fez olhar com mais atenção para a contratação de testes, a definição do escopo e os resultados que a equipe de defesa pode cobrar no relatório. Concluí a certificação com 808 de 900 pontos.",
      en: "The exam made me think about how security teams commission tests, define scope and agree on what the final report should cover. I earned the certification with a score of 808 out of 900.",
    },
    item: "pentest",
    link: certifications.find((c) => c.id === "pentest")?.source,
  },
  { title: article.title, summary: article.summary, link: article },
  {
    title: { pt: "Um fim de semana na BSides São Paulo", en: "A weekend at BSides São Paulo" },
    summary: {
      pt: "Participei das palestras e troquei experiências com a comunidade de segurança. Compartilhei a viagem com o pessoal do GRIS da UFRJ.",
      en: "I attended talks and exchanged ideas with the security community. I shared the trip with members of GRIS from UFRJ.",
    },
  },
];

export function Posts({ fs, open }: { fs: Files; open: Open }) {
  const { tr, lang } = fs;
  return (
    <div className="reader scroll posts">
      <div className="location">
        <Icon name="linkedin" /> LinkedIn / {profile.name}
      </div>
      <h2>{tr("Publicações selecionadas", "Selected posts")}</h2>
      {posts.map((post) => (
        <section key={post.title.pt}>
          <h3>{post.title[lang]}</h3>
          <p>{post.summary[lang]}</p>
          {post.item && (
            <button className="action" onClick={() => open(post.item!)}>
              {fs.get(post.item).name}
              <ArrowUpRight size={16} />
            </button>
          )}
          {post.link && (
            <a className="action" href={post.link.url} target="_blank" rel="noreferrer">
              {post.link.label[lang]}
              <ExternalLink size={14} />
            </a>
          )}
        </section>
      ))}
      <a className="action" href={profile.contact.linkedin + "/recent-activity/all/"} target="_blank" rel="noreferrer">
        {tr("Mais atividades no LinkedIn", "More activity on LinkedIn")}
        <ExternalLink size={14} />
      </a>
    </div>
  );
}
