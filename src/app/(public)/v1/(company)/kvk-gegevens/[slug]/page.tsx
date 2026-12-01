import Link from "next/link";
import { notFound } from "next/navigation";
import { getV1Organisaties } from "../../../_data";
import { GetBasisprofielByKvkNummer } from "@/network/kvk/basisprofiel/fetchers/getBasisprofielByKvkNummer";
import InfoToggletip from "@/components/InfoToggletip";
import { Icon, VisuallyHidden } from "@/components/rhc";
import V1CompanyHeader from "../../_components/V1CompanyHeader";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return { title: `KVK-gegevens ${slug}` };
}

export default async function V1KvkGegevensPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const organisaties = await getV1Organisaties();
  const organisatie = organisaties.find((item) => item.kvkNummer === slug);

  if (!organisatie) {
    notFound();
  }

  let naam = organisatie.naam;
  let handelsnaam = organisatie.naam;
  let rechtsvorm = organisatie.rechtsvorm;
  let sbi = organisatie.sbi;
  try {
    const profiel = await GetBasisprofielByKvkNummer(slug);
    naam = profiel.naam ?? naam;
    handelsnaam = profiel.handelsnamen?.[0]?.naam ?? handelsnaam;
    rechtsvorm = profiel._embedded?.eigenaar?.rechtsvorm ?? rechtsvorm;
    sbi =
      profiel.sbiActiviteiten
        ?.map(({ sbiCode, sbiOmschrijving }) =>
          [sbiCode, sbiOmschrijving].filter(Boolean).join(" "),
        )
        .join(", ") ?? sbi;
  } catch {
    // De POC-terugval blijft zichtbaar wanneer het externe KVK-mockbedrijf niet bereikbaar is.
  }

  return (
    <>
      <V1CompanyHeader organisaties={organisaties} selectedKvkNummer={slug} />
      <main id="hoofd-inhoud" className="rhc-v1-company__main">
        <div className="rhc-v1-company__detail-layout">
          <nav className="rhc-v1-company__side-nav" aria-label="Hoofdmenu">
            <Link href={`/v1/kvk-gegevens/${slug}`} aria-current="page">
              <Icon icon="briefcase" />
              KVK-gegevens
            </Link>
          </nav>
          <div className="rhc-v1-company__detail-content">
            <div className="rhc-v1-company__page-heading">
              <nav
                className="rhc-v1-company__breadcrumb"
                aria-label="Kruimelpad"
              >
                <Link href="/v1/kiezen">Home</Link>
                <span aria-hidden="true">›</span>
                <span aria-current="page">KVK</span>
              </nav>
              <h1>KVK-gegevens</h1>
            </div>
            <div className="rhc-v1-company__cards">
              <section className="rhc-v1-company__card rhc-v1-company__kvk">
                <div className="rhc-v1-company__card-intro">
                  <h2>{naam}</h2>
                  <p>
                    Hieronder staan de gegevens die KVK over deze organisatie
                    heeft. Heeft u vragen over deze gegevens? Of wilt u ze
                    aanpassen? Neem dan contact op met KVK. De contactinformatie
                    staat op deze pagina.
                  </p>
                </div>
                <div className="rhc-v1-company__card-details">
                  <dl>
                    <dt>KVK-nummer</dt>
                    <dd>{slug}</dd>
                    <dt>Handelsnaam</dt>
                    <dd>
                      {handelsnaam}
                      <InfoToggletip label="Toelichting bij handelsnaam">
                        Een handelsnaam is de naam van een bedrijf.
                      </InfoToggletip>
                    </dd>
                    <dt>Rechtsvorm</dt>
                    <dd>
                      {rechtsvorm}
                      <InfoToggletip label="Toelichting bij rechtsvorm">
                        Een rechtsvorm is de juridische vorm van een
                        organisatie.
                      </InfoToggletip>
                    </dd>
                    <dt>Functies</dt>
                    <dd>{organisatie.functies}</dd>
                    <dt>SBI-code</dt>
                    <dd>
                      {sbi ?? "-"}
                      <InfoToggletip label="Toelichting bij SBI-code">
                        De SBI-code is een cijfercode die bedrijven en
                        organisaties krijgen. De code maakt duidelijk wat hun
                        activiteiten zijn. SBI staat voor Standaard
                        Bedrijfsindeling.
                      </InfoToggletip>
                    </dd>
                    <dt>Telefoonnummer</dt>
                    <dd>{organisatie.telefoonnummer ?? "-"}</dd>
                    <dt>E-mailadres</dt>
                    <dd>{organisatie.email ?? "-"}</dd>
                    <dt>Website</dt>
                    <dd>
                      {organisatie.website ? (
                        <a
                          href={organisatie.website}
                          target="_blank"
                          rel="external noopener noreferrer"
                        >
                          {organisatie.website}
                          <VisuallyHidden>
                            {" "}
                            (opent in een nieuw tabblad)
                          </VisuallyHidden>
                        </a>
                      ) : (
                        "-"
                      )}
                    </dd>
                  </dl>
                  <p>
                    Bekijk meer gegevens van {naam} op Mijn KVK: <br />
                    <a
                      href="https://www.kvk.nl/mijn-kvk/"
                      target="_blank"
                      rel="external noopener noreferrer"
                    >
                      Bekijk de gegevens op Mijn KVK
                      <VisuallyHidden>
                        {" "}
                        (opent in een nieuw tabblad)
                      </VisuallyHidden>
                    </a>
                  </p>
                </div>
              </section>
              <section className="rhc-v1-company__card rhc-v1-company__contact">
                <div className="rhc-v1-company__contact-intro">
                  <h2>Contactinformatie</h2>
                  <p>
                    <strong>Kamer van Koophandel</strong>
                  </p>
                </div>
                <div className="rhc-v1-company__contact-row">
                  <Icon icon="externe-link" />
                  <div>
                    <h3>Website</h3>
                    <a
                      href="https://www.kvk.nl/"
                      target="_blank"
                      rel="external noopener noreferrer"
                    >
                      www.kvk.nl
                      <VisuallyHidden>
                        {" "}
                        (opent in een nieuw tabblad)
                      </VisuallyHidden>
                    </a>
                  </div>
                </div>
              </section>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
