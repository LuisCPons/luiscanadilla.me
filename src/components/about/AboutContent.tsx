"use client";

import {
  Avatar,
  Button,
  Column,
  Heading,
  Icon,
  IconButton,
  Media,
  Tag,
  Text,
  Row,
} from "@once-ui-system/core";
import { about, person, social } from "@/resources";
import { useLang } from "@/components/LangContext";
import styles from "./about.module.scss";
import React from "react";

export const translations = {
  en: {
    intro: {
      title: "Introduction",
      description: (
        <>
          AI Adoption &amp; Governance Specialist at Norgine, working at the intersection of responsible AI policy, enterprise M365 Copilot deployment, and organisational change management in a regulated pharma environment.
          <br /><br />
          Before Norgine, I was Operations &amp; Data Specialist at IE University, where I served as the department's internal AI Champion: shipped a Copilot Studio agent to production, built Power Automate flows for SLA monitoring and KPI digests, and enabled ~40 advisors on Microsoft Copilot and ChatGPT. Completed a Master in AI &amp; Innovation (Founderz, 2026) and IE Executive Education's Generative AI programme (full scholarship).
          <br /><br />
          <strong>Working philosophy:</strong> Discover real user pain first. Prototype fast. Measure adoption, not just deployment. Every AI system I've shipped has a human-approval gate before any consequential external action — not as an afterthought, but as the primary design constraint.
        </>
      ),
    },
    work: {
      title: "Work Experience",
      experiences: [
        {
          company: "Norgine",
          timeframe: "Nov 2026 – Present",
          role: "AI Adoption & Governance Specialist",
          achievements: [
            <>
              <strong>AI Governance:</strong> Designing and implementing AI governance frameworks for enterprise-wide AI adoption in a regulated pharmaceutical environment, ensuring alignment with the EU AI Act and internal risk management policies.
            </>,
            <>
              <strong>Adoption Strategy:</strong> Leading change management and enablement programmes for Microsoft 365 Copilot and AI tools across business units, from stakeholder alignment to hands-on training and adoption measurement.
            </>,
            <>
              <strong>Responsible AI:</strong> Operationalising responsible AI principles — human-in-the-loop design, risk classification, and auditability — into practical deployment workflows that balance innovation with compliance in a pharma context.
            </>,
          ],
        },
        {
          company: "IE University",
          timeframe: "2023 – 2026",
          role: "Operations & Data Specialist — Student Services",
          achievements: [
            <>
              <strong>AI Adoption:</strong> Internal AI Champion for the department. Defined and rolled out Microsoft Copilot and ChatGPT adoption patterns — templates, summarisation workflows, data QA routines — and delivered hands-on enablement sessions to ~40 advisors.
            </>,
            <>
              <strong>Process Automation:</strong> Owned a Microsoft Dynamics 365 case pipeline of 800+ annual requests. Built Power Automate cloud flows for SLA-threshold alerts, KPI digests, and recurring tasks, achieving a ~20% reduction in SLA breach rate.
            </>,
            <>
              <strong>Data &amp; Reporting:</strong> Developed Power BI dashboards (DAX, Power Query) viewed weekly by the leadership team to track operational KPIs, response times, and service quality.
            </>,
          ],
        },
      ],
    },
    studies: {
      title: "Education",
      institutions: [
        {
          name: "IE University Executive Education",
          description: <>Generative AI: Unlocking Enterprise Value.<br/>Completed 2026 — Full Scholarship Awarded.</>,
        },
        {
          name: "Founderz",
          description: <>Master in AI &amp; Innovation (online, 2026).</>,
        },
        {
          name: "Universidad Complutense de Madrid & Universidad de Alcalá",
          description: <>M.A., North American Studies (2021–2022).</>,
        },
        {
          name: "Universidad Complutense de Madrid",
          description: <>B.A., English Studies (2017–2021).</>,
        },
        {
          name: "Universidad Politécnica de Madrid & Universidad de Castilla-La Mancha",
          description: <>Computer Engineering — coursework in algorithms, data structures, OOP; transitioned to humanities.</>,
        },
      ],
    },
    certifications: {
      title: "Certifications",
      groups: [
        {
          title: "COMPLETED",
          items: [
            <>Generative AI Fundamentals — Universidad de los Andes</>,
            <>IE Staff Self-Leadership Program (Feb–Mar 2026)</>,
            <>Generative AI: Unlocking Enterprise Value — IE University Executive Education (Full Scholarship)</>,
            <>Master in AI &amp; Innovation — Founderz (2026)</>,
          ],
        },
        {
          title: "IN PROGRESS",
          items: [
            <>Microsoft Applied Skills — AB-900 (Configure administration for Microsoft 365 Copilot and Copilot agents)</>,
            <>Microsoft Certified — AB-620: AI Agent Builder Associate</>,
            <>Microsoft Certified — AB-410: Intelligent Applications Builder Associate</>,
          ],
        },
      ],
    },
  },
  es: {
    intro: {
      title: "Introducción",
      description: (
        <>
          Especialista en Adopción y Gobernanza de IA en Norgine, trabajando en la intersección de política de IA responsable, despliegue empresarial de M365 Copilot y gestión del cambio organizacional en un entorno farmacéutico regulado.
          <br /><br />
          Antes de Norgine, fui Especialista en Operaciones y Datos en IE University, donde ejercí como AI Champion interno del departamento: desplegué un agente de Copilot Studio en producción, construí flujos de Power Automate para alertas de SLA y digests de KPIs, y capacité a ~40 asesores en Microsoft Copilot y ChatGPT. Máster en IA e Innovación completado (Founderz, 2026) y programa de IA Generativa de IE Executive Education finalizado (beca completa).
          <br /><br />
          <strong>Filosofía de trabajo:</strong> Descubrir primero el problema real del usuario. Prototipar rápido. Medir la adopción, no solo el despliegue. Todos los sistemas de IA que he puesto en producción tienen una puerta de aprobación humana antes de cualquier acción externa con consecuencias — no como reflexión final, sino como restricción de diseño principal.
        </>
      ),
    },
    work: {
      title: "Experiencia Profesional",
      experiences: [
        {
          company: "Norgine",
          timeframe: "Nov 2026 – Presente",
          role: "Especialista en Adopción y Gobernanza de IA",
          achievements: [
            <>
              <strong>Gobernanza de IA:</strong> Diseño e implementación de marcos de gobernanza de IA para la adopción a escala empresarial en un entorno farmacéutico regulado, garantizando la alineación con el Reglamento de IA de la UE y las políticas internas de gestión de riesgos.
            </>,
            <>
              <strong>Estrategia de adopción:</strong> Liderazgo de programas de gestión del cambio y capacitación para Microsoft 365 Copilot y herramientas de IA en distintas unidades de negocio, desde la alineación de stakeholders hasta la formación práctica y la medición de la adopción.
            </>,
            <>
              <strong>IA responsable:</strong> Operacionalización de principios de IA responsable — diseño con supervisión humana, clasificación de riesgos y auditabilidad — en flujos de despliegue prácticos que equilibran innovación y cumplimiento normativo en contexto farmacéutico.
            </>,
          ],
        },
        {
          company: "IE University",
          timeframe: "2023 – 2026",
          role: "Especialista en Operaciones y Datos — Servicios al Estudiante",
          achievements: [
            <>
              <strong>Adopción de IA:</strong> AI Champion interno del departamento. Definición y despliegue de patrones de adopción de Microsoft Copilot y ChatGPT — plantillas, flujos de resumen, rutinas de QA de datos — y sesiones de capacitación práctica a ~40 asesores.
            </>,
            <>
              <strong>Automatización de procesos:</strong> Gestión de un pipeline de casos en Microsoft Dynamics 365 de más de 800 solicitudes anuales. Flujos de Power Automate para alertas de SLA, digests de KPIs y tareas recurrentes, con una reducción de ~20% en la tasa de incumplimiento de SLA.
            </>,
            <>
              <strong>Datos y Reporting:</strong> Dashboards de Power BI (DAX, Power Query) consultados semanalmente por el equipo directivo para el seguimiento de KPIs operativos, tiempos de respuesta y calidad del servicio.
            </>,
          ],
        },
      ],
    },
    studies: {
      title: "Educación",
      institutions: [
        {
          name: "IE University Executive Education",
          description: <>Generative AI: Unlocking Enterprise Value.<br/>Completado 2026 — Beca Completa.</>,
        },
        {
          name: "Founderz",
          description: <>Máster en IA e Innovación (online, 2026).</>,
        },
        {
          name: "Universidad Complutense de Madrid & Universidad de Alcalá",
          description: <>Máster Universitario en Estudios Norteamericanos (2021–2022).</>,
        },
        {
          name: "Universidad Complutense de Madrid",
          description: <>Grado en Estudios Ingleses (2017–2021).</>,
        },
        {
          name: "Universidad Politécnica de Madrid & Universidad de Castilla-La Mancha",
          description: <>Grado en Ingeniería Informática — cursos en algoritmos, estructuras de datos, POO; transición a humanidades.</>,
        },
      ],
    },
    certifications: {
      title: "Certificaciones",
      groups: [
        {
          title: "COMPLETADAS",
          items: [
            <>Fundamentos de IA Generativa — Universidad de los Andes</>,
            <>IE Staff Self-Leadership Program (feb–mar 2026)</>,
            <>Generative AI: Unlocking Enterprise Value — IE University Executive Education (Beca Completa)</>,
            <>Máster en IA e Innovación — Founderz (2026)</>,
          ],
        },
        {
          title: "EN CURSO",
          items: [
            <>Microsoft Applied Skills — AB-900 (Configuración de administración para Microsoft 365 Copilot y agentes Copilot)</>,
            <>Microsoft Certified — AB-620: AI Agent Builder Associate</>,
            <>Microsoft Certified — AB-410: Intelligent Applications Builder Associate</>,
          ],
        },
      ],
    },
  },
};

