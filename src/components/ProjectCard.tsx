"use client";

import Link from "next/link";
import { useLang } from "./LangContext";

interface ProjectCardProps {
  href: string;
  images: string[];
  title?: string;
  category?: string;
  description: string;
  tags?: string[];
  metric?: string;
  headingLevel?: "h2" | "h3";
  priority?: boolean;
  content?: string;
  avatars?: { src: string }[];
  link?: string;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  href,
  images = [],
  title,
  category,
  description,
  tags = [],
  metric,
  headingLevel = "h3",
}) => {
  const { lang } = useLang();
  const hasImage = images && images.length > 0;
  const readLabel = lang === "en" ? "Read →" : "Leer →";
  const HeadingTag = headingLevel;

  return (
    <Link href={href} className="sw-project-link">
      <article className="sw-project-cell">
        {hasImage && (
          <div className="sw-project-media">
            <img
              src={images[0]}
              alt={title || category || "Case study preview"}
              className="sw-project-img"
            />
          </div>
        )}

        <div className="sw-project-body">
          <div>
            <HeadingTag className="sw-project-title">{title || metric}</HeadingTag>
            {metric && title && <p className="sw-project-metric">{metric}</p>}
            {description && <p className="sw-project-summary">{description}</p>}
          </div>

          <div className="sw-project-foot">
            <span className="sw-tags-inline">{tags.slice(0, 3).join(" / ")}</span>
            <span className="sw-project-arrow">{readLabel}</span>
          </div>
        </div>
      </article>
    </Link>
  );
};
