import { useState } from "react";
import { ArrowRight, RotateCcw } from "lucide-react";
import type { Files } from "./catalog";

// Fixed, fictional event. All transformations happen in the visitor's browser.
const sample = "host=lab-01 event=file_scan action=blocked";
const fields = Object.fromEntries(sample.split(" ").map((pair) => pair.split("=")));

export function ReceiverExample({ fs }: { fs: Files }) {
  const [parsed, setParsed] = useState(false);
  const { tr } = fs;
  return (
    <section className="receiver">
      <header>
        <strong>{parsed ? tr("Campos extraídos", "Extracted fields") : tr("Evento bruto", "Raw event")}</strong>
        <span>{tr("Exemplo fictício", "Simulated data")}</span>
      </header>
      <pre aria-live="polite">
        <code>{parsed ? JSON.stringify(fields, null, 2) : sample}</code>
      </pre>
      <button className="action" onClick={() => setParsed(!parsed)}>
        {parsed ? (
          <>
            <RotateCcw size={15} />
            {tr("Ver original", "Show original")}
          </>
        ) : (
          <>
            {tr("Extrair campos", "Extract fields")}
            <ArrowRight size={15} />
          </>
        )}
      </button>
    </section>
  );
}
