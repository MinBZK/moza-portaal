import type { DemoVraag } from "./binnenkort";
import type { DemoBedrijfsorganisatie } from "./personas";
import logboek from "./proef-activiteitenlog.json";

export type DemoVerwerking = {
  id: string;
  organisatie: string;
  /** Tijdstip als ISO-datum. */
  tijdstip: string;
  gegevens: { soort: string; waarde: string }[];
  /** Waarvoor de organisatie de gegevens gebruikte. */
  doel?: string;
  /** De wet waarop de verwerking steunt. */
  grondslag?: string;
};

/**
 * Doel en wet per organisatie in het logboek. Voorbeelden voor het
 * prototype; de echte grondslag komt van de organisatie zelf.
 */
const DOELEN: Record<string, { doel: string; grondslag: string }> = {
  KVK: {
    doel: "U een bericht sturen over uw inschrijving",
    grondslag: "Handelsregisterwet 2007",
  },
  Belastingdienst: {
    doel: "Contact met u opnemen over uw aangifte",
    grondslag: "Algemene wet inzake rijksbelastingen",
  },
  Politie: {
    doel: "U bereiken over een melding bij uw bedrijfsadres",
    grondslag: "Politiewet 2012",
  },
  UWV: {
    doel: "Contact met u opnemen over uw werknemers",
    grondslag: "Wet structuur uitvoeringsorganisatie werk en inkomen",
  },
  "Gemeente Amsterdam": {
    doel: "U informeren over een vergunning of melding",
    grondslag: "Gemeentewet",
  },
  "Gemeente Den Haag": {
    doel: "U informeren over een vergunning of melding",
    grondslag: "Gemeentewet",
  },
  RVO: {
    doel: "Contact met u opnemen over uw subsidie",
    grondslag: "Kaderwet EZK- en LNV-subsidies",
  },
  Kadaster: {
    doel: "U informeren over uw registratie in het Kadaster",
    grondslag: "Kadasterwet",
  },
};

const SOORTEN: Record<string, string> = {
  telephone: "Telefoonnummer",
  email: "E-mailadres",
  postalAddress: "Postadres",
};

const slug = (tekst: string) =>
  tekst
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "")
    .slice(0, 30);

/**
 * De contactgegevens in het logboek, voor het bedrijf van de persona. moza-poc
 * gebruikt voor iedereen dezelfde. Persona's hebben geen e-mailadres of
 * telefoonnummer: het e-mailadres volgt uit de website of de handelsnaam.
 */
const waardeVoor = (
  soort: string,
  origineel: string,
  organisatie?: DemoBedrijfsorganisatie,
) => {
  if (!organisatie) return origineel;
  if (soort === "postalAddress") return organisatie.postadres ?? origineel;
  if (soort === "email") {
    const website = organisatie.website;
    const domein = website
      ? new URL(website).hostname.replace(/^www\./, "")
      : `${slug(organisatie.handelsnaam)}.nl`;
    return `info@${domein}`;
  }
  return origineel;
};

const vragen: DemoVraag[] = [
  {
    vraag: "Welke gegevensverwerkingen zie ik hier?",
    antwoord:
      "Uitwisselingen van uw bedrijfsgegevens tussen overheidsorganisaties. Per regel ziet u wie de gegevens opvroeg, wanneer en welke gegevens het waren.",
  },
  {
    vraag: "Kan ik een verwerking tegenhouden?",
    antwoord:
      "Niet altijd. Veel organisaties mogen uw gegevens opvragen omdat de wet dat toestaat. Gebruikt een organisatie uw contactgegevens omdat u daarvoor koos? Dan kunt u dat uitzetten bij Contactvoorkeuren.",
  },
  {
    vraag: "Ik zie een verwerking die ik niet herken. Wat nu?",
    antwoord:
      "Neem contact op met de organisatie die in de regel staat. Komt u er niet uit, dan kunt u een melding doen bij de Autoriteit Persoonsgegevens.",
  },
];

/**
 * Het activiteitenlogboek uit moza-poc (_data/activiteitenLogData.json),
 * nieuwste eerst.
 */
export const getDemoVerwerkingen = async (
  organisatie?: DemoBedrijfsorganisatie,
): Promise<DemoVerwerking[]> =>
  logboek
    .map((regel) => ({
      id: regel.id,
      organisatie: regel.source,
      tijdstip: regel.datetime,
      ...DOELEN[regel.source],
      gegevens: regel.data.map(({ request, response }) => ({
        soort: SOORTEN[request] ?? request,
        waarde: waardeVoor(request, response, organisatie),
      })),
    }))
    .sort((a, b) => b.tijdstip.localeCompare(a.tijdstip));

export const getDemoVerwerkingVragen = async (): Promise<DemoVraag[]> => vragen;
