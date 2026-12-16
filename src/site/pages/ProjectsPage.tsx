import { ExternalLink } from "lucide-react";
import SiteSEO from "../SiteSEO";
import { useLang } from "../lang";
import { PROJECT_LINKS } from "../content";
import { WomenOnBoards, PortalTeaser } from "../Sections";

const ProjectsPage = () => {
  const en = useLang() === "en";
  return (
    <>
      <SiteSEO
        title={en ? "Projects | Konstelacja.org" : "Projekty | Konstelacja.org"}
        description={en ? "Explore the foundation's projects: WomenOnBoards and the women's portal." : "Poznaj projekty fundacji: WomenOnBoards i portal dla kobiet."}
      />
      <section className="site-section pb-0 md:pb-0">
        <div className="mx-auto max-w-6xl">
          <h1 className="break-words text-4xl md:text-5xl">{en ? "Projects" : "Projekty"}</h1>
        </div>
      </section>
      <section className="site-section" aria-labelledby="project-links-heading">
        <div className="mx-auto max-w-6xl">
          <h2 id="project-links-heading" className="text-3xl md:text-4xl">
            {en ? "Our projects and initiatives" : "Nasze projekty i inicjatywy"}
          </h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {PROJECT_LINKS.map((project) => (
              <a
                key={project.url}
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="site-card group flex items-center justify-between gap-4 break-words transition-shadow hover:shadow-[var(--shadow-card-hover)]"
              >
                <span className="text-lg font-medium">{project.name}</span>
                <ExternalLink className="h-5 w-5 shrink-0 text-primary" aria-hidden />
                <span className="sr-only">{en ? "(opens in a new tab)" : "(otwiera się w nowej karcie)"}</span>
              </a>
            ))}
          </div>
        </div>
      </section>
      <WomenOnBoards />
      <PortalTeaser />
    </>
  );
};

export default ProjectsPage;