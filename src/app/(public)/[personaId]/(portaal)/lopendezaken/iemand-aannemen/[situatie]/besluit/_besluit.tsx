"use client";

import LoadingStatus from "@/components/LoadingStatus";
import { PersonaLink } from "@/app/(public)/_personaLink";
import { useMemo, useState, type FormEvent } from "react";
import InfoToggletip from "@/components/InfoToggletip";
import {
  ActionGroup,
  Alert,
  Button,
  DataSummary,
  DataSummaryItem,
  FormFieldTextarea,
  Heading,
  Paragraph,
} from "@/components/rhc";
import type { DemoAannemen, DemoAannemenSituatie } from "@/demo";
import basis from "../../../../personeel/iemand-aannemen/_basisfeiten.json";
import {
  antwoordenVoorZaak,
  besluitGeldt,
  faseIndex,
  ingangLoondispensatie,
  waardenVoor,
} from "../../../../personeel/iemand-aannemen/_route";
import {
  invoerVoor,
  type Feiten,
} from "../../../../personeel/iemand-aannemen/_uitkomsten";
import {
  STANDAARD_ANTWOORDEN,
  uurloonTekst,
  useAannemen,
  zaakVan,
} from "../../../../personeel/iemand-aannemen/_useAannemen";
import { useUitkomsten } from "../../../../personeel/iemand-aannemen/_useUitkomsten";
import Waarom from "../../../../personeel/iemand-aannemen/_waarom";
import { INGEDIEND_OP } from "../../../../personeel/iemand-aannemen/_zaakStart";
import { datumNL } from "../../../../personeel/iemand-aannemen/_werkgever";

/** Waar het besluit over gaat: de engine-uitkomst van de regeling en de fase met de vaststelling. */
const REGELING = {
  gemeente: {
    naam: "Loonkostensubsidie",
    wet: "participatiewet",
    output: "heeft_recht_op_lks",
    vaststelling: "loonwaarde",
    vraagVoorbeeld:
      "Bijvoorbeeld: telt de vergoeding voor werkgeverslasten niet mee in het bedrag?",
  },
  wajong: {
    naam: "Loondispensatie",
    wet: "wet_arbeidsongeschiktheidsvoorziening_jonggehandicapten",
    output: "heeft_recht_op_loondispensatie",
    vaststelling: "percentage",
    vraagVoorbeeld: "Bijvoorbeeld: hoe is het percentage vastgesteld?",
  },
} as const;

