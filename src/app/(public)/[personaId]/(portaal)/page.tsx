import type { Metadata } from "next";
import Link from "next/link";
import {
  AccordionProvider,
  ActionGroup,
  Alert,
  Heading,
  Icon,
  Paragraph,
} from "@/components/rhc";
import {
  getDemoBerichten,
  getDemoMustTasks,
  getDemoPersona,
  getDemoSubsidies,
  getDemoWetten,
} from "@/demo";
import {
  getActieveOrganisatie,
  getIngelogdeNaam,
  getKetenAccount,
} from "@/app/(public)/_persona";
import { getKetenStatus } from "@/network/keten";
import { getFlagsFromServerCookie } from "@/app/actions";
import { formatDatum } from "./berichtenbox/_formatDatum";
import { stelselTekst } from "./berichtenbox/_lijstPagina";
import RecenteBerichten from "./_recenteBerichten";
import PageSearch from "@/layouts/search";
import WithFlag from "@/app/(public)/_flags/withFlag";

export const metadata: Metadata = { title: "Home" };

const vragen = [
  {
    vraag: "Hoe vraag ik een subsidie aan via MijnOverheid Zakelijk?",
    antwoord:
      "Via MijnOverheid Zakelijk vindt u een overzicht van subsidies. De aanvraag doet u bij de organisatie die de subsidie geeft, zoals RVO of uw gemeente. Bij elke subsidie staat een link naar de aanvraagpagina.",
  },
  {
    vraag: "Welk betrouwbaarheidsniveau van DigiD heb ik nodig?",
    antwoord:
      "Voor de meeste diensten op MijnOverheid Zakelijk heeft u minimaal DigiD Midden nodig. Kijk bij de dienst of een hoger niveau nodig is.",
  },
  {
    vraag: "Waar vind ik berichten van mijn gemeente?",
    antwoord:
      "Officiële bekendmakingen en besluiten over de buurt van uw vestigingsadres vindt u bij Berichten over uw buurt in het menu.",
  },
];

