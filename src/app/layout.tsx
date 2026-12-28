import type { ReactNode } from "react";
import { headers } from "next/headers";
import { getFlagsFromServerCookie } from "@/app/actions";
import { getPresentatieIndex } from "@/presentatie/content";
import { initialiseerPresentatiemodus } from "@/presentatie/modus";
import Presentatielaag from "@/presentatie/Presentatielaag";
import { getActievePersona } from "./(public)/_persona";

export default async function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  const pathname = (await headers()).get("x-moza-pathname") ?? "/";
  const digid = /^\/inloggen\/digid(?:-app)?\//.test(pathname);
  const mozaInlog =
    pathname === "/inloggen/zakelijk" ||
    pathname.startsWith("/inloggen/nl-wallet/");
  const portaal = !digid && !mozaInlog;
  const [presentaties, persona, flags] = await Promise.all([
    getPresentatieIndex(),
    getActievePersona(),
    portaal ? getFlagsFromServerCookie() : undefined,
  ]);
  const huisstijl = flags?.mox_nieuweHuisstijl ? "" : " mox-current-brand";
  const bodyClass = portaal
    ? `rhc-theme mox-theme${huisstijl}`
    : mozaInlog
      ? "page-login"
      : undefined;

  return (
    <html
      lang="nl"
      className={
        // eslint-disable-next-line mox/geen-tailwind -- DigiD wisselt deze class om zodra zijn scripts zijn geladen.
        digid ? "no-javascript" : undefined
      }
      suppressHydrationWarning
      data-latest-commit={process.env.GIT_COMMIT_SHA ?? "unknown"}
      data-build-date={process.env.BUILD_DATE ?? "unknown"}
    >
      <head>
        {/* De modus uit dit tabblad moet vóór de eerste weergave bekend zijn. */}
        <script
          dangerouslySetInnerHTML={{ __html: initialiseerPresentatiemodus }}
        />
      </head>
      <body className={bodyClass}>
        <Presentatielaag
          initialPathname={pathname}
          personaId={persona?.id}
          presentaties={presentaties}
        />
        {children}
      </body>
    </html>
  );
}
