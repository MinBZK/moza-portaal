import { parse } from "date-fns";
import { nl } from "date-fns/locale";
import { getDemoBerichten } from "./berichten";
import { getDemoVerwerkingen } from "./dataverwerking";
import type { DemoBedrijfsorganisatie } from "./personas";
import { getDemoZaken } from "./zaken";

/** Kind of event in the journal, for the filter. */
export type DemoJournaalSoort = "zaak" | "bericht" | "gegevens";

/**
 * One event in the journal (Platformland: "Journals explain the past"): what
 * happened, which organisation did it, why, and where to read more.
 */
export type DemoJournaalItem = {
  id: string;
  soort: DemoJournaalSoort;
  /** ISO date or date-time. */
  tijdstip: string;
  /** With time: a date-time; without: only a date is known. */
  metTijd: boolean;
  organisatie: string;
  titel: string;
  /** A decision: the last step of a handled case. */
  besluit?: boolean;
  tekst?: string[];
  gegevens?: { soort: string; waarde: string }[];
  doel?: string;
  grondslag?: string;
  link?: { href: string; text: string };
};

/** "14 mei 2026" to "2026-05-14"; undefined for "verwacht voor …" and the like. */
const isoVanTekst = (tekst: string) => {
  const datum = parse(tekst, "d MMMM yyyy", new Date(), { locale: nl });
  return Number.isNaN(datum.getTime())
    ? undefined
    : `${datum.getFullYear()}-${String(datum.getMonth() + 1).padStart(2, "0")}-${String(datum.getDate()).padStart(2, "0")}`;
};

const lijst = (woorden: string[]) =>
  woorden.length < 2
    ? woorden.join("")
    : `${woorden.slice(0, -1).join(", ")} en ${woorden.at(-1)}`;

/**
 * The journal of a company: steps and decisions in its cases, messages it
 * received and the use of its data, newest first.
 */
export const getDemoJournaal = async (
  personaId?: string,
  organisatie?: DemoBedrijfsorganisatie,
): Promise<DemoJournaalItem[]> => {
  const [verwerkingen, berichten, lopend, afgehandeld] = await Promise.all([
    getDemoVerwerkingen(organisatie),
    getDemoBerichten(personaId),
    getDemoZaken("lopend"),
    getDemoZaken("afgehandeld"),
  ]);

  const gegevens: DemoJournaalItem[] = verwerkingen.map((verwerking) => ({
    id: `gegevens-${verwerking.id}`,
    soort: "gegevens",
    tijdstip: verwerking.tijdstip,
    metTijd: true,
    organisatie: verwerking.organisatie,
    titel: `${verwerking.organisatie} heeft uw ${lijst(
      verwerking.gegevens.map(({ soort }) => soort.toLowerCase()),
    )} gebruikt`,
    gegevens: verwerking.gegevens,
    doel: verwerking.doel,
    grondslag: verwerking.grondslag,
  }));

  const ontvangen: DemoJournaalItem[] = berichten.map((bericht) => ({
    id: `bericht-${bericht.id}`,
    soort: "bericht",
    tijdstip: bericht.datum,
    metTijd: false,
    organisatie: bericht.afzender,
    titel: `${bericht.afzender} heeft u een bericht gestuurd: ${bericht.onderwerp}`,
    link: { href: `/berichtenbox/${bericht.id}`, text: "Bericht lezen" },
  }));

  const stappen: DemoJournaalItem[] = [...lopend, ...afgehandeld].flatMap(
    (zaak) =>
      zaak.stappen.flatMap((stap, index) => {
        const tijdstip =
          ["voltooid", "huidig", "afgerond"].includes(stap.soort) &&
          stap.datum &&
          isoVanTekst(stap.datum);
        if (!tijdstip) return [];
        return [
          {
            id: `zaak-${zaak.id}-${index}`,
            soort: "zaak" as const,
            tijdstip,
            metTijd: false,
            organisatie: zaak.organisatie,
            titel: `${zaak.titel}: ${stap.titel.charAt(0).toLowerCase()}${stap.titel.slice(1)}`,
            besluit: stap.soort === "afgerond",
            tekst: stap.tekst,
            link: { href: `/lopendezaken/${zaak.id}`, text: "Zaak bekijken" },
          },
        ];
      }),
  );

  return [...gegevens, ...ontvangen, ...stappen].sort((a, b) =>
    b.tijdstip.localeCompare(a.tijdstip),
  );
};
