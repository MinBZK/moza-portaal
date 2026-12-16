import type { ReactNode } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  ActionGroup,
  Heading,
  Paragraph,
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableHeaderCell,
  TableRow,
  UnorderedList,
  UnorderedListItem,
  Icon,
} from "@/components/rhc";
import {
  getDemoCanTasks,
  getDemoMustTasks,
  getDemoRecentActivity,
  getDemoWeDoItems,
  getDemoZaken,
  type DemoGovernmentActivity,
  type DemoWeDoItem,
} from "@/demo";
import {
  getActieveOrganisatie,
  getActievePersona,
} from "@/app/(public)/_persona";
import { formatDatum } from "../berichtenbox/_formatDatum";
import PageSearch from "@/layouts/search";
import ZakenTabel from "../lopendezaken/_zakenTabel";

export const metadata: Metadata = { title: "Wat wij voor u doen" };

const ItemGrid = ({ items }: { items: DemoWeDoItem[] }) => (
  <ul className="rhc-mox-card-grid rhc-mox-card-grid--stacked">
    {items.map((item) => (
      <li key={item.id} className="rhc-mox-card rhc-mox-card--bordered">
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

/** A group of items, as cards. */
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
    <Heading level={2} id={id} className="rhc-mox-group-heading">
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
const ActivitySection = ({
  id,
  title,
  intro,
  items,
  link,
  table,
  children,
}: {
  id: string;
  title: string;
  intro: string;
  items: DemoGovernmentActivity[];
  link?: { href: string; text: string };
  /** Show the items as a table of data use. */
  table?: "data-use";
  /** Own content instead of the items, such as the cases table. */
  children?: ReactNode;
}) => (
  <section className="rhc-mox-stack" aria-labelledby={id}>
    <Heading level={2} id={id} className="rhc-mox-group-heading">
      {title}
    </Heading>
    <Paragraph>{intro}</Paragraph>
    {children}
    {items.length > 0 && table === "data-use" && (
      <div className="rhc-mox-table-container">
        <Table>
          <caption className="rhc-visually-hidden">{title}</caption>
          <TableHeader>
            <TableRow>
              <TableHeaderCell scope="col">Datum</TableHeaderCell>
              <TableHeaderCell scope="col">Organisatie</TableHeaderCell>
              <TableHeaderCell scope="col">Gebruikte gegevens</TableHeaderCell>
            </TableRow>
          </TableHeader>
          <TableBody>
            {items.map((item) => (
              <TableRow key={item.id}>
                <TableCell className="rhc-mox-table-cell-date">
                  <time dateTime={item.date}>{dateText(item.date)}</time>
                </TableCell>
                <TableCell>{item.organisation}</TableCell>
                <TableCell>{item.data}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    )}
    {items.length > 0 && !table && (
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
    cases,
  ] = await Promise.all([
    getDemoMustTasks(organisation),
    getDemoCanTasks(),
    getDemoWeDoItems(),
    getDemoRecentActivity(organisation),
    getDemoZaken("lopend"),
  ]);

  // A prepared task stays in its own entry; this only points to it.
  const preparable: (DemoWeDoItem & { onRequest: boolean })[] = [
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
            onRequest: Boolean(task.preparedOnRequest),
          },
        ]
      : [],
  );
  const prepared = preparable.filter((item) => !item.onRequest);
  const onRequest = preparable.filter((item) => item.onRequest);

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
                intro="Dit deden organisaties met de gegevens van uw bedrijf:"
                items={recent}
                table="data-use"
                link={{
                  href: "/dataverwerking",
                  text: "Activiteiten",
                }}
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
          intro="Hier werken organisaties nu aan. Vraagt een zaak iets van u, dan ziet u dat bij de status."
          items={[]}
          link={{ href: "/lopendezaken", text: "Lopende zaken" }}
        >
          <ZakenTabel zaken={cases} soort="lopend" />
        </ActivitySection>
      ),
    },
    ...(preparable.length > 0
      ? [
          {
            id: "klaargezet",
            label: "Dit zetten wij voor u klaar",
            content: (
              <div className="rhc-mox-stack rhc-mox-stack--2xl">
                {prepared.length > 0 && (
                  <Section
                    id="klaargezet"
                    title="Dit zetten wij voor u klaar"
                    intro="Wij vullen alvast in wat wij weten. U controleert het en beslist zelf of u het verstuurt."
                    items={prepared}
                  />
                )}
                {onRequest.length > 0 && (
                  <Section
                    id="op-verzoek"
                    title="Dit kunnen wij voor u klaarzetten"
                    intro="Alleen als u daarom vraagt of toestemming geeft. U ziet dan eerst welke gegevens wij gebruiken en van welke organisatie die komen."
                    items={onRequest}
                  />
                )}
              </div>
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
        />
      ),
    },
  ];
  const active = parts.find((part) => part.id === onderdeel) ?? parts[0];

  return (
    <>
      <Heading level={1}>Wat wij voor u doen</Heading>
      <PageSearch />

      <div className="rhc-mox-card rhc-mox-grid--gap-2xl">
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
