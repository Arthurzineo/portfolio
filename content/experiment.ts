/**
 * Historical LODO C, CatBoost, lex64. Mean F1 by held-out dataset, rounded to
 * three decimals. Keep both series pinned to the same published revision.
 */
export const tableBase =
  "https://github.com/Arthurzineo/sqli-cross-dataset-generalization-clean/blob/e7bb36c20c0de6da526724b1cc9b3651f28365e4/results/tables/manuscript_analysis/M04_06_Cross_Dataset_Protocol__C05_03_RQ1_Generalization/LODO/tables/figure_lodo_";

export const scores = [
  { label: "artificial_sqli", raw: 0.815, canonical: 0.873 },
  { label: "csic", raw: 0.803, canonical: 0.94 },
  { label: "ecml", raw: 0.753, canonical: 0.904 },
  { label: "proprio", raw: 0.721, canonical: 0.978 },
  { label: "site_cooking", raw: 0.848, canonical: 0.884 },
  { label: "site_sqli", raw: 0.813, canonical: 0.855 },
  { label: "srbh", raw: 0.669, canonical: 0.744 },
] as const;

// Controlled multisource LODO. Unweighted averages across targets in the revised thesis (table lodo-macro).
// Each pair is [original, decoded]. These are separate from the historical per-target tables above.
export const controlled = [
  {
    pt: "CatBoost",
    en: "CatBoost",
    f1: [0.784, 0.894],
    recall: [0.76, 0.915],
    fpr: [0.163, 0.139],
    gap: [0.207, 0.101],
  },
  {
    pt: "Regressão Logística",
    en: "Logistic regression",
    f1: [0.733, 0.844],
    recall: [0.803, 0.879],
    fpr: [0.409, 0.202],
    gap: [0.247, 0.147],
  },
  { pt: "MLP", en: "MLP", f1: [0.81, 0.867], recall: [0.811, 0.88], fpr: [0.179, 0.151], gap: [0.178, 0.126] },
] as const;
