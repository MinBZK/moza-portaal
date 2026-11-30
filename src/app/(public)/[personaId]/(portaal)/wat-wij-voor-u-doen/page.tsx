import type { ComponentProps, ReactNode } from "react";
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
  <ul className="rhc-mox-card-grid rhc-mox-card-grid--stacked">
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

type IconName = ComponentProps<typeof Icon>["icon"];

/** Compact rows for things the user only needs to know, not act on. */
const ItemList = ({
  items,
  icon,
}: {
  items: DemoWeDoItem[];
  icon: IconName;
}) => (
  <ul className="rhc-mox-icon-list">
    {items.map((item) => (
      <li key={item.id}>
        <Link href={item.href} className="rhc-mox-icon-list__item">
          <Icon icon={icon} />
          <span className="rhc-mox-icon-list__text">
            <span className="rhc-mox-icon-list__title">{item.title}</span>
            <span>{item.text}</span>
            <small className="rhc-mox-small-text">
              Organisatie: {item.organisation}
            </small>
          </span>
          <Icon icon="chevron-right" />
        </Link>
      </li>
    ))}
  </ul>
);

/** A group of items. With an icon as a compact list, without as cards. */
const Section = ({
  id,
  title,
  intro,
  items,
  icon,
}: {
  id: string;
  title: string;
  intro: string;
  items: DemoWeDoItem[];
  icon?: IconName;
}) => (
  <section className="rhc-mox-stack" aria-labelledby={id}>
    <Heading level={2} id={id} className="rhc-mox-group-heading">
      {title}
    </Heading>
    <Paragraph>{intro}</Paragraph>
    {icon ? <ItemList items={items} icon={icon} /> : <ItemGrid items={items} />}
  </section>
);

/** Log dates are ISO; case dates are already text. */
const dateText = (date: string) =>
  /^\d{4}-\d{2}-\d{2}/.test(date) ? formatDatum(date) : date;

/** Shows the work of the government side, with a link to the details. */
const ActivitySection = ({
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
  <section className="rhc-mox-stack" aria-labelledby={id}>
    <Heading level={2} id={id} className="rhc-mox-group-heading">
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
const WeDoPage = async ({
  searchParams,
}: {
  searchParams: Promise<{ onderdeel?: string }>;
}) => {
  const [{ onderdeel }, organisation] = await Promise.all([
    searchParams,
    getActievePersona().then(getActieveOrganisatie),
  ]);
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

  // Each part is a tab; a part without content gets no tab.
  const parts: { id: string; label: string; content: ReactNode }[] = [
    ...(recent.length > 0
      ? [
          {
            id: "sinds-laatste-bezoek",
            label: "Sinds uw laatste bezoek",
            content: (
              <ActivitySection
                id="sinds-laatste-bezoek"
                title="Sinds uw laatste bezoek"
                intro="Dit deden organisaties met de gegevens van uw bedrijf."
                items={recent}
              />
            ),
          },
        ]
      : []),
    {
      id: "lopende-zaken",
      label: "Lopende zaken",
      content: (
        <ActivitySection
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
      ),
    },
    ...(prepared.length > 0
      ? [
          {
            id: "klaargezet",
            label: "Dit zetten wij voor u klaar",
            content: (
              <Section
                id="klaargezet"
                title="Dit zetten wij voor u klaar"
                intro="Wij vullen alvast in wat wij weten. U controleert het en beslist zelf of u het verstuurt."
                items={prepared}
              />
            ),
          },
        ]
      : []),
    {
      id: "geregeld",
      label: "Dit regelen wij al voor u",
      content: (
        <Section
          id="geregeld"
          title="Dit regelen wij al voor u"
          intro="Hiervoor hoeft u niets aan te vragen."
          items={alreadyDone}
          icon="circle-check"
        />
      ),
    },
    {
      id: "bijhouden",
      label: "Dit houden wij voor u bij",
      content: (
        <Section
          id="bijhouden"
          title="Dit houden wij voor u bij"
          intro="Verandert er iets dat voor uw bedrijf belangrijk is? Dan laten wij het u weten."
          items={keepingTrack}
          icon="bel"
        />
      ),
    },
    {
      id: "gegevens",
      label: "Wat wij met uw gegevens doen",
      content: (
        <Section
          id="gegevens"
          title="Wat wij met uw gegevens doen"
          intro="Hier ziet u welke organisatie welke gegevens van uw bedrijf gebruikte."
          items={dataUse}
          icon="gegevensuitwisseling"
        />
      ),
    },
  ];
  const active = parts.find((part) => part.id === onderdeel) ?? parts[0];

  return (
    <>
      <Heading level={1}>Wat wij voor u doen</Heading>

      <div className="rhc-mox-card">
        <nav aria-label="Onderdelen van Wat wij voor u doen">
          <ul className="rhc-mox-tabs">
            {parts.map((part, index) => (
              <li key={part.id}>
                <Link
                  href={
                    index === 0
                      ? "/wat-wij-voor-u-doen"
                      : `/wat-wij-voor-u-doen?onderdeel=${part.id}`
                  }
                  className="rhc-mox-tab utrecht-link utrecht-link--html-a"
                  aria-current={part === active ? "page" : undefined}
                >
                  {part.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        {active.content}
      </div>
    </>
  );
};

export default WeDoPage;
