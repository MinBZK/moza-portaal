"use client";
import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import {
  SideNav,
  SideNavList,
  SideNavItem,
  SideNavLink,
  Separator,
  Icon,
} from "@/components/rhc";
import { MENU_ID, useMenuOpen } from "./menuKnop";
import {
  useKiesOrganisatie,
  type KeuzeOrganisatie,
} from "@/layouts/header/useKiesOrganisatie";
import LanguageSelect, { LANGUAGES } from "@/components/languageSelect";
import { AbsenceIcon } from "@/components/icons/absenceIcon";
import { BulbIcon } from "@/components/icons/bulbIcon";
import { ChecklistIcon } from "@/components/icons/checklistIcon";
import { HeartHandshakeIcon } from "@/components/icons/heartHandshakeIcon";
import { DigitalAssistantIcon } from "@/components/icons/digitalAssistantIcon";
import { StaffIcon } from "@/components/icons/staffIcon";
import { RegulationIcon } from "@/components/icons/regulationIcon";
import { SubsidyIcon } from "@/components/icons/subsidyIcon";
import LogoutButton from "@/components/LogoutButton";
import DemoNavigation, { type DemoMenu } from "./demoNavigation";
import { useFlag } from "@/app/(public)/_flags/flagsContext";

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
  // Actief op de pagina zelf en op onderliggende pagina's. "/" alleen exact.
  const isActief = (...hrefs: string[]) =>
    hrefs.some((href) =>
      href === "/"
        ? pathname === "/"
        : pathname === href || pathname.startsWith(`${href}/`),
    );

  // The demo pages get their own menu, to each component.
  const isDemo =
    !!demoMenu && (pathname === "/demo" || pathname.startsWith("/demo/"));

  const open = useMenuOpen();
  const kiesOrganisatie = useKiesOrganisatie(actieveOrganisatieId);
  const metDigitaleAssistent = useFlag("mox_digitaleAssistent");
  // Task-based entries by default; the topic menu is a flag.
  const taskBased = !useFlag("mox_onderwerpenMenu");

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
                <SideNavLink current={isActief("/")} href="/" icon="home">
                  Home
                </SideNavLink>
              </SideNavItem>
            </SideNavList>
            {taskBased && (
              <SideNavList>
                <SideNavItem>
                  <SideNavLink
                    current={isActief("/wat-u-moet-doen")}
                    href="/wat-u-moet-doen"
                  >
                    <ChecklistIcon />
                    Wat u moet doen
                  </SideNavLink>
                </SideNavItem>
                <SideNavItem>
                  <SideNavLink
                    current={isActief("/wat-u-kunt-doen")}
                    href="/wat-u-kunt-doen"
                  >
                    <BulbIcon />
                    Wat u kunt doen
                  </SideNavLink>
                </SideNavItem>
                <SideNavItem>
                  <SideNavLink
                    current={isActief("/wat-wij-voor-u-doen", "/lopendezaken")}
                    href="/wat-wij-voor-u-doen"
                  >
                    <HeartHandshakeIcon />
                    Wat wij voor u doen
                    {lopendeZakenBadge}
                  </SideNavLink>
                </SideNavItem>
              </SideNavList>
            )}
            <SideNavList>
              <SideNavItem>
                <SideNavLink
                  current={isActief("/bedrijfsgegevens")}
                  href="/bedrijfsgegevens"
                  icon="briefcase"
                >
                  Bedrijfsgegevens
                </SideNavLink>
              </SideNavItem>
              <SideNavItem>
                <SideNavLink
                  current={isActief("/berichtenbox")}
                  href="/berichtenbox"
                  icon="inbox"
                >
                  Berichtenbox
                  {berichtenboxBadge}
                </SideNavLink>
              </SideNavItem>
              {taskBased ? (
                <SideNavItem>
                  <SideNavLink
                    current={isActief("/contactvoorkeuren")}
                    href="/contactvoorkeuren"
                    icon="instellingen"
                  >
                    Contactvoorkeuren
                  </SideNavLink>
                </SideNavItem>
              ) : (
                <SideNavItem>
                  <SideNavLink
                    current={isActief("/lopendezaken")}
                    href="/lopendezaken"
                    icon="activiteit"
                  >
                    Lopende zaken
                    {lopendeZakenBadge}
                  </SideNavLink>
                </SideNavItem>
              )}
            </SideNavList>
            {(!taskBased || metDigitaleAssistent) && (
              <SideNavList>
                {!taskBased && (
                  <>
                    <SideNavItem>
                      <SideNavLink
                        current={isActief("/subsidies")}
                        href="/subsidies"
                      >
                        <SubsidyIcon />
                        Subsidies en financiering
                      </SideNavLink>
                    </SideNavItem>
                    <SideNavItem>
                      <SideNavLink current={isActief("/wetten")} href="/wetten">
                        <RegulationIcon />
                        Wetten en regelgeving
                      </SideNavLink>
                    </SideNavItem>
                    <SideNavItem>
                      <SideNavLink
                        current={isActief("/buurtberichten")}
                        href="/buurtberichten"
                        icon="locatiemarker"
                      >
                        Berichten over uw buurt
                      </SideNavLink>
                    </SideNavItem>
                    <SideNavItem>
                      <SideNavLink
                        current={isActief("/bewaard")}
                        href="/bewaard"
                        icon="favoriet"
                      >
                        Bewaarde items
                      </SideNavLink>
                    </SideNavItem>
                  </>
                )}
                {metDigitaleAssistent && (
                  <SideNavItem>
                    <SideNavLink
                      current={isActief("/digitale-assistent")}
                      href="/digitale-assistent"
                    >
                      <DigitalAssistantIcon />
                      Digitale assistent (AI)
                    </SideNavLink>
                  </SideNavItem>
                )}
              </SideNavList>
            )}
            {!taskBased && (
              <SideNavList>
                <SideNavItem>
                  <SideNavLink
                    current={isActief("/belastingen")}
                    href="/belastingen"
                    icon="currency-euro"
                  >
                    Belastingen
                  </SideNavLink>
                </SideNavItem>
                <SideNavItem>
                  <SideNavLink
                    current={isActief("/zakelijk-vervoer")}
                    href="/zakelijk-vervoer"
                    icon="car"
                  >
                    Zakelijk vervoer
                  </SideNavLink>
                </SideNavItem>
                <SideNavItem>
                  <SideNavLink
                    current={isActief("/personeel")}
                    href="/personeel"
                  >
                    <StaffIcon />
                    Personeel en rollen
                  </SideNavLink>
                </SideNavItem>
                <SideNavItem>
                  <SideNavLink
                    current={isActief("/verzuim-en-verlof")}
                    href="/verzuim-en-verlof"
                  >
                    <AbsenceIcon />
                    Ziekte en verlof
                  </SideNavLink>
                </SideNavItem>
              </SideNavList>
            )}
            {!taskBased && (
              <SideNavList>
                <SideNavItem>
                  <SideNavLink
                    current={isActief("/dataverwerking")}
                    href="/dataverwerking"
                    icon="gegevensuitwisseling"
                  >
                    Gegevensdeling en dataverwerking
                  </SideNavLink>
                </SideNavItem>
                <SideNavItem>
                  <SideNavLink
                    current={isActief("/contactvoorkeuren")}
                    href="/contactvoorkeuren"
                    icon="instellingen"
                  >
                    Contactvoorkeuren
                  </SideNavLink>
                </SideNavItem>
              </SideNavList>
            )}
          </>
        )}
        {/* Alleen op een smal scherm; op breed staan deze in de header. */}
        <div className="rhc-mox-menu-account">
          <Separator />
          <SideNavList>
            <SideNavItem>
              <SideNavLink href="/" icon="user">
                <span className="mox-menu-identity">
                  <span>{naam}</span>
                  {actieveOrganisatieNaam && (
                    <span className="mox-header-organization">
                      {actieveOrganisatieNaam}
                    </span>
                  )}
                </span>
              </SideNavLink>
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
