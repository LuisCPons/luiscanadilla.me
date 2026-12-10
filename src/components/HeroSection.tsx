"use client";

import Link from "next/link";
import { useLang } from "./LangContext";

const content = {
  en: {
    titleBefore: "AI Governance & Adoption in practice",
    lead: "AI Adoption & Governance Specialist at Norgine. I help organisations in regulated industries adopt AI responsibly: from use-case assessment and governance frameworks to hands-on Microsoft 365 Copilot enablement.",
    primaryCta: "Connect on LinkedIn",
    secondaryCta: "About my role",
    roleLabel: "Current",
    roleVal: "Norgine · Pharma",
    focusLabel: "Focus",
    focusVal: "AI Governance · Tool Assessment · Cross-Functional Alignment · M365 Copilot",
    location: "Madrid, ES",
    status: "AI Governance & Adoption",
  },
  es: {
    titleBefore: "Gobernanza y adopción de IA en la práctica",
    lead: "Especialista en Adopción y Gobernanza de IA en Norgine. Ayudo a organizaciones en sectores regulados a adoptar IA con control: desde la evaluación de herramientas y marcos de gobernanza hasta la capacitación en Microsoft 365 Copilot.",
    primaryCta: "Conectar en LinkedIn",
    secondaryCta: "Sobre mi rol",
    roleLabel: "Actual",
    roleVal: "Norgine · Pharma",
    focusLabel: "Foco",
    focusVal: "Gobernanza IA · Evaluación de Herramientas · Alineación Transversal · M365 Copilot",
    location: "Madrid, ES",
    status: "Gobernanza y Adopción IA",
  },
};

export function HeroSection() {
  const { lang } = useLang();
  const t = content[lang];

  return (
    <section className="sw-hero" aria-label="Introduction">
      <div className="sw-hero-copy-cell">
        <div>
          <h1 className="sw-hero-title">
            {t.titleBefore}
            <span className="sw-accent-dot">.</span>
          </h1>
          <p className="sw-hero-lead">{t.lead}</p>

          <div className="sw-hero-actions">
            <a
              href="https://linkedin.com/in/luiscp1992"
              target="_blank"
              rel="noopener noreferrer"
              className="sw-btn-primary"
            >
              <span>{t.primaryCta}</span>
              <span aria-hidden="true">↗</span>
            </a>
            <Link href="/about" className="sw-btn-secondary">
              <span>{t.secondaryCta}</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>

        <div className="sw-hero-meta-bar">
          <span>
            {t.roleLabel}: <strong>{t.roleVal}</strong>
          </span>
          <span>
            {t.focusLabel}: <strong>{t.focusVal}</strong>
          </span>
        </div>
      </div>

      <div className="sw-hero-media-cell">
        <div className="sw-portrait-box">
          <img
            src="/images/avatar.jpg"
            alt="Luis Cañadilla"
            className="sw-portrait-img"
          />
        </div>
        <div className="sw-portrait-caption">
          <span className="sw-status-live">
            <span className="sw-status-dot" aria-hidden="true" />
            <span>{t.status}</span>
          </span>
          <span>{t.location}</span>
        </div>
      </div>
    </section>
  );
}
