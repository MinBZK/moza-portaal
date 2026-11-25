import type { Metadata } from "next";
import { AccordionProvider, Heading, Paragraph } from "@/components/rhc";
import { getDemoZaken, getDemoZakenVragen } from "@/demo";
import ZakenTabel from "./_zakenTabel";
import ZakenTabs from "./_zakenTabs";
import WithoutFlag from "@/app/(public)/_flags/withoutFlag";

export const metadata: Metadata = { title: "Lopende zaken" };

const LopendeZakenPage = async () => {
  const [zaken, vragen] = await Promise.all([
    getDemoZaken("lopend"),
    getDemoZakenVragen(),
  ]);

  return (
    <>
      <Heading level={1}>Lopende zaken</Heading>
      <div className="rhc-mox-card">
        <ZakenTabs actief="lopend" />
        <ZakenTabel zaken={zaken} soort="lopend" />
      </div>

      <WithoutFlag flag="mox_taakgerichteIngangen">
        <Heading level={2}>Veelgestelde vragen</Heading>
        <div className="mox-faq-card">
          <AccordionProvider
            headingLevel={3}
            sections={vragen.map(({ vraag, antwoord }) => ({
              label: vraag,
              body: <Paragraph>{antwoord}</Paragraph>,
            }))}
          />
        </div>
      </WithoutFlag>
    </>
  );
};

export default LopendeZakenPage;
