import Image from "next/image";
import Link from "next/link";
import { VisuallyHidden } from "@/components/rhc";
import V1DigidShell, { V1DigidSupport } from "../_components/V1DigidShell";
import KoppelcodeForm from "../_koppelcodeForm";

export const metadata = {
  title: "DigiD: Inloggen met de DigiD app",
};

export default function V1DigidAppPage() {
  return (
    <V1DigidShell
      footer={
        <footer className="rhc-v1-digid__footer">
          <V1DigidSupport heading="Heeft u vragen of opmerkingen?" />
        </footer>
      }
    >
      <main
        id="hoofd-inhoud"
        className="rhc-v1-digid__main rhc-v1-digid__main--code"
      >
        <div className="rhc-v1-digid__content">
          <section className="rhc-v1-digid__code-card">
            <div className="rhc-v1-digid__code-content">
              <h1>
                <Image
                  src="/v1/digid/digid-logo.svg"
                  alt=""
                  width={40}
                  height={40}
                  unoptimized
                />
                <span>
                  <strong>Inloggen bij</strong>
                  <br />
                  Mijn DigiD
                </span>
              </h1>
              <p className="rhc-v1-digid__step">
                Stap <strong>1 van 3</strong>
              </p>
              <h2>Open de DigiD-app en voer uw pincode in</h2>
              <KoppelcodeForm />
              <p className="rhc-v1-digid__app-link">
                <Link
                  href="https://www.digid.nl/over-digid/app/"
                  target="_blank"
                  rel="external noopener noreferrer"
                >
                  Nog geen DigiD-app? Lees hoe u de DigiD-app installeert en
                  activeert
                  <VisuallyHidden> (opent in een nieuw tabblad)</VisuallyHidden>
                </Link>
              </p>
            </div>
            <picture className="rhc-v1-digid__illustration">
              <source
                media="(max-width: 767px)"
                srcSet="/v1/digid/koppelcode-mobile.svg"
              />
              <Image
                src="/v1/digid/koppelcode.svg"
                alt="Voorbeeld van een koppelcode in de DigiD-app"
                width={440}
                height={320}
                unoptimized
              />
            </picture>
          </section>
        </div>
      </main>
    </V1DigidShell>
  );
}
