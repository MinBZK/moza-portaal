import { ActionGroup } from "@/components/rhc";
import { PersonaLink } from "@/app/(public)/_personaLink";
import ShareButton from "@/components/ShareButton";
import { DigitalAssistantIcon } from "@/components/icons/digitalAssistantIcon";
import type { DemoSubsidie } from "@/demo";
import { BewaarKnop, NietRelevantKnop } from "@/components/save/saveActions";
import type { BewaarItem } from "@/components/save/useSaved";

/** Het item zoals Bewaard en "niet relevant" het opslaan. */
export const bewaarItemVan = (subsidie: DemoSubsidie): BewaarItem => ({
  sleutel: `subsidie:${subsidie.id}`,
  categorie: "Subsidies en financiering",
  titel: subsidie.titel,
  samenvatting: subsidie.samenvatting,
  href: `/subsidies/${subsidie.id}`,
});

/** Zelfde vraag als in moza-poc (assets/javascript/assistent-vraag.js). */
export const assistentLink = (subsidie: DemoSubsidie) =>
  `/digitale-assistent?vraag=${encodeURIComponent(
    `Kom ik in aanmerking voor “${subsidie.titel.trim()}”?`,
  )}`;

const SubsidieActies = ({ subsidie }: { subsidie: DemoSubsidie }) => {
  const item = bewaarItemVan(subsidie);
  return (
    // role vast: ActionGroup telt de children anders op server en client.
    <ActionGroup
      role="group"
      direction="row"
      className="mox-action-group rhc-mox-action-group-dense"
    >
      <BewaarKnop item={item} alsLink />
      <ShareButton
        title={subsidie.titel}
        text={subsidie.samenvatting}
        url={item.href}
      />
      {/* Een echte link (naar de assistent), met dezelfde opmaak. */}
      <PersonaLink
        href={assistentLink(subsidie)}
        className="utrecht-link-button"
      >
        <DigitalAssistantIcon />
        Vraag aan de digitale assistent
      </PersonaLink>
      <NietRelevantKnop item={item} alsLink />
    </ActionGroup>
  );
};

export default SubsidieActies;
