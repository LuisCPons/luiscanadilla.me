"use client";

import { person, social } from "@/resources";
import { useLang } from "@/components/LangContext";

export const translations = {
  en: {
    roleLine: "AI Adoption & Governance Specialist · Norgine",
    intro:
      "I work on enterprise AI governance and adoption in a regulated pharmaceutical environment: supporting governance frameworks, AI use-case and tool assessments, cross-functional stakeholder alignment, and Microsoft 365 Copilot enablement.",
    workTitle: "Experience",
    experiences: [
      {
        company: "Norgine",
        timeframe: "Nov 2026 – Present",
        role: "AI Adoption & Governance Specialist",
        achievements: [
          <>
            <strong>AI Governance &amp; Discovery:</strong> Supporting the enterprise AI governance framework by identifying, registering, and assessing AI use cases and third-party tools embedding AI.
          </>,
          <>
            <strong>Cross-Functional Alignment:</strong> Contributing to structured technical and governance evaluations alongside Legal, Finance, Pharma, and IT stakeholders.
          </>,
          <>
            <strong>Adoption &amp; Enablement:</strong> Facilitating AI Ambassador workshops and supporting enterprise Microsoft 365 Copilot adoption programmes.
          </>,
        ],
      },
      {
        company: "IE University",
        timeframe: "2023 – 2026",
        role: "Operations & Data Specialist · AI Champion",
        achievements: [
          <>
            <strong>AI Adoption:</strong> Shipped Copilot Studio agents and enabled ~40 advisors on M365 Copilot and ChatGPT.
          </>,
          <>
            <strong>Automation:</strong> Managed an 800+ case Dynamics 365 pipeline; cut SLA breaches ~20% via Power Automate.
          </>,
          <>
            <strong>Reporting:</strong> Built weekly leadership Power BI dashboards (DAX, Power Query).
          </>,
        ],
      },
    ],
    certTitle: "Certifications",
    certifications: [
      "Generative AI: Unlocking Enterprise Value — IE Executive Education (Full Scholarship)",
      "Master in AI & Innovation — Founderz (2026)",
      "Generative AI Fundamentals — Universidad de los Andes",
      "IE Staff Self-Leadership Program (2026)",
    ],
    eduTitle: "Education",
    education: [
      {
        name: "IE University Executive Education",
        meta: "Generative AI: Unlocking Enterprise Value (2026 · Full Scholarship)",
      },
      {
        name: "Founderz",
        meta: "Master in AI & Innovation (2026)",
      },
      {
        name: "Universidad Complutense de Madrid & Universidad de Alcalá",
        meta: "M.A., North American Studies (2021–2022)",
      },
      {
        name: "Universidad Complutense de Madrid",
        meta: "B.A., English Studies (2017–2021)",
      },
      {
        name: "UPM & Universidad de Castilla-La Mancha",
        meta: "Computer Engineering coursework (algorithms, data structures, OOP)",
      },
    ],
    locLabel: "Location",
    locVal: "Madrid, Spain",
    langLabel: "Languages",
    languages: ["Spanish & Catalan — Native", "English — C2", "Italian — B1"],
  },
  es: {
    roleLine: "Especialista en Adopción y Gobernanza de IA · Norgine",
    intro:
      "Trabajo en gobernanza y adopción de IA empresarial en un entorno farmacéutico regulado: marcos de gobernanza, evaluación de herramientas y casos de uso con IA, alineación transversal entre áreas y capacitación en Microsoft 365 Copilot.",
    workTitle: "Experiencia",
    experiences: [
      {
        company: "Norgine",
        timeframe: "Nov 2026 – Presente",
        role: "Especialista en Adopción y Gobernanza de IA",
        achievements: [
          <>
            <strong>Gobernanza y Detección:</strong> Apoyo al marco de gobernanza de IA identificando, registrando y evaluando casos de uso y herramientas que incorporan IA.
          </>,
          <>
            <strong>Alineación Transversal:</strong> Participación en evaluaciones técnicas y de gobernanza junto a equipos de Legal, Finanzas, Pharma e IT.
          </>,
          <>
            <strong>Adopción y Capacitación:</strong> Facilitación de talleres para AI Ambassadors y apoyo en programas corporativos de adopción de Microsoft 365 Copilot.
          </>,
        ],
      },
      {
        company: "IE University",
        timeframe: "2023 – 2026",
        role: "Especialista en Operaciones y Datos · AI Champion",
        achievements: [
          <>
            <strong>Adopción de IA:</strong> Agentes de Copilot Studio en producción y formación a ~40 asesores en Copilot y ChatGPT.
          </>,
          <>
            <strong>Automatización:</strong> Pipeline de +800 casos en Dynamics 365; -20% en incumplimientos de SLA con Power Automate.
          </>,
          <>
            <strong>Reporting:</strong> Dashboards semanales en Power BI (DAX, Power Query) para dirección.
          </>,
        ],
      },
    ],
    certTitle: "Certificaciones",
    certifications: [
      "Generative AI: Unlocking Enterprise Value — IE Executive Education (Beca completa)",
      "Máster en IA e Innovación — Founderz (2026)",
      "Fundamentos de IA Generativa — Universidad de los Andes",
      "IE Staff Self-Leadership Program (2026)",
    ],
    eduTitle: "Educación",
    education: [
      {
        name: "IE University Executive Education",
        meta: "Generative AI: Unlocking Enterprise Value (2026 · Beca completa)",
      },
      {
        name: "Founderz",
        meta: "Máster en IA e Innovación (2026)",
      },
      {
        name: "Universidad Complutense de Madrid & Universidad de Alcalá",
        meta: "Máster en Estudios Norteamericanos (2021–2022)",
      },
      {
        name: "Universidad Complutense de Madrid",
        meta: "Grado en Estudios Ingleses (2017–2021)",
      },
      {
        name: "UPM & Universidad de Castilla-La Mancha",
        meta: "Estudios de Ingeniería Informática (algoritmos, estructuras de datos, POO)",
      },
    ],
    locLabel: "Ubicación",
    locVal: "Madrid, España",
    langLabel: "Idiomas",
    languages: ["Español y Catalán — Nativos", "Inglés — C2", "Italiano — B1"],
  },
};

