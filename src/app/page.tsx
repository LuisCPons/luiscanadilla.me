import { Schema } from "@once-ui-system/core";
import { home, about, person, baseURL } from "@/resources";
import { HeroSection } from "@/components/HeroSection";
import { PillarsStrip } from "@/components/PillarsStrip";
import { ViewAllProjectsLink } from "@/components/ViewAllProjectsLink";

import type { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "Luis Cañadilla — AI Adoption & Governance Specialist",
    description:
      "AI Adoption & Governance Specialist at Norgine: enterprise AI governance frameworks, tool assessment, cross-functional alignment, and Microsoft 365 Copilot enablement.",
    openGraph: {
      title: "Luis Cañadilla — AI Adoption & Governance Specialist",
      description:
        "AI Adoption & Governance Specialist at Norgine: enterprise AI governance frameworks, tool assessment, cross-functional alignment, and Microsoft 365 Copilot enablement.",
      url: "https://luiscanadilla.me",
      type: "website",
      images: [
        {
          url: "https://luiscanadilla.me/og-image.png",
          width: 1200,
          height: 630,
          type: "image/png",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      images: ["https://luiscanadilla.me/og-image.png"],
    },
  };
}

export default function Home() {
  return (
    <main className="sw-frame">
      <Schema
        as="webPage"
        baseURL={baseURL}
        path={home.path}
        title={home.title}
        description={home.description}
        image={`/api/og/generate?title=${encodeURIComponent(home.title)}`}
        author={{
          name: person.name,
          url: `${baseURL}${about.path}`,
          image: `${baseURL}${person.avatar}`,
        }}
      />

      <HeroSection />
      <PillarsStrip />
      <ViewAllProjectsLink />
    </main>
  );
}
