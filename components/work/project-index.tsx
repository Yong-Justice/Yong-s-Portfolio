"use client";

import { ArrowUpRight, LockKeyhole } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { projects } from "@/src/content/projects";
import type { Locale } from "@/src/content/site-config";

const labels = {
  en: { open: "View project details", role: "My role", year: "Year", stack: "Tools", record: "PROJECT", repository: "Source code is not public" },
  fr: { open: "Voir les détails", role: "Mon rôle", year: "Année", stack: "Outils", record: "PROJET", repository: "Code source non public" },
};

export function ProjectIndex({ locale, limit }: { locale: Locale; limit?: number }) {
  const items = projects.filter((project) => project.hasCaseStudy).slice(0, limit);
  const [active, setActive] = useState(0);
  const t = labels[locale];

  return (
    <div className="project-index">
      <div className="project-rows">
        {items.map((project, index) => {
          const href = `/${locale}/work/${project.slug}`;
          const privateSource = project.repositoryVisibility === "private" || project.status === "client-private";
          const status = project.statusLabel?.[locale] ?? (
            project.status === "client-private"
              ? (locale === "fr" ? "Projet client" : "Client project")
              : project.status === "concept"
                ? (locale === "fr" ? "Soumission / concept" : "Submission / concept")
                : (locale === "fr" ? "En développement" : "In development")
          );

          return (
            <article className="project-row" data-active={active === index} key={project.slug}>
              <button onClick={() => setActive(index)} aria-expanded={active === index}>
                <span className="project-number">{project.index}</span>
                <span><strong>{project.name}</strong><small>{project.category[locale]}</small></span>
                <span className="project-status">{privateSource && <LockKeyhole size={13} />}{status}</span>
              </button>
              {active === index && (
                <div className="project-mobile-preview">
                  <p>{project.summary[locale]}</p>
                  {privateSource && <small className="project-privacy-label">{t.repository}</small>}
                  <Link href={href}>{t.open}<ArrowUpRight size={16} /></Link>{project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noreferrer">{locale === "fr" ? "Ouvrir le site" : "Open live site"}<ArrowUpRight size={16}/></a>}
                </div>
              )}
            </article>
          );
        })}
      </div>
      <aside className="project-preview" aria-live="polite">
        <span className="index">{items[active].index} / {t.record}</span>
        <h3>{items[active].name}</h3>
        {items[active].statusLabel && <span className="project-stage">{items[active].statusLabel[locale]}</span>}
        <p>{items[active].summary[locale]}</p>
        <dl>
          <div><dt>{t.role}</dt><dd>{items[active].role[locale]}</dd></div>
          <div><dt>{t.year}</dt><dd>{items[active].year}</dd></div>
          <div><dt>{t.stack}</dt><dd>{items[active].stack.slice(0, 3).join(" · ") || "—"}</dd></div>
        </dl>
        <div className="project-preview-actions"><Link className="text-link" href={`/${locale}/work/${items[active].slug}`}>{t.open}<ArrowUpRight size={16} /></Link>{items[active].liveUrl && <a className="text-link" href={items[active].liveUrl} target="_blank" rel="noreferrer">{locale === "fr" ? "Ouvrir le site" : "Open live site"}<ArrowUpRight size={16}/></a>}</div>
      </aside>
    </div>
  );
}
