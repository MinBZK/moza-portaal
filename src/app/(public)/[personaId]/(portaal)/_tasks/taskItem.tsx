import Link from "next/link";
import {
  ActionGroup,
  DataSummary,
  DataSummaryItem,
  Heading,
  Paragraph,
  Icon,
} from "@/components/rhc";
import TextBadge from "@/components/TextBadge";
import { TASK_TOPICS, type DemoTask } from "@/demo";
import { formatDatum } from "../berichtenbox/_formatDatum";

/** One task in Wat u moet doen or Wat u kunt doen. The id is the anchor. */
const TaskItem = ({ task }: { task: DemoTask }) => (
  <article
    className="rhc-mox-stack rhc-mox-stack--md"
    id={task.id}
    aria-labelledby={`kop-${task.id}`}
  >
    <Heading level={3} id={`kop-${task.id}`}>
      {task.title}
    </Heading>
    {(task.actionNeeded || task.prepared || task.fit) && (
      <div className="rhc-mox-cluster">
        {task.actionNeeded && (
          <TextBadge variant="warning">{task.actionNeeded}</TextBadge>
        )}
        {task.prepared && <TextBadge variant="info">Staat klaar</TextBadge>}
        {task.fit?.level === "good" && (
          <TextBadge variant="ok">Past goed bij uw bedrijf</TextBadge>
        )}
        {task.fit?.level === "maybe" && (
          <TextBadge>Misschien interessant</TextBadge>
        )}
      </div>
    )}
    <Paragraph>{task.reason}</Paragraph>
    <DataSummary appearance="column">
      {task.deadline && (
        <DataSummaryItem
          itemKey="Uiterste datum"
          itemValue={formatDatum(task.deadline)}
        />
      )}
      {task.period && (
        <DataSummaryItem itemKey="Aanvraagperiode" itemValue={task.period} />
      )}
      <DataSummaryItem itemKey="Organisatie" itemValue={task.organisation} />
      {task.handledBy && (
        <DataSummaryItem itemKey="Wie doet het" itemValue={task.handledBy} />
      )}
      {task.legalBasis && (
        <DataSummaryItem itemKey="Op grond van" itemValue={task.legalBasis} />
      )}
      {task.fit && (
        <DataSummaryItem
          itemKey="Waarom u dit ziet"
          itemValue={task.fit.reason}
        />
      )}
      <DataSummaryItem
        itemKey="Onderwerp"
        itemValue={TASK_TOPICS[task.topic]}
      />
    </DataSummary>
    {task.prepared && <Paragraph>{task.prepared}</Paragraph>}
    {task.options && (
      <Paragraph>
        Ook mogelijk: {task.options.join(" of ").toLowerCase()}.
      </Paragraph>
    )}
    <ActionGroup>
      <Link
        href={task.href}
        className="utrecht-button-link utrecht-button-link--html-a utrecht-button-link--secondary-action"
      >
        {task.linkText}
        <Icon icon="chevron-right" />
      </Link>
    </ActionGroup>
    {task.legalBasis && (
      <Paragraph className="rhc-mox-small-text">
        <Link href="/contact" className="utrecht-link utrecht-link--html-a">
          Klopt deze taak niet? Neem contact met ons op
        </Link>
      </Paragraph>
    )}
  </article>
);

export default TaskItem;
