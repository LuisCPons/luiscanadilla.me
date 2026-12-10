"use client";

import { useLang } from "./LangContext";

const metrics = {
  en: [
    { idx: "01", number: "834", label: "Visa docs automated in one intake" },
    { idx: "02", number: "~90%", label: "Less manual case review time" },
    { idx: "03", number: "6", label: "Team members using AI agents daily" },
    { idx: "04", number: "~60%", label: "Faster document prep per student" },
  ],
  es: [
    { idx: "01", number: "834", label: "Visados automatizados en un intake" },
    { idx: "02", number: "~90%", label: "Menos revisión manual de casos" },
    { idx: "03", number: "6", label: "Personas operando agentes a diario" },
    { idx: "04", number: "~60%", label: "Más rápido por estudiante" },
  ],
};

export function ImpactStrip() {
  const { lang } = useLang();
  const items = metrics[lang];

  return (
    <section
      className="sw-metrics-grid"
      aria-label={lang === "en" ? "IE University production metrics" : "Métricas en producción en IE University"}
    >
      {items.map((item) => (
        <div key={item.idx} className="sw-metric-cell">
          <div className="sw-metric-top">
            <span className="sw-metric-num">{item.number}</span>
            <span className="sw-metric-idx">{item.idx}</span>
          </div>
          <span className="sw-metric-label">{item.label}</span>
        </div>
      ))}
    </section>
  );
}
