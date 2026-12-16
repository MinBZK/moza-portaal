import {
  Heading,
  Icon,
  LinkList,
  LinkListLink,
  Paragraph,
  VisuallyHidden,
} from "@/components/rhc";
import { VideoIcon } from "@/components/icons/videoIcon";

const CHANNELS = [
  { label: "E-mail", icon: <Icon icon="mail" /> },
  { label: "Contactformulier", icon: <Icon icon="file-pencil" /> },
  { label: "Telefoon", icon: <Icon icon="telefoon" /> },
  { label: "Beeldbellen", icon: <VideoIcon /> },
  { label: "Lokaal loket", icon: <Icon icon="persoon-aan-balie" /> },
  { label: "WhatsApp", icon: <Icon icon="tekstballonnen" /> },
];

/**
 * Card with the ways to contact an organisation. In the prototype every
 * channel links to `href`, such as the website of the organisation.
 */
const ContactCard = ({
  organisation,
  href,
  headingLevel = 3,
}: {
  organisation: string;
  href: string;
  headingLevel?: 2 | 3 | 4 | 5;
}) => (
  <div className="rhc-mox-card rhc-mox-card--bordered rhc-mox-stack rhc-mox-stack--md">
    <Heading level={headingLevel}>
      Komt u er niet uit, of hebt u vragen?
    </Heading>
    <Paragraph>Neem dan contact op met {organisation}.</Paragraph>
    <LinkList>
      {CHANNELS.map((channel) => (
        <LinkListLink key={channel.label} href={href} icon={channel.icon}>
          {channel.label}
          <VisuallyHidden>, {organisation}</VisuallyHidden>
        </LinkListLink>
      ))}
    </LinkList>
  </div>
);

export default ContactCard;
