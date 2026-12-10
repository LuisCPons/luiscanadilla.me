"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { routes } from "@/resources";
import { ThemeToggle } from "./ThemeToggle";
import { LangToggle } from "./LangToggle";
import { useLang } from "./LangContext";

const navLabels = {
  en: { about: "About", work: "Archive", cta: "LinkedIn ↗" },
  es: { about: "Sobre mí", work: "Archivo", cta: "LinkedIn ↗" },
};

export const Header = () => {
  const pathname = usePathname() ?? "";
  const { lang } = useLang();
  const t = navLabels[lang];

  return (
    <header className="sw-header">
      <div className="sw-header-inner">
        <Link href="/" className="sw-brand">
          <span className="sw-brand-sq" aria-hidden="true" />
          <span>Luis Cañadilla</span>
        </Link>

        <nav className="sw-nav-group" aria-label="Main navigation">
          {routes["/about"] && (
            <Link
              href="/about"
              className="sw-nav-link"
              aria-current={pathname === "/about" ? "page" : undefined}
            >
              {t.about}
            </Link>
          )}
          {routes["/work"] && (
            <Link
              href="/work"
              className="sw-nav-link"
              aria-current={pathname.startsWith("/work") ? "page" : undefined}
            >
              {t.work}
            </Link>
          )}

          <div className="sw-nav-controls">
            <LangToggle />
            <ThemeToggle />
          </div>

          <a
            href="https://linkedin.com/in/luiscp1992"
            target="_blank"
            rel="noopener noreferrer"
            className="sw-nav-cta"
          >
            {t.cta}
          </a>
        </nav>
      </div>
    </header>
  );
};
