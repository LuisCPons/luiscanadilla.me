"use client";

import Link from "next/link";
import { useLang } from "./LangContext";

const copy = {
  en: {
    title: "Earlier Hands-On Work · IE University (2023–2026)",
    desc: "Before transitioning into enterprise AI governance, I built Copilot workflows and operational automations in production: practical technical grounding I now bring into AI tool and risk assessments.",
    cta: "Browse technical archive (4)",
  },
  es: {
    title: "Trabajo Técnico Previo · IE University (2023–2026)",
    desc: "Antes de pasar a gobernanza de IA corporativa, construí flujos de Copilot y automatizaciones operativas en producción: una base técnica práctica que hoy aplico al evaluar herramientas y riesgos.",
    cta: "Ver archivo técnico (4)",
  },
};

export function ViewAllProjectsLink() {
  const { lang } = useLang();
  const t = copy[lang];

  return (
    <section className="sw-archive-callout" aria-label={t.title}>
      <div>
        <h2 className="sw-archive-title">{t.title}</h2>
        <p className="sw-archive-desc">{t.desc}</p>
      </div>
      <Link href="/work" className="sw-btn-secondary">
        <span>{t.cta}</span>
        <span aria-hidden="true">→</span>
      </Link>
    </section>
  );
}
