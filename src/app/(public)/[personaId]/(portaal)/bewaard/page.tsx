import type { Metadata } from "next";
import { Heading, Paragraph, Alert } from "@/components/rhc";
import { PersonaLink } from "@/app/(public)/_personaLink";
import BewaardeItems from "./_bewaardeItems";
import SavedTabs from "./_savedTabs";

export const metadata: Metadata = { title: "Bewaarde items" };

const BewaardPage = async () => {
  return (
    <>
      <Heading level={1}>Bewaarde items</Heading>
      <div className="rhc-mox-card">
        <SavedTabs active="saved" />
        <BewaardeItems
          soort="bewaard"
          zonderCategorie="Digitale assistent"
          leeg={
            <Alert type="info" closable>
              <Paragraph>
                U heeft nog niets bewaard. Gebruik de knop{" "}
                <strong>Bewaren</strong> bij{" "}
                <PersonaLink
                  href="/subsidies"
                  className="utrecht-link utrecht-link--html-a"
                >
                  Subsidies en financiering
                </PersonaLink>
                ,{" "}
                <PersonaLink
                  href="/wetten"
                  className="utrecht-link utrecht-link--html-a"
                >
                  Wetten en regelgeving
                </PersonaLink>{" "}
                of{" "}
                <PersonaLink
                  href="/buurtberichten"
                  className="utrecht-link utrecht-link--html-a"
                >
                  Berichten over uw buurt
                </PersonaLink>
                .
              </Paragraph>
            </Alert>
          }
        />
      </div>
    </>
  );
};

export default BewaardPage;
