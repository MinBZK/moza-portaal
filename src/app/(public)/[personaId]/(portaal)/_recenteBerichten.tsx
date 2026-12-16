"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { format, isToday, parseISO } from "date-fns";
import { nl } from "date-fns/locale";

import {
  ActionGroup,
  Alert,
  Icon,
  Paragraph,
  Table,
  TableBody,
  TableHeader,
  TableHeaderCell,
  TableRow,
  VisuallyHidden,
} from "@/components/rhc";
import SortableHeaderCell, {
  nextSorting,
  type Sorting,
} from "@/components/SortableHeaderCell";
import type { DemoBericht } from "@/demo";
import BerichtRij from "./berichtenbox/_berichtRij";
import Spinner from "@/components/Spinner";
import LaadTabel from "./berichtenbox/_laadTabel";
import { useNieuweBerichten, useUitval } from "./berichtenbox/_demoSimulatie";
import {
  isVersOpgehaald,
  markeerOpgehaald,
  useLaatstOpgehaald,
} from "./berichtenbox/_laatstOpgehaald";
import {
  isGemarkeerd,
  isOngelezen,
  statusVanBericht,
  useBerichtenboxState,
} from "./berichtenbox/_useBerichtenboxState";
import {
  haalOpAchtergrond,
  ketenFoutTekst,
  useKeten,
} from "./berichtenbox/_useKeten";
import { whenVisibleAndIdle } from "@/utils/whenVisibleAndIdle";

const AANTAL = 5;
// Zo lang duurt het nagebootste ophalen van demo-berichten.
const DEMO_DUUR_MS = 2500;

type SorteerSleutel = "afzender" | "onderwerp" | "datum";

/** Kolomkoppen; met `onSort` zijn Afzender, Onderwerp en Datum te sorteren. */
const Tabelkop = ({
  sortering = null,
  onSort,
}: {
  sortering?: Sorting<SorteerSleutel> | null;
  onSort?: (sleutel: SorteerSleutel) => void;
}) => {
  const kop = (sleutel: SorteerSleutel, label: string) =>
    onSort ? (
      <SortableHeaderCell sortKey={sleutel} sorting={sortering} onSort={onSort}>
        {label}
      </SortableHeaderCell>
    ) : (
      <TableHeaderCell scope="col" role="columnheader">
        {label}
      </TableHeaderCell>
    );
  return (
    <TableHeader role="rowgroup">
      <TableRow role="row">
        <TableHeaderCell scope="col" role="columnheader">
          <VisuallyHidden>Gemarkeerd</VisuallyHidden>
        </TableHeaderCell>
        {kop("afzender", "Afzender")}
        {kop("onderwerp", "Onderwerp")}
        {kop("datum", "Datum")}
        <TableHeaderCell scope="col" role="columnheader">
          <VisuallyHidden>Bijlage</VisuallyHidden>
        </TableHeaderCell>
      </TableRow>
    </TableHeader>
  );
};

/** "vandaag om 9.12 uur" or "op 12 december 2026 om 9.12 uur". */
const formatMoment = (iso: string) => {
  const moment = parseISO(iso);
  const tijd = `${format(moment, "H.mm")} uur`;
  return isToday(moment)
    ? `vandaag om ${tijd}`
    : `op ${format(moment, "d MMMM yyyy", { locale: nl })} om ${tijd}`;
};

const NaarBerichtenbox = ({ children }: { children: string }) => (
  <ActionGroup>
    <Link
      href="/berichtenbox"
      className="utrecht-button-link utrecht-button-link--html-a utrecht-button-link--secondary-action"
    >
      {children}
      <Icon icon="chevron-right" />
    </Link>
  </ActionGroup>
);

/**
 * De vijf nieuwste berichten. De homepage haalt ze stil op de achtergrond op
 * bij de organisaties, zonder voortgang, zodat de berichtenbox daarna meteen
 * klaarstaat. Tot dan staat hier de vorige lijst, met de tijd erbij.
 *
 * @param ontvanger Voor een aangesloten persona; zonder: de demo-berichten.
 * @param demoBron Waaronder het ophalen van demo-berichten wordt bijgehouden.
 */
