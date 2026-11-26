"use client";

import { Fragment, type ComponentProps } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { BreadcrumbNav, BreadcrumbNavLink } from "@/components/rhc";
import { footerPages } from "@/layouts/footer";
import { useHuidigeKruimel } from "./huidigeKruimel";
import { useFlag } from "@/app/(public)/_flags/flagsContext";

const breadcrumbLabels: Record<string, string> = {
  bedrijfsgegevens: "Bedrijfsgegevens",
  bedrijfsactiviteiten: "Bedrijfsactiviteiten",
  adresgegevens: "Adresgegevens",
  vestigingen: "Vestigingen",
  "ubo-register": "UBO-register",
  jaarrekeningen: "Jaarrekeningen",
  "lopende-zaken": "Lopende zaken",
  lopendezaken: "Lopende zaken",
  afgehandeld: "Afgehandeld",
  aanvragen: "Aanvragen die u nog moet versturen",
  berichtenbox: "Berichtenbox",
  inbox: "Berichtenbox",
  buurtberichten: "Berichten over uw buurt",
  "verzuim-en-verlof": "Ziekte en verlof",
  subsidies: "Subsidies en financiering",
  wetten: "Wetten en regelgeving",
  "wat-u-moet-doen": "Wat u moet doen",
  "wat-u-kunt-doen": "Wat u kunt doen",
  "wat-wij-voor-u-doen": "Wat wij voor u doen",
  berichten: "Berichten over uw buurt",
  bewaard: "Bewaarde items",
  zoeken: "Zoekresultaten",
  demo: "Componenten",
  "ai-statusindicator": "AI-statusindicator",
  "e-mailverificatie": "E-mailverificatie",
  gesprekken: "Gesprekken met de digitale assistent",
  "niet-relevant": "Niet relevant voor mij",
  "digitale-assistent": "Digitale assistent (AI)",
  belastingen: "Belastingen",
  "zakelijk-vervoer": "Zakelijk vervoer",
  personeel: "Personeel en rollen",
  "iemand-aannemen": "Iemand aannemen met afstand tot de arbeidsmarkt",
  gegevens: "Kandidaat selecteren",
  voorbeeldberekening: "Voorbeeldberekening",
  versturen: "Controleren en dossier indienen",
  overzicht: "Overzicht",
  "concept-aanvraag": "Controleren en dossier indienen",
  verstuurd: "Dossier ingediend",
  gemeente: "Loonkostensubsidie",
  wajong: "Loondispensatie",
  wia: "Doelgroepverklaring",
  besluit: "Besluit",
  "ziekte-verlof": "Ziekte en verlof",
  dataverwerking: "Gegevensdeling en dataverwerking",
  contactvoorkeuren: "Contactvoorkeuren",
  prive: "Privé",
};

/**
 * Pages that belong to another part of the portal than their URL says. The
 * breadcrumb shows them at that place, so the user sees where the task lives.
 */
const breadcrumbPaths: Record<string, string> = {
  // Step 1 of Iemand aannemen lives at the requests, but is part of Personeel.
  "/lopendezaken/aanvragen/iemand-aannemen-met-afstand-tot-de-arbeidsmarkt":
    "/personeel/iemand-aannemen",
  // The first step is the start of the task: the breadcrumb ends at the task.
  "/personeel/iemand-aannemen/voorbeeldberekening":
    "/personeel/iemand-aannemen",
};

/** Task-based menu: its top-level pages get no breadcrumb. */
const taskBasedMenuPages = new Set([
  "/wat-u-moet-doen",
  "/wat-u-kunt-doen",
  "/wat-wij-voor-u-doen",
  "/bedrijfsgegevens",
  "/berichtenbox",
  "/contactvoorkeuren",
  "/digitale-assistent",
]);

/** Task-based menu: sections that live under one of its entries. */
const taskBasedParents: Record<string, string> = {
  lopendezaken: "/wat-wij-voor-u-doen",
};

/** Label of a segment: from the list, the footer, or the segment without dashes. */
const labelOf = (segment: string) =>
  breadcrumbLabels[segment] ??
  footerPages.find(({ href }) => href === `/${segment}`)?.label ??
  segment[0].toUpperCase() + segment.slice(1).replaceAll("-", " ");

// next/link mist de classes die Utrecht's eigen Link-component zet, waardoor
// de link-styling wegvalt. Hier zetten we ze er weer bij.
const NldsNextLink = ({ className, ...props }: ComponentProps<typeof Link>) => (
  <Link
    {...props}
    className={`utrecht-link utrecht-link--html-a ${className ?? ""}`}
  />
);

const Breadcrumb = () => {
  const pathname = usePathname();
  const paths = breadcrumbPaths[pathname] ?? pathname;
  const huidigeKruimel = useHuidigeKruimel();
  const pathNames = paths.split("/").filter((path) => path);
  const taskBased = !useFlag("mox_onderwerpenMenu");

  // Geen breadcrumbs op home page
  if (pathNames.length == 0) {
    return;
  }
  if (taskBased && taskBasedMenuPages.has(paths)) {
    return;
  }
  const crumbs = pathNames.map((segment, index) => ({
    href: `/${pathNames.slice(0, index + 1).join("/")}`,
    label:
      huidigeKruimel?.pad === `/${pathNames.slice(0, index + 1).join("/")}`
        ? huidigeKruimel.label
        : labelOf(segment),
  }));
  const parent = taskBased && taskBasedParents[pathNames[0]];
  if (parent) {
    crumbs.unshift({ href: parent, label: labelOf(parent.slice(1)) });
  }

  return (
    <>
      <BreadcrumbNav aria-label="Kruimelpad">
        <BreadcrumbNavLink Link={NldsNextLink} href="/" index={0} rel="home">
          Home
        </BreadcrumbNavLink>
        {crumbs.map((crumb, index) => {
          const isCurrent = crumb.href === paths;
          return (
            <Fragment key={crumb.href}>
              {isCurrent ? (
                // The current page is not a link: plain text with
                // aria-current, instead of an <a> without href.
                <li className="utrecht-breadcrumb-nav__item">
                  <span
                    className="utrecht-breadcrumb-nav__text rhc-mox-breadcrumb-current"
                    aria-current="page"
                  >
                    {crumb.label}
                  </span>
                </li>
              ) : (
                <BreadcrumbNavLink
                  Link={NldsNextLink}
                  href={crumb.href}
                  index={index + 1}
                >
                  {crumb.label}
                </BreadcrumbNavLink>
              )}
            </Fragment>
          );
        })}
      </BreadcrumbNav>
    </>
  );
};

export default Breadcrumb;
