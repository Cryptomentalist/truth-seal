import SiteSEO from "../SiteSEO";
import { useLang } from "../lang";
import { ContactBlock } from "../Sections";

const ContactPage = () => {
  const en = useLang() === "en";
  return (
    <>
      <SiteSEO title={en ? "Contact | Konstelacja.org Foundation" : "Kontakt | Fundacja Konstelacja.org"} description={en ? "Contact details and contact form of Konstelacja.org Foundation, Reda, Poland." : "Dane kontaktowe i formularz kontaktowy Fundacji Konstelacja.org, Reda."} />
      <ContactBlock full />
    </>
  );
};
export default ContactPage;
