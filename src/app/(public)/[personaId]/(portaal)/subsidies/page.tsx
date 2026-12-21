import type { Metadata } from "next";
import { Alert, Heading, Icon, Paragraph } from "@/components/rhc";
import { PersonaLink } from "@/app/(public)/_personaLink";
import PageNumberNavigation from "@/components/pageNumberNavigation";
import { getDemoSubsidies } from "@/demo";
import { getActievePersona } from "@/app/(public)/_persona";
import { RelevantItem } from "@/components/save/saveActions";
import SubsidieActies, { bewaarItemVan } from "./_subsidieActies";
import SubsidieGegevens from "./_subsidieGegevens";

export const metadata: Metadata = { title: "Subsidies en financiering" };

const PER_PAGINA = 5;

const SubsidiesPage = async ({
  searchParams,
}: {
  searchParams: Promise<{ pagina?: string }>;
}) => {
  const [persona, { pagina }] = await Promise.all([
    getActievePersona(),
    searchParams,
  ]);

  // Zoals in moza-poc: eerst de subsidies voor dit bedrijf, dan die voor de branche.
  const ids = [
    ...new Set([
      ...(persona?.homepageSubsidies ?? []),
      ...(persona?.subsidies ?? []),
    ]),
  ];
  const subsidies = await getDemoSubsidies(ids);
  const totaalPaginas = Math.max(1, Math.ceil(subsidies.length / PER_PAGINA));
  const huidigePagina = Math.min(
    Math.max(1, Number(pagina) || 1),
    totaalPaginas,
  );
  const opPagina = subsidies.slice(
    (huidigePagina - 1) * PER_PAGINA,
    huidigePagina * PER_PAGINA,
  );

  return (
    <>
      <Heading level={1}>Subsidies en financiering</Heading>

      <Alert type="info" closable>
        <Paragraph>
          Subsidies en financiering waar u mogelijk voor in aanmerking komt,
          geselecteerd op basis van uw bedrijfsgegevens. Kies{" "}
          <strong>Bewaren</strong> of <strong>Niet relevant voor mij</strong>.
          Zo helpt u ons om betere suggesties te geven.
        </Paragraph>
      </Alert>

      {subsidies.length === 0 && (
        <Paragraph>
          Er zijn nu geen subsidies of financieringen voor uw bedrijf. Vraag de
          digitale assistent welke subsidies bij uw bedrijf passen.
        </Paragraph>
      )}

      {opPagina.map((subsidie) => (
        <RelevantItem key={subsidie.id} item={bewaarItemVan(subsidie)}>
          <article
            className="rhc-mox-card"
            aria-labelledby={`kop-${subsidie.id}`}
          >
            <Heading level={2} id={`kop-${subsidie.id}`}>
              <PersonaLink
                href={`/subsidies/${subsidie.id}`}
                className="utrecht-link utrecht-link--html-a"
              >
                {subsidie.titel}
                <Icon icon="chevron-right" />
              </PersonaLink>
            </Heading>
            <Paragraph>{subsidie.samenvatting}</Paragraph>
            <SubsidieGegevens subsidie={subsidie} />
            <SubsidieActies subsidie={subsidie} />
          </article>
        </RelevantItem>
      ))}

      {totaalPaginas > 1 && (
        <PageNumberNavigation
          page={huidigePagina}
          totalPages={totaalPaginas}
          maxVisiblePages={5}
        />
      )}
    </>
  );
};

export default SubsidiesPage;
