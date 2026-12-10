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
      <a href="https://linkedin.com/in/luiscp1992" target="_blank" rel="noopener noreferrer" className="ed-btn-primary">Connect on LinkedIn →</a>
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
        I work at the intersection of responsible AI policy, Microsoft 365 Copilot rollout, and change management in a regulated pharmaceutical environment.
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
            <strong>AI Governance &amp; Discovery:</strong> Supporting the enterprise AI governance framework by identifying, registering, and assessing AI use cases and third-party tools embedding AI.
          </>,
          <>
            <strong>Cross-Functional Alignment:</strong> Contributing to structured technical and governance evaluations alongside Legal, Finance, Pharma, and IT stakeholders.
          </>,
          <>
            <strong>Adoption &amp; Enablement:</strong> Facilitating AI Ambassador workshops and supporting enterprise Microsoft 365 Copilot adoption programmes.
          </>,
        ],
        images: [],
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
        description: <>Generative AI: Unlocking Enterprise Value (2026 · Full Scholarship).</>,
      },
      {
        name: "Founderz",
        description: <>Master in AI &amp; Innovation (2026).</>,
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
        name: "UPM & Universidad de Castilla-La Mancha",
        description: <>Computer Engineering coursework (algorithms, data structures, OOP).</>,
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
          <>IE Staff Self-Leadership Program (2026)</>,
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
  label: "Archive",
  title: `Earlier Hands-On Work – ${person.name}`,
  description: `Prior production automations and Copilot workflows by ${person.name}`,
};

const gallery: Gallery = {
  path: "/gallery",
  label: "Gallery",
  title: `Photo gallery – ${person.name}`,
  description: `A photo collection by ${person.name}`,
  images: [],
};

export { person, social, newsletter, home, about, blog, work, gallery };
