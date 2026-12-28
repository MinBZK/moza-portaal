export type PresentatieIndex = Map<string, Map<string | undefined, string[]>>;

export function genormaliseerdPad(pathname: string) {
  return pathname.replace(/\/+$/, "") || "/";
}

export function vindPresentatiestappen(
  index: PresentatieIndex,
  pathname: string,
  personaId?: string,
) {
  const pad = genormaliseerdPad(pathname);
  const exact = index.get(pad);
  const prefix = `/${encodeURIComponent(personaId ?? "")}`;
  const zonderPersona =
    pad === prefix || pad.startsWith(`${prefix}/`)
      ? pad.slice(prefix.length)
      : pad;
  // De proxy haalt het personasegment uit het zichtbare pad van portaalpagina's.
  const gedeeld = personaId
    ? index.get(genormaliseerdPad(`/:personaId${zonderPersona}`))
    : undefined;

  return (
    exact?.get(personaId) ??
    gedeeld?.get(personaId) ??
    exact?.get(undefined) ??
    gedeeld?.get(undefined) ??
    []
  );
}
