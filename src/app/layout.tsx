import "@/styles/globals.css";

import "@rijkshuisstijl-community/design-tokens/dist/index.css"; // NLDS RHC design tokens importeren
import "@rijkshuisstijl-community/components-css/dist/index.css"; // NLDS RHC CSS importeren
import "@rijkshuisstijl-community/grid-css/dist/index.css"; // NLDS RHC grid

import "@/styles/rhc.css"; // MOx-afwijkingen nieuwe MO ‘sub-huisstijl’, na RHC zodat ze de basis kunnen overschrijven
import "@/styles/mox.css"; // MOx afwijkingen op RHC om tijdelijke de huidige huisstijl te tonen */
import "@/styles/page-grid.css"; // Paginagrid 4/8/12 kolommen, over het RHC-grid heen
import "@/styles/utils.css"; // Alleen voor het prototype: Flags- en persona-paneel, PoC-banner

import type { Metadata } from "next";
import { Footer } from "@/layouts/footer";

import { SkipLink } from "@/components/rhc";
import { getFlagsFromServerCookie } from "@/app/actions";
import MovedNotice from "@/app/_movedNotice";

export const metadata: Metadata = {
  // Each page sets its own title; it comes before the name of the site.
  title: {
    default: "MijnOverheid Zakelijk",
    template: "%s - MijnOverheid Zakelijk",
  },
  description: "MijnOverheid Zakelijk",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const flags = await getFlagsFromServerCookie();
  // mox.css geldt alleen met de huidige huisstijl (keuze in het Flags-paneel).
  const huisstijl = flags.mox_huidigeHuisstijl ? " mox-current-brand" : "";

  return (
    <html lang="nl" data-hash="26a9dcfc7f3c8d738163ec48fcddb777253558d5">
      <body className={`rhc-theme mox-theme${huisstijl}`}>
        <SkipLink href="#hoofd-inhoud">Naar de hoofdinhoud</SkipLink>
        {children}
        <Footer />
        {/* Fixed in the corner; last in the DOM, so last in the tab order. */}
        <a
          className="prototype-temp-poc-banner"
          href="https://www.mijnoverheidzakelijk.nl/"
        >
          Proof of Concept
        </a>
        <MovedNotice />
      </body>
    </html>
  );
}
