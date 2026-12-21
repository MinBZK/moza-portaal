import { ArchiveIcon } from "@/components/icons/archiveIcon";
import { Icon } from "@/components/rhc";
import { PersonaLink } from "@/app/(public)/_personaLink";

/** Tabs Overzicht en Afgehandeld, zoals de tabs van de Berichtenbox. */
const ZakenTabs = ({ actief }: { actief: "lopend" | "afgehandeld" }) => (
  <nav aria-label="Lopende zaken">
    <ul className="rhc-mox-tabs">
      <li>
        <PersonaLink
          href="/lopendezaken"
          className="rhc-mox-tab utrecht-link utrecht-link--html-a"
          aria-current={actief === "lopend" ? "page" : undefined}
        >
          <Icon icon="activiteit" />
          Overzicht
        </PersonaLink>
      </li>
      <li>
        <PersonaLink
          href="/lopendezaken/afgehandeld"
          className="rhc-mox-tab utrecht-link utrecht-link--html-a"
          aria-current={actief === "afgehandeld" ? "page" : undefined}
        >
          <ArchiveIcon />
          Afgehandeld
        </PersonaLink>
      </li>
    </ul>
  </nav>
);

export default ZakenTabs;
