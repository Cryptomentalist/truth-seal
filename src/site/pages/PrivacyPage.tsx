import SiteSEO from "../SiteSEO";
import { useLang } from "../lang";
import { ORG } from "../content";
import ProtectedEmail from "../ProtectedEmail";

const PrivacyPage = () => {
  const en = useLang() === "en";
  return (
    <section className="site-section">
      <SiteSEO title={en ? "Privacy policy | Konstelacja.org" : "Polityka prywatności | Konstelacja.org"} description={en ? "How Konstelacja.org Foundation processes personal data." : "Jak Fundacja Konstelacja.org przetwarza dane osobowe."} />
      <article className="mx-auto max-w-3xl space-y-5 text-muted-foreground [&_h2]:mt-8 [&_h2]:text-2xl [&_h2]:text-foreground">
        <h1 className="text-3xl text-foreground md:text-5xl">{en ? "Privacy policy" : "Polityka prywatności"}</h1>
        <p className="text-xs">[UZUPEŁNIJ] {en ? "Draft for approval by the foundation." : "Wersja robocza do zatwierdzenia przez fundację."}</p>
        <h2>{en ? "Controller" : "Administrator"}</h2>
        <p>{ORG.name}, {ORG.address}, KRS {ORG.krs}, NIP {ORG.nip}, REGON {ORG.regon}. {en ? "Contact" : "Kontakt"}: <ProtectedEmail compact />.</p>
        <h2>{en ? "What we process and why" : "Jakie dane i w jakim celu"}</h2>
        <ul className="list-disc space-y-2 pl-5">
          <li>{en ? "Contact and order forms: name, email, phone, message — to handle your request (Art. 6(1)(b) and (f) GDPR)." : "Formularze kontaktu i zamówienia: imię, e-mail, telefon, treść — w celu obsługi zgłoszenia (art. 6 ust. 1 lit. b i f RODO)."}</li>
          <li>{en ? "Waiting list and newsletter: name, email — on the basis of your consent, confirmed by email (Art. 6(1)(a))." : "Lista oczekujących i newsletter: imię, e-mail — na podstawie zgody potwierdzonej e-mailem (art. 6 ust. 1 lit. a)."}</li>
          <li>{en ? "Charity shop orders: data needed to fulfil the order, invoice and shipping (payments by Stripe, printing by Printful)." : "Zamówienia w sklepie charytatywnym: dane niezbędne do realizacji zamówienia, faktury i wysyłki (płatności Stripe, druk Printful)."}</li>
          <li>{en ? "Analytics: Google Analytics 4, only after consent in cookie settings." : "Analityka: Google Analytics 4, wyłącznie po zgodzie w ustawieniach cookies."}</li>
        </ul>
        <h2>{en ? "Your rights" : "Twoje prawa"}</h2>
        <p>{en ? "You may access, correct, delete or restrict your data, object, port it, withdraw consent at any time and complain to the President of the Personal Data Protection Office (UODO)." : "Masz prawo dostępu, sprostowania, usunięcia lub ograniczenia przetwarzania, sprzeciwu, przenoszenia danych, cofnięcia zgody w każdej chwili oraz skargi do Prezesa UODO."}</p>
        <h2>{en ? "Retention" : "Okres przechowywania"}</h2>
        <p>{en ? "For as long as needed to handle the request, and until consent is withdrawn for the newsletter." : "Przez czas potrzebny do obsługi zgłoszenia, a w przypadku newslettera — do cofnięcia zgody."}</p>
      </article>
    </section>
  );
};
export default PrivacyPage;
