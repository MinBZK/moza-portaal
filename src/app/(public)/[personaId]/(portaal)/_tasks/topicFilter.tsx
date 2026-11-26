import Link from "next/link";
import { NumberBadge, VisuallyHidden } from "@/components/rhc";
import { TASK_TOPICS, type DemoTask, type DemoTaskTopic } from "@/demo";

export const isTaskTopic = (value?: string): value is DemoTaskTopic =>
  !!value && value in TASK_TOPICS;

/** Topic as a filter within an entry, not as a menu item. */
const TopicFilter = ({
  basePath,
  tasks,
  active,
  unit,
}: {
  basePath: string;
  tasks: DemoTask[];
  active?: DemoTaskTopic;
  /** What is counted, for screen readers: "taken", "regelingen". */
  unit: string;
}) => {
  const topics = (Object.keys(TASK_TOPICS) as DemoTaskTopic[]).filter((topic) =>
    tasks.some((task) => task.topic === topic),
  );
  if (topics.length < 2) return null;

  const options: { topic?: DemoTaskTopic; label: string; count: number }[] = [
    { label: "Alles", count: tasks.length },
    ...topics.map((topic) => ({
      topic,
      label: TASK_TOPICS[topic],
      count: tasks.filter((task) => task.topic === topic).length,
    })),
  ];

  return (
    <nav aria-label="Filter op onderwerp">
      <ul className="rhc-mox-tabs">
        {options.map(({ topic, label, count }) => (
          <li key={label}>
            <Link
              href={topic ? `${basePath}?onderwerp=${topic}` : basePath}
              className="rhc-mox-tab utrecht-link utrecht-link--html-a"
              aria-current={topic === active ? "page" : undefined}
            >
              {label}
              <span className="mox-badge-holder">
                <NumberBadge>{count}</NumberBadge>
                <VisuallyHidden>{unit}</VisuallyHidden>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default TopicFilter;
