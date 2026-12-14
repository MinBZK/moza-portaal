"use client";

import { useEffect } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Alert, Paragraph } from "@/components/rhc";
import BerichtenboxNav from "./_berichtenboxNav";
import BerichtenLijst from "./_berichtenLijst";
import Volledigheidsmelding, {
  MeldingenRegio,
  SessieVerlopen,
} from "./_ketenMeldingen";
import { useLaatstOpgehaald } from "./_laatstOpgehaald";
import {
  haalOpnieuwOp,
  ketenFoutTekst,
  useKeten,
  verplaatsKetenBericht,
  zetKetenMap,
} from "./_useKeten";
import type { Weergave } from "./_useBerichtenboxState";

// Liep de ronde net, dan geen tweede.
const NET_OPGEHAALD_MS = 60000;

/** De berichtenbox van een aangesloten persona: berichten uit het stelsel. */
const StelselLijst = ({
  ontvanger,
  weergave,
  pagina,
}: {
  ontvanger: string;
  weergave: Weergave;
  pagina: number;
}) => {
  const {
    fase,
    berichten,
    voortgang,
    fout,
    volledigheid,
    verlopen,
    herstelt,
    opgehaald,
    nieuw,
    volgenGestopt,
  } = useKeten(ontvanger);
  const router = useRouter();
  const pathname = usePathname();
  const ophalenGevraagd = useSearchParams().get("ophalen") === "nieuw";
  const opgehaaldOp = useLaatstOpgehaald(ontvanger);

  // Via "Nieuwe berichten ophalen" op de homepage: een nieuwe ophaalronde.
  useEffect(() => {
    if (!ophalenGevraagd || fase !== "klaar") return;
    router.replace(pathname, { scroll: false });
    const net =
      !!opgehaaldOp && Date.now() - Date.parse(opgehaaldOp) < NET_OPGEHAALD_MS;
    if (!net) void haalOpnieuwOp();
  }, [ophalenGevraagd, fase, opgehaaldOp, router, pathname]);
  // Tijdens de ophaalronde groeit het mappenoverzicht mee met wat de
  // organisaties melden. Archief en prullenbak zijn tabbladen, geen map.
  const mappenTijdensOphalen = Object.keys(voortgang?.mappen ?? {}).filter(
    (map) => map !== "Archief" && map !== "Prullenbak",
  );

  return (
    <>
      <BerichtenboxNav
        berichten={berichten}
        actief={weergave}
        metNieuwe={false}
        extraMappen={mappenTijdensOphalen}
      />
      {/* Nieuwe berichten komen vanzelf binnen; zeg het ook tegen schermlezers. */}
      <div aria-live="polite" className="rhc-visually-hidden">
        {nieuw && `Nieuw bericht van ${nieuw.afzender}.`}
      </div>
      <MeldingenRegio>
        {/* Tijdens de ronde zegt de voortgang het al. */}
        {verlopen && !(herstelt && fase === "ophalen") && (
          <SessieVerlopen herstelt={herstelt} />
        )}
        {fase === "klaar" && !herstelt && volledigheid && (
          <Volledigheidsmelding volledigheid={volledigheid} />
        )}
      </MeldingenRegio>
      {volgenGestopt && !verlopen && (
        <Alert type="info">
          <Paragraph>
            Nieuwe berichten verschijnen niet meer vanzelf. Ververs de pagina om
            ze op te halen.
          </Paragraph>
        </Alert>
      )}
      <BerichtenLijst
        berichten={berichten}
        weergave={weergave}
        pagina={pagina}
        stelsel={{
          bezig: fase !== "klaar" && fase !== "fout",
          voortgang,
          opgehaald,
          fout: fout ? ketenFoutTekst[fout] : null,
          verplaats: verplaatsKetenBericht,
          zetMap: zetKetenMap,
        }}
      />
    </>
  );
};

export default StelselLijst;
