import type { Metadata } from "next";
import Link from "next/link";
import {
  Heading,
  Paragraph,
  UnorderedList,
  UnorderedListItem,
} from "@/components/rhc";
import { getDemoCanTasks, getDemoMustTasks } from "@/demo";
import {
  getActieveOrganisatie,
  getActievePersona,
} from "@/app/(public)/_persona";
import TaskItem from "../_tasks/taskItem";
import TopicFilter, { isTaskTopic } from "../_tasks/topicFilter";

export const metadata: Metadata = { title: "Wat u kunt doen" };

/** Voluntary things that bring money, room or help. */
const CanPage = async ({
  searchParams,
}: {
  searchParams: Promise<{ onderwerp?: string }>;
}) => {
  const [{ onderwerp }, persona] = await Promise.all([
    searchParams,
    getActievePersona(),
  ]);
  const [mustTasks, tasks] = await Promise.all([
    getActieveOrganisatie(persona).then(getDemoMustTasks),
    getDemoCanTasks(
      [
        ...new Set([
          ...(persona?.homepageSubsidies ?? []),
          ...(persona?.subsidies ?? []),
        ]),
      ],
      persona?.homepageSubsidies,
    ),
  ]);
  const topic = isTaskTopic(onderwerp) ? onderwerp : undefined;
  const shown = topic ? tasks.filter((task) => task.topic === topic) : tasks;
  const prepared = shown.filter((task) => task.prepared);
  const fitting = shown.filter((task) => !task.prepared);
  // Room around an obligation stays with that task; this only points to it.
  const withOptions = mustTasks.filter((task) => task.options);

  return (
    <>
      <Heading level={1}>Wat u kunt doen</Heading>

      <div className="rhc-mox-card">
        <TopicFilter
          basePath="/wat-u-kunt-doen"
          tasks={tasks}
          active={topic}
          unit="regelingen"
        />

        {prepared.length > 0 && (
          <section className="rhc-mox-stack" aria-labelledby="klaargezet">
            <Heading level={2} id="klaargezet">
              Voor u klaargezet
            </Heading>
            {prepared.map((task) => (
              <TaskItem key={task.id} task={task} />
            ))}
          </section>
        )}

        {fitting.length > 0 && (
          <section className="rhc-mox-stack" aria-labelledby="past-bij-u">
            <Heading level={2} id="past-bij-u">
              Past bij uw bedrijf
            </Heading>
            {fitting.map((task) => (
              <TaskItem key={task.id} task={task} />
            ))}
          </section>
        )}

        {shown.length === 0 && (
          <Paragraph>
            Er is nu niets bij dit onderwerp. Kies een ander onderwerp, of vraag
            de digitale assistent welke regelingen bij uw bedrijf passen.
          </Paragraph>
        )}

        {!topic && withOptions.length > 0 && (
          <section className="rhc-mox-stack" aria-labelledby="meer-tijd">
            <Heading level={2} id="meer-tijd">
              Meer tijd of bezwaar bij iets wat moet
            </Heading>
            <Paragraph>
              Bij sommige verplichtingen kunt u uitstel vragen of bezwaar maken.
              U vindt die mogelijkheid bij de taak in{" "}
              <strong>Wat u moet doen</strong>.
            </Paragraph>
            <UnorderedList>
              {withOptions.map((task) => (
                <UnorderedListItem key={task.id}>
                  <Link
                    href={`/wat-u-moet-doen#${task.id}`}
                    className="utrecht-link utrecht-link--html-a"
                  >
                    {task.title}
                  </Link>
                  : {task.options?.join(" of ").toLowerCase()}
                </UnorderedListItem>
              ))}
            </UnorderedList>
          </section>
        )}
      </div>
    </>
  );
};

export default CanPage;
