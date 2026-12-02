import "@/styles/globals.css";

import "@rijkshuisstijl-community/design-tokens/dist/index.css"; // NLDS RHC design tokens importeren
import "@rijkshuisstijl-community/components-css/dist/index.css"; // NLDS RHC CSS importeren
import "@rijkshuisstijl-community/grid-css/dist/index.css"; // NLDS RHC grid

import "@/styles/rhc.css"; // MOx-afwijkingen nieuwe MO ‘sub-huisstijl’, na RHC zodat ze de basis kunnen overschrijven
import "@/styles/mox.css"; // MOx afwijkingen op RHC om tijdelijke de huidige huisstijl te tonen */
import "@/styles/v1.css";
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
  const huisstijl = flags.mox_nieuweHuisstijl ? "" : " mox-current-brand";

  return (
    <html
      lang="nl"
      data-latest-commit={process.env.GIT_COMMIT_SHA ?? "unknown"}
      data-build-date={process.env.BUILD_DATE ?? "unknown"}
    >
      <body className={`rhc-theme mox-theme${huisstijl}`}>
        <SkipLink href="#hoofd-inhoud">Naar de hoofdinhoud</SkipLink>
        {children}
        <Footer />
        <MovedNotice />
      </body>
    </html>
  );
}
