"use client";

import { useEffect, useState } from "react";
import { PersonaLink } from "@/app/(public)/_personaLink";
import {
  Alert,
  DataSummary,
  DataSummaryItem,
  Heading,
  Paragraph,
  UnorderedList,
  UnorderedListItem,
} from "@/components/rhc";
import LoadingStatus from "@/components/LoadingStatus";
import { KetenFout, type KetenInhoud } from "@/network/keten/client";
import type { BerichtenboxVariant } from "@/app/(public)/_flags/_featureFlags";
import { HuidigeKruimel } from "@/layouts/breadcrumb/huidigeKruimel";
import BerichtDetail from "./_berichtDetail";
import { formatDatum } from "./_formatDatum";
import { MeldingenRegio, SessieVerlopen } from "./_ketenMeldingen";
import PdfVoorbeeld from "./_pdfVoorbeeld";
import {
  haalKetenInhoud,
  ketenFoutTekst,
  useKeten,
  verplaatsKetenBericht,
  verwijderKetenBerichtVoorgoed,
  zetKetenMap,
} from "./_useKeten";

/**
 * Eén bericht uit het stelsel. De lijst geeft afzender, onderwerp en datum;
 * de inhoud en bijlagen komen pas bij openen, bij de organisatie zelf.
 */
const StelselBericht = ({
  ontvanger,
  berichtId,
  variant = "a",
}: {
  ontvanger: string;
  /** De sleutel uit de URL: organisatie en nummer samen. */
  berichtId: string;
  /** Berichtenbox A/B/C-test; B toont de eerste pdf-bijlage in de pagina. */
  variant?: BerichtenboxVariant;
}) => {
  const { fase, berichten, fout, verlopen, herstelt } = useKeten(ontvanger);
  const bericht = berichten.find((b) => b.id === berichtId);
  const [inhoud, setInhoud] = useState<KetenInhoud | null>(null);
  const [inhoudFout, setInhoudFout] = useState<string | null>(null);

  const klaar = fase === "klaar";
  const gevonden = klaar && !!bericht;
  useEffect(() => {
    if (!gevonden) return;
    const huidig = berichten.find((b) => b.id === berichtId);
    if (!huidig) return;
    let actueel = true;
    haalKetenInhoud(huidig)
      .then((resultaat) => {
        if (!actueel) return;
        // Een eerdere fout mag een gelukte lezing niet verbergen.
        setInhoudFout(null);
        setInhoud(resultaat);
      })
      .catch((fout: unknown) => {
        if (!actueel) return;
        const reden = fout instanceof KetenFout ? fout.reden : null;
        console.error("[Berichtenbox] bericht", reden, fout);
        setInhoudFout(
          reden === "weg"
            ? ketenFoutTekst.weg
            : reden === "tijdelijk"
              ? "Wij kunnen dit bericht nu niet ophalen. Ververs de pagina over een minuut om het opnieuw te proberen."
              : reden === "teVeelSessies" || reden === "sessieVerlopen"
                ? ketenFoutTekst[reden]
                : "Wij kunnen dit bericht nu niet ophalen. Ververs de pagina om het opnieuw te proberen.",
        );
      });
    return () => {
      actueel = false;
    };
    // Alleen opnieuw bij een ander bericht, niet bij elke wijziging in de lijst.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [gevonden, berichtId]);

  if (fout)
    return (
      <>
        <Heading level={1}>{bericht?.onderwerp ?? "Bericht"}</Heading>
        <Alert type="error">{ketenFoutTekst[fout]}</Alert>
      </>
    );
  // Tijdens een herstel blijft het bericht staan, zodat de focus niet kwijtraakt.
  if (!klaar && !bericht)
    return <LoadingStatus>Wij halen uw bericht op…</LoadingStatus>;
  if (!bericht) {
    return (
      <>
        <Heading level={1}>Bericht niet gevonden</Heading>
        <Paragraph>Dit bericht staat niet in uw berichtenbox.</Paragraph>
        <Paragraph>
          <PersonaLink
            href="/berichtenbox"
            className="utrecht-link utrecht-link--html-a"
          >
            Terug naar Berichtenbox
          </PersonaLink>
        </Paragraph>
      </>
    );
  }

  // Variant B: de eerste pdf-bijlage in de pagina, zoals bij demo-berichten.
  const pdfBijlage =
    variant === "b"
      ? inhoud?.bijlagen.find((bijlage) =>
          bijlage.naam.toLowerCase().endsWith(".pdf"),
        )
      : undefined;

  return (
    <>
      <HuidigeKruimel
        pad={`/berichtenbox/${encodeURIComponent(bericht.id)}`}
        label={bericht.onderwerp}
      />
      <BerichtDetail
        berichten={berichten}
        berichtId={bericht.id}
        stelsel={{
          plek: bericht.plek,
          verplaats: (plek) => verplaatsKetenBericht(bericht.id, plek),
          verwijderVoorgoed: () => verwijderKetenBerichtVoorgoed(bericht.id),
          zetMap: (map) => zetKetenMap(bericht.id, map),
        }}
      >
        <Heading level={1}>{bericht.onderwerp}</Heading>
        <MeldingenRegio>
          {verlopen && <SessieVerlopen herstelt={herstelt} opBericht />}
        </MeldingenRegio>

        <DataSummary appearance="column">
          <DataSummaryItem itemKey="Afzender" itemValue={bericht.afzender} />
          <DataSummaryItem
            itemKey="Ontvangen"
            itemValue={formatDatum(bericht.datum)}
          />
        </DataSummary>

        {inhoudFout ? (
          <Alert type="error">{inhoudFout}</Alert>
        ) : !inhoud ? (
          <LoadingStatus>Wij halen de inhoud op…</LoadingStatus>
        ) : (
          <>
            {inhoud.inhoud
              .split(/\n\s*\n/)
              .filter((alinea) => alinea.trim())
              .map((alinea, index) => (
                <Paragraph key={index}>{alinea.trim()}</Paragraph>
              ))}

            {pdfBijlage?.adres && <PdfVoorbeeld pdf={pdfBijlage.adres} />}

            {inhoud.bijlagen.length > 0 && (
              <section className="rhc-mox-stack" aria-labelledby="bijlagen">
                <Heading level={2} id="bijlagen">
                  {inhoud.bijlagen.length === 1 ? "Bijlage" : "Bijlagen"}
                </Heading>
                <UnorderedList>
                  {inhoud.bijlagen.map((bijlage) => (
                    <UnorderedListItem key={bijlage.bijlageId}>
                      {bijlage.adres ? (
                        <a
                          href={bijlage.adres}
                          target="_blank"
                          rel="noopener"
                          className="utrecht-link utrecht-link--html-a"
                        >
                          {bijlage.naam}
                          <span className="rhc-visually-hidden">
                            {" "}
                            (opent in een nieuw tabblad)
                          </span>
                        </a>
                      ) : (
                        // Het stelsel gaf geen adres dat wij kunnen volgen.
                        <>
                          {bijlage.naam} (deze bijlage is hier niet te openen)
                        </>
                      )}
                    </UnorderedListItem>
                  ))}
                </UnorderedList>
                {inhoud.bijlagen.some((bijlage) => !bijlage.adres) && (
                  <Paragraph>
                    Heeft u een bijlage nodig die hier niet te openen is? Neem
                    dan contact op met {bericht.afzender}.
                  </Paragraph>
                )}
              </section>
            )}
          </>
        )}
      </BerichtDetail>
    </>
  );
};

export default StelselBericht;