const Besluit = ({
  situatie,
  demo,
  kvk,
}: {
  situatie: Exclude<DemoAannemenSituatie, "wia">;
  demo: DemoAannemen;
  kvk: string;
}) => {
  const { staat, werkZaakBij } = useAannemen();
  // Het besluit rekent met de antwoorden van het indienen, niet met die van nu.
  const antwoorden = staat
    ? antwoordenVoorZaak(staat.zaken[situatie], staat.antwoorden)
    : STANDAARD_ANTWOORDEN;
  const { uitkomsten, bekend, fout, keuzes, minimumloon } =
    useUitkomsten(antwoorden);
  const invoer = useMemo(
    () =>
      keuzes &&
      invoerVoor(keuzes, basis as Feiten).find(
        (i) =>
          i.wet === REGELING[situatie].wet &&
          i.output === REGELING[situatie].output,
      ),
    [keuzes, situatie],
  );
  const [melding, setMelding] = useState("");
  const [tekst, setTekst] = useState("");
  const { zaak, kandidaat, besluit, fasen, dienstverband } = demo;
  const kop = (
    <>
      <Heading level={1}>
        Besluit: {REGELING[situatie].naam.toLowerCase()} voor{" "}
        {kandidaat.voornaam} {kandidaat.achternaam}
      </Heading>
    </>
  );
  // Ook voordat de opgeslagen staat er is, heeft de pagina een kop.
  if (!staat || !besluit) return kop;

  const regeling = REGELING[situatie];
  const zaakStand = zaakVan(staat, situatie);
  const w = waardenVoor(antwoorden, uitkomsten);
  const vastgesteldOp = fasen.find((f) => f.id === regeling.vaststelling);
  const heeftRegel = besluitGeldt(situatie, uitkomsten);

  if (
    !zaakStand.ingediend ||
    faseIndex(zaakStand.fase, fasen) < faseIndex("besluit", fasen)
  )
    return (
      <>
        {kop}
        <Alert type="info">
          <Paragraph>
            Er is nog geen besluit op deze aanvraag.{" "}
            <PersonaLink
              href={zaak.url}
              className="utrecht-link utrecht-link--html-a"
            >
              Bekijk het dossier in Lopende zaken
            </PersonaLink>
            .
          </Paragraph>
        </Alert>
      </>
    );

  const verstuurVraag = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const vraag = (tekst || zaakStand.vraag || "").trim();
    if (!vraag) {
      setMelding("Typ eerst uw vraag.");
      return;
    }
    werkZaakBij(situatie, { vraag });
    setMelding(
      "U heeft uw vraag verstuurd. U ziet uw vraag nu in het dossier.",
    );
  };

  const ingangLd = datumNL(
    ingangLoondispensatie(zaakStand.verstuurdOp ?? INGEDIEND_OP),
  );
  const dienstverbandTekst = `een dienstverband van ${w.uren} uur per week (uurloon: ${uurloonTekst(antwoorden, minimumloon ?? 0)})`;

  return (
    <div className="rhc-mox-card rhc-mox-row-gap">
      <PersonaLink
        href={zaak.url}
        className="utrecht-link utrecht-link--html-a"
      >
        Terug naar het dossier
      </PersonaLink>
      {kop}

      <DataSummary appearance="column">
        <DataSummaryItem
          itemKey="Genomen door"
          itemValue={besluit.organisatie}
        />
        <DataSummaryItem itemKey="Datum" itemValue={datumNL(besluit.datum)} />
        <DataSummaryItem itemKey="Zaaknummer" itemValue={zaak.nummer} />
        <DataSummaryItem itemKey="Wet en artikel" itemValue={zaak.regel} />
        <DataSummaryItem
          itemKey={situatie === "gemeente" ? "Loonwaarde" : "Percentage"}
          itemValue={`${w.loonwaarde} van het wettelijk minimumloon${vastgesteldOp ? `, vastgesteld op ${datumNL(vastgesteldOp.datum)}` : ""}`}
        />
      </DataSummary>

      {!bekend ? (
        fout ? (
          <Paragraph role="status">
            Wij kunnen de bedragen nu niet berekenen. Laad de pagina opnieuw.
          </Paragraph>
        ) : (
          <LoadingStatus>Wij berekenen de bedragen…</LoadingStatus>
        )
      ) : !heeftRegel ? (
        // Ook de afwijzing van een aanvraag is een besluit (Awb 1:3 lid 2).
        <section className="rhc-mox-stack" aria-labelledby="besluit-tekst">
          <Heading level={2} id="besluit-tekst">
            Besluit
          </Heading>
          <Paragraph>
            {situatie === "gemeente" ? "Het college" : "UWV"} wijst de aanvraag
            voor {regeling.naam.toLowerCase()} voor {kandidaat.voornaam}{" "}
            {kandidaat.achternaam} af. Bij de antwoorden in de aanvraag is er
            geen recht op {regeling.naam.toLowerCase()}.
          </Paragraph>
        </section>
      ) : (
        <section className="rhc-mox-stack" aria-labelledby="besluit-tekst">
          <Heading level={2} id="besluit-tekst">
            Besluit
          </Heading>
          {situatie === "gemeente" ? (
            <Paragraph>
              Het college kent u loonkostensubsidie toe voor{" "}
              {kandidaat.voornaam} {kandidaat.achternaam}:{" "}
              <strong>{w.lksPerMaand} per maand</strong>, vanaf{" "}
              {datumNL(dienstverband.aanvang)}, bij {dienstverbandTekst}. Het
              college stelt de hoogte elk jaar per 1 januari opnieuw vast. Dat
              volgt de ontwikkeling van het minimumloon. Het college kan de
              loonwaarde ook later opnieuw vaststellen. Verandert de loonwaarde,
              dan past het college de subsidie aan.
            </Paragraph>
          ) : (
            <>
              <Paragraph>
                UWV verleent loondispensatie voor {kandidaat.voornaam}{" "}
                {kandidaat.achternaam}, bij {dienstverbandTekst}. U mag dan
                minder betalen dan het minimumloon. Het percentage is{" "}
                <strong>{w.loonwaarde}</strong> van het wettelijk minimumloon.{" "}
                {kandidaat.voornaam} heeft recht op ten minste{" "}
                <strong>{w.aanspraakPerUur} per uur</strong>.
              </Paragraph>
              <div className="rhc-mox-small-text">
                {/* Besluit loondispensatie Wajong 4: eerste dag van de maand van de aanvraag. */}
                De loondispensatie geldt vanaf {ingangLd}. Dat is de eerste dag
                van de maand van de aanvraag. Ze geldt voor de periode die naar
                verwachting nodig is, hoogstens 5 jaar. Verlenging is mogelijk.{" "}
                <InfoToggletip label="Toelichting bij de termijn van het besluit">
                  UWV beslist binnen een redelijke termijn. Die termijn is
                  hoogstens 14 weken (Wajong, artikel 6:1). Lukt dat niet, dan
                  laat UWV weten wanneer het besluit komt. De datum van dit
                  besluit is voor deze proef aangenomen.
                </InfoToggletip>
              </div>
            </>
          )}
        </section>
      )}

      <section className="rhc-mox-stack" aria-labelledby="besluit-berekening">
        <Heading level={2} id="besluit-berekening">
          Berekening
        </Heading>
        <Paragraph>
          Dezelfde berekening als u vooraf zag, nu met{" "}
          {situatie === "gemeente"
            ? "de vastgestelde loonwaarde"
            : "het vastgestelde percentage"}
          .
        </Paragraph>
        <Waarom
          invoer={invoer}
          antwoorden={antwoorden}
          regeling={regeling.naam}
          kvk={kvk}
          labels={demo.labels}
          headingLevel={3}
        />
      </section>

      <section className="rhc-mox-stack" aria-labelledby="besluit-bezwaar">
        {/* Bezwaar kan tegen elk besluit, ook tegen een afwijzing. */}
        <Heading level={2} id="besluit-bezwaar">
          Bezwaar maken of een vraag stellen
        </Heading>
        <Paragraph>
          Dan kunt u bezwaar maken bij {besluit.organisatie}. Doe dat binnen{" "}
          {besluit.bezwaar} na {datumNL(besluit.datum)} (Algemene wet
          bestuursrecht, artikel 6:7). Heeft u eerst een vraag? Stel die
          hieronder. Uw vraag komt dan in dit dossier.
        </Paragraph>
        <form
          onSubmit={verstuurVraag}
          className="rhc-mox-stack rhc-mox-stack--2xl"
        >
          <FormFieldTextarea
            id="da-vraag"
            label="Klopt dit niet? Stel uw vraag"
            rows={3}
            placeholder={regeling.vraagVoorbeeld}
            defaultValue={zaakStand.vraag ?? ""}
            onChange={(event) => setTekst(event.target.value)}
          />
          <ActionGroup>
            <Button type="submit" appearance="primary-action-button">
              Vraag versturen
            </Button>
          </ActionGroup>
          <Paragraph role="status">
            {melding ||
              (zaakStand.vraag
                ? "U heeft uw vraag verstuurd. U ziet uw vraag nu in het dossier."
                : "")}
          </Paragraph>
        </form>
      </section>
    </div>
  );
};

export default Besluit;
