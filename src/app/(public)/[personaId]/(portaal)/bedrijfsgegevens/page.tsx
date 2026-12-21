import type { Metadata } from "next";
import {
  Heading,
  Paragraph,
  DataSummary,
  DataSummaryItem,
  ActionGroup,
  AccordionProvider,
} from "@/components/rhc";
import { PersonaLink } from "@/app/(public)/_personaLink";
import {
  getDemoOndernemingsgegevens,
  getDemoOndernemingsonderdelen,
  getDemoOndernemingsvragen,
  getDemoPersona,
} from "@/demo";
import { getActieveOrganisatie } from "@/app/(public)/_persona";

export const metadata: Metadata = { title: "Bedrijfsgegevens" };

const OndernemingsgegevensPage = async ({
  params,
}: {
  params: Promise<{ personaId: string }>;
}) => {
  const { personaId } = await params;
  const persona = await getDemoPersona(personaId);
  const [gegevens, onderdelen, vragen] = await Promise.all([
    getActieveOrganisatie(persona).then((organisatie) =>
      getDemoOndernemingsgegevens(organisatie),
    ),
    getDemoOndernemingsonderdelen(),
    getDemoOndernemingsvragen(),
  ]);

  return (
    <>
      <Heading level={1}>Bedrijfsgegevens</Heading>
      <Paragraph>
        Dit weet de overheid over uw bedrijf. De gegevens komen van de KVK en de
        Belastingdienst.
      </Paragraph>

      <div className="rhc-mox-card">
        <Heading level={2}>Algemeen</Heading>
        <DataSummary appearance="column" className="rhc-data-summary--columns">
          {gegevens.map(({ label, waarde, href }) =>
            href ? (
              <div key={label} className="rhc-data-summary__item">
                <dt className="rhc-data-summary__item-key">{label}</dt>
                <dd className="rhc-data-summary__item-value">
                  <PersonaLink
                    href={href}
                    className="utrecht-link utrecht-link--html-a"
                  >
                    {waarde}
                  </PersonaLink>
                </dd>
              </div>
            ) : (
              <DataSummaryItem key={label} itemKey={label} itemValue={waarde} />
            ),
          )}
        </DataSummary>

        <Paragraph>
          Uw contactgegevens staan bij{" "}
          <PersonaLink
            href="/contactvoorkeuren"
            className="utrecht-link utrecht-link--html-a"
          >
            Contactvoorkeuren
          </PersonaLink>
          .
        </Paragraph>
      </div>

      <Heading level={2}>Meer over uw bedrijf</Heading>
      <div className="rhc-grid">
        {onderdelen.map(({ id, titel, beschrijving, href }) => (
          <section
            key={id}
            className="rhc-mox-card rhc-grid__cell rhc-grid__cell-t-6"
            aria-labelledby={`onderdeel-${id}`}
          >
            <Heading level={3} id={`onderdeel-${id}`}>
              {titel}
            </Heading>
            <Paragraph>{beschrijving}</Paragraph>
            <ActionGroup>
              <PersonaLink
                href={href}
                className="utrecht-button-link utrecht-button-link--html-a utrecht-button-link--primary-action"
              >
                Naar {titel}
              </PersonaLink>
            </ActionGroup>
          </section>
        ))}
      </div>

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
    </>
  );
};

export default OndernemingsgegevensPage;
