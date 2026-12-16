/**
 * Website of an organisation in the demo data, for "Klopt dit niet?". The
 * home page, not a specific contact page: those addresses change too often
 * for a prototype.
 */
const WEBSITES: Record<string, string> = {
  Belastingdienst: "https://www.belastingdienst.nl",
  "Autoriteit Persoonsgegevens": "https://www.autoriteitpersoonsgegevens.nl",
  "Centraal Bureau voor de Statistiek": "https://www.cbs.nl",
  "Centraal Bureau voor de Statistiek (CBS)": "https://www.cbs.nl",
  "Gemeente 's-Gravenhage": "https://www.denhaag.nl",
  IND: "https://ind.nl",
  Kadaster: "https://www.kadaster.nl",
  "Nederlandse Arbeidsinspectie": "https://www.nlarbeidsinspectie.nl",
  "Sociale Verzekeringsbank": "https://www.svb.nl",
  "Gemeente Lansingerland": "https://www.lansingerland.nl",
  "Gemeente Rotterdam": "https://www.rotterdam.nl",
  "Kamer van Koophandel": "https://www.kvk.nl",
  "Kamer van Koophandel (KVK)": "https://www.kvk.nl",
  KVK: "https://www.kvk.nl",
  Politie: "https://www.politie.nl",
  "Gemeente Amsterdam": "https://www.amsterdam.nl",
  "Gemeente Den Haag": "https://www.denhaag.nl",
  RVO: "https://www.rvo.nl",
  RDW: "https://www.rdw.nl",
  "Rijksdienst voor Ondernemend Nederland": "https://www.rvo.nl",
  "Rijksdienst voor Ondernemend Nederland (RVO)": "https://www.rvo.nl",
  UWV: "https://www.uwv.nl",
};

/** Undefined for a group of organisations, such as "Gemeente, UWV en Belastingdienst". */
export const getDemoOrganisatieWebsite = (naam: string) => WEBSITES[naam];