const HomePage = async ({
  params,
}: {
  params: Promise<{ personaId: string }>;
}) => {
  const persona = await getDemoPersona((await params).personaId);
  const [berichten, subsidies, wetten, naam, keten, flags, mustTasks] =
    await Promise.all([
      getDemoBerichten(persona?.id),
      getDemoSubsidies(persona?.homepageSubsidies),
      getDemoWetten(persona?.homepageRegelgeving),
      getIngelogdeNaam(persona),
      getKetenAccount().then(getKetenStatus),
      getFlagsFromServerCookie(),
      getActieveOrganisatie(persona).then(getDemoMustTasks),
    ]);
  const firstDeadline = mustTasks.find((task) => task.deadline)?.deadline;

  // Only shown once the messages have loaded (RecenteBerichten).
  const naarBerichtenbox = (
    <ActionGroup>
      <Link
        href="/berichtenbox"
        className="utrecht-button-link utrecht-button-link--html-a utrecht-button-link--secondary-action"
      >
        Berichtenbox
        <Icon icon="chevron-right" />
      </Link>
    </ActionGroup>
  );

  return (
    <>
      <Heading level={1}>Welkom {naam}</Heading>
      <PageSearch />

      <section className="rhc-mox-card" aria-labelledby="recente-berichten">
        <Heading level={2} id="recente-berichten">
          Recente berichten
        </Heading>
        {keten.soort === "demo" || keten.soort === "keten" ? (
          <RecenteBerichten
            berichten={keten.soort === "demo" ? berichten : []}
            ontvanger={keten.soort === "keten" ? keten.ontvanger : null}
          >
            {naarBerichtenbox}
          </RecenteBerichten>
        ) : (
          <>
            <Alert type="error">
              <Paragraph>{stelselTekst[keten.soort]}</Paragraph>
            </Alert>
            {naarBerichtenbox}
          </>
        )}
      </section>

      {!flags.mox_onderwerpenMenu ? (
        <div className="rhc-grid rhc-grid__margin-xl">
          <section
            className="rhc-mox-card rhc-grid__cell rhc-grid__cell-t-4"
            aria-labelledby="home-moet"
          >
            <Heading level={2} id="home-moet">
              Wat u moet doen
            </Heading>
            <Paragraph>
              Uw bedrijf moet {mustTasks.length} dingen regelen.
              {firstDeadline &&
                ` Het eerste moet uiterlijk ${formatDatum(firstDeadline)}.`}
            </Paragraph>
            <ActionGroup>
              <Link
                href="/wat-u-moet-doen"
                className="utrecht-button-link utrecht-button-link--html-a utrecht-button-link--secondary-action"
              >
                Wat u moet doen
                <Icon icon="chevron-right" />
              </Link>
            </ActionGroup>
          </section>
          <section
            className="rhc-mox-card rhc-grid__cell rhc-grid__cell-t-4"
            aria-labelledby="home-kan"
          >
            <Heading level={2} id="home-kan">
              Wat u kunt doen
            </Heading>
            <Paragraph>
              Subsidies en regelingen die uw bedrijf geld, tijd of hulp kunnen
              opleveren.
            </Paragraph>
            <ActionGroup>
              <Link
                href="/wat-u-kunt-doen"
                className="utrecht-button-link utrecht-button-link--html-a utrecht-button-link--secondary-action"
              >
                Wat u kunt doen
                <Icon icon="chevron-right" />
              </Link>
            </ActionGroup>
          </section>
          <section
            className="rhc-mox-card rhc-grid__cell rhc-grid__cell-t-4"
            aria-labelledby="home-wij"
          >
            <Heading level={2} id="home-wij">
              Wat wij voor u doen
            </Heading>
            <Paragraph>
              Wat de overheid voor u klaarzet of regelt, zodat u minder zelf
              hoeft te doen.
            </Paragraph>
            <ActionGroup>
              <Link
                href="/wat-wij-voor-u-doen"
                className="utrecht-button-link utrecht-button-link--html-a utrecht-button-link--secondary-action"
              >
                Wat wij voor u doen
                <Icon icon="chevron-right" />
              </Link>
            </ActionGroup>
          </section>
        </div>
      ) : (
        <div className="rhc-grid">
          <section
            className="rhc-mox-card rhc-grid__cell rhc-grid__cell-t-6"
            aria-labelledby="home-subsidies"
          >
            <Heading level={2} id="home-subsidies">
              Subsidies en financiering
            </Heading>
            <Paragraph>
              {subsidies.length === 1
                ? "Er is 1 nieuwe subsidie of financiering die interessant kan zijn voor uw bedrijf."
                : `Er zijn ${subsidies.length} nieuwe subsidies en financieringen die interessant kunnen zijn voor uw bedrijf.`}
            </Paragraph>
            <ActionGroup>
              <Link
                href="/subsidies"
                className="utrecht-button-link utrecht-button-link--html-a utrecht-button-link--secondary-action"
              >
                Subsidies en financiering
                <Icon icon="chevron-right" />
              </Link>
            </ActionGroup>
          </section>

          <section
            className="rhc-mox-card rhc-grid__cell rhc-grid__cell-t-6"
            aria-labelledby="home-wetten"
          >
            <Heading level={2} id="home-wetten">
              Wetten en regelgeving
            </Heading>
            <Paragraph>
              {wetten.length === 1
                ? "Er is 1 nieuwe of gewijzigde regel die misschien voor uw bedrijf geldt."
                : `Er zijn ${wetten.length} nieuwe of gewijzigde regels die misschien voor uw bedrijf gelden.`}
            </Paragraph>
            <ActionGroup>
              <Link
                href="/wetten"
                className="utrecht-button-link utrecht-button-link--html-a utrecht-button-link--secondary-action"
              >
                Wetten en regelgeving
                <Icon icon="chevron-right" />
              </Link>
            </ActionGroup>
          </section>
        </div>
      )}

      <WithFlag flag="mox_onderwerpenMenu">
        <Heading level={2}>Veelgestelde vragen</Heading>
        <div className="mox-faq-card">
          <AccordionProvider
            headingLevel={3}
            sections={vragen.map(({ vraag, antwoord }) => ({
              label: vraag,
              body: <Paragraph>{antwoord}</Paragraph>,
            }))}
          />
        </div>
      </WithFlag>
    </>
  );
};

export default HomePage;