export function AboutContent() {
  const { lang } = useLang();
  const t = translations[lang];

  return (
    <div>
      <section className="sw-about-top">
        <div className="sw-about-photo">
          <img src={person.avatar} alt={person.name} />
        </div>

        <div className="sw-about-intro-cell">
          <div>
            <h1 className="sw-about-name">
              {person.name}
              <span className="sw-accent-dot">.</span>
            </h1>
            <p className="sw-about-role">{t.roleLine}</p>
            <p className="sw-about-intro">{t.intro}</p>
          </div>

          <div className="sw-about-links">
            {social
              .filter((item) => item.essential && item.link)
              .map((item) => (
                <a
                  key={item.name}
                  href={item.link}
                  target={item.link.startsWith("http") ? "_blank" : undefined}
                  rel={item.link.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="sw-btn-secondary"
                  style={{ padding: "0.45rem 0.9rem", fontSize: "0.85rem" }}
                >
                  {item.name}
                </a>
              ))}
          </div>
        </div>
      </section>

      <div className="sw-about-meta-strip">
        <div className="sw-about-meta-cell">
          <span>{t.locVal}</span>
        </div>
        <div className="sw-about-meta-cell">
          {t.languages.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
      </div>

      <section className="sw-about-row">
        <div className="sw-about-label-col">
          <h2 className="sw-about-h2">{t.workTitle}</h2>
          <span className="sw-metric-idx">01</span>
        </div>
        <div className="sw-about-content-col">
          {t.experiences.map((exp) => (
            <article key={exp.company} className="sw-exp-item">
              <div className="sw-exp-head">
                <h3 className="sw-exp-company">{exp.company}</h3>
                <span className="sw-exp-time">{exp.timeframe}</span>
              </div>
              <p className="sw-exp-role">{exp.role}</p>
              <ul className="sw-list">
                {exp.achievements.map((item, idx) => (
                  <li key={`${exp.company}-${idx}`}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="sw-about-row">
        <div className="sw-about-label-col">
          <h2 className="sw-about-h2">{t.certTitle}</h2>
          <span className="sw-metric-idx">02</span>
        </div>
        <div className="sw-about-content-col">
          <ul className="sw-list">
            {t.certifications.map((cert) => (
              <li key={cert}>{cert}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="sw-about-row">
        <div className="sw-about-label-col">
          <h2 className="sw-about-h2">{t.eduTitle}</h2>
          <span className="sw-metric-idx">03</span>
        </div>
        <div className="sw-about-content-col">
          {t.education.map((edu) => (
            <div key={edu.name} className="sw-edu-row">
              <h3 className="sw-edu-name">{edu.name}</h3>
              <p className="sw-edu-meta">{edu.meta}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
