import { Fragment } from "react";
import Link from "next/link";
import {
  ActionGroup,
  Alert,
  DataSummary,
  DataSummaryItem,
  Paragraph,
  Icon,
  VisuallyHidden,
} from "@/components/rhc";
import ContactCard from "@/components/ContactCard";
import TextBadge from "@/components/TextBadge";
import {
  deadlineStatus,
  getDemoOrganisatieWebsite,
  TASK_TOPICS,
  type DemoTask,
} from "@/demo";
import { formatDatum } from "../berichtenbox/_formatDatum";

/** Text of a near deadline, such as "Nog 3 dagen". */
const daysLeft = (days: number) =>
  days === 0 ? "Vandaag" : days === 1 ? "Nog 1 dag" : `Nog ${days} dagen`;

/** Whether a task has any badge. */
export const hasBadges = (task: DemoTask) =>
  Boolean(
    deadlineStatus(task.deadline) ||
    task.actionNeeded ||
    task.prepared ||
    task.fit,
  );

/** Status of a task as text badges; a past or near deadline first. */
export const TaskBadges = ({ task }: { task: DemoTask }) => {
  const deadline = deadlineStatus(task.deadline);
  return (
    <>
      {deadline?.late && <TextBadge variant="error">Te laat</TextBadge>}
      {deadline && !deadline.late && (
        <TextBadge variant="warning">{daysLeft(deadline.days)}</TextBadge>
      )}
      {task.actionNeeded && (
        <TextBadge variant="warning">{task.actionNeeded}</TextBadge>
      )}
      {task.prepared &&
        (task.preparedOnRequest ? (
          <TextBadge>Klaarzetten mogelijk</TextBadge>
        ) : (
          <TextBadge variant="ok">Staat klaar</TextBadge>
        ))}
      {task.fit?.level === "good" && (
        <TextBadge variant="ok">Past goed bij uw bedrijf</TextBadge>
      )}
      {task.fit?.level === "maybe" && (
        <TextBadge>Mogelijk interessant</TextBadge>
      )}
    </>
  );
};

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
}) => {
  const website = getDemoOrganisatieWebsite(task.organisation);
  return (
    <div className="rhc-mox-stack rhc-mox-stack--md">
      {deadlineStatus(task.deadline)?.late && task.deadline && (
        <Alert type="error">
          <Paragraph>
            De uiterste datum was {formatDatum(task.deadline)}. Doe het zo snel
            mogelijk. Lukt dat niet? Neem dan contact op met {task.organisation}
            .
          </Paragraph>
        </Alert>
      )}
      {badges && hasBadges(task) && (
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
        <div className="rhc-task-options">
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
        </div>
      )}
      <ContactCard
        organisation={website ? task.organisation : "MijnOverheid Zakelijk"}
        href={website ?? "/contact"}
        headingLevel={4}
      />
    </div>
  );
};
