import { lazy } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
const NewIndex = lazy(() => import("./pages/NewIndex"));
const Projekty = lazy(() => import("./pages/Projekty"));
const Oferta = lazy(() => import("./pages/Oferta"));
const Innowacje = lazy(() => import("./pages/Innowacje"));
const PiszaONas = lazy(() => import("./pages/PiszaONas"));
const Ekosystem = lazy(() => import("./pages/Ekosystem"));
const FAQ = lazy(() => import("./pages/FAQ"));
const Grants = lazy(() => import("./pages/Grants"));
const Misja = lazy(() => import("./pages/Misja"));
const PlatformaERP = lazy(() => import("./pages/PlatformaERP"));
const PolishAssets = lazy(() => import("./pages/PolishAssets"));
const Ciekawostki = lazy(() => import("./pages/Ciekawostki"));
import Sklep from "./pages/Sklep";
import Konto from "./pages/Konto";
import KontoZamowienia from "./pages/KontoZamowienia";
import Platnosci from "./pages/Platnosci";
import ResetPassword from "./pages/ResetPassword";
import Klub from "./pages/Klub";
import PuzzleBrief from "./pages/PuzzleBrief";
import Unsubscribe from "./pages/Unsubscribe";
import Faktura from "./pages/Faktura";
import AdminLogin from "./pages/AdminLogin";
import AdminEmails from "./pages/AdminEmails";
import AdminShop from "@/pages/AdminShop";
import AdminInquiries from "./pages/AdminInquiries";
import Depth3DProvider from "./components/Depth3DProvider";
import SiteLayout from "./site/SiteLayout";
import Home from "./site/pages/Home";
import OfferPage from "./site/pages/OfferPage";
import WobPage from "./site/pages/WobPage";
import PortalPage from "./site/pages/PortalPage";
import AboutPage from "./site/pages/AboutPage";
import ProjectsPage from "./site/pages/ProjectsPage";
import GoalsPage from "./site/pages/GoalsPage";
import GawaPage from "./site/pages/GawaPage";
import GawaApplyPage from "./site/pages/GawaApplyPage";
import GawaMemberPage from "./site/pages/GawaMemberPage";
import GawaMentoringPage from "./site/pages/GawaMentoringPage";
import AdminGawa from "./pages/AdminGawa";
import PressPage from "./site/pages/PressPage";
import DocumentsPage from "./site/pages/DocumentsPage";
import ContactPage from "./site/pages/ContactPage";
import PrivacyPage from "./site/pages/PrivacyPage";
import CookiesPage from "./site/pages/CookiesPage";
import NotFoundPage from "./site/pages/NotFoundPage";
import ConfirmPage from "./site/pages/ConfirmPage";
import ArchiveGate from "./pages/archive/ArchiveGate";
const ArchiveIndex = lazy(() => import("./pages/archive/ArchiveIndex"));

const sitePages = [
  ["oferta", OfferPage],
  ["projekty", ProjectsPage],
  ["17-celow", GoalsPage],
  ["gawa-club", GawaPage],
  ["gawa-club/aplikacja", GawaApplyPage],
  ["gawa-club/czlonkostwo", GawaMemberPage],
  ["gawa-club/mentoring-zbiorowy", GawaMentoringPage],
  ["womenonboards", WobPage],
  ["portal", PortalPage],
  ["o-fundacji", AboutPage],
  ["pisza-o-nas", PressPage],
  ["dokumenty", DocumentsPage],
  ["kontakt", ContactPage],
  ["polityka-prywatnosci", PrivacyPage],
  ["polityka-cookies", CookiesPage],
  ["potwierdz", ConfirmPage],
  ["404", NotFoundPage],
] as const;

// Old public addresses → closest page of the new site.
const legacyRedirects: Record<string, string> = {
  innowacje: "/o-fundacji",
  ekosystem: "/o-fundacji",
  misja: "/o-fundacji",
  polishassets: "/o-fundacji",
  faq: "/kontakt",
  dotacje: "/dokumenty",
  "platforma-erp-ai": "/oferta",
  ciekawostki: "/pisza-o-nas",
};




const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <Depth3DProvider />
      <BrowserRouter>
        
        <Routes>
          <Route element={<SiteLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/en" element={<Home />} />
            {sitePages.map(([slug, Page]) => [
              <Route key={slug} path={`/${slug}`} element={<Page />} />,
              <Route key={`en-${slug}`} path={`/en/${slug}`} element={<Page />} />,
            ])}
            <Route path="*" element={<NotFoundPage />} />
          </Route>
          {Object.entries(legacyRedirects).map(([from, to]) => (
            <Route key={from} path={`/${from}`} element={<Navigate to={to} replace />} />
          ))}
          <Route path="/admin/archiwum" element={<ArchiveGate />}>
            <Route index element={<ArchiveIndex />} />
            <Route path="strona" element={<NewIndex />} />
            <Route path="strona/projekty" element={<Projekty />} />
            <Route path="strona/oferta" element={<Oferta />} />
            <Route path="strona/innowacje" element={<Innowacje />} />
            <Route path="strona/pisza-o-nas" element={<PiszaONas />} />
            <Route path="strona/ekosystem" element={<Ekosystem />} />
            <Route path="strona/faq" element={<FAQ />} />
            <Route path="strona/dotacje" element={<Grants />} />
            <Route path="strona/misja" element={<Misja />} />
            <Route path="strona/platforma-erp-ai" element={<PlatformaERP />} />
            <Route path="strona/polishassets" element={<PolishAssets />} />
            <Route path="strona/ciekawostki" element={<Ciekawostki />} />
          </Route>
          <Route path="/sklep" element={<Sklep />} />
          <Route path="/sklep/produkt/:productId" element={<Sklep />} />
          <Route path="/puzzle-brief" element={<PuzzleBrief />} />
          <Route path="/klub" element={<Klub />} />
          <Route path="/konto" element={<Konto />} />
          <Route path="/konto/zamowienia" element={<KontoZamowienia />} />
          <Route path="/platnosci" element={<Platnosci />} />
          <Route path="/reset-hasla" element={<ResetPassword />} />
          <Route path="/unsubscribe" element={<Unsubscribe />} />
          <Route path="/faktura/:token" element={<Faktura />} />
          <Route path="/admin" element={<AdminLogin />} />
          <Route path="/admin/emaile" element={<AdminEmails />} />
          <Route path="/admin/sklep" element={<AdminShop />} />
          <Route path="/admin/zgloszenia" element={<AdminInquiries />} />
          <Route path="/admin/gawa" element={<AdminGawa />} />

          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}

        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
