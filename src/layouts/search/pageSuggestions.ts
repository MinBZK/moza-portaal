/** At most this many questions about the page, so the list stays short. */
export const MAX_PAGE_SUGGESTIONS = 4;

/**
 * Questions about a page, by path. The most specific path wins, so
 * "/berichtenbox/archief" goes before "/berichtenbox". A page with its own
 * content, such as the task lists, passes questions from that content to
 * PageSearch instead.
 */
const PAGE_SUGGESTIONS: Record<string, string[]> = {
  "/": [
    "Wat moet ik deze maand regelen?",
    "Hoe zie ik welke berichten nieuw zijn?",
    "Welke subsidies passen bij mijn bedrijf?",
  ],

  // Task-based entries
  "/wat-u-moet-doen": [
    "Wat gebeurt er als ik te laat ben?",
    "Hoe vraag ik uitstel aan?",
    "Kan iemand anders dit voor mij doen?",
  ],
  "/wat-u-kunt-doen": [
    "Hoe vraag ik een subsidie aan?",
    "Waarom zie ik deze regelingen?",
    "Wat betekent ‘Staat klaar’?",
  ],
  "/wat-wij-voor-u-doen": [
    "Welke organisaties gebruiken mijn gegevens?",
    "Wat moet ik zelf nog controleren?",
    "Hoe weet ik dat er iets is veranderd?",
  ],

  // Berichtenbox
  "/berichtenbox": [
    "Hoe archiveer ik een bericht?",
    "Hoe zet ik een bericht in een map?",
    "Waarom mist er een bericht van een organisatie?",
    "Hoe krijg ik een melding van een nieuw bericht?",
  ],
  "/berichtenbox/archief": [
    "Hoe zet ik een bericht terug in Ontvangen?",
    "Hoe lang blijft een bericht in het archief?",
  ],
  "/berichtenbox/prullenbak": [
    "Hoe zet ik een verwijderd bericht terug?",
    "Wanneer verdwijnt een bericht uit de prullenbak?",
  ],

  // Lopende zaken
  "/lopendezaken": [
    "Hoe lang duurt het voordat ik een besluit krijg?",
    "Wat betekent de status van mijn zaak?",
    "Hoe maak ik bezwaar tegen een besluit?",
  ],
  "/lopendezaken/afgehandeld": [
    "Hoe maak ik bezwaar tegen een besluit?",
    "Hoe lang kan ik een afgehandelde zaak zien?",
  ],
  "/lopendezaken/iemand-aannemen": [
    "Wie betaalt het loon tijdens de proefplaatsing?",
    "Wanneer krijg ik de loonkostensubsidie?",
    "Wat moet ik doen als mijn werknemer ziek wordt?",
  ],

  // Bedrijfsgegevens
  "/bedrijfsgegevens": [
    "Hoe wijzig ik mijn bedrijfsgegevens?",
    "Waar komen deze gegevens vandaan?",
    "Wat doe ik als een gegeven niet klopt?",
  ],
  "/bedrijfsgegevens/adresgegevens": [
    "Hoe geef ik een nieuw adres door?",
    "Wat is het verschil tussen bezoekadres en postadres?",
  ],
  "/bedrijfsgegevens/vestigingen": [
    "Hoe meld ik een nieuwe vestiging aan?",
    "Hoe schrijf ik een vestiging uit?",
  ],
  "/bedrijfsgegevens/bedrijfsactiviteiten": [
    "Hoe wijzig ik mijn bedrijfsactiviteiten?",
    "Wat is een SBI-code?",
  ],
  "/bedrijfsgegevens/jaarrekeningen": [
    "Wanneer moet ik mijn jaarrekening deponeren?",
    "Wat gebeurt er als ik te laat deponeer?",
  ],
  "/bedrijfsgegevens/ubo-register": [
    "Wie is een UBO?",
    "Wie kan mijn UBO-gegevens zien?",
  ],

  // Personeel
  "/personeel": [
    "Wat moet ik regelen als ik iemand aanneem?",
    "Welke subsidies zijn er voor personeel?",
    "Wat moet ik doen als een werknemer ziek wordt?",
  ],
  "/personeel/iemand-aannemen": [
    "Wat is loondispensatie?",
    "Wat is het verschil tussen loondispensatie en loonkostensubsidie?",
    "Wie betaalt het loon tijdens de proefplaatsing?",
    "Hoe lang duurt de beoordeling door UWV?",
  ],

  // Other portal pages
  "/subsidies": [
    "Hoe vraag ik een subsidie aan?",
    "Welke subsidies passen bij mijn bedrijf?",
    "Wat moet ik doen na een toekenning?",
  ],
  "/wetten": [
    "Welke nieuwe regels gelden voor mijn bedrijf?",
    "Vanaf wanneer geldt een nieuwe regel?",
    "Waar vind ik de volledige wettekst?",
  ],
  "/buurtberichten": [
    "Hoe maak ik bezwaar tegen een vergunning?",
    "Over welk gebied gaan deze berichten?",
  ],
  "/contactvoorkeuren": [
    "Hoe wijzig ik mijn e-mailadres?",
    "Welke organisaties gebruiken mijn contactgegevens?",
    "Hoe krijg ik berichten per e-mail?",
  ],
  "/dataverwerking": [
    "Welke organisaties gebruiken mijn gegevens?",
    "Waarom mag een organisatie mijn gegevens gebruiken?",
    "Wat doe ik als ik het niet eens ben met een verwerking?",
  ],
  "/bewaard": [
    "Hoe bewaar ik iets om later terug te zien?",
    "Hoe zet ik iets terug dat niet relevant was?",
  ],
  "/belastingen": [
    "Welke belastingen moet mijn bedrijf betalen?",
    "Hoe vraag ik uitstel aan voor een aangifte?",
  ],
  "/verzuim-en-verlof": [
    "Wat moet ik doen als een werknemer ziek wordt?",
    "Hoe regel ik zwangerschapsverlof voor een werknemer?",
  ],
  "/zakelijk-vervoer": [
    "Hoe vraag ik een parkeervergunning aan?",
    "Wanneer moet mijn bedrijfsauto naar de APK?",
  ],

  // Logged-in environment (Keycloak)
  "/actualiteiten": [
    "Waarom zie ik dit bericht?",
    "Hoe bewaar ik een actualiteit?",
  ],
  "/berichteninuwbuurt": [
    "Hoe maak ik bezwaar tegen een vergunning?",
    "Over welk gebied gaan deze berichten?",
  ],
  "/contactgegevens": [
    "Hoe wijzig ik mijn e-mailadres?",
    "Welke organisaties gebruiken mijn contactgegevens?",
  ],
  "/contactmomenten": [
    "Hoe plan ik een contactmoment?",
    "Hoe verander ik een afspraak?",
  ],
  "/personeel/zwangerschapsverlof": [
    "Hoe lang duurt zwangerschapsverlof?",
    "Wie betaalt het loon tijdens het verlof?",
  ],
  "/zaken": [
    "Hoe lang duurt het voordat ik een besluit krijg?",
    "Wat betekent de status van mijn zaak?",
  ],
  "/zaken/parkeervergunning": [
    "Hoe lang is een parkeervergunning geldig?",
    "Hoe wijzig ik het kenteken op mijn vergunning?",
  ],
  "/zaken/subsidie": [
    "Hoe lang duurt de beoordeling van mijn aanvraag?",
    "Wat moet ik doen na een toekenning?",
  ],
};

