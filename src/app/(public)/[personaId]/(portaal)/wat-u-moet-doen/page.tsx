import type { Metadata } from "next";
import {
  Heading,
  Paragraph,
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableHeaderCell,
  TableRow,
} from "@/components/rhc";
import {
  getDemoDoneTasks,
  getDemoMustTasks,
  type DemoDoneTask,
  type DemoTask,
} from "@/demo";
import {
  getActieveOrganisatie,
  getActievePersona,
} from "@/app/(public)/_persona";
import { formatDatum } from "../berichtenbox/_formatDatum";
import TaskItem from "../_tasks/taskItem";
import TopicFilter, { isTaskTopic } from "../_tasks/topicFilter";

export const metadata: Metadata = { title: "Wat u moet doen" };

const TaskSection = ({
  id,
  title,
  tasks,
}: {
  id: string;
  title: string;
  tasks: DemoTask[];
}) =>
  tasks.length > 0 && (
    <section className="rhc-mox-stack" aria-labelledby={id}>
      <Heading level={2} id={id}>
        {title}
      </Heading>
      {tasks.map((task) => (
        <TaskItem key={task.id} task={task} />
      ))}
    </section>
  );

/** The start of a history: obligations that are done, and by whom. */
const DoneSection = ({ tasks }: { tasks: DemoDoneTask[] }) =>
  tasks.length > 0 && (
    <section className="rhc-mox-stack" aria-labelledby="al-gedaan">
      <Heading level={2} id="al-gedaan">
        Al gedaan
      </Heading>
      <div className="rhc-mox-table-container">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHeaderCell scope="col">Taak</TableHeaderCell>
              <TableHeaderCell scope="col">Gedaan op</TableHeaderCell>
              <TableHeaderCell scope="col">Door</TableHeaderCell>
              <TableHeaderCell scope="col">Organisatie</TableHeaderCell>
            </TableRow>
          </TableHeader>
          <TableBody>
            {tasks.map((task) => (
              <TableRow key={task.id}>
                <TableCell>{task.title}</TableCell>
                <TableCell className="rhc-mox-table-cell-date">
                  {formatDatum(task.date)}
                </TableCell>
                <TableCell>{task.handledBy}</TableCell>
                <TableCell>{task.organisation}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </section>
  );

/** Obligations of this business, the earliest deadline first. */
const MustPage = async ({
  searchParams,
}: {
  searchParams: Promise<{ onderwerp?: string }>;
}) => {
  const [{ onderwerp }, organisation] = await Promise.all([
    searchParams,
    getActievePersona().then(getActieveOrganisatie),
  ]);
  const [tasks, doneTasks] = await Promise.all([
    getDemoMustTasks(organisation),
    getDemoDoneTasks(organisation),
  ]);
  const topic = isTaskTopic(onderwerp) ? onderwerp : undefined;
  const shown = topic ? tasks.filter((task) => task.topic === topic) : tasks;

  return (
    <>
      <Heading level={1}>Wat u moet doen</Heading>
      <Paragraph>
        Dit moet uw bedrijf volgens de wet regelen. Wat het eerst moet, staat
        bovenaan.
      </Paragraph>

      <div className="rhc-mox-card">
        <TopicFilter
          basePath="/wat-u-moet-doen"
          tasks={tasks}
          active={topic}
          unit="taken"
        />

        {shown.length === 0 && (
          <Paragraph>
            Bij dit onderwerp hoeft u nu niets te doen. Kies een ander onderwerp
            of bekijk alles.
          </Paragraph>
        )}
        <TaskSection
          id="met-datum"
          title="Met een uiterste datum"
          tasks={shown.filter((task) => task.deadline)}
        />
        <TaskSection
          id="zonder-datum"
          title="Zonder vaste datum"
          tasks={shown.filter((task) => !task.deadline)}
        />
        {!topic && <DoneSection tasks={doneTasks} />}
      </div>
    </>
  );
};

export default MustPage;
