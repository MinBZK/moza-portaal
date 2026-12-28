"use client";

import { usePathname } from "next/navigation";
import { useSyncExternalStore } from "react";
import Presentatiepaneel from "./Presentatiepaneel";
import { toelichtingPad } from "./modus";
import {
  genormaliseerdPad,
  vindPresentatiestappen,
  type PresentatieIndex,
} from "./routes";

const subscribe = () => () => {};

export default function Presentatielaag({
  initialPathname,
  personaId,
  presentaties,
}: {
  initialPathname: string;
  personaId?: string;
  presentaties: PresentatieIndex;
}) {
  const pathname = usePathname();
  const gehydrateerd = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
  const pad = genormaliseerdPad(gehydrateerd ? pathname : initialPathname);
  const wallet = pad === toelichtingPad;
  const stappen = vindPresentatiestappen(presentaties, pad, personaId);

  return (
    <Presentatiepaneel
      pagina={`${pad}:${personaId ?? ""}`}
      label={wallet ? "Toelichting inloggen met een wallet" : undefined}
      openingsparameter={wallet ? "toelichting" : undefined}
      stappen={stappen.map((html, index) => (
        // De HTML komt uitsluitend uit Markdown-bestanden in de repository.
        <div key={index} dangerouslySetInnerHTML={{ __html: html }} />
      ))}
    />
  );
}
