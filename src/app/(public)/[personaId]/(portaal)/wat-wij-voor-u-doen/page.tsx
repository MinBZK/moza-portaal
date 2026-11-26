import type { Metadata } from "next";
import Link from "next/link";
import {
  ActionGroup,
  Heading,
  Paragraph,
  UnorderedList,
  UnorderedListItem,
  Icon,
} from "@/components/rhc";
import {
  getDemoCanTasks,
  getDemoMustTasks,
  getDemoRecentActivity,
  getDemoWeDoItems,
  getDemoWorkInProgress,
  type DemoGovernmentActivity,
  type DemoWeDoItem,
} from "@/demo";
import {
  getActieveOrganisatie,
  getActievePersona,
} from "@/app/(public)/_persona";
import { formatDatum } from "../berichtenbox/_formatDatum";

export const metadata: Metadata = { title: "Wat wij voor u doen" };

const ItemGrid = ({ items }: { items: DemoWeDoItem[] }) => (
  <ul className="rhc-mox-card-grid">
    {items.map((item) => (
      <li key={item.id} className="rhc-mox-card">
        <Heading level={3}>{item.title}</Heading>
        <Paragraph>{item.text}</Paragraph>
        <Paragraph className="rhc-mox-small-text">
          Organisatie: {item.organisation}
        </Paragraph>
        <ActionGroup>
          <Link
            href={item.href}
            className="utrecht-button-link utrecht-button-link--html-a utrecht-button-link--secondary-action"
          >
            {item.linkText}
            <Icon icon="chevron-right" />
          </Link>
        </ActionGroup>
      </li>
    ))}
  </ul>
);

const Section = ({
  id,
  title,
  intro,
  items,
}: {
  id: string;
  title: string;
  intro: string;
  items: DemoWeDoItem[];
}) => (
  <section className="rhc-mox-stack" aria-labelledby={id}>
    <Heading level={2} id={id}>
      {title}
    </Heading>
    <Paragraph>{intro}</Paragraph>
    <ItemGrid items={items} />
  </section>
);

/** Log dates are ISO; case dates are already text. */
const dateText = (date: string) =>
  /^\d{4}-\d{2}-\d{2}/.test(date) ? formatDatum(date) : date;

/** Shows the work of the government side, with a link to the details. */
const ActivityCard = ({
  id,
  title,
  intro,
  items,
  link,
}: {
  id: string;
  title: string;
  intro: string;
  items: DemoGovernmentActivity[];
  link?: { href: string; text: string };
}) => (
  <section
    className="rhc-mox-card rhc-grid__cell rhc-grid__cell-t-6"
    aria-labelledby={id}
  >
    <Heading level={2} id={id}>
      {title}
    </Heading>
    <Paragraph>{intro}</Paragraph>
    {items.length > 0 && (
      <UnorderedList>
        {items.map((item) => (
          <UnorderedListItem key={item.id}>
            {dateText(item.date)}:{" "}
            <Link
              href={item.href}
              className="utrecht-link utrecht-link--html-a"
            >
              {item.text}
            </Link>
          </UnorderedListItem>
        ))}
      </UnorderedList>
    )}
    {link && (
      <ActionGroup>
        <Link
          href={link.href}
          className="utrecht-button-link utrecht-button-link--html-a utrecht-button-link--secondary-action"
        >
          {link.text}
          <Icon icon="chevron-right" />
        </Link>
      </ActionGroup>
    )}
  </section>
);

/** What the government does or prepares, so the entrepreneur does less. */
const WeDoPage = async () => {
  const organisation = await getActievePersona().then(getActieveOrganisatie);
  const [
    mustTasks,
    canTasks,
    { alreadyDone, keepingTrack, dataUse },
    recent,
    inProgress,
  ] = await Promise.all([
    getDemoMustTasks(organisation),
    getDemoCanTasks(),
    getDemoWeDoItems(),
    getDemoRecentActivity(organisation),
    getDemoWorkInProgress(),
  ]);

  // A prepared task stays in its own entry; this only points to it.
  const prepared: DemoWeDoItem[] = [
    ...mustTasks.map((task) => ({
      task,
      path: "/wat-u-moet-doen",
      entry: "Wat u moet doen",
    })),
    ...canTasks.map((task) => ({
      task,
      path: "/wat-u-kunt-doen",
      entry: "Wat u kunt doen",
    })),
  ].flatMap(({ task, path, entry }) =>
    task.prepared
      ? [
          {
            id: task.id,
            title: task.title,
            text: task.prepared,
            organisation: task.organisation,
            href: `${path}#${task.id}`,
            linkText: entry,
          },
        ]
      : [],
  );

  return (
    <>
      <Heading level={1}>Wat wij voor u doen</Heading>

      <div className="rhc-grid">
        {recent.length > 0 && (
          <ActivityCard
            id="sinds-laatste-bezoek"
            title="Sinds uw laatste bezoek"
            intro="Dit deden organisaties met de gegevens van uw bedrijf."
            items={recent}
          />
        )}
        <ActivityCard
          id="lopende-zaken"
          title="Lopende zaken"
          intro={
            inProgress.length > 0
              ? "Hier werken organisaties nu aan. U hoeft nu niets te doen. Wij laten het u weten als dat verandert."
              : "Er loopt nu geen zaak waaraan organisaties voor u werken. Uw afgehandelde zaken staan bij Lopende zaken."
          }
          items={inProgress}
          link={{ href: "/lopendezaken", text: "Lopende zaken" }}
        />
      </div>

      {prepared.length > 0 && (
        <Section
          id="klaargezet"
          title="Dit zetten wij voor u klaar"
          intro="Wij vullen alvast in wat wij weten. U controleert het en beslist zelf of u het verstuurt."
          items={prepared}
        />
      )}
      <Section
        id="geregeld"
        title="Dit regelen wij al voor u"
        intro="Hiervoor hoeft u niets aan te vragen."
        items={alreadyDone}
      />
      <Section
        id="bijhouden"
        title="Dit houden wij voor u bij"
        intro="Verandert er iets dat voor uw bedrijf belangrijk is? Dan laten wij het u weten."
        items={keepingTrack}
      />
      <Section
        id="gegevens"
        title="Wat wij met uw gegevens doen"
        intro="Hier ziet u welke organisatie welke gegevens van uw bedrijf gebruikte."
        items={dataUse}
      />
    </>
  );
};

export default WeDoPage;
