import { About, Blog, Gallery, Home, Newsletter, Person, Social, Work } from "@/types";
import { Line, Row, Text } from "@once-ui-system/core";

const person: Person = {
  firstName: "Luis",
  lastName: "Cañadilla",
  name: "Luis Cañadilla",
  role: "AI Adoption & Governance Specialist",
  avatar: "/images/avatar.jpg",
  email: "luiscanadillapons@gmail.com",
  location: "Europe/Madrid", 
  languages: ["Spanish — Native", "Catalan — Bilingual", "English — C2", "Italian — B1"], 
};

const newsletter: Newsletter = {
  display: false,
  title: <>Subscribe to {person.firstName}'s Newsletter</>,
  description: <>My weekly newsletter about AI and operations</>,
};

const social: Social = [
  {
    name: "GitHub",
    icon: "github",
    link: "https://github.com/LuisCPons",
    essential: true,
  },
  {
    name: "LinkedIn",
    icon: "linkedin",
    link: "https://linkedin.com/in/luiscp1992",
    essential: true,
  },
  {
    name: "Email",
    icon: "email",
    link: `mailto:${person.email}`,
    essential: true,
  },
];

const home: Home = {
  path: "/",
  image: "/og-image.png",
  label: "Home",
  title: `${person.name}'s Portfolio`,
  description: `Portfolio website showcasing my work as a ${person.role}`,
  headline: <>AI Adoption & Governance · Enterprise M365 · Pharma &amp; Higher Ed</>,
  featured: {
    display: true,
    title: (
      <Row gap="12" vertical="center">
        <strong className="ml-4">Featured Work</strong>{" "}
        <Line background="brand-alpha-strong" vert height="20" />
        <Text marginRight="4" onBackground="brand-medium">
          Case Study
        </Text>
      </Row>
    ),
    href: "/work/withdrawal-reconciliation",
  },
  subline: (
    <>
      I design and deploy AI adoption strategies and governance frameworks for organisations navigating enterprise-scale AI. Currently at Norgine as AI Adoption &amp; Governance Specialist, working at the intersection of responsible AI policy, M365 Copilot deployment, and change management in a regulated industry.
      <br /><br />
      The case studies below were built in production at IE University — they show how I think about AI design before I write a single line of automation: risk first, human-in-the-loop always, measurable outcome or don't ship.
      <br /><br />
      <a href="https://linkedin.com/in/luiscp1992" target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '0.6rem 1.4rem', borderRadius: '8px', background: 'rgba(56, 189, 248, 0.12)', border: '1px solid rgba(56, 189, 248, 0.3)', color: '#38bdf8', fontWeight: 600, fontSize: '0.95rem', textDecoration: 'none', transition: 'all 0.2s ease' }}>Connect on LinkedIn →</a>
    </>
  ),
};

const about: About = {
  path: "/about",
  label: "About",
  title: `About – ${person.name}`,
  description: `Meet ${person.name}, ${person.role} based in Madrid, Spain`,
  tableOfContent: {
    display: true,
    subItems: false,
  },
  avatar: {
    display: true,
  },
  calendar: {
    display: false,
    link: "https://cal.com",
  },
  intro: {
    display: true,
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
    display: true, 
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
        images: [],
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
            <strong>Data & Reporting:</strong> Developed Power BI dashboards (DAX, Power Query) viewed weekly by the leadership team to track operational KPIs, response times, and service quality.
          </>,
        ],
        images: [],
      },
    ],
  },
  studies: {
    display: true,
    title: "Education",
    institutions: [
      {
        name: "IE University Executive Education",
        description: <>Generative AI: Unlocking Enterprise Value.<br/>In progress 2026 — Full Scholarship Awarded.</>,
      },
      {
        name: "Founderz",
        description: <>Master in AI & Innovation (online, 2026).</>,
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
    display: true,
    title: "Certifications",
    groups: [
      {
        title: "COMPLETED",
        items: [
          <>Generative AI Fundamentals — Universidad de los Andes</>,
          <>IE Staff Self-Leadership Program (Feb–Mar 2026)</>,
          <>Generative AI: Unlocking Enterprise Value — IE University Executive Education (Full Scholarship)</>,
          <>Master in AI & Innovation — Founderz (2026)</>,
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
  technical: {
    display: false, 
    title: "Technical Skills",
    skills: [],
  },
};

const blog: Blog = {
  path: "/blog",
  label: "Blog",
  title: "Thoughts on AI and Automation...",
  description: `Read what ${person.name} has been up to recently`,
};

const work: Work = {
  path: "/work",
  label: "Projects",
  title: `Projects – ${person.name}`,
  description: `Case studies and implementations by ${person.name}`,
};

const gallery: Gallery = {
  path: "/gallery",
  label: "Gallery",
  title: `Photo gallery – ${person.name}`,
  description: `A photo collection by ${person.name}`,
  images: [],
};

export { person, social, newsletter, home, about, blog, work, gallery };
