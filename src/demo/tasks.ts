import { getDemoVerwerkingen } from "./dataverwerking";
import type { DemoBedrijfsorganisatie } from "./personas";
import { getDemoSubsidies } from "./subsidies";
import { getDemoZaken } from "./zaken";

/**
 * Tasks for the three task-based entries (prototype, flag
 * mox_taakgerichteIngangen): what the entrepreneur must do, can do, and what
 * the government does for them. See docs/taakgerichte-ingangen.md and the
 * pattern Taakgerichte navigatie.
 */

export type DemoTaskTopic =
  | "belastingen"
  | "personeel"
  | "vervoer"
  | "bedrijfsgegevens"
  | "energie"
  | "omgeving"
  | "geld";

export const TASK_TOPICS: Record<DemoTaskTopic, string> = {
  belastingen: "Belastingen",
  personeel: "Personeel",
  vervoer: "Vervoer",
  bedrijfsgegevens: "Bedrijfsgegevens",
  energie: "Energie en milieu",
  omgeving: "Gebouw en omgeving",
  geld: "Subsidies en financiering",
};

export type DemoTask = {
  id: string;
  title: string;
  /** Why this applies to this business, in one sentence. */
  reason: string;
  organisation: string;
  topic: DemoTaskTopic;
  /** Deadline as YYYY-MM-DD. Without: no fixed date. */
  deadline?: string;
  /** Period as text, for schemes with an application period. */
  period?: string;
  /** Something is expected from the entrepreneur now. */
  actionNeeded?: string;
  /** What the government already prepared, shown as "Staat klaar". */
  prepared?: string;
  /** Other things the entrepreneur may do with this task. */
  options?: string[];
  /** The law or rule this obligation comes from. */
  legalBasis?: string;
  /** Who does it. Without: the entrepreneur. */
  handledBy?: string;
  /** Only for businesses of this kind. Without: for every business. */
  onlyFor?: "employer" | "company" | "soleTrader";
  /** How well a voluntary item fits this business, and why. */
  fit?: { level: "good" | "maybe"; reason: string };
  href: string;
  linkText: string;
};

const INTERMEDIARY = "Uw intermediair (gemachtigd)";

const COMPANIES = ["Besloten vennootschap", "Naamloze vennootschap"];
const SOLE_TRADERS = ["Eenmanszaak", "Vennootschap onder firma", "Maatschap"];

const appliesTo =
  (organisation?: DemoBedrijfsorganisatie) =>
  ({ onlyFor }: { onlyFor?: DemoTask["onlyFor"] }) => {
    if (!organisation || !onlyFor) return true;
    if (onlyFor === "employer") return !!organisation.loonheffingennummer;
    const form = organisation.rechtsvorm ?? "";
    return onlyFor === "company"
      ? COMPANIES.includes(form)
      : SOLE_TRADERS.includes(form);
  };

const assistant = (question: string) =>
  `/digitale-assistent?vraag=${encodeURIComponent(question)}`;

