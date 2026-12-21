import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Heading, Icon, Paragraph } from "@/components/rhc";
import { PersonaLink } from "@/app/(public)/_personaLink";
import { getDemoWetById } from "@/demo";
import { HuidigeKruimel } from "@/layouts/breadcrumb/huidigeKruimel";
import { RelevantItem } from "@/components/save/saveActions";
import WetActies, { assistentLink, bewaarItemVan } from "../_wetActies";
import WetGegevens from "../_wetGegevens";

export const generateMetadata = async ({
  params,
}: {
  params: Promise<{ id: string; personaId: string }>;
}): Promise<Metadata> => {
  const wet = await getDemoWetById((await params).id);
  return { title: `${wet?.titel ?? "Wet"} - Wetten en regelgeving` };
};

const WetPage = async ({
  params,
}: {
  params: Promise<{ id: string; personaId: string }>;
}) => {
  const { id, personaId } = await params;
  const wet = await getDemoWetById(id);
  if (!wet) notFound();

  return (
    <>
      <HuidigeKruimel
        pad={`/${personaId}/wetten/${wet.id}`}
        label={wet.titel}
      />
      <Heading level={1}>{wet.titel}</Heading>
      <Paragraph>
        <PersonaLink
          href="/wetten"
          className="utrecht-link utrecht-link--html-a"
        >
          <Icon icon="chevron-left" />
          Terug naar Wetten en regelgeving
        </PersonaLink>
      </Paragraph>

      <RelevantItem item={bewaarItemVan(wet)}>
        <section className="rhc-mox-card" aria-label={wet.titel}>
          <Paragraph purpose="lead">{wet.samenvatting}</Paragraph>
          <WetGegevens wet={wet} detail />

          {wet.alinea.map((tekst) => (
            <Paragraph key={tekst}>{tekst}</Paragraph>
          ))}

          <Heading level={2}>Vragen over deze regel</Heading>
          <Paragraph>
            <PersonaLink
              href={assistentLink(wet)}
              className="utrecht-link utrecht-link--html-a"
            >
              Vraag aan de digitale assistent
            </PersonaLink>
            . Bijvoorbeeld: geldt deze regel voor uw bedrijf, en wat moet u dan
            doen?
          </Paragraph>

          <WetActies wet={wet} />

          <Paragraph>
            <a
              href={wet.href}
              rel="external"
              className="utrecht-button-link utrecht-button-link--html-a utrecht-button-link--primary-action"
            >
              {wet.websiteLabel}
              <Icon icon="externe-link" />
            </a>
          </Paragraph>
        </section>
      </RelevantItem>
    </>
  );
};

export default WetPage;
