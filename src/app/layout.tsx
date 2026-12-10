import "@once-ui-system/core/css/styles.css";
import "@once-ui-system/core/css/tokens.css";
import "@/resources/custom.css";

import classNames from "classnames";

import { Column, Flex } from "@once-ui-system/core";
import { Footer, Header, RouteGuard, Providers } from "@/components";
import { fonts, style, dataStyle } from "@/resources";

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
      title: "Luis Cañadilla — AI Adoption & Governance Specialist",
      description:
        "AI adoption strategies, governance frameworks, and responsible AI case studies from production deployments in pharma and higher education.",
      images: ["https://luiscanadilla.me/og-image.png"],
    },
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <Flex
      suppressHydrationWarning
      as="html"
      lang="en"
      fillWidth
      className={classNames(
        fonts.heading.variable,
        fonts.body.variable,
        fonts.label.variable,
        fonts.code.variable,
      )}
    >
      <head>
        <meta name="color-scheme" content="light dark" />
        <script
          id="theme-init"
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  const root = document.documentElement;
                  const config = ${JSON.stringify({
                    brand: style.brand,
                    accent: style.accent,
                    neutral: style.neutral,
                    solid: style.solid,
                    "solid-style": style.solidStyle,
                    border: style.border,
                    surface: style.surface,
                    transition: style.transition,
                    scaling: style.scaling,
                    "viz-style": dataStyle.variant,
                  })};

                  Object.entries(config).forEach(([key, value]) => {
                    root.setAttribute('data-' + key, value);
                  });

                  const savedTheme = localStorage.getItem('data-theme');
                  const resolvedTheme = savedTheme === 'dark' || savedTheme === 'light' ? savedTheme : 'light';
                  root.setAttribute('data-theme', resolvedTheme);

                  const metaScheme = document.querySelector('meta[name="color-scheme"]');
                  if (metaScheme) {
                    metaScheme.setAttribute('content', resolvedTheme);
                  }
                } catch (e) {
                  document.documentElement.setAttribute('data-theme', 'light');
                }
              })();
            `,
          }}
        />
      </head>
      <Providers>
        <Column
          as="body"
          background="page"
          fillWidth
          style={{ minHeight: "100vh" }}
          margin="0"
          padding="0"
          horizontal="center"
        >
          <Header />
          <Flex zIndex={0} fillWidth padding="0" horizontal="center" flex={1}>
            <Flex horizontal="center" fillWidth minHeight="0">
              <RouteGuard>{children}</RouteGuard>
            </Flex>
          </Flex>
          <Footer />
        </Column>
      </Providers>
    </Flex>
  );
}
