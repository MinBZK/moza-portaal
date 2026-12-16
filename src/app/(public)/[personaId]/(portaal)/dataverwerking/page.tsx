import type { Metadata } from "next";
import { Heading, Paragraph, AccordionProvider } from "@/components/rhc";
import Link from "next/link";
import {
  getDemoJournaal,
  getDemoOrganisatieWebsite,
  getDemoPersona,
  getDemoVerwerkingVragen,
} from "@/demo";
import { getActieveOrganisatie } from "@/app/(public)/_persona";
import Journal from "./_journal";
import WithFlag from "@/app/(public)/_flags/withFlag";
import PageSearch from "@/layouts/search";

export const metadata: Metadata = { title: "Activiteiten" };

const DataverwerkingPage = async ({
  params,
  searchParams,
}: {
  params: Promise<{ personaId: string }>;
  searchParams: Promise<{ pagina?: string }>;
}) => {
  const { pagina } = await searchParams;
  const persona = await getDemoPersona((await params).personaId);
  const organisatie = await getActieveOrganisatie(persona);
  const [journaal, vragen] = await Promise.all([
    getDemoJournaal(persona?.id, organisatie),
    getDemoVerwerkingVragen(),
  ]);
  const websites = Object.fromEntries(
    [...new Set(journaal.map((item) => item.organisatie))].flatMap((naam) => {
      const website = getDemoOrganisatieWebsite(naam);
      return website ? [[naam, website]] : [];
    }),
  );

  return (
    <>
      <Heading level={1}>Activiteiten</Heading>
      <PageSearch />
      <Paragraph>
        Hier ziet u wat overheidsorganisaties voor en met uw bedrijf deden. De
        nieuwste activiteit staat bovenaan. U ziet besluiten, stappen in uw
        zaken, berichten en wie uw gegevens gebruikte, en waarvoor.
      </Paragraph>

      <div className="rhc-mox-card rhc-mox-stack rhc-mox-stack--2xl">
        <Journal
          items={journaal}
          websites={websites}
          page={Number(pagina) || 1}
        />
      </div>

      <Paragraph>
        Klopt er iets niet? Neem contact op met de organisatie bij die
        activiteit. Gaat het om het gebruik van uw gegevens en komt u er samen
        niet uit? Dan kunt u een klacht indienen bij de{" "}
        <Link
          href="https://www.autoriteitpersoonsgegevens.nl"
          className="utrecht-link utrecht-link--html-a"
        >
          Autoriteit Persoonsgegevens
        </Link>
        .
      </Paragraph>

      <WithFlag flag="mox_onderwerpenMenu">
        <Heading level={2}>Veelgestelde vragen</Heading>
        <div className="mox-accordion-card">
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

export default DataverwerkingPage;
