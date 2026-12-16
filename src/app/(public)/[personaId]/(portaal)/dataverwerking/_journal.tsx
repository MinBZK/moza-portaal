"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  DataSummary,
  DataSummaryItem,
  FormFieldSelect,
  Heading,
  Icon,
  Paragraph,
  SelectOption,
} from "@/components/rhc";
import PageNumberNavigation from "@/components/pageNumberNavigation";
import TimelineItem from "@/components/TimelineItem";
import { ListCheckIcon } from "@/components/icons/listCheckIcon";
import { MessageIcon } from "@/components/icons/messageIcon";
import { StampIcon } from "@/components/icons/stampIcon";
import type { DemoJournaalItem, DemoJournaalSoort } from "@/demo";

const PAGE_SIZE = 20;

const SOORTEN: Record<DemoJournaalSoort, string> = {
  zaak: "Zaken en besluiten",
  bericht: "Berichten",
  gegevens: "Gebruik van uw gegevens",
};

// Times in Dutch time, also when the server runs in UTC.
const timeZone = "Europe/Amsterdam";
const formatDate = new Intl.DateTimeFormat("nl-NL", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone,
});
const formatTime = new Intl.DateTimeFormat("nl-NL", {
  hour: "numeric",
  minute: "2-digit",
  timeZone,
});
const formatMonth = new Intl.DateTimeFormat("nl-NL", {
  month: "long",
  year: "numeric",
  timeZone,
});

const when = ({ tijdstip, metTijd }: DemoJournaalItem) => {
  const date = new Date(tijdstip);
  const day = formatDate.format(date);
  return metTijd
    ? `${day} om ${formatTime.format(date).replace(":", ".")} uur`
    : day;
};

const JournalEntry = ({
  item,
  website,
}: {
  item: DemoJournaalItem;
  website?: string;
}) => (
  <TimelineItem
    title={item.titel}
    status={
      item.besluit ? "ok" : item.soort === "gegevens" ? "neutral" : "info"
    }
    icon={
      item.besluit ? (
        <StampIcon />
      ) : item.soort === "gegevens" ? (
        <Icon icon="gegevensuitwisseling" />
      ) : item.soort === "bericht" ? (
        <MessageIcon />
      ) : (
        <ListCheckIcon />
      )
    }
    date={<time dateTime={item.tijdstip}>{when(item)}</time>}
  >
    {item.tekst?.map((alinea) => (
      <Paragraph key={alinea}>{alinea}</Paragraph>
    ))}
    <DataSummary appearance="column">
      <DataSummaryItem itemKey="Organisatie" itemValue={item.organisatie} />
      {item.gegevens?.map(({ soort, waarde }) => (
        <DataSummaryItem key={soort} itemKey={soort} itemValue={waarde} />
      ))}
      {item.soort === "gegevens" && (
        <DataSummaryItem
          itemKey="Waarvoor"
          itemValue={item.doel ?? "Niet bekend"}
        />
      )}
      {item.grondslag && (
        <DataSummaryItem itemKey="Op grond van" itemValue={item.grondslag} />
      )}
    </DataSummary>
    {item.link && (
      <Paragraph>
        <Link
          href={item.link.href}
          className="utrecht-link utrecht-link--html-a"
        >
          {item.link.text}
        </Link>
      </Paragraph>
    )}
    <Paragraph className="rhc-mox-small-text">
      Klopt dit niet?{" "}
      {website ? (
        <Link href={website} className="utrecht-link utrecht-link--html-a">
          Neem contact op met {item.organisatie}
        </Link>
      ) : (
        `Neem contact op met ${item.organisatie}`
      )}
      .
    </Paragraph>
  </TimelineItem>
);

/**
 * The journal: everything that happened, newest first and grouped by month.
 * With filters on kind and organisation, and a route to report a mistake at
 * every event.
 */
const Journal = ({
  items,
  websites,
  page,
}: {
  items: DemoJournaalItem[];
  /** Website per organisation, for "Klopt dit niet?". */
  websites: Record<string, string>;
  page: number;
}) => {
  const router = useRouter();
  const pathname = usePathname();
  const [soort, setSoort] = useState<DemoJournaalSoort | "">("");
  const [organisatie, setOrganisatie] = useState("");

  const organisaties = [...new Set(items.map((item) => item.organisatie))].sort(
    (a, b) => a.localeCompare(b, "nl"),
  );
  const filtered = items.filter(
    (item) =>
      (!soort || item.soort === soort) &&
      (!organisatie || item.organisatie === organisatie),
  );

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(Math.max(1, page), totalPages);
  const visible = filtered.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE,
  );

  const months = visible.reduce<
    { id: string; month: string; items: DemoJournaalItem[] }[]
  >((groups, item) => {
    const month = formatMonth.format(new Date(item.tijdstip));
    const last = groups.at(-1);
    if (last?.month === month) last.items.push(item);
    else
      groups.push({
        id: `maand-${item.tijdstip.slice(0, 7)}`,
        month,
        items: [item],
      });
    return groups;
  }, []);

  const toFirstPage = () => {
    if (currentPage !== 1) router.replace(pathname, { scroll: false });
  };

  return (
    <>
      <div className="rhc-mox-filters">
        <FormFieldSelect
          label="Soort"
          value={soort}
          onChange={(event) => {
            setSoort(event.target.value as DemoJournaalSoort | "");
            toFirstPage();
          }}
        >
          <SelectOption value="">Alles</SelectOption>
          {(Object.keys(SOORTEN) as DemoJournaalSoort[]).map((key) => (
            <SelectOption key={key} value={key}>
              {SOORTEN[key]}
            </SelectOption>
          ))}
        </FormFieldSelect>
        <FormFieldSelect
          label="Organisatie"
          value={organisatie}
          onChange={(event) => {
            setOrganisatie(event.target.value);
            toFirstPage();
          }}
        >
          <SelectOption value="">Alle organisaties</SelectOption>
          {organisaties.map((naam) => (
            <SelectOption key={naam} value={naam}>
              {naam}
            </SelectOption>
          ))}
        </FormFieldSelect>
      </div>
      <Paragraph className="rhc-mox-small-text" role="status">
        {filtered.length === 1
          ? "1 activiteit"
          : `${filtered.length} activiteiten`}
      </Paragraph>

      {filtered.length === 0 ? (
        <Paragraph>
          Er zijn geen activiteiten die passen bij uw keuze. Kies bij{" "}
          <strong>Soort</strong> of <strong>Organisatie</strong> een andere
          optie.
        </Paragraph>
      ) : (
        months.map(({ id, month, items: monthItems }) => (
          <section key={id} className="rhc-mox-stack" aria-labelledby={id}>
            <Heading level={2} id={id}>
              {month.charAt(0).toUpperCase() + month.slice(1)}
            </Heading>
            <ol className="rhc-mox-marker-list rhc-mox-timeline">
              {monthItems.map((item) => (
                <JournalEntry
                  key={item.id}
                  item={item}
                  website={websites[item.organisatie]}
                />
              ))}
            </ol>
          </section>
        ))
      )}

      {totalPages > 1 && (
        <PageNumberNavigation
          page={currentPage}
          totalPages={totalPages}
          maxVisiblePages={7}
        />
      )}
    </>
  );
};

export default Journal;
