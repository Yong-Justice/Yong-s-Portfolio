import { ArrowUpRight, ExternalLink, Github, LockKeyhole } from "lucide-react";
import Link from "next/link";
import type { Project } from "@/src/content/projects";
import type { Locale } from "@/src/content/site-config";
import { InterfaceIllustration } from "./interface-illustration";
import { CurvedArrow, FolderMark, IrregularStar, Sparkles, Tape } from "./motifs";

export function ProjectSpread({ project, locale, order }: { project: Project; locale: Locale; order: number }) {
  const fr = locale === "fr";
  const labels = fr
    ? { problem: "Problème", role: "Rôle", study: "Voir l’étude", private: "Dépôt source privé" }
    : { problem: "Problem", role: "Role", study: "View case study", private: "Private source repository" };
  const illustration = project.illustration ?? "case";

  return (
    <section id={`project-${order}`} className={`editorial-project project-${order}`}>
      <div className="editorial-inner project-layout">
        <div className="project-copy">
          <span className="scribble-label">project / {String(order).padStart(2, "0")}</span>
          <h2>{project.name}</h2>
          {project.statusLabel && <span className="project-stage">{project.statusLabel[locale]}</span>}
          <p className="project-summary">{project.summary[locale]}</p>
          {project.confidentiality && <span className="privacy-note"><LockKeyhole size={14}/>{project.confidentiality[locale] || labels.private}</span>}
          <dl>
            <div><dt>{labels.problem}</dt><dd>{project.problem[locale]}</dd></div>
            <div><dt>{labels.role}</dt><dd>{project.role[locale]}</dd></div>
            <div><dt>Stack</dt><dd>{project.stack.join(" · ") || "—"}</dd></div>
          </dl>
          <div className="project-actions">
            <Link className="editorial-link" href={`/${locale}/work/${project.slug}`}>{labels.study}<ArrowUpRight/></Link>
            {project.liveUrl && <a className="project-action-pill" href={project.liveUrl} target="_blank" rel="noreferrer">{project.liveLabel?.[locale] ?? (fr ? "Application" : "Live application")}<ExternalLink/></a>}
            {project.repositoryUrl && <a className="project-action-pill" href={project.repositoryUrl} target="_blank" rel="noreferrer"><Github/>{fr ? "Dépôt GitHub" : "GitHub repository"}</a>}
          </div>
        </div>
        <div className="project-collage">
          <Tape/>
          <InterfaceIllustration type={illustration}/>
          <div className="mobile-shot"><InterfaceIllustration type={illustration} compact/></div>
          {project.slug === "nexacase" && <FolderMark className="folder-doodle"/>}
          <IrregularStar className="project-star"/>
          <Sparkles className="project-sparkles"/>
          <CurvedArrow className="project-arrow"/>
          <span className="annotation">{fr ? "un système clair →" : "clear system →"}</span>
        </div>
      </div>
    </section>
  );
}
