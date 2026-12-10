"use client";

import Link from "next/link";
import { useLang } from "@/components/LangContext";

export function ArchiveBackLink() {
  const { lang } = useLang();
  return (
    <Link
      href="/work"
      style={{
        fontFamily: "var(--font-family-label)",
        fontSize: "0.8125rem",
        fontWeight: 500,
        color: "var(--sw-accent)",
        textDecoration: "none",
      }}
    >
      {lang === "en" ? "← Archive" : "← Archivo"}
    </Link>
  );
}

export function RelatedArchiveHeading() {
  const { lang } = useLang();
  return (
    <div className="sw-section-band" style={{ borderTop: "1px solid var(--sw-rule)" }}>
      <h2 className="sw-section-title">
        {lang === "en" ? "More from the archive" : "Más del archivo"}
      </h2>
    </div>
  );
}
