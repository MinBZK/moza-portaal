"use client";

import Link from "next/link";
import { format, isToday, parseISO } from "date-fns";
import { nl } from "date-fns/locale";

import {
  ActionGroup,
  Paragraph,
  Table,
  TableBody,
  TableHeader,
  TableHeaderCell,
  TableRow,
  VisuallyHidden,
} from "@/components/rhc";
import type { DemoBericht } from "@/demo";
import BerichtRij from "./berichtenbox/_berichtRij";
import LaadTabel from "./berichtenbox/_laadTabel";
import { useNieuweBerichten, useUitval } from "./berichtenbox/_demoSimulatie";
import { useLaatstOpgehaald } from "./berichtenbox/_laatstOpgehaald";
import {
  isGemarkeerd,
  isOngelezen,
  statusVanBericht,
  useBerichtenboxState,
} from "./berichtenbox/_useBerichtenboxState";
import { useKeten } from "./berichtenbox/_useKeten";

const AANTAL = 5;

/** "vandaag om 9.12 uur" or "op 12 december 2026 om 9.12 uur". */
const formatMoment = (iso: string) => {
  const moment = parseISO(iso);
  const tijd = `${format(moment, "H.mm")} uur`;
  return isToday(moment)
    ? `vandaag om ${tijd}`
    : `op ${format(moment, "d MMMM yyyy", { locale: nl })} om ${tijd}`;
};

const NaarBerichtenbox = ({
  href = "/berichtenbox",
  children,
}: {
  href?: string;
  children: string;
}) => (
  <ActionGroup>
    <Link
      href={href}
      className="utrecht-button-link utrecht-button-link--html-a utrecht-button-link--primary-action"
    >
      {children}
    </Link>
  </ActionGroup>
);

/**
 * De vijf nieuwste berichten die de berichtenbox het laatst ophaalde. De
 * homepage haalt zelf niets op bij de organisaties: dat gebeurt alleen in de
 * berichtenbox. Daarom zegt de homepage hoe oud de lijst is.
 *
 * @param ontvanger Voor een aangesloten persona; zonder: de demo-berichten.
 * @param demoBron Waaronder de berichtenbox het ophalen van demo-berichten
 *   bijhoudt.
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
  const stelsel = !!ontvanger;
  const keten = useKeten(ontvanger, false);
  const nieuwe = useNieuweBerichten();
  const uitval = useUitval();
  const opgehaaldOp = useLaatstOpgehaald(ontvanger ?? demoBron);

  if (!staat || (stelsel && keten.fase === "laden"))
    return (
      <>
        <Paragraph role="status">Wij halen uw berichten op…</Paragraph>
        <LaadTabel regels={AANTAL} />
      </>
    );

  // Nog niet opgehaald in de berichtenbox, of de lijst is er niet meer.
  const welOpgehaald = stelsel ? keten.fase === "klaar" : !!opgehaaldOp;
  if (!welOpgehaald)
    return (
      <>
        <Paragraph>
          Uw berichten staan bij de organisaties die ze sturen. Wij halen ze op
          als u uw berichtenbox opent. Daarna ziet u hier uw nieuwste berichten.
        </Paragraph>
        <NaarBerichtenbox>
          Berichten ophalen in uw berichtenbox
        </NaarBerichtenbox>
      </>
    );

  // Een organisatie die bij het ophalen niet antwoordde, leverde geen berichten.
  const alle = stelsel ? keten.berichten : [...(nieuwe ?? []), ...demo];
  const berichten =
    !stelsel && uitval.scenario
      ? alle.filter((bericht) => !uitval.blokkeert(bericht))
      : alle;
  const recent = berichten
    .filter((bericht) => statusVanBericht(staat, bericht) === "inbox")
    .sort((a, b) => b.datum.localeCompare(a.datum))
    .slice(0, AANTAL);
  const wanneer = opgehaaldOp ? ` ${formatMoment(opgehaaldOp)}` : "";

  return (
    <>
      {(opgehaaldOp || recent.length === 0) && (
        <Paragraph>
          Wij hebben uw berichten{wanneer} opgehaald.
          {recent.length === 0 && (
            <>
              {" "}
              Er stonden toen geen berichten in <strong>Ontvangen</strong>.
            </>
          )}
        </Paragraph>
      )}
      {recent.length > 0 && (
        <div className="rhc-mox-table-container">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHeaderCell scope="col">
                  <VisuallyHidden>Gemarkeerd</VisuallyHidden>
                </TableHeaderCell>
                <TableHeaderCell scope="col">Afzender</TableHeaderCell>
                <TableHeaderCell scope="col">Onderwerp</TableHeaderCell>
                <TableHeaderCell scope="col">Datum</TableHeaderCell>
                <TableHeaderCell scope="col">
                  <VisuallyHidden>Bijlage</VisuallyHidden>
                </TableHeaderCell>
              </TableRow>
            </TableHeader>
            <TableBody>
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
      )}
      <NaarBerichtenbox href="/berichtenbox?ophalen=nieuw">
        Nieuwe berichten ophalen in uw berichtenbox
      </NaarBerichtenbox>
    </>
  );
};

export default RecenteBerichten;
