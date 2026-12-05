import SiteSEO from "../SiteSEO";
import { useLang } from "../lang";
import { WomenOnBoards } from "../Sections";

const WobPage = () => {
  const en = useLang() === "en";
  return (
    <>
      <SiteSEO title={en ? "WomenOnBoards – women on boards | Konstelacja.org" : "WomenOnBoards – kobiety w zarządach | Konstelacja.org"} description={en ? "Training, mentoring and community preparing women for management and supervisory boards." : "Szkolenia, mentoring i społeczność przygotowujące kobiety do pracy w zarządach i radach nadzorczych."} />
      <WomenOnBoards full />
    </>
  );
};
export default WobPage;
