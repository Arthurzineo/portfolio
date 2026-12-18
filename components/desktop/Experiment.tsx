"use client";

import { useState } from "react";
import { controlled, scores, tableBase } from "@/content/experiment";
import { projectById, type Lang } from "@/content/portfolio";
import { Icon } from "./Icon";

const labels = {
  pt: {
    title: "Série histórica por base de teste",
    description:
      "Estas tabelas vêm do protocolo histórico LODO C. A preparação das amostras difere da avaliação controlada do artigo. Compare os dois formatos dentro desta série.",
    result:
      "Neste recorte do CatBoost, decodificar a entrada melhorou o F1 médio em cada uma das sete bases. A maior diferença foi na base própria (proprio), de 0,721 para 0,978.",
    source: "Código e metodologia",
    graph: "F1 médio por base de teste",
    raw: "Original",
    canonical: "Decodificada",
    legend: "Formato da entrada",
    note: "Média de 5 execuções com sementes diferentes por base. O F1 combina precisão e sensibilidade em uma escala de 0 a 1. Quanto maior, melhor.",
    data: "Dados",
  },
  en: {
    title: "Historical results by test dataset",
    description:
      "These tables come from historical LODO C. Its sample preparation differs from the controlled evaluation in the paper. Compare input formats within this series.",
    result:
      "In this CatBoost series, decoding the input improved mean F1 on all seven datasets. The largest change was on proprio, from 0.721 to 0.978.",
    source: "Code and methodology",
    graph: "Mean F1 by test dataset",
    raw: "Original",
    canonical: "Decoded",
    legend: "Input format",
    note: "Average of 5 runs with different seeds per dataset. F1 combines precision and recall on a scale from 0 to 1. Higher is better.",
    data: "Data",
  },
};

export function Experiment({ lang }: { lang: Lang }) {
  const [series, setSeries] = useState<"raw" | "canonical">("canonical");
  const copy = labels[lang];
  const format = (v: number) => v.toLocaleString(lang, { minimumFractionDigits: 3, maximumFractionDigits: 3 });
  return (
    <div className="study">
      <div>
        <h3>{copy.title}</h3>
        <p>{copy.description}</p>
        <p>{copy.result}</p>
        <a
          className="inline-link"
          href={projectById["web-attack-detection"].repository}
          target="_blank"
          rel="noreferrer"
        >
          {copy.source}
          <Icon name="arrow" size={16} />
        </a>
      </div>
      <figure className="experiment">
        <figcaption>{copy.graph}</figcaption>
        <div className="dataset-note">CatBoost · lex64 · LODO C</div>
        <div className="switch js" role="group" aria-label={copy.legend}>
          {(["raw", "canonical"] as const).map((key) => (
            <button key={key} aria-pressed={series === key} onClick={() => setSeries(key)}>
              {copy[key]}
            </button>
          ))}
        </div>
        <ul aria-live="polite" aria-label={copy[series]}>
          {scores.map((row) => (
            <li key={row.label}>
              <span>{row.label}</span>
              <span className="track">
                <span style={{ transform: `scaleX(${row[series]})` }} />
              </span>
              <strong>{format(row[series])}</strong>
            </li>
          ))}
        </ul>
        <p>{copy.note}</p>
        <div className="sources">
          {copy.data}
          <a href={tableBase + "RAW.csv"} target="_blank" rel="noreferrer">
            RAW <Icon name="arrow" size={13} />
          </a>
          <a href={tableBase + "CANONICALIZED.csv"} target="_blank" rel="noreferrer">
            CANONICALIZED <Icon name="arrow" size={13} />
          </a>
        </div>
      </figure>
    </div>
  );
}