const mustTasks: DemoTask[] = [
  {
    id: "aangifte-loonheffingen",
    title: "Aangifte loonheffingen doen",
    reason: "U hebt personeel in dienst.",
    organisation: "Belastingdienst",
    topic: "belastingen",
    deadline: "2026-04-30",
    actionNeeded: "Herinnering ontvangen",
    options: ["Uitstel aanvragen"],
    legalBasis: "Wet op de loonbelasting 1964",
    onlyFor: "employer",
    href: "/berichtenbox/bericht-0124",
    linkText: "Bekijk de herinnering",
  },
  {
    id: "btw-aangifte-q1",
    title: "Btw-aangifte eerste kwartaal 2026 doen",
    reason: "Uw onderneming is btw-plichtig.",
    organisation: "Belastingdienst",
    topic: "belastingen",
    deadline: "2026-04-30",
    prepared:
      "De digitale assistent kan de aangifte voor u voorbereiden. U controleert en verstuurt zelf.",
    options: ["Uitstel aanvragen"],
    legalBasis: "Wet op de omzetbelasting 1968",
    handledBy: INTERMEDIARY,
    href: assistant("Hoe bereid ik mijn belastingaangifte voor?"),
    linkText: "Aangifte laten voorbereiden",
  },
  {
    id: "melding-openbare-ruimte",
    title: "Aanvullende gegevens sturen voor uw melding openbare ruimte",
    reason:
      "De gemeente heeft meer informatie nodig om uw melding af te handelen.",
    organisation: "Gemeente Lansingerland",
    topic: "omgeving",
    actionNeeded: "Extra informatie opgevraagd",
    legalBasis: "Algemene wet bestuursrecht (Awb), artikel 4:5",
    href: "/lopendezaken/melding-openbare-ruimte",
    linkText: "Naar de lopende zaak",
  },
  {
    id: "naheffingsaanslag-omzetbelasting",
    title: "Naheffingsaanslag omzetbelasting betalen (€1.284)",
    reason: "U hebt over het eerste kwartaal van 2026 te weinig btw betaald.",
    organisation: "Belastingdienst",
    topic: "belastingen",
    deadline: "2026-05-15",
    options: ["Bezwaar maken", "Uitstel van betaling aanvragen"],
    legalBasis: "Algemene wet inzake rijksbelastingen (AWR)",
    href: "/berichtenbox/bericht-0122",
    linkText: "Bekijk de aanslag",
  },
  {
    id: "productie-enquete",
    title: "Productie-enquête invullen",
    reason: "Uw bedrijf is gekozen voor dit onderzoek. Meedoen is verplicht.",
    organisation: "Centraal Bureau voor de Statistiek (CBS)",
    topic: "bedrijfsgegevens",
    deadline: "2026-05-29",
    legalBasis: "Wet op het Centraal bureau voor de statistiek",
    href: "/berichtenbox",
    linkText: "Bekijk het verzoek in uw berichtenbox",
  },
  {
    id: "aangifte-vennootschapsbelasting",
    title: "Aangifte vennootschapsbelasting 2025 doen",
    reason: "Uw onderneming betaalt vennootschapsbelasting.",
    organisation: "Belastingdienst",
    topic: "belastingen",
    deadline: "2026-06-01",
    options: ["Uitstel aanvragen"],
    legalBasis: "Wet op de vennootschapsbelasting 1969",
    handledBy: INTERMEDIARY,
    onlyFor: "company",
    href: "/berichtenbox/bericht-0121",
    linkText: "Bekijk het bericht",
  },
  {
    id: "apk-bedrijfsauto",
    title: "Bedrijfsauto laten keuren (APK)",
    reason: "Er staat een auto op naam van uw bedrijf.",
    organisation: "RDW",
    topic: "vervoer",
    deadline: "2026-06-12",
    legalBasis: "Wegenverkeerswet 1994",
    href: "/zakelijk-vervoer",
    linkText: "Naar Zakelijk vervoer",
  },
  {
    id: "informatieplicht-energiebesparing",
    title: "Energiebesparing rapporteren (informatieplicht)",
    reason:
      "Uw bedrijf gebruikt mogelijk meer dan 50.000 kWh stroom of 25.000 m³ gas per jaar.",
    organisation: "Rijksdienst voor Ondernemend Nederland (RVO)",
    topic: "energie",
    deadline: "2026-12-01",
    prepared:
      "Wij kunnen de rapportage invullen met uw verbruik uit uw Business Wallet en uw gegevens bij KVK. Alleen als u daar toestemming voor geeft.",
    legalBasis: "Besluit activiteiten leefomgeving (Bal)",
    href: assistant("Geldt de energiebesparingsinformatieplicht voor mij?"),
    linkText: "Rapportage laten invullen",
  },
  {
    id: "jaarstukken-deponeren",
    title: "Jaarstukken 2025 deponeren",
    reason:
      "Uw onderneming is een rechtspersoon die jaarstukken openbaar maakt.",
    organisation: "Kamer van Koophandel (KVK)",
    topic: "bedrijfsgegevens",
    deadline: "2026-12-31",
    legalBasis: "Burgerlijk Wetboek boek 2, artikel 394",
    handledBy: INTERMEDIARY,
    onlyFor: "company",
    href: "/bedrijfsgegevens/jaarrekeningen",
    linkText: "Naar uw jaarrekeningen",
  },
  {
    id: "inschrijving-controleren",
    title: "Uw inschrijving in het Handelsregister controleren",
    reason: "Uw gegevens moeten kloppen. Andere organisaties gebruiken ze ook.",
    organisation: "Kamer van Koophandel (KVK)",
    topic: "bedrijfsgegevens",
    legalBasis: "Handelsregisterwet 2007",
    href: "/bedrijfsgegevens",
    linkText: "Naar uw bedrijfsgegevens",
  },
  {
    id: "aangifte-inkomstenbelasting",
    title: "Aangifte inkomstenbelasting 2025 doen",
    reason:
      "U hebt een eenmanszaak, vof of maatschap. Uw winst valt onder de inkomstenbelasting.",
    organisation: "Belastingdienst",
    topic: "belastingen",
    deadline: "2026-05-01",
    options: ["Uitstel aanvragen"],
    legalBasis: "Wet inkomstenbelasting 2001",
    handledBy: INTERMEDIARY,
    onlyFor: "soleTrader",
    href: "/berichtenbox",
    linkText: "Bekijk het bericht in uw berichtenbox",
  },
];

