"use client";

import { useQuery } from "@tanstack/react-query";
import {
  DataSummary,
  DataSummaryItem,
  Heading,
  Paragraph,
} from "@/components/rhc";
import LoadingStatus from "@/components/LoadingStatus";
import { GetBasisprofielByKvkNummer } from "@/network/kvk/basisprofiel/fetchers/getBasisprofielByKvkNummer";
import { format, isValid, parse } from "date-fns";
import { nl } from "date-fns/locale";
import PageSearch from "@/layouts/search";

const formatDateString = (dateString: string | null | undefined): string => {
  if (!dateString) return "-";
  const date = parse(dateString, "yyyyMMdd", new Date());
  return isValid(date)
    ? format(date, "d MMMM yyyy", { locale: nl })
    : dateString;
};

const Bedrijfsgegevens = ({ kvk }: { kvk: string }) => {
  const { data: profiel, isFetching } = useQuery({
    queryKey: ["basisprofiel", kvk],
    queryFn: () => GetBasisprofielByKvkNummer(kvk),
  });

  if (isFetching) {
    return (
      <>
        <Heading level={1}>Bedrijfsgegevens</Heading>
        <PageSearch />
        <div className="rhc-mox-card rhc-mox-stack rhc-mox-stack--2xl">
          <Heading level={2}>Algemeen</Heading>
          <Paragraph>
            Dit zijn de gegevens die bij de overheid bekend zijn over uw
            organisatie.
          </Paragraph>
          <LoadingStatus>Wij halen uw bedrijfsgegevens op…</LoadingStatus>
        </div>
      </>
    );
  }

  if (!profiel) {
    throw new Error("Server-side error occurred");
  }

  const gegevens = [
    { label: "Handelsnaam", waarde: profiel.naam },
    { label: "KVK-nummer", waarde: profiel.kvkNummer },
    {
      label: "Rechtspersonen en Samenwerkingsverbanden Informatienummer (RSIN)",
      waarde: profiel._embedded?.eigenaar?.rsin ?? "-",
    },
    { label: "Btw-nummer", waarde: "-" },
    {
      label: "Startdatum",
      waarde: formatDateString(profiel.formeleRegistratiedatum),
    },
    {
      label: "Rechtsvorm",
      waarde: profiel._embedded?.eigenaar?.rechtsvorm ?? "-",
    },
    {
      label: "Aantal werkzame personen",
      waarde: profiel.totaalWerkzamePersonen,
    },
  ];

  return (
    <>
      <Heading level={1}>Bedrijfsgegevens</Heading>
      <PageSearch />
      <div className="rhc-mox-card rhc-mox-stack rhc-mox-stack--2xl">
        <Heading level={2}>Algemene gegevens</Heading>
        <Paragraph>
          Dit zijn de gegevens die bij de overheid bekend zijn over uw
          organisatie.
        </Paragraph>
        <DataSummary appearance="column" className="rhc-data-summary--columns">
          {gegevens.map(({ label, waarde }) => (
            <DataSummaryItem
              key={label}
              itemKey={label}
              itemValue={String(waarde ?? "")}
            />
          ))}
        </DataSummary>
        <Paragraph>Bron: KVK</Paragraph>
      </div>
    </>
  );
};

export default Bedrijfsgegevens;
