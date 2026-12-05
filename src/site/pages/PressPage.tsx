import SiteSEO from "../SiteSEO";
import { useLang } from "../lang";
import { PressList } from "../Sections";

const PressPage = () => {
  const en = useLang() === "en";
  return (
    <>
      <SiteSEO title={en ? "In the Media – publications | Konstelacja.org" : "Piszą o nas – publikacje | Konstelacja.org"} description={en ? "Press and media coverage of Konstelacja.org Foundation and its founder." : "Publikacje prasowe i medialne o Fundacji Konstelacja.org i jej założycielce."} />
      <PressList full />
    </>
  );
};
export default PressPage;
