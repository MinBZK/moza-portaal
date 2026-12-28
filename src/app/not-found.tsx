import Link from "next/link";
import { Heading, Paragraph } from "@/components/rhc";
import PubliekeLayout from "./(public)/layout";

export default function NotFound() {
  return (
    <PubliekeLayout>
      <main id="hoofd-inhoud" className="utrecht-page-body">
        <Heading level={1}>Pagina niet gevonden</Heading>
        <div className="rhc-mox-card">
          <Paragraph>De pagina die u zoekt bestaat niet.</Paragraph>
          <Paragraph>
            <Link
              href="/"
              className="utrecht-button-link utrecht-button-link--html-a utrecht-button-link--primary-action"
            >
              Terug naar Home
            </Link>
          </Paragraph>
        </div>
      </main>
    </PubliekeLayout>
  );
}
