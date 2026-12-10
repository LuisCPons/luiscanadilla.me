"use client";

import { useLang } from "./LangContext";

const pillars = {
  en: [
    {
      idx: "01",
      title: "AI Governance",
      desc: "Operating enterprise AI governance frameworks, surfacing AI use cases and embedded tools, and supporting structured risk and compliance reviews.",
    },
    {
      idx: "02",
      title: "Cross-Functional Alignment",
      desc: "Collaborating across Legal, Finance, IT, and business teams to balance responsible AI safeguards with practical operational value.",
    },
    {
      idx: "03",
      title: "Adoption & Enablement",
      desc: "Driving practical Microsoft 365 Copilot adoption through AI Ambassadors, interactive workshops, and hands-on team enablement.",
    },
  ],
  es: [
    {
      idx: "01",
      title: "Gobernanza de IA",
      desc: "Operación de marcos de gobernanza de IA, detección de casos de uso y herramientas con IA y apoyo en evaluaciones de riesgo y cumplimiento.",
    },
    {
      idx: "02",
      title: "Alineación Transversal",
      desc: "Colaboración entre Legal, Finanzas, IT y áreas de negocio para equilibrar garantías de IA responsable con valor operativo real.",
    },
    {
      idx: "03",
      title: "Adopción y Capacitación",
      desc: "Impulso de la adopción práctica de Microsoft 365 Copilot mediante AI Ambassadors, talleres interactivos y habilitación de equipos.",
    },
  ],
};

export function PillarsStrip() {
  const { lang } = useLang();
  const items = pillars[lang];

  return (
    <section
      className="sw-pillars-grid"
      aria-label={lang === "en" ? "Core practice areas" : "Pilares de trabajo"}
    >
      {items.map((item) => (
        <div key={item.idx} className="sw-pillar-cell">
          <div className="sw-pillar-head">
            <h2 className="sw-pillar-title">{item.title}</h2>
            <span className="sw-metric-idx">{item.idx}</span>
          </div>
          <p className="sw-pillar-desc">{item.desc}</p>
        </div>
      ))}
    </section>
  );
}