/** Questions for the page at this path; none for pages that are not listed. */
export const pageSuggestionsFor = (pathname: string): string[] => {
  const segments = pathname.split("/").filter(Boolean);
  if (!segments.length) return PAGE_SUGGESTIONS["/"];
  // Stops before "/": the home page questions are not about other pages.
  for (let length = segments.length; length > 0; length--) {
    const path = `/${segments.slice(0, length).join("/")}`;
    if (PAGE_SUGGESTIONS[path]) return PAGE_SUGGESTIONS[path];
  }
  return [];
};

/**
 * Questions from the tasks on a page: what the user can ask the digital
 * assistant about them, such as "Hoe vraag ik uitstel aan voor mijn
 * btw-aangifte?". Without such questions, the questions for the path.
 */
export const taskQuestions = (
  tasks: { href: string; options?: { href: string }[] }[],
  pathname: string,
) => {
  const questions = tasks
    .flatMap((task) => [
      ...(task.options ?? []).map((option) => option.href),
      task.href,
    ])
    .map((href) => new URL(href, "https://x").searchParams.get("vraag"))
    .filter((question): question is string => !!question)
    .filter((question, index, all) => all.indexOf(question) === index);
  return questions.length
    ? questions.slice(0, MAX_PAGE_SUGGESTIONS)
    : pageSuggestionsFor(pathname);
};
