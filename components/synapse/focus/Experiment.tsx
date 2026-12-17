"use client";

import { useState } from "react";
import { scores, tableBase } from "@/content/experiment";
import { projectById, type Lang } from "@/content/portfolio";
import { Icon } from "../os/Icon";

const labels = {
  pt: {
    title: "Um detector de SQL Injection reconhece ataques em dados inéditos?",
    description:
      "Para testar isso, treinei o modelo com seis bases e reservei a sétima para o teste. Repeti o processo até que cada base tivesse ficado de fora uma vez.",
    result:
      "No CatBoost, padronizar a representação da entrada antes da análise melhorou o F1 médio nas sete bases. A maior diferença foi na base própria (proprio), de 0,721 para 0,978.",
    source: "Código e metodologia",
    graph: "F1 médio por base de teste",
    raw: "Original",
    canonical: "Normalizada",
    legend: "Formato da entrada",
    note: "Média de 5 execuções com sementes diferentes por base. O F1 combina precisão e sensibilidade em uma escala de 0 a 1. Quanto maior, melhor.",
    data: "Dados",
  },
  en: {
    title: "Can a SQL Injection detector recognize attacks in unseen data?",
    description:
      "I trained the model on six datasets, reserving the seventh for testing. I repeated the process until each dataset had been held out once.",
    result:
      "For CatBoost, normalizing the input improved mean F1 on all seven datasets. The largest change was on proprio, from 0.721 to 0.978.",
    source: "Code and methodology",
    graph: "Mean F1 by test dataset",
    raw: "Original",
    canonical: "Normalized",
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
