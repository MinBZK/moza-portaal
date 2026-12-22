import type { Metadata } from "next";
import { PersonaLink } from "@/app/(public)/_personaLink";
import {
  ActionGroup,
  DataSummary,
  DataSummaryItem,
  Heading,
  Paragraph,
} from "@/components/rhc";
import { getDemoIemandAannemenSituaties } from "@/demo";
import {
  getActieveOrganisatie,
  getActievePersona,
} from "@/app/(public)/_persona";
import { ExternalLink } from "@/app/(public)/(footer)/_article";
import PersoneelZaak from "./iemand-aannemen/_personeelZaak";
import { TAAK_TITEL } from "./iemand-aannemen/_stappen";

export const metadata: Metadata = { title: "Personeel en rollen" };

const ONDERNEMERSPLEIN_AANNEMEN =
  "https://ondernemersplein.overheid.nl/personeel/aannemen/stappenplan-personeel-aannemen/";
const BELASTINGDIENST_LOON =
  "https://www.belastingdienst.nl/wps/wcm/connect/nl/personeel-en-loon/personeel-en-loon";

const aantalTekst = (voltijd = 0, deeltijd = 0) =>
  voltijd + deeltijd === 0
    ? "Geen personeel"
    : `${voltijd + deeltijd}, waarvan ${voltijd} voltijd en ${deeltijd} deeltijd`;

/**
 * Personeel en rollen: het personeel van de onderneming, wat de ondernemer
 * daarvoor kan regelen (met de ingang naar Iemand aannemen).
 */
const PersoneelPage = async () => {
  const persona = await getActievePersona();
  const [situaties, organisatie] = await Promise.all([
    getDemoIemandAannemenSituaties(),
    getActieveOrganisatie(persona),
  ]);

  return (
    <>
      <Heading level={1}>Personeel en rollen</Heading>

      <PersoneelZaak
        zaken={{
          gemeente: situaties.gemeente.zaak,
          wajong: situaties.wajong.zaak,
          wia: situaties.wia.zaak,
        }}
      />

      <Heading level={2}>Wat u kunt regelen</Heading>
      <div className="rhc-grid">
        <section
          className="rhc-mox-card rhc-grid__cell rhc-grid__cell-t-6"
          aria-labelledby="iemand-aannemen"
        >
          <Heading level={3} id="iemand-aannemen">
            {TAAK_TITEL}
          </Heading>
          <Paragraph>
            Neemt u iemand aan die niet zelfstandig het minimumloon kan
            verdienen? Dan kunt u gebruikmaken van regelingen. Bekijk eerst wat
            ze opleveren, of vraag ze direct aan.
          </Paragraph>
          <ActionGroup>
            <PersonaLink
              href="/personeel/iemand-aannemen"
              className="utrecht-button-link utrecht-button-link--html-a utrecht-button-link--primary-action"
            >
              Maak een voorbeeldberekening
            </PersonaLink>
            <PersonaLink
              href="/personeel/iemand-aannemen?naar=aanvragen"
              className="utrecht-button-link utrecht-button-link--html-a utrecht-button-link--secondary-action"
            >
              Regelingen aanvragen
            </PersonaLink>
          </ActionGroup>
        </section>
        <section
          className="rhc-mox-card rhc-grid__cell rhc-grid__cell-t-6"
          aria-labelledby="ziekte-verlof"
        >
          <Heading level={3} id="ziekte-verlof">
            Ziekte en verlof
          </Heading>
          <Paragraph>
            Binnenkort ziet u hier de ziekmeldingen bij UWV en welk verlof uw
            personeel kan opnemen.
          </Paragraph>
          <ActionGroup>
            <PersonaLink
              href="/verzuim-en-verlof"
              className="utrecht-button-link utrecht-button-link--html-a utrecht-button-link--secondary-action"
            >
              Naar Ziekte en verlof
            </PersonaLink>
          </ActionGroup>
        </section>
        <section
          className="rhc-mox-card rhc-grid__cell rhc-grid__cell-t-6"
          aria-labelledby="loon"
        >
          <Heading level={3} id="loon">
            Loon en loonaangifte
          </Heading>
          <Paragraph>
            Elke maand of elke 4 weken doet u loonaangifte bij de
            Belastingdienst. Daar leest u ook wat u moet regelen voor het loon.
          </Paragraph>
          <Paragraph>
            <ExternalLink href={BELASTINGDIENST_LOON}>
              Personeel en loon bij de Belastingdienst
            </ExternalLink>
          </Paragraph>
        </section>
        <section
          className="rhc-mox-card rhc-grid__cell rhc-grid__cell-t-6"
          aria-labelledby="aannemen-algemeen"
        >
          <Heading level={3} id="aannemen-algemeen">
            Personeel aannemen
          </Heading>
          <Paragraph>
            Neemt u voor het eerst iemand aan? Lees welke stappen u moet zetten,
            van contract tot loonheffingennummer.
          </Paragraph>
          <Paragraph>
            <ExternalLink href={ONDERNEMERSPLEIN_AANNEMEN}>
              Stappenplan personeel aannemen op Ondernemersplein
            </ExternalLink>
          </Paragraph>
        </section>
      </div>

      <section className="rhc-mox-card" aria-labelledby="uw-personeel">
        <Heading level={2} id="uw-personeel">
          Uw personeel
        </Heading>
        <DataSummary appearance="column" className="rhc-data-summary--columns">
          <DataSummaryItem
            itemKey="Werkzame personen"
            itemValue={aantalTekst(
              organisatie?.werkzamePersonenFulltime,
              organisatie?.werkzamePersonenParttime,
            )}
          />
          <DataSummaryItem
            itemKey="Loonheffingennummer"
            itemValue={organisatie?.loonheffingennummer || "Nog niet bekend"}
          />
        </DataSummary>
        <Paragraph className="rhc-mox-small-text">
          Het aantal werkzame personen komt uit het Handelsregister van de Kamer
          van Koophandel (KVK). Het loonheffingennummer komt van de
          Belastingdienst.
        </Paragraph>
      </section>
    </>
  );
};

export default PersoneelPage;