export function AboutContent() {
  const { lang } = useLang();
  const t = translations[lang];

  return (
    <Row fillWidth s={{ direction: "column"}} horizontal="center">
      {about.avatar.display && (
        <Column
          className={styles.avatar}
          top="64"
          fitHeight
          position="sticky"
          s={{ position: "relative", style: { top: "auto" } }}
          xs={{ style: { top: "auto" } }}
          minWidth="160"
          paddingX="l"
          paddingBottom="xl"
          gap="m"
          flex={3}
          horizontal="center"
        >
          <Avatar src={person.avatar} size="xl" />
          <Row gap="8" vertical="center">
            <Icon onBackground="accent-weak" name="globe" />
            Madrid, Spain
          </Row>
          {person.languages && person.languages.length > 0 && (
            <Row wrap gap="8">
              <Tag size="l">
                {lang === "en" ? "Spanish & Catalan — Native" : "Español y Catalán — Nativos"}
              </Tag>
              <Tag size="l">
                {lang === "en" ? "English — C2" : "Inglés — C2"}
              </Tag>
              <Tag size="l">
                {lang === "en" ? "Italian — B1" : "Italiano — B1"}
              </Tag>
            </Row>
          )}
        </Column>
      )}
      <Column className={styles.blockAlign} flex={9} maxWidth={40}>
        <Column
          id={t.intro.title}
          fillWidth
          minHeight="160"
          vertical="center"
          marginBottom="32"
        >
          {about.calendar.display && (
            <Row
              fitWidth
              border="brand-alpha-medium"
              background="brand-alpha-weak"
              radius="full"
              padding="4"
              gap="8"
              marginBottom="m"
              vertical="center"
              className={styles.blockAlign}
              style={{
                backdropFilter: "blur(var(--static-space-1))",
              }}
            >
              <Icon paddingLeft="12" name="calendar" onBackground="brand-weak" />
              <Row paddingX="8">{lang === "en" ? "Schedule a call" : "Agendar una llamada"}</Row>
              <IconButton
                href={about.calendar.link}
                data-border="rounded"
                variant="secondary"
                icon="chevronRight"
              />
            </Row>
          )}
          <Heading className={styles.textAlign} variant="display-strong-xl">
            {person.name}
          </Heading>
          <Text
            className={styles.textAlign}
            variant="display-default-xs"
            onBackground="neutral-weak"
          >
            {person.role}
          </Text>
          {social.length > 0 && (
            <Row
              className={styles.blockAlign}
              paddingTop="20"
              paddingBottom="8"
              gap="8"
              wrap
              horizontal="center"
              fitWidth
              data-border="rounded"
            >
              {social
                    .filter((item) => item.essential)
                    .map(
                (item) =>
                  item.link && (
                    <React.Fragment key={item.name}>
                      <Row s={{ hide: true }}>
                        <Button
                          key={item.name}
                          href={item.link}
                          prefixIcon={item.icon}
                          label={item.name}
                          size="s"
                          weight="default"
                          variant="secondary"
                        />
                      </Row>
                      <Row hide s={{ hide: false }}>
                        <IconButton
                          size="l"
                          key={`${item.name}-icon`}
                          href={item.link}
                          icon={item.icon}
                          variant="secondary"
                        />
                      </Row>
                    </React.Fragment>
                  ),
              )}
            </Row>
          )}
        </Column>

        {about.intro.display && (
          <Column textVariant="body-default-l" fillWidth gap="m" marginBottom="xl">
            {t.intro.description}
          </Column>
        )}

        {about.work.display && (
          <>
            <Heading as="h2" id={t.work.title} variant="display-strong-s" marginBottom="m">
              {t.work.title}
            </Heading>
            <Column fillWidth gap="l" marginBottom="40">
              {t.work.experiences.map((experience, index) => (
                <Column key={`${experience.company}-${experience.role}-${index}`} fillWidth>
                  <Row fillWidth horizontal="between" vertical="end" marginBottom="4">
                    <Text id={experience.company} variant="heading-strong-l">
                      {experience.company}
                    </Text>
                    <Text variant="heading-default-xs" onBackground="neutral-weak">
                      {experience.timeframe}
                    </Text>
                  </Row>
                  <Text variant="body-default-s" onBackground="brand-weak" marginBottom="m">
                    {experience.role}
                  </Text>
                  <Column as="ul" gap="16">
                    {experience.achievements.map(
                      (achievement: React.ReactNode, idx: number) => (
                        <Text
                          as="li"
                          variant="body-default-m"
                          key={`${experience.company}-${idx}`}
                        >
                          {achievement}
                        </Text>
                      ),
                    )}
                  </Column>
                </Column>
              ))}
            </Column>
          </>
        )}

        {about.certifications?.display && (
          <>
            <Heading as="h2" id={t.certifications.title} variant="display-strong-s" marginBottom="m">
              {t.certifications.title}
            </Heading>
            <Column fillWidth gap="l" marginBottom="40">
              {t.certifications.groups.map((group, index) => (
                <Column key={`${group.title}-${index}`} fillWidth gap="4">
                  <Text id={group.title} variant="heading-strong-l" marginBottom="8">
                    {group.title}
                  </Text>
                  <Column as="ul" gap="12" paddingLeft="24">
                    {group.items.map((item, itemIndex) => (
                      <Text as="li" variant="body-default-m" onBackground="neutral-weak" key={`${group.title}-${itemIndex}`}>
                        {item}
                      </Text>
                    ))}
                  </Column>
                </Column>
              ))}
            </Column>
          </>
        )}

        {about.studies.display && (
          <>
            <Heading as="h2" id={t.studies.title} variant="display-strong-s" marginBottom="m">
              {t.studies.title}
            </Heading>
            <Column fillWidth gap="l" marginBottom="40">
              {t.studies.institutions.map((institution: any, index: number) => (
                <Column key={`${institution.name}-${index}`} fillWidth gap="4">
                  <Text id={institution.name} variant="heading-strong-l">
                    {institution.name}
                  </Text>
                  <Text variant="heading-default-xs" onBackground="neutral-weak">
                    {institution.description}
                  </Text>
                </Column>
              ))}
            </Column>
          </>
        )}

        {about.technical.display && (
          <>
            <Heading
              as="h2"
              id={about.technical.title}
              variant="display-strong-s"
              marginBottom="40"
            >
              {about.technical.title}
            </Heading>
            <Column fillWidth gap="l">
              {about.technical.skills.map((skill, index) => (
                <Column key={`${skill}-${index}`} fillWidth gap="4">
                  <Text id={skill.title} variant="heading-strong-l">
                    {skill.title}
                  </Text>
                  <Text variant="body-default-m" onBackground="neutral-weak">
                    {skill.description}
                  </Text>
                  {skill.tags && skill.tags.length > 0 && (
                    <Row wrap gap="8" paddingTop="8">
                      {skill.tags.map((tag, tagIndex) => (
                        <Tag key={`${skill.title}-${tagIndex}`} size="l" prefixIcon={tag.icon}>
                          {tag.name}
                        </Tag>
                      ))}
                    </Row>
                  )}
                  {skill.images && skill.images.length > 0 && (
                    <Row fillWidth paddingTop="m" gap="12" wrap>
                      {skill.images.map((image, idx) => (
                        <Row
                          key={idx}
                          border="neutral-medium"
                          radius="m"
                          minWidth={image.width}
                          height={image.height}
                        >
                          <Media
                            enlarge
                            radius="m"
                            sizes={image.width.toString()}
                            alt={image.alt}
                            src={image.src}
                          />
                        </Row>
                      ))}
                    </Row>
                  )}
                </Column>
              ))}
            </Column>
          </>
        )}
      </Column>
    </Row>
  );
}
