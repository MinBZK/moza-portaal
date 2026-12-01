import Image from "next/image";
import Link from "next/link";
import { Heading, Icon, VisuallyHidden } from "@/components/rhc";

export const metadata = {
  title: "MijnOverheid Zakelijk",
};

export default function V1LandingPage() {
  return (
    <main id="hoofd-inhoud" className="rhc-v1-landing__main">
      <section className="rhc-v1-landing__card">
        <Heading level={2} appearanceLevel={1}>
          Wat kunt u met MijnOverheid Zakelijk?
        </Heading>
        <hr />
        <Heading level={3} appearanceLevel={2}>
          Bekijk uw KVK-gegevens
        </Heading>
        <p>
          MijnOverheid Zakelijk toont de KVK-gegevens van uw organisatie. Denk
          aan uw KVK-nummer, de rechtsvorm, het vestigingsadres en wie er
          bevoegd zijn om namens de organisatie te handelen.
        </p>
        <hr />
      </section>

      <section className="rhc-v1-landing__card">
        <Heading level={2} appearanceLevel={2}>
          Over MijnOverheid Zakelijk
        </Heading>
        <p>
          Bij MijnOverheid Zakelijk staan ondernemers centraal. Elk uur minder
          aan gedoe, is een uur meer ondernemen. Wij zorgen voor overzicht en
          makkelijk zakendoen. Met elkaar bouwen wij zo aan nieuwe digitale
          snelwegen.
        </p>
        <Link
          className="rhc-v1-landing__link"
          href="https://mijnoverheidzakelijk.nl/"
          target="_blank"
          rel="external noopener noreferrer"
        >
          Lees meer op mijnoverheidzakelijk.nl
          <Icon icon="externe-link" aria-hidden="true" />
          <VisuallyHidden> (opent in een nieuw tabblad)</VisuallyHidden>
        </Link>
      </section>

      <section className="rhc-v1-landing__card rhc-v1-landing__kvk">
        <Image src="/v1/kvk-inloggen.svg" alt="" width={460} height={360} />
        <div>
          <Heading level={2} appearanceLevel={2}>
            Inloggen bij Mijn KVK
          </Heading>
          <ul>
            <li>Bekijk of wijzig gegevens van uw organisatie</li>
            <li>
              Bestel producten zoals uittreksels, jaarrekeningen en andere
              producten uit het Handelsregister
            </li>
            <li>Deponeer een jaarrekening</li>
            <li>
              Schrijf een nieuwe eenmanszaak, vennootschap onder firma,
              commanditaire vennootschap of maatschap in
            </li>
          </ul>
          <Link
            className="rhc-v1-landing__link"
            href="https://www.kvk.nl/inloggen/"
            target="_blank"
            rel="external noopener noreferrer"
          >
            Inloggen bij Mijn KVK
            <Icon icon="externe-link" aria-hidden="true" />
            <VisuallyHidden> (opent in een nieuw tabblad)</VisuallyHidden>
          </Link>
        </div>
      </section>
    </main>
  );
}
