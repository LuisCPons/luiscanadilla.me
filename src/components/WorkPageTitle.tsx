"use client";

import { useLang } from "@/components/LangContext";

export function WorkPageTitle() {
  const { lang } = useLang();

  return (
    <header className="sw-work-head">
      <h1 className="sw-work-title">
        {lang === "en" ? "Earlier Hands-On Work" : "Trabajo Técnico Previo"}
        <span className="sw-accent-dot">.</span>
      </h1>
      <p className="sw-work-sub">
        {lang === "en"
          ? "Production automations and Copilot workflows built at IE University (2023–2026), plus one personal LLM project. Preserved as the technical foundation behind my current AI governance and adoption work."
          : "Automatizaciones y flujos de Copilot desplegados en producción en IE University (2023–2026), más un proyecto personal de LLMs. Conservados como base técnica previa detrás de mi labor actual en gobernanza y adopción de IA."}
      </p>
    </header>
  );
}