export function Comparison({ lang }: { lang: Lang }) {
  const [index, select] = useState(0);
  const model = controlled[index];
  const t = (pt: string, en: string) => (lang === "pt" ? pt : en);
  const n = (v: number) => v.toLocaleString(lang, { minimumFractionDigits: 3, maximumFractionDigits: 3 });
  const metrics = {
    f1: "F1 ↑",
    recall: t("Sensibilidade ↑", "Recall ↑"),
    fpr: t("Falsos positivos ↓", "False positive rate ↓"),
    gap: t("Lacuna de F1 ↓", "F1 gap ↓"),
  };
  return (
    <figure className="comparison">
      <figcaption>
        {t("Avaliação controlada · Média das sete bases", "Controlled evaluation · Average across seven targets")}
      </figcaption>
      <div role="group" aria-label={t("Escolha o modelo", "Choose a model")}>
        {controlled.map((m, i) => (
          <button className="action" key={m.en} aria-pressed={i === index} onClick={() => select(i)}>
            {m[lang]}
          </button>
        ))}
      </div>
      <div className="contrast-chart" aria-live="polite">
        <div className="chart-labels">
          <span>{t("Métrica", "Metric")}</span>
          <span>{t("Original", "Raw")}</span>
          <span>{t("Decodificada", "Decoded")}</span>
        </div>
        {(Object.keys(metrics) as Array<keyof typeof metrics>).map((key) => (
          <div key={key}>
            <span>{metrics[key]}</span>
            {model[key].map((val, i) => (
              <span key={i}>
                {n(val)}
                <i aria-hidden="true" style={{ transform: "scaleX(" + val + ")" }} />
              </span>
            ))}
          </div>
        ))}
      </div>
      <p>
        {t(
          "O F1 combina precisão e sensibilidade. A sensibilidade mede a fração dos ataques detectados. A taxa de falsos positivos mede a fração das requisições legítimas sinalizadas. A lacuna é a perda de F1 ao trocar o treino na própria origem pelo treino em outras origens. As setas indicam a direção desejável.",
          "F1 combines precision and recall. Recall measures the share of attacks found. The false positive rate measures the share of legitimate requests flagged. The gap is the F1 lost when training on other sources instead of the target distribution. Arrows indicate the preferred direction.",
        )}
      </p>
    </figure>
  );
}

const sources = [
  { id: "site_cooking", family: "lab", pt: "Site de culinária", en: "Cooking site" },
  { id: "site_sqli", family: "lab", pt: "Fórum de SQL", en: "SQL forum" },
  { id: "artificial_sqli", family: "artificial", pt: "Gerador sintético", en: "Synthetic generator" },
  { id: "proprio", family: "real", pt: "Tráfego de um sistema de periódicos", en: "Journal management traffic" },
  { id: "ecml", family: "ecml", pt: "Desafio ECML/PKDD", en: "ECML/PKDD challenge" },
  { id: "csic", family: "csic", pt: "HTTP CSIC 2010", en: "HTTP CSIC 2010" },
  { id: "srbh", family: "srbh", pt: "SR-BH 2020", en: "SR-BH 2020" },
] as const;

export function Holdout({ lang }: { lang: Lang }) {
  const [target, pick] = useState(0);
  const t = (pt: string, en: string) => (lang === "pt" ? pt : en);
  const chosen = sources[target];
  const related = sources.find((row) => row.family === chosen.family && row.id !== chosen.id);
  const eligible = sources.filter((row) => row.family !== chosen.family);
  return (
    <div className="holdout">
      <label>
        {t("Escolha a base de teste", "Choose the test dataset")}
        <select value={target} onChange={(event) => pick(Number(event.target.value))}>
          {sources.map((source, i) => (
            <option key={source.id} value={i}>
              {source[lang]}
            </option>
          ))}
        </select>
      </label>
      <div aria-live="polite">
        <strong>{chosen.id}</strong> {t("fica reservada para o teste.", "is held out for testing.")}{" "}
        {related ? (
          <>
            <strong>{related.id}</strong>{" "}
            {t(
              "também fica de fora porque pertence à mesma família.",
              "is also excluded because it belongs to the same family.",
            )}
          </>
        ) : (
          t("É a única base da sua família.", "It is the only dataset in its family.")
        )}
        <p>
          {eligible.length}{" "}
          {t("bases disponíveis para treino e validação", "datasets available for training and validation")}
        </p>
        <ul>
          {eligible.map((row) => (
            <li key={row.id}>{row.id}</li>
          ))}
        </ul>
        <p>
          {t(
            "Na avaliação com todas as fontes elegíveis, uma família inteira dessas bases é reservada para a validação. As demais treinam o modelo.",
            "In the full multisource evaluation, one eligible family is set aside for validation. The remaining families train the model.",
          )}
        </p>
      </div>
    </div>
  );
}
