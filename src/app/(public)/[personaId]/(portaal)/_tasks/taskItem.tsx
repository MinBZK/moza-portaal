import { Fragment } from "react";
import Link from "next/link";
import {
  ActionGroup,
  DataSummary,
  DataSummaryItem,
  Paragraph,
  Icon,
  VisuallyHidden,
} from "@/components/rhc";
import TextBadge from "@/components/TextBadge";
import { TASK_TOPICS, type DemoTask } from "@/demo";
import { formatDatum } from "../berichtenbox/_formatDatum";

/** Status of a task as text badges. */
export const TaskBadges = ({ task }: { task: DemoTask }) => (
  <>
    {task.actionNeeded && (
      <TextBadge variant="warning">{task.actionNeeded}</TextBadge>
    )}
    {task.prepared && <TextBadge variant="info">Staat klaar</TextBadge>}
    {task.fit?.level === "good" && (
      <TextBadge variant="ok">Past goed bij uw bedrijf</TextBadge>
    )}
    {task.fit?.level === "maybe" && (
      <TextBadge>Mogelijk interessant</TextBadge>
    )}
  </>
);

/**
 * Everything about a task except its title. Without `badges` the badges are
 * left out, for when they already stand in the heading.
 */
export const TaskDetails = ({
  task,
  badges = true,
}: {
  task: DemoTask;
  badges?: boolean;
}) => (
  <div className="rhc-mox-stack rhc-mox-stack--md">
    {badges && (task.actionNeeded || task.prepared || task.fit) && (
      <div className="rhc-mox-cluster">
        <TaskBadges task={task} />
      </div>
    )}
    {/* A voluntary task explains what it brings; an obligation says why it applies. */}
    {task.fit && <Paragraph>{task.reason}</Paragraph>}
    <DataSummary appearance="column">
      <DataSummaryItem
        itemKey="Onderwerp"
        itemValue={TASK_TOPICS[task.topic]}
      />
      {!task.fit && (
        <DataSummaryItem
          itemKey="Waarom dit voor u geldt"
          itemValue={task.reason}
        />
      )}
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
    </DataSummary>
    {task.prepared && <Paragraph>{task.prepared}</Paragraph>}
    <ActionGroup>
      <Link
        href={task.href}
        className="utrecht-button-link utrecht-button-link--html-a utrecht-button-link--secondary-action"
      >
        {task.linkText}
        <Icon icon="chevron-right" />
      </Link>
    </ActionGroup>
    {task.options && (
      <Paragraph>
        Ook mogelijk:{" "}
        {task.options.map((option, index) => (
          <Fragment key={option.href}>
            {index > 0 && " of "}
            <Link
              href={option.href}
              className="utrecht-link utrecht-link--html-a"
            >
              {option.label.toLowerCase()}
              <VisuallyHidden> bij {task.title}</VisuallyHidden>
            </Link>
          </Fragment>
        ))}
        .
      </Paragraph>
    )}
    {task.legalBasis && (
      <Paragraph className="rhc-mox-small-text">
        Klopt deze taak niet?{" "}
        <Link href="/contact" className="utrecht-link utrecht-link--html-a">
          Neem contact met ons op
        </Link>
        .
      </Paragraph>
    )}
  </div>
);
