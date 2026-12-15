"use client";

import { NumberBadge, VisuallyHidden } from "@/components/rhc";
import { useNieuweBerichten, useUitval } from "./_demoSimulatie";
import { useLaatstOpgehaald } from "./_laatstOpgehaald";
import {
  telOngelezen,
  useBerichtenboxState,
  type Weergave,
} from "./_useBerichtenboxState";

const OngelezenTeller = ({
  berichten,
  metNieuwe = true,
  demoBron,
}: {
  berichten: {
    id: string;
    isOngelezen: boolean;
    afzenderId?: string;
    plek?: Weergave;
  }[];
  /** Binnengedruppelde demo-berichten meetellen. Niet bij het stelsel. */
  metNieuwe?: boolean;
  /**
   * Demo-berichten: pas een teller als ze zijn opgehaald, net als op de
   * homepage en in de berichtenbox. Tot dan is het aantal niet bekend.
   */
  demoBron?: string;
}) => {
  const { staat } = useBerichtenboxState();
  const opgehaaldOp = useLaatstOpgehaald(demoBron ?? "");
  const nieuwe = useNieuweBerichten();
  // Bij demo-berichten: wat een onbereikbare organisatie niet levert, telt niet mee.
  const uitval = useUitval();
  const alle = metNieuwe
    ? [...(nieuwe ?? []), ...berichten].filter(
        (bericht) =>
          !bericht.afzenderId || !uitval.scenario || !uitval.blokkeert(bericht),
      )
    : berichten;
  const aantal = staat ? telOngelezen(staat, alle) : 0;

  if (aantal === 0 || (demoBron && !opgehaaldOp)) return null;
  return (
    <span className="mox-badge-holder">
      <NumberBadge>{aantal}</NumberBadge>
      <VisuallyHidden>ongelezen</VisuallyHidden>
    </span>
  );
};

export default OngelezenTeller;
