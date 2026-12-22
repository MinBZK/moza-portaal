export type DigiDZoekparameters = Promise<{ vervolg?: string | string[] }>;

export function veiligVervolg(waarde: string | string[] | undefined) {
  const pad = Array.isArray(waarde) ? waarde[0] : waarde;
  if (!pad) return "/?persona=1111";
  if (!pad.startsWith("/") || pad.startsWith("//")) return "/";
  // Browsers normaliseren backslashes en negeren sommige stuurtekens in URL's.
  if (/[\\\u0000-\u001f\u007f]/.test(pad)) return "/";
  return pad;
}