const canTasks: DemoTask[] = [
  {
    id: "iemand-aannemen",
    title: "Iemand aannemen met afstand tot de arbeidsmarkt",
    reason:
      "U kunt loonkostensubsidie, een jobcoach en een proefplaatsing krijgen.",
    organisation: "Gemeente, UWV en Belastingdienst",
    topic: "personeel",
    prepared:
      "Wij hebben een concept-aanvraag voor u klaargezet met gegevens van UWV, gemeente, KVK en Belastingdienst.",
    fit: {
      level: "maybe",
      reason:
        "Als u iemand wilt aannemen die niet zelfstandig het minimumloon kan verdienen.",
    },
    href: "/personeel/iemand-aannemen",
    linkText: "Bekijk wat het oplevert",
  },
];

/** Sorted by deadline; tasks without a deadline come last. */
const byDeadline = (a: DemoTask, b: DemoTask) =>
  (a.deadline ?? "9999").localeCompare(b.deadline ?? "9999");

export const getDemoMustTasks = async (
  organisation?: DemoBedrijfsorganisatie,
): Promise<DemoTask[]> =>
  mustTasks.filter(appliesTo(organisation)).sort(byDeadline);

export type DemoDoneTask = {
  id: string;
  title: string;
  /** Date as YYYY-MM-DD. */
  date: string;
  handledBy: string;
  organisation: string;
  onlyFor?: DemoTask["onlyFor"];
};

const doneTasks: DemoDoneTask[] = [
  {
    id: "aangifte-loonheffingen-maart",
    title: "Aangifte loonheffingen maart 2026",
    date: "2026-04-02",
    handledBy: "U",
    organisation: "Belastingdienst",
    onlyFor: "employer",
  },
  {
    id: "btw-aangifte-q4",
    title: "Btw-aangifte vierde kwartaal 2025",
    date: "2026-01-28",
    handledBy: INTERMEDIARY,
    organisation: "Belastingdienst",
  },
  {
    id: "jaarstukken-2024",
    title: "Jaarstukken 2024 gedeponeerd",
    date: "2025-09-30",
    handledBy: INTERMEDIARY,
    organisation: "Kamer van Koophandel (KVK)",
    onlyFor: "company",
  },
  {
    id: "aangifte-inkomstenbelasting-2024",
    title: "Aangifte inkomstenbelasting 2024",
    date: "2025-04-24",
    handledBy: INTERMEDIARY,
    organisation: "Belastingdienst",
    onlyFor: "soleTrader",
  },
];

/** Obligations that are done, the most recent first. */
export const getDemoDoneTasks = async (
  organisation?: DemoBedrijfsorganisatie,
): Promise<DemoDoneTask[]> =>
  doneTasks
    .filter(appliesTo(organisation))
    .sort((a, b) => b.date.localeCompare(a.date));

/**
 * Schemes that fit this business. Highlighted subsidies fit well; the others
 * fit the sector. Good fits come first.
 */
export const getDemoCanTasks = async (
  subsidyIds: string[] = [],
  highlightedIds: string[] = [],
): Promise<DemoTask[]> => {
  const subsidies = await getDemoSubsidies(subsidyIds);
  const tasks = [
    ...canTasks,
    ...subsidies.map(
      (subsidie): DemoTask => ({
        id: `subsidie-${subsidie.id}`,
        title: subsidie.titel,
        reason: subsidie.samenvatting,
        organisation: subsidie.verstrekker,
        topic: "geld",
        period: subsidie.aanvraagperiode,
        fit: highlightedIds.includes(subsidie.id)
          ? {
              level: "good",
              reason:
                "Past bij uw branche en de grootte van uw bedrijf, volgens uw gegevens bij KVK.",
            }
          : {
              level: "maybe",
              reason:
                "Past bij uw branche. Kijk bij de regeling of uw bedrijf aan de voorwaarden voldoet.",
            },
        href: `/subsidies/${subsidie.id}`,
        linkText: "Bekijk de regeling",
      }),
    ),
  ];
  return tasks.sort(
    (a, b) => Number(b.fit?.level === "good") - Number(a.fit?.level === "good"),
  );
};

