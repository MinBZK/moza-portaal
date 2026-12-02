import Image from "next/image";
import Link from "next/link";
import { VisuallyHidden } from "@/components/rhc";
import V1DigidShell, { V1DigidSupport } from "../_components/V1DigidShell";

export const metadata = {
  title: "DigiD: Inloggen",
};

export default function V1DigidPage() {
  const options = [
    "Met de DigiD app",
    "Met een sms-controle",
    "Met mijn rijbewijs",
    "Met mijn identiteitskaart",
  ];

  return (
    <V1DigidShell
      footer={
        <footer className="rhc-v1-digid__footer">
          <section className="rhc-v1-digid__questions">
            <h2>Vraag en antwoord</h2>
            <details>
              <summary>Ik ben mijn gebruikersnaam vergeten</summary>
              <p>
                U kunt uw gebruikersnaam op twee manieren opvragen. U kunt
                inloggen in Mijn DigiD met een geactiveerde DigiD-app. Daar kunt
                u uw gebruikersnaam bekijken. Of u kunt uw BSN en
                DigiD-wachtwoord invullen. Uw telefoonnummer en e-mailadres
                moeten wel bij DigiD bekend zijn.
              </p>
              <Link
                href="https://www.digid.nl/inloggegevens/gebruikersnaam-vergeten/"
                target="_blank"
                rel="external noopener noreferrer"
              >
                Uw gebruikersnaam opvragen
                <VisuallyHidden> (opent in een nieuw tabblad)</VisuallyHidden>
              </Link>
            </details>
            <details>
              <summary>Hoe kan ik de sms-controle activeren?</summary>
              <p>
                U kunt de sms-controle activeren via Mijn DigiD. Kies daar voor
                ‘sms-controle aanvragen’.
              </p>
            </details>
            <details>
              <summary>Waar download ik de DigiD-app?</summary>
              <p>
                Download de app alleen via de officiële stores. U moet de app
                activeren voordat u die kunt gebruiken.
              </p>
              <Link
                href="https://www.digid.nl/over-digid/app/"
                target="_blank"
                rel="external noopener noreferrer"
              >
                DigiD-app installeren en activeren
                <VisuallyHidden> (opent in een nieuw tabblad)</VisuallyHidden>
              </Link>
            </details>
          </section>
          <V1DigidSupport heading="Geen antwoord op uw vraag?" />
        </footer>
      }
    >
      <main
        id="hoofd-inhoud"
        className="rhc-v1-digid__main rhc-v1-digid__main--login"
      >
        <div className="rhc-v1-digid__content">
          <section className="rhc-v1-digid__authentication">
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
            <h2>Hoe wilt u inloggen?</h2>
            <nav className="rhc-v1-digid__options" aria-label="Inlogmethode">
              {options.map((option, index) => (
                <Link
                  key={option}
                  href="/v1/digid-app"
                  className={
                    index === 0
                      ? "rhc-v1-digid__option rhc-v1-digid__option--active"
                      : "rhc-v1-digid__option"
                  }
                >
                  <strong>{option}</strong>
                  {index === 0 && (
                    <span>De makkelijkste manier om veilig in te loggen</span>
                  )}
                </Link>
              ))}
            </nav>
            <div className="rhc-v1-digid__actions">
              <Link className="rhc-v1-digid__cancel" href="/v1">
                Annuleren
              </Link>
            </div>
            <p className="rhc-v1-digid__help-links">
              Kunt u niet verder? Download dan de{" "}
              <Link
                href="https://www.digid.nl/over-digid/app/"
                target="_blank"
                rel="external noopener noreferrer"
              >
                DigiD-app
              </Link>{" "}
              [opent in een nieuw venster] of activeer de{" "}
              <Link
                href="https://www.digid.nl/over-digid/sms-controle/"
                target="_blank"
                rel="external noopener noreferrer"
              >
                sms-controle
              </Link>{" "}
              [opent in een nieuw venster].
            </p>
            <ul className="rhc-v1-digid__list">
              <li>
                <Link
                  href="https://www.digid.nl/aanvragen/"
                  target="_blank"
                  rel="external noopener noreferrer"
                >
                  Nog geen DigiD? Vraag uw DigiD aan
                  <VisuallyHidden> (opent in een nieuw tabblad)</VisuallyHidden>
                </Link>
              </li>
            </ul>
          </section>
        </div>
      </main>
    </V1DigidShell>
  );
}