const RecenteBerichten = ({
  berichten: demo,
  ontvanger = null,
  demoBron,
}: {
  berichten: DemoBericht[];
  ontvanger?: string | null;
  demoBron: string;
}) => {
  const { staat, zetGemarkeerd } = useBerichtenboxState();
  const [sortering, setSortering] = useState<Sorting<SorteerSleutel> | null>(
    null,
  );
  const stelsel = !!ontvanger;
  const keten = useKeten(ontvanger, false);
  const nieuwe = useNieuweBerichten();
  const uitval = useUitval();
  const opgehaaldOp = useLaatstOpgehaald(ontvanger ?? demoBron);
  const [demoBezig, setDemoBezig] = useState(false);

  useEffect(() => {
    if (ontvanger)
      return whenVisibleAndIdle(() => void haalOpAchtergrond(ontvanger));
    let klok: ReturnType<typeof setTimeout> | undefined;
    const stop = whenVisibleAndIdle(() => {
      if (isVersOpgehaald(demoBron)) return;
      setDemoBezig(true);
      klok = setTimeout(() => {
        markeerOpgehaald(demoBron);
        setDemoBezig(false);
      }, DEMO_DUUR_MS);
    });
    return () => {
      stop();
      clearTimeout(klok);
    };
  }, [ontvanger, demoBron]);

  const bezig = stelsel
    ? keten.fase !== "klaar" && keten.fase !== "fout"
    : demoBezig || !opgehaaldOp;
  // Er is een lijst om te tonen, ook als die van een eerdere ronde is.
  const lijstBekend = stelsel
    ? keten.fase === "klaar" || keten.berichten.length > 0
    : !!opgehaaldOp;

  // Een organisatie die bij het ophalen niet antwoordde, leverde geen berichten.
  const alle = stelsel ? keten.berichten : [...(nieuwe ?? []), ...demo];
  const berichten =
    !stelsel && uitval.scenario
      ? alle.filter((bericht) => !uitval.blokkeert(bericht))
      : alle;
  const recent = staat
    ? berichten
        .filter((bericht) => statusVanBericht(staat, bericht) === "inbox")
        .sort((a, b) => b.datum.localeCompare(a.datum))
        .slice(0, AANTAL)
    : [];

  return (
    <>
      <Paragraph role="status" className="rhc-mox-cluster">
        {bezig && (
          <>
            <Spinner label="" />
            Wij halen uw berichten op…
          </>
        )}
      </Paragraph>
      {keten.fout && <Alert type="error">{ketenFoutTekst[keten.fout]}</Alert>}
      {!staat || (!lijstBekend && bezig) ? (
        <LaadTabel regels={AANTAL} />
      ) : (
        recent.length > 0 && (
          <div className="rhc-mox-table-container">
            <Table role="table" className="rhc-mox-message-table">
              <Tabelkop
                sortering={sortering}
                onSort={(sleutel) =>
                  setSortering(nextSorting(sortering, sleutel))
                }
              />
              <TableBody role="rowgroup">
                {recent.map((bericht) => {
                  const gemarkeerd = isGemarkeerd(staat, bericht.id);
                  return (
                    <BerichtRij
                      key={bericht.id}
                      bericht={bericht}
                      ongelezen={isOngelezen(
                        staat,
                        bericht.id,
                        bericht.isOngelezen,
                      )}
                      gemarkeerd={gemarkeerd}
                      onMarkeer={() => zetGemarkeerd(bericht.id, !gemarkeerd)}
                    />
                  );
                })}
              </TableBody>
            </Table>
          </div>
        )
      )}
      <Paragraph
        role="status"
        className={recent.length > 0 ? "rhc-mox-small-text" : undefined}
      >
        {!bezig && lijstBekend && (
          <>
            {recent.length === 0 && (
              <>
                Er staan geen berichten in <strong>Ontvangen</strong>.{" "}
              </>
            )}
            {opgehaaldOp && `Bijgewerkt ${formatMoment(opgehaaldOp)}.`}
          </>
        )}
      </Paragraph>
      <NaarBerichtenbox>Alle berichten bekijken</NaarBerichtenbox>
    </>
  );
};

export default RecenteBerichten;
