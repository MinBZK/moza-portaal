"use client";
import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import {
  SideNav,
  SideNavList,
  SideNavItem,
  Separator,
  Icon,
} from "@/components/rhc";
import SideNavNextLink from "@/components/SideNavNextLink";
import { MENU_ID, useMenuOpen } from "./menuKnop";
import {
  useKiesOrganisatie,
  type KeuzeOrganisatie,
} from "@/layouts/header/useKiesOrganisatie";
import LanguageSelect, { LANGUAGES } from "@/components/languageSelect";
import { AbsenceIcon } from "@/components/icons/absenceIcon";
import { DigitalAssistantIcon } from "@/components/icons/digitalAssistantIcon";
import { StaffIcon } from "@/components/icons/staffIcon";
import { RegulationIcon } from "@/components/icons/regulationIcon";
import { SubsidyIcon } from "@/components/icons/subsidyIcon";
import LogoutButton from "@/components/LogoutButton";
import DemoNavigation, { type DemoMenu } from "./demoNavigation";
import { useFlag } from "@/app/(public)/_flags/flagsContext";
import { usePersonaHref } from "@/app/(public)/_personaLink";

const Navigation = ({
  berichtenboxBadge,
  lopendeZakenBadge,
  naam = "Robin Vogel",
  organisaties = [],
  actieveOrganisatieId,
  actieveOrganisatieNaam,
  demoMenu,
}: {
  /** Aantal ongelezen berichten. Komt van de layout, want die kent de berichten. */
  berichtenboxBadge?: ReactNode;
  /** Zaken die de Digitale assistent aanmaakte. */
  lopendeZakenBadge?: ReactNode;
  /** Naam in het menu op een smal scherm, net als in de header. */
  naam?: string;
  /** Organisaties om tussen te wisselen, net als in de header. */
  organisaties?: KeuzeOrganisatie[];
  actieveOrganisatieId?: string;
  actieveOrganisatieNaam?: string;
  /** Menu for the demo pages; without it they get the main menu. */
  demoMenu?: DemoMenu;
}) => {
  const pathname = usePathname();
  const personaHref = usePersonaHref();
  // Actief op de pagina zelf en op onderliggende pagina's. "/" alleen exact.
  const isActief = (...hrefs: string[]) =>
    hrefs.some((href) => {
      const path = personaHref(href);
      return href === "/"
        ? pathname === path
        : pathname === path || pathname.startsWith(`${path}/`);
    });

  // The demo pages get their own menu, to each component.
  const isDemo =
    !!demoMenu &&
    (pathname === personaHref("/demo") ||
      pathname.startsWith(`${personaHref("/demo")}/`));

  const open = useMenuOpen();
  const kiesOrganisatie = useKiesOrganisatie(actieveOrganisatieId);
  const metDigitaleAssistent = useFlag("mox_digitaleAssistent");

  return (
    <SideNav aria-label={isDemo ? "Componenten" : "Hoofdmenu"}>
      <div
        id={MENU_ID}
        className={
          open
            ? "rhc-mox-menu-lists rhc-mox-menu-lists--open"
            : "rhc-mox-menu-lists"
        }
      >
        {isDemo ? (
          <DemoNavigation pathname={pathname} menu={demoMenu} />
        ) : (
          <>
            <SideNavList>
              <SideNavItem>
                <SideNavNextLink
                  current={isActief("/")}
                  href={personaHref("/")}
                  icon="home"
                >
                  Home
                </SideNavNextLink>
              </SideNavItem>
            </SideNavList>
            <SideNavList>
              <SideNavItem>
                <SideNavNextLink
                  current={isActief("/bedrijfsgegevens")}
                  href={personaHref("/bedrijfsgegevens")}
                  icon="briefcase"
                >
                  Bedrijfsgegevens
                </SideNavNextLink>
              </SideNavItem>
              <SideNavItem>
                <SideNavNextLink
                  current={isActief("/berichtenbox")}
                  href={personaHref("/berichtenbox")}
                  icon="inbox"
                >
                  Berichtenbox
                  {berichtenboxBadge}
                </SideNavNextLink>
              </SideNavItem>
              <SideNavItem>
                <SideNavNextLink
                  current={isActief("/lopendezaken")}
                  href={personaHref("/lopendezaken")}
                  icon="activiteit"
                >
                  Lopende zaken
                  {lopendeZakenBadge}
                </SideNavNextLink>
              </SideNavItem>
            </SideNavList>
            <SideNavList>
              <SideNavItem>
                <SideNavNextLink
                  current={isActief("/subsidies")}
                  href={personaHref("/subsidies")}
                >
                  <SubsidyIcon />
                  Subsidies en financiering
                </SideNavNextLink>
              </SideNavItem>
              <SideNavItem>
                <SideNavNextLink
                  current={isActief("/wetten")}
                  href={personaHref("/wetten")}
                >
                  <RegulationIcon />
                  Wetten en regelgeving
                </SideNavNextLink>
              </SideNavItem>
              <SideNavItem>
                <SideNavNextLink
                  current={isActief("/buurtberichten")}
                  href={personaHref("/buurtberichten")}
                  icon="locatiemarker"
                >
                  Berichten over uw buurt
                </SideNavNextLink>
              </SideNavItem>
              <SideNavItem>
                <SideNavNextLink
                  current={isActief("/bewaard")}
                  href={personaHref("/bewaard")}
                  icon="favoriet"
                >
                  Bewaarde items
                </SideNavNextLink>
              </SideNavItem>
              {metDigitaleAssistent && (
                <SideNavItem>
                  <SideNavNextLink
                    current={isActief("/digitale-assistent")}
                    href={personaHref("/digitale-assistent")}
                  >
                    <DigitalAssistantIcon />
                    Digitale assistent (AI)
                  </SideNavNextLink>
                </SideNavItem>
              )}
            </SideNavList>
            <SideNavList>
              <SideNavItem>
                <SideNavNextLink
                  current={isActief("/belastingen")}
                  href={personaHref("/belastingen")}
                  icon="currency-euro"
                >
                  Belastingen
                </SideNavNextLink>
              </SideNavItem>
              <SideNavItem>
                <SideNavNextLink
                  current={isActief("/zakelijk-vervoer")}
                  href={personaHref("/zakelijk-vervoer")}
                  icon="car"
                >
                  Zakelijk vervoer
                </SideNavNextLink>
              </SideNavItem>
              <SideNavItem>
                <SideNavNextLink
                  current={isActief("/personeel")}
                  href={personaHref("/personeel")}
                >
                  <StaffIcon />
                  Personeel en rollen
                </SideNavNextLink>
              </SideNavItem>
              <SideNavItem>
                <SideNavNextLink
                  current={isActief("/verzuim-en-verlof")}
                  href={personaHref("/verzuim-en-verlof")}
                >
                  <AbsenceIcon />
                  Ziekte en verlof
                </SideNavNextLink>
              </SideNavItem>
            </SideNavList>
            <SideNavList>
              <SideNavItem>
                <SideNavNextLink
                  current={isActief("/dataverwerking")}
                  href={personaHref("/dataverwerking")}
                  icon="gegevensuitwisseling"
                >
                  Gegevensdeling en dataverwerking
                </SideNavNextLink>
              </SideNavItem>
              <SideNavItem>
                <SideNavNextLink
                  current={isActief("/contactvoorkeuren")}
                  href={personaHref("/contactvoorkeuren")}
                  icon="instellingen"
                >
                  Contactvoorkeuren
                </SideNavNextLink>
              </SideNavItem>
            </SideNavList>
          </>
        )}
        {/* Alleen op een smal scherm; op breed staan deze in de header. */}
        <div className="rhc-mox-menu-account">
          <Separator />
          <SideNavList>
            <SideNavItem>
              <SideNavNextLink href={personaHref("/")} icon="user">
                <span className="mox-menu-identity">
                  <span>{naam}</span>
                  {actieveOrganisatieNaam && (
                    <span className="mox-header-organization">
                      {actieveOrganisatieNaam}
                    </span>
                  )}
                </span>
              </SideNavNextLink>
            </SideNavItem>
          </SideNavList>
          {/* De contextwisselaar uit de header: kies de organisatie. */}
          {organisaties.length > 1 && (
            <div className="rhc-mox-menu-organizations">
              <p id="menu-organisaties" className="rhc-mox-menu-heading">
                Organisatie kiezen
              </p>
              <SideNavList aria-labelledby="menu-organisaties">
                {organisaties.map((organisatie) => {
                  const actief = organisatie.id === actieveOrganisatieId;
                  return (
                    <SideNavItem key={organisatie.id}>
                      <button
                        type="button"
                        className="rhc-side-nav__link"
                        aria-current={actief ? "true" : undefined}
                        onClick={() => kiesOrganisatie(organisatie)}
                      >
                        <Icon icon="briefcase" />
                        {organisatie.handelsnaam}
                        {organisatie.ingelogd === false && " (inloggen)"}
                      </button>
                    </SideNavItem>
                  );
                })}
              </SideNavList>
            </div>
          )}
          <SideNavList>
            <SideNavItem>
              <LogoutButton className="rhc-side-nav__link mox-logout-button">
                <Icon icon="uitloggen" />
                Uitloggen
              </LogoutButton>
            </SideNavItem>
          </SideNavList>
          <LanguageSelect
            selectedLanguage="Nederlands"
            languages={LANGUAGES}
            withIcon
          />
        </div>
      </div>
    </SideNav>
  );
};

export default Navigation;
