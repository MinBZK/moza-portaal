"use client";

import { PersonaLink } from "@/app/(public)/_personaLink";
import { Heading, Paragraph } from "@/components/rhc";
import LoadingStatus from "@/components/LoadingStatus";
import type { BerichtenboxVariant } from "@/app/(public)/_flags/_featureFlags";
import type { DemoBericht } from "@/demo";
import { HuidigeKruimel } from "@/layouts/breadcrumb/huidigeKruimel";
import BerichtDetail from "./_berichtDetail";
import DemoBerichtInhoud from "./_demoBerichtInhoud";
import { useNieuweBerichten } from "./_demoSimulatie";

/** Een binnengedruppeld demo-bericht. Dat staat alleen in deze browser. */
const NieuwBericht = ({
  berichtId,
  berichten,
  variant,
}: {
  berichtId: string;
  berichten: DemoBericht[];
  variant: BerichtenboxVariant;
}) => {
  const nieuwe = useNieuweBerichten();
  if (nieuwe === null)
    return <LoadingStatus>Wij halen uw bericht op…</LoadingStatus>;

  const bericht = nieuwe.find((b) => b.id === berichtId);
  if (!bericht) {
    return (
      <>
        <Heading level={1}>Bericht niet gevonden</Heading>
        <Paragraph>Dit bericht staat niet (meer) in uw berichtenbox.</Paragraph>
        <Paragraph>
          <PersonaLink
            href="/berichtenbox"
            className="utrecht-link utrecht-link--html-a"
          >
            Naar uw berichtenbox
          </PersonaLink>
        </Paragraph>
      </>
    );
  }

  return (
    <>
      <HuidigeKruimel
        pad={`/berichtenbox/${encodeURIComponent(bericht.id)}`}
        label={bericht.onderwerp}
      />
      {/* De lijst van de server kent dit bericht niet; zonder het nieuwe bericht
          erbij weet BerichtDetail niet of het (on)gelezen is. */}
      <BerichtDetail
        berichten={[...nieuwe, ...berichten]}
        berichtId={bericht.id}
      >
        <DemoBerichtInhoud bericht={bericht} variant={variant} />
      </BerichtDetail>
    </>
  );
};

export default NieuwBericht;
