import type { Metadata } from "next";
import { Alert, Heading, Icon, Paragraph } from "@/components/rhc";
import { PersonaLink } from "@/app/(public)/_personaLink";
import PageNumberNavigation from "@/components/pageNumberNavigation";
import { getDemoWetten } from "@/demo";
import { getActievePersona } from "@/app/(public)/_persona";
import { RelevantItem } from "@/components/save/saveActions";
import WetActies, { bewaarItemVan } from "./_wetActies";
import WetGegevens from "./_wetGegevens";

export const metadata: Metadata = { title: "Wetten en regelgeving" };

const PER_PAGINA = 5;

const WettenPage = async ({
  searchParams,
}: {
  searchParams: Promise<{ pagina?: string }>;
}) => {
  const [persona, { pagina }] = await Promise.all([
    getActievePersona(),
    searchParams,
  ]);

  // Zoals in moza-poc: eerst de regels voor dit bedrijf, dan die voor de branche.
  const ids = [
    ...new Set([
      ...(persona?.homepageRegelgeving ?? []),
      ...(persona?.regelgeving ?? []),
    ]),
  ];
  const wetten = await getDemoWetten(ids);
  const totaalPaginas = Math.max(1, Math.ceil(wetten.length / PER_PAGINA));
  const huidigePagina = Math.min(
    Math.max(1, Number(pagina) || 1),
    totaalPaginas,
  );
  const opPagina = wetten.slice(
    (huidigePagina - 1) * PER_PAGINA,
    huidigePagina * PER_PAGINA,
  );

  return (
    <>
      <Heading level={1}>Wetten en regelgeving</Heading>

      <Alert type="info" closable>
        <Paragraph>
          Wetten en regelgeving die mogelijk betrekking hebben op uw bedrijf of
          branche, geselecteerd op basis van uw bedrijfsgegevens. Kies{" "}
          <strong>Bewaren</strong> of <strong>Niet relevant voor mij</strong>.
          Zo helpt u ons om betere suggesties te geven.
        </Paragraph>
      </Alert>

      {wetten.length === 0 && (
        <Paragraph>
          Er zijn nu geen wetten of regels voor uw bedrijf. Vraag de digitale
          assistent welke regels voor uw bedrijf gelden.
        </Paragraph>
      )}

      {opPagina.map((wet) => (
        <RelevantItem key={wet.id} item={bewaarItemVan(wet)}>
          <article className="rhc-mox-card" aria-labelledby={`kop-${wet.id}`}>
            <Heading level={2} id={`kop-${wet.id}`}>
              <PersonaLink
                href={`/wetten/${wet.id}`}
                className="utrecht-link utrecht-link--html-a"
              >
                {wet.titel}
                <Icon icon="chevron-right" />
              </PersonaLink>
            </Heading>
            <Paragraph>{wet.samenvatting}</Paragraph>
            <WetGegevens wet={wet} />
            <WetActies wet={wet} />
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

export default WettenPage;
