import type { ReactNode } from "react";
import { redirect } from "next/navigation";
import { getDemoPersona } from "@/demo";
import Breadcrumb from "@/layouts/breadcrumb";
import Header from "@/layouts/header";
import Navigation from "@/layouts/navigation";
import OngelezenBadge from "./(portaal)/berichtenbox/_ongelezenBadge";
import ZakenBadge from "./(portaal)/lopendezaken/_zakenBadge";
import {
  getBerichtenboxVariant,
  getFlagsFromServerCookie,
} from "@/app/actions";
import { getDemoOrganisatieId, getDemoPersonas } from "@/demo";
import {
  DEMO_COMPONENT_NAMES,
  DEMO_LISTS,
  demoId,
} from "./(portaal)/demo/_components";
import { PATTERNS } from "./(portaal)/demo/ontwerppatronen/_patterns";
import { FlagsProvider } from "../_flags/flagsContext";
import FlagsPaneel from "../_flags/flagsPaneel";
import PersonaPaneel from "../_flags/personaPaneel";
import PrototypeOpties from "../_flags/prototypeOpties";
import {
  getActieveOrganisatie,
  getActievePersona,
  getIngelogdeNaam,
  getIngelogdeOrganisaties,
} from "../_persona";

/**
 * Alleen bestaande persona's. Een onbekende personaId, zoals "wetten" bij een
 * link zonder persona-cookie, gaat via uitloggen naar de landingspagina. Zo
 * ontstaat er ook geen lus bij een ongeldig cookie.
 */
export async function PublicLayout({
  children,
  withNavigation = true,
  signedIn = true,
  keycloakLogin = false,
}: {
  children: ReactNode;
  withNavigation?: boolean;
  signedIn?: boolean;
  /** Show the Keycloak login among the prototype options (landing page). */
  keycloakLogin?: boolean;
}) {
  const [flags, persona, personas, berichtenboxVariant] = await Promise.all([
    getFlagsFromServerCookie(),
    getActievePersona(),
    getDemoPersonas(),
    getBerichtenboxVariant(),
  ]);
  const [organisatie, naam, ingelogd] = await Promise.all([
    getActieveOrganisatie(persona),
    getIngelogdeNaam(persona),
    getIngelogdeOrganisaties(persona),
  ]);
  const organisaties =
    persona?.organisaties.map((o) => ({
      id: getDemoOrganisatieId(o),
      handelsnaam: o.handelsnaam,
      ingelogd: ingelogd.includes(o),
    })) ?? [];

  return (
    <FlagsProvider flags={flags}>
      <Header
        isPublic
        signedIn={signedIn}
        metMenu={withNavigation}
        naam={naam}
        actieveOrganisatieId={
          organisatie ? getDemoOrganisatieId(organisatie) : undefined
        }
        actieveOrganisatieNaam={organisatie?.handelsnaam}
        organisaties={organisaties}
      />

      <main id="hoofd-inhoud" className="utrecht-page-body">
        <div className="utrecht-page-body__content">
          <div className="rhc-grid">
            {withNavigation && (
              <div className="main-navigation rhc-grid__cell rhc-grid__cell-t-3">
                <Navigation
                  berichtenboxBadge={<OngelezenBadge />}
                  lopendeZakenBadge={<ZakenBadge />}
                  naam={naam}
                  actieveOrganisatieId={
                    organisatie ? getDemoOrganisatieId(organisatie) : undefined
                  }
                  actieveOrganisatieNaam={organisatie?.handelsnaam}
                  organisaties={organisaties}
                  demoMenu={{
                    components: DEMO_COMPONENT_NAMES.map((name) => ({
                      id: demoId(name),
                      name,
                    })),
                    lists: [...DEMO_LISTS],
                    patterns: PATTERNS.map(({ slug, title }) => ({
                      id: slug,
                      name: title,
                    })),
                  }}
                />
              </div>
            )}
            <div
              className={
                withNavigation
                  ? "rhc-grid__cell rhc-grid__cell-t-9 rhc-mox-main-container"
                  : "rhc-grid__cell rhc-mox-row-gap"
              }
            >
              <Breadcrumb />
              {children}
            </div>
          </div>
        </div>
      </main>

      <PrototypeOpties keycloakLogin={keycloakLogin} />
      <FlagsPaneel
        flags={flags}
        berichtenboxVariant={berichtenboxVariant}
        assistentBackendIngesteld={!!process.env.ASSISTENT_BACKEND_URL}
      />
      <PersonaPaneel
        actievePersonaId={persona?.id}
        personas={personas.map((p) => ({
          id: p.id,
          label: p.label,
          naam: `${p.persoon.voornaam} ${p.persoon.achternaam}`,
          beschrijving: p.beschrijving,
          profiel: p.profiel,
          organisaties: p.organisaties.map((o) => ({
            id: getDemoOrganisatieId(o),
            handelsnaam: o.handelsnaam,
            functies: o.functies,
            rol: o.rol,
            werkzamePersonen:
              (o.werkzamePersonenFulltime ?? 0) +
              (o.werkzamePersonenParttime ?? 0),
          })),
          archief: !!p.archief,
        }))}
      />
    </FlagsProvider>
  );
}

const PersonaLayout = async ({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ personaId: string }>;
}) => {
  const { personaId } = await params;
  if (!(await getDemoPersona(personaId))) redirect("/api/persona-logout");
  return <PublicLayout>{children}</PublicLayout>;
};

export default PersonaLayout;
