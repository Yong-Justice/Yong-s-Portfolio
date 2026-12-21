import type { Metadata } from "next";
import { ArrowLeft, ArrowRight, ExternalLink, Github, LockKeyhole } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SignalHeading } from "@/components/ui/signal-heading";
import { getProject, projects } from "@/src/content/projects";
import { isLocale } from "@/src/content/site-config";

export function generateStaticParams() {
  return projects.filter((project) => project.hasCaseStudy).flatMap((project) =>
    ["en", "fr"].map((locale) => ({ locale, slug: project.slug })),
  );
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  return project ? { title: project.name, description: project.summary.en } : {};
}

export default async function CaseStudy({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale: raw, slug } = await params;
  const locale = isLocale(raw) ? raw : "en";
  const fr = locale === "fr";
  const project = getProject(slug);
  if (!project || !project.hasCaseStudy) notFound();

  const relatedProjects = projects.filter((item) => item.hasCaseStudy);
  const currentIndex = relatedProjects.findIndex((item) => item.slug === slug);
  const related = relatedProjects[(currentIndex + 1) % relatedProjects.length];

  const labels = fr
    ? {
        back: "Tous les projets",
        stage: "État du projet",
        role: "Ma contribution",
        year: "Année",
        tools: "Outils utilisés",
        background: "À propos du projet",
        work: "Ce que j’ai fait",
        features: "Ce que le projet propose",
        preview: "Aperçu visuel",
        related: "Autre projet",
        visualNote: "Ce visuel est illustratif. Ce n’est pas une capture de l’application. Ouvre le lien du projet pour voir ce qui est disponible.",
        screenshotNote: "Aperçus visuels du projet. Le lien permet de consulter la version actuellement disponible.",
        open: "Ouvrir le projet",
        source: "Voir le projet",
      }
    : {
        back: "All projects",
        stage: "Project stage",
        role: "My contribution",
        year: "Year",
        tools: "Tools used",
        background: "About the project",
        work: "What I worked on",
        features: "What it includes",
        preview: "Visual preview",
        related: "Another project",
        visualNote: "This visual is illustrative. It is not a screenshot of the application. Open the project link to see what is available.",
        screenshotNote: "Visual previews from the project. Use the link to view the version currently available.",
        open: "Open the project",
        source: "View the project",
      };

  const stage = project.statusLabel?.[locale] ?? (fr
    ? project.status === "client-private" ? "Projet client" : project.status === "concept" ? "Concept" : "En développement"
    : project.status === "client-private" ? "Client project" : project.status === "concept" ? "Concept" : "In development");

  const sections = [
    { id: "about", title: labels.background },
    { id: "work", title: labels.work },
    { id: "features", title: labels.features },
    { id: "visual", title: labels.preview },
    { id: "tools", title: labels.tools },
  ];

  return (
    <main id="main" className="case-shell">
      <aside className="case-index">
        <Link href={`/${locale}/work`}><ArrowLeft size={14}/>{labels.back}</Link>
        <ol>
          {sections.map((section, index) => (
            <li key={section.id}>
              <a href={`#section-${section.id}`}><span>{String(index + 1).padStart(2, "0")}</span>{section.title}</a>
            </li>
          ))}
        </ol>
      </aside>

      <article className="case-study">
        <header className="case-hero">
          <p className="eyebrow">{project.index} / {project.category[locale]}</p>
          <h1>{project.name}</h1>
          <p>{project.summary[locale]}</p>
          {project.confidentiality && <div className="confidential"><LockKeyhole size={15}/>{project.confidentiality[locale]}</div>}
          {project.statusNote && <p className="case-status-note">{project.statusNote[locale]}</p>}
          <dl className="record-grid">
            <div><dt>{labels.stage}</dt><dd>{stage}</dd></div>
            <div><dt>{labels.role}</dt><dd>{project.role[locale]}</dd></div>
            <div><dt>{labels.year}</dt><dd>{project.year}</dd></div>
            <div><dt>{labels.tools}</dt><dd>{project.stack.join(" · ")}</dd></div>
          </dl>
          <div className="project-link-row">
            {project.liveUrl && (
              <a className="button primary" href={project.liveUrl} target="_blank" rel="noreferrer">
                {project.liveLabel?.[locale] ?? labels.open}<ExternalLink size={16}/>
              </a>
            )}
            {!project.liveUrl && project.repositoryUrl && (
              <a className="button primary" href={project.repositoryUrl} target="_blank" rel="noreferrer">
                {labels.source}<Github size={16}/>
              </a>
            )}
          </div>
        </header>

        <CaseSection id="section-about" index="01" title={labels.background}>
          <p className="large-copy">{project.context[locale]}</p>
          <p>{project.problem[locale]}</p>
        </CaseSection>

        <CaseSection id="section-work" index="02" title={labels.work}>
          <BulletList items={project.responsibilities[locale]}/>
        </CaseSection>

        <CaseSection id="section-features" index="03" title={labels.features}>
          <BulletList items={project.features[locale]}/>
        </CaseSection>

        <CaseSection id="section-visual" index="04" title={labels.preview}>
          {project.screenshots?.length ? (
            <>
              <p className="case-visual-note">{labels.screenshotNote}</p>
              <div className="case-screenshots">
                {project.screenshots.map((shot, index) => {
                  const mobile = shot.kind ? shot.kind === "mobile" : index > 0;
                  return (
                    <figure className={mobile ? "mobile-capture" : "desktop-capture"} key={shot.src}>
                      <Image
                        src={shot.src}
                        alt={fr ? "Aperçu illustratif du projet." : "Illustrative project preview."}
                        width={mobile ? 390 : 1440}
                        height={mobile ? 844 : 1000}
                        sizes={mobile ? "390px" : "(max-width: 900px) 100vw, 900px"}
                      />
                      <figcaption>{fr ? "Aperçu illustratif — consulte le projet via le lien." : "Illustrative preview — visit the project using the link above."}</figcaption>
                    </figure>
                  );
                })}
              </div>
            </>
          ) : (
            <div className="visual-placeholder">
              <span>{fr ? "VISUEL ILLUSTRATIF" : "ILLUSTRATIVE VISUAL"}</span>
              <p>{labels.visualNote}</p>
              {project.liveUrl ? (
                <a className="text-link" href={project.liveUrl} target="_blank" rel="noreferrer">{labels.open}<ExternalLink size={16}/></a>
              ) : project.repositoryUrl ? (
                <a className="text-link" href={project.repositoryUrl} target="_blank" rel="noreferrer">{labels.source}<ExternalLink size={16}/></a>
              ) : null}
            </div>
          )}
        </CaseSection>

        <CaseSection id="section-tools" index="05" title={labels.tools}>
          <div className="stack-list">{project.stack.map((tool) => <span key={tool}>{tool}</span>)}</div>
        </CaseSection>

        <footer className="related">
          <span className="index">{labels.related}</span>
          <Link href={`/${locale}/work/${related.slug}`}><span>{related.index}</span>{related.name}<ArrowRight/></Link>
        </footer>
      </article>
    </main>
  );
}

function CaseSection({ id, index, title, children }: { id: string; index: string; title: string; children: React.ReactNode }) {
  return <section id={id} className="case-section"><SignalHeading index={index} title={title}/>{children}</section>;
}

function BulletList({ items }: { items: string[] }) {
  return <ul className="record-list">{items.map((item, index) => <li key={item}><span>{String(index + 1).padStart(2, "0")}</span>{item}</li>)}</ul>;
}