export type DemoWeDoItem = {
  id: string;
  title: string;
  text: string;
  organisation: string;
  href: string;
  linkText: string;
};

const alreadyDone: DemoWeDoItem[] = [
  {
    id: "contactgegevens-doorgeven",
    title: "Uw contactgegevens doorgeven",
    text: "Wijzigt u uw e-mailadres of telefoonnummer? Dan geven wij dat door aan alle aangesloten organisaties. U hoeft het maar één keer te doen.",
    organisation: "Alle aangesloten organisaties",
    href: "/contactvoorkeuren",
    linkText: "Naar Contactvoorkeuren",
  },
  {
    id: "no-riskpolis",
    title: "No-riskpolis bij iemand met afstand tot de arbeidsmarkt",
    text: "Wordt uw werknemer ziek? Dan betaalt UWV de ziektewet-uitkering. U hoeft de no-riskpolis niet aan te vragen.",
    organisation: "UWV",
    href: "/lopendezaken/iemand-aannemen",
    linkText: "Naar uw lopende zaken over personeel",
  },
  {
    id: "loonkostenvoordeel",
    title: "Loonkostenvoordeel berekenen",
    text: "De Belastingdienst berekent het loonkostenvoordeel uit uw loonaangifte. U krijgt eerst een overzicht om te controleren.",
    organisation: "Belastingdienst",
    href: "/lopendezaken/iemand-aannemen",
    linkText: "Naar uw lopende zaken over personeel",
  },
];

const keepingTrack: DemoWeDoItem[] = [
  {
    id: "subsidies-signaleren",
    title: "Subsidies die passen bij uw bedrijf",
    text: "Wij kijken welke subsidies en financiering passen bij uw bedrijfsgegevens bij KVK.",
    organisation: "RVO, gemeenten en andere verstrekkers",
    href: "/subsidies",
    linkText: "Naar Subsidies en financiering",
  },
  {
    id: "regels-signaleren",
    title: "Nieuwe regels die voor uw bedrijf gelden",
    text: "Wij laten zien welke wetten en regels veranderen voor uw branche.",
    organisation: "Rijksoverheid",
    href: "/wetten",
    linkText: "Naar Wetten en regelgeving",
  },
  {
    id: "buurt-signaleren",
    title: "Besluiten over de buurt van uw bedrijf",
    text: "Wij laten zien wat uw gemeente besluit over de omgeving van uw vestigingsadres. Bijvoorbeeld wegafsluitingen en vergunningen.",
    organisation: "Uw gemeente",
    href: "/buurtberichten",
    linkText: "Naar Berichten over uw buurt",
  },
];

const dataUse: DemoWeDoItem[] = [
  {
    id: "dataverwerking",
    title: "Welke organisatie uw gegevens gebruikte",
    text: "Wij houden bij welke organisatie welke gegevens van uw bedrijf heeft opgevraagd, en waarom.",
    organisation: "Alle aangesloten organisaties",
    href: "/dataverwerking",
    linkText: "Naar Gegevensdeling en dataverwerking",
  },
];

export const getDemoWeDoItems = async () => ({
  alreadyDone,
  keepingTrack,
  dataUse,
});

export type DemoGovernmentActivity = {
  id: string;
  /** Date as YYYY-MM-DD or ISO date-time. */
  date: string;
  text: string;
  href: string;
};

/** The latest data use from the activity log, as "since your last visit". */
export const getDemoRecentActivity = async (
  organisation?: DemoBedrijfsorganisatie,
): Promise<DemoGovernmentActivity[]> =>
  (await getDemoVerwerkingen(organisation)).slice(0, 3).map((verwerking) => ({
    id: verwerking.id,
    date: verwerking.tijdstip,
    text: `${verwerking.organisatie} heeft uw ${verwerking.gegevens
      .map((gegeven) => gegeven.soort.toLowerCase())
      .join(" en ")} gebruikt.`,
    href: "/dataverwerking",
  }));

/** Open cases in which the government is the one acting. */
export const getDemoWorkInProgress = async (): Promise<
  DemoGovernmentActivity[]
> =>
  (await getDemoZaken("lopend"))
    .filter((zaak) => !zaak.actieNodig)
    .map((zaak) => ({
      id: zaak.id,
      date: zaak.datum,
      text: `${zaak.organisatie}: ${zaak.titel}. ${zaak.status ?? ""}`.trim(),
      href: `/lopendezaken/${zaak.id}`,
    }));
