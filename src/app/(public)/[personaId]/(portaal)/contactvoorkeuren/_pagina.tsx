import { Heading, Paragraph, AccordionProvider } from "@/components/rhc";
import Link from "next/link";
import {
  getDemoContactorganisaties,
  getDemoContactvragen,
  getDemoProfielIdentiteit,
} from "@/demo";
import Contactgegevens from "./_contactgegevens";
import Organisaties from "./_organisaties";
import Kanalen from "./_kanalen";
import WithFlag from "@/app/(public)/_flags/withFlag";
import PageSearch from "@/layouts/search";

const tabs = [
  { soort: "zakelijk", label: "Zakelijk", href: "/contactvoorkeuren" },
  { soort: "prive", label: "Privé", href: "/contactvoorkeuren/prive" },
] as const;

/** Contactvoorkeuren, met de contactgegevens zakelijk of privé. */
const ContactvoorkeurenPagina = async ({
  soort,
}: {
  soort: "zakelijk" | "prive";
}) => {
  const [identiteit, zakelijk, organisaties, vragen] = await Promise.all([
    getDemoProfielIdentiteit(soort),
    // Communicatiekanalen horen bij de onderneming.
    getDemoProfielIdentiteit("zakelijk"),
    getDemoContactorganisaties(),
    getDemoContactvragen(),
  ]);

  return (
    <>
      <Heading level={1}>Contactvoorkeuren</Heading>
      <PageSearch />
      <Paragraph>
        Uw contactgegevens en de organisaties die deze mogen gebruiken.
      </Paragraph>
      <section
        className="rhc-mox-card rhc-mox-row-gap"
        aria-labelledby="contactgegevens"
      >
        <Heading level={2} id="contactgegevens">
          Contactgegevens
        </Heading>
        <Paragraph>
          Uw contactgegevens bij organisaties waarmee u uw gegevens centraal
          deelt. U kunt ze hier direct aanpassen.
        </Paragraph>
        <nav aria-label="Soort contactgegevens">
          <ul className="rhc-mox-tabs">
            {tabs.map((tab) => (
              <li key={tab.soort}>
                <Link
                  href={tab.href}
                  aria-current={tab.soort === soort ? "page" : undefined}
                  className="rhc-mox-tab utrecht-link utrecht-link--html-a"
                >
                  {tab.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <Contactgegevens {...identiteit} />
      </section>

      <div className="rhc-mox-card">
        <Heading level={2}>Aangesloten organisaties</Heading>
        <Organisaties organisaties={organisaties} />
      </div>

      <div className="rhc-mox-card">
        <Heading level={2}>Hoe organisaties contact opnemen</Heading>
        <Paragraph>
          Hoe wilt u dat overheidsorganisaties standaard contact met u opnemen
          als dat nodig is?
        </Paragraph>
        <Kanalen {...zakelijk} />
      </div>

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

export default ContactvoorkeurenPagina;
