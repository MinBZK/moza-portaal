import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Heading, Icon, Paragraph } from "@/components/rhc";
import { PersonaLink } from "@/app/(public)/_personaLink";
import { getDemoSubsidieById } from "@/demo";
import { HuidigeKruimel } from "@/layouts/breadcrumb/huidigeKruimel";
import { RelevantItem } from "@/components/save/saveActions";
import SubsidieActies, {
  assistentLink,
  bewaarItemVan,
} from "../_subsidieActies";
import SubsidieGegevens from "../_subsidieGegevens";

export const generateMetadata = async ({
  params,
}: {
  params: Promise<{ id: string; personaId: string }>;
}): Promise<Metadata> => {
  const subsidie = await getDemoSubsidieById((await params).id);
  return {
    title: `${subsidie?.titel ?? "Subsidie"} - Subsidies en financiering`,
  };
};

const SubsidiePage = async ({
  params,
}: {
  params: Promise<{ id: string; personaId: string }>;
}) => {
  const { id, personaId } = await params;
  const subsidie = await getDemoSubsidieById(id);
  if (!subsidie) notFound();

  return (
    <>
      <HuidigeKruimel
        pad={`/${personaId}/subsidies/${subsidie.id}`}
        label={subsidie.titel}
      />
      <Heading level={1}>{subsidie.titel}</Heading>
      <Paragraph>
        <PersonaLink
          href="/subsidies"
          className="utrecht-link utrecht-link--html-a"
        >
          <Icon icon="chevron-left" />
          Terug naar Subsidies en financiering
        </PersonaLink>
      </Paragraph>

      <RelevantItem item={bewaarItemVan(subsidie)}>
        <section className="rhc-mox-card" aria-label={subsidie.titel}>
          <Paragraph purpose="lead">{subsidie.samenvatting}</Paragraph>
          <SubsidieGegevens subsidie={subsidie} />

          {subsidie.alinea.map((tekst) => (
            <Paragraph key={tekst}>{tekst}</Paragraph>
          ))}

          <Heading level={2}>Vragen over deze subsidie</Heading>
          <Paragraph>
            <PersonaLink
              href={assistentLink(subsidie)}
              className="utrecht-link utrecht-link--html-a"
            >
              Vraag aan de digitale assistent
            </PersonaLink>
            . Bijvoorbeeld: komt u in aanmerking voor deze subsidie, en wat moet
            u doen vóór de aanvraagperiode sluit?
          </Paragraph>

          <SubsidieActies subsidie={subsidie} />

          <Paragraph>
            <a
              href={subsidie.href}
              rel="external"
              className="utrecht-button-link utrecht-button-link--html-a utrecht-button-link--primary-action"
            >
              {subsidie.websiteLabel}
              <Icon icon="externe-link" />
            </a>
          </Paragraph>
        </section>
      </RelevantItem>
    </>
  );
};

export default SubsidiePage;
