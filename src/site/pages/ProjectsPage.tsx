import SiteSEO from "../SiteSEO";
import { useLang } from "../lang";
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
      <WomenOnBoards />
      <PortalTeaser />
    </>
  );
};

export default ProjectsPage;