"use client";

import {
  Heading,
  Text,
  RevealFx,
  Column,
  Row,
  Avatar,
} from "@once-ui-system/core";
import { useLang } from "./LangContext";

const content = {
  en: {
    headline: <>AI Adoption &amp; Governance Specialist · Pharma &amp; Higher Ed</>,
    subline: (
      <>
        I design and deploy AI adoption strategies and governance frameworks for organisations navigating enterprise-scale AI. Currently at Norgine as AI Adoption &amp; Governance Specialist, working at the intersection of responsible AI policy, M365 Copilot deployment, and change management in a regulated industry.
        <br /><br />
        The case studies below were built in production at IE University — they show how I think about AI design before I write a single line of automation: risk first, human-in-the-loop always, measurable outcome or don't ship.
        <br /><br />
        <a href="https://linkedin.com/in/luiscp1992" target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '0.6rem 1.4rem', borderRadius: '8px', background: 'rgba(56, 189, 248, 0.12)', border: '1px solid rgba(56, 189, 248, 0.3)', color: '#38bdf8', fontWeight: 600, fontSize: '0.95rem', textDecoration: 'none', transition: 'all 0.2s ease' }}>Connect on LinkedIn →</a>
      </>
    ),
  },
  es: {
    headline: <>Especialista en Adopción y Gobernanza de IA · Pharma y Educación Superior</>,
    subline: (
      <>
        Diseño y despliego estrategias de adopción de IA y marcos de gobernanza para organizaciones que navegan la IA a escala empresarial. Actualmente en Norgine como Especialista en Adopción y Gobernanza de IA, trabajando en la intersección de política de IA responsable, despliegue de M365 Copilot y gestión del cambio en una industria regulada.
        <br /><br />
        Los casos de estudio a continuación fueron construidos en producción en IE University — muestran cómo pienso el diseño de IA antes de escribir una sola línea de automatización: primero el riesgo, siempre con supervisión humana, resultado medible o no se lanza.
        <br /><br />
        <a href="https://linkedin.com/in/luiscp1992" target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '0.6rem 1.4rem', borderRadius: '8px', background: 'rgba(56, 189, 248, 0.12)', border: '1px solid rgba(56, 189, 248, 0.3)', color: '#38bdf8', fontWeight: 600, fontSize: '0.95rem', textDecoration: 'none', transition: 'all 0.2s ease' }}>Conectemos en LinkedIn →</a>
      </>
    ),
  },
};

export function HeroSection() {
  const { lang } = useLang();
  const t = content[lang];

  return (
    <Row fillWidth gap="xl" vertical="center" s={{ direction: "column-reverse", gap: "l" }}>
      <Column flex={7} gap="m" fillWidth>
        <RevealFx translateY="4" fillWidth paddingBottom="16">
          <Heading wrap="balance" variant="display-strong-l">
            {t.headline}
          </Heading>
        </RevealFx>
        <RevealFx translateY="8" delay={0.2} fillWidth paddingBottom="32">
          <Text wrap="balance" onBackground="neutral-weak" variant="heading-default-xl">
            {t.subline}
          </Text>
        </RevealFx>
      </Column>
      <Column flex={5} horizontal="end" vertical="center" s={{ horizontal: "center" }}>
        <RevealFx translateY="4" delay={0.1} fillWidth>
          <div style={{
            width: '100%',
            maxWidth: '360px',
            aspectRatio: '3/4',
            borderRadius: '24px',
            overflow: 'hidden',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            boxShadow: '0 20px 40px rgba(0, 0, 0, 0.4)',
            margin: '0 auto',
          }}>
            <img
              src="/images/avatar.jpg"
              alt="Luis Cañadilla"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                display: 'block',
              }}
            />
          </div>
        </RevealFx>
      </Column>
    </Row>
  );
}
