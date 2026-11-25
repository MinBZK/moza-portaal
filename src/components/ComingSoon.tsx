import {
  Heading,
  Paragraph,
  Alert,
  UnorderedList,
  UnorderedListItem,
  AccordionProvider,
} from "@/components/rhc";
import WithoutFlag from "@/app/(public)/_flags/withoutFlag";

export type Question = { question: string; answer: string };

/**
 * Page content for a section that does not work yet: what it will be and
 * answers to frequently asked questions.
 */
const ComingSoon = ({
  title,
  summary,
  expectations,
  questions,
}: {
  title: string;
  summary: string;
  expectations: string[];
  questions: Question[];
}) => (
  <>
    <Heading level={1}>{title}</Heading>

    <Alert type="info">
      <Paragraph>Binnenkort beschikbaar</Paragraph>
      <Paragraph>{summary}</Paragraph>
    </Alert>

    <div className="rhc-mox-card">
      <Heading level={2}>Wat u straks kunt doen</Heading>
      <UnorderedList>
        {expectations.map((expectation) => (
          <UnorderedListItem key={expectation}>{expectation}</UnorderedListItem>
        ))}
      </UnorderedList>
    </div>

    <WithoutFlag flag="mox_taakgerichteIngangen">
      <Heading level={2}>Veelgestelde vragen</Heading>
      <div className="mox-faq-card">
        <AccordionProvider
          headingLevel={3}
          sections={questions.map(({ question, answer }) => ({
            label: question,
            body: <Paragraph>{answer}</Paragraph>,
          }))}
        />
      </div>
    </WithoutFlag>
  </>
);

export default ComingSoon;
