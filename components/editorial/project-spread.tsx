import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ExternalLink, Github, LockKeyhole } from "lucide-react";
import type { Project } from "@/src/content/projects";
import type { Locale } from "@/src/content/site-config";
import { CurvedArrow, FolderMark, IrregularStar, Sparkles, Tape } from "./motifs";

export function ProjectSpread({ project, locale, order }: { project: Project; locale: Locale; order: number }) {
  const fr = locale === "fr";
  const labels = fr
    ? { problem: "Le besoin", role: "Mon travail", study: "Voir le projet", live: "Ouvrir le site", private: "Projet client" }
    : { problem: "The need", role: "My work", study: "Project details", live: "Open the project", private: "Client project" };
  const firstShot = project.screenshots?.[0];

  return (
    <section id={`project-${order}`} className={`editorial-project project-${order}`}>
      <div className="editorial-inner project-layout">
        <div className="project-copy">
          <span className="scribble-label">project / {String(order).padStart(2, "0")}</span>
          <span className="project-category">{project.category[locale]}</span>
          <h2>{project.name}</h2>
          {project.statusLabel && <span className="project-stage">{project.statusLabel[locale]}</span>}
          <p className="project-summary">{project.summary[locale]}</p>
          {project.confidentiality && <span className="privacy-note"><LockKeyhole size={14}/>{labels.private}</span>}
          <dl>
            <div><dt>{labels.problem}</dt><dd>{project.problem[locale]}</dd></div>
            <div><dt>{labels.role}</dt><dd>{project.role[locale]}</dd></div>
            <div><dt>Stack</dt><dd>{project.stack.join(" · ") || "—"}</dd></div>
          </dl>
          <div className="project-actions">
            <Link className="editorial-link" href={`/${locale}/work/${project.slug}`}>{labels.study}<ArrowUpRight/></Link>
            {project.liveUrl && <a className="project-action-pill" href={project.liveUrl} target="_blank" rel="noreferrer">{project.liveLabel?.[locale] ?? labels.live}<ExternalLink/></a>}
            {!project.liveUrl && project.repositoryUrl && <a className="project-action-pill" href={project.repositoryUrl} target="_blank" rel="noreferrer"><Github/>{fr ? "Voir le projet" : "View project"}<ExternalLink/></a>}
          </div>
        </div>
        <div className="project-collage">
          <Tape/>
          {firstShot ? (
            <figure className="project-capture-preview">
              <Image src={firstShot.src} alt={fr ? "Aperçu illustratif — ouvre le projet pour voir sa version actuelle." : "Illustrative preview — open the project to see its current version."} width={1440} height={1000} sizes="(max-width: 700px) 90vw, 55vw"/>
              <figcaption>{fr ? "Aperçu visuel · ouvre le projet pour voir sa version actuelle." : "Visual preview · open the project to see its current version."}</figcaption>
            </figure>
          ) : (
            <div className="project-illustrative-preview">
              <span>{fr ? "VISUEL ILLUSTRATIF" : "ILLUSTRATIVE VISUAL"}</span>
              <p>{fr ? "Ce visuel n’est pas une capture de l’application. Clique sur le lien pour découvrir le projet." : "This is not an application screenshot. Open the link to see the project itself."}</p>
              {project.liveUrl ? (
                <a href={project.liveUrl} target="_blank" rel="noreferrer">{fr ? "Découvrir le projet" : "Visit the project"}<ArrowUpRight size={17}/></a>
              ) : project.repositoryUrl ? (
                <a href={project.repositoryUrl} target="_blank" rel="noreferrer">{fr ? "Voir le projet" : "View the project"}<ArrowUpRight size={17}/></a>
              ) : <span className="preview-stage">{project.statusLabel?.[locale] ?? (fr ? "En développement" : "In development")}</span>}
            </div>
          )}
          {project.slug === "nexacase" && <FolderMark className="folder-doodle"/>}
          <IrregularStar className="project-star"/>
          <Sparkles className="project-sparkles"/>
          <CurvedArrow className="project-arrow"/>
        </div>
      </div>
    </section>
  );
}
