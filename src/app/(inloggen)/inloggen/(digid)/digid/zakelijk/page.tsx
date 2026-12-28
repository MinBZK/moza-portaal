/* eslint-disable @next/next/no-img-element -- Behoud de afbeeldingen uit de DigiD-demo. */
import type { Metadata } from "next";
import { type DigiDZoekparameters, veiligVervolg } from "../../_vervolg";

export const metadata: Metadata = { title: "DigiD: Inloggen | Keuze" };

export default async function DigiDKeuze({
  searchParams,
}: {
  searchParams: DigiDZoekparameters;
}) {
  const { vervolg } = await searchParams;
  const appLink = `/inloggen/digid-app/zakelijk?${new URLSearchParams({ vervolg: veiligVervolg(vervolg) })}`;

  return (
    <div className="window small">
      <div className="content">
        <header className="header">
          <div>
            <label className="sr-only" htmlFor="language-select">
              Kies taal
            </label>
            <select
              name="language-select"
              id="language-select"
              defaultValue="nl"
              autoComplete="off"
              className="service-menu"
            >
              <option value="nl">Nederlands</option>
              <option value="en">English (Engels)</option>
              <option value="pap">Papiamentu (Papiamentu)</option>
            </select>{" "}
            <a href="#">
              <img
                alt="Logo Rijksoverheid - Ga naar www.digid.nl"
                className="rijksoverheid-logo"
                src="/inloggen/assets/images/ro-logo.svg"
              />
            </a>
            <nav className="header-navigation"></nav>
          </div>
          <div className="margin-top-15px"></div>
        </header>
        <main className="main">
          <img
            alt="DigiD"
            className="mydigid-logo"
            src="/inloggen/assets/images/digid-logo.svg"
          />
          <section
            className="main-content no-outline"
            id="main_content"
            tabIndex={-1}
          >
            <div className="heading_with_icon">
              <h1 className="h2">
                <img
                  alt="DigiD"
                  className="digid-logo"
                  src="/inloggen/assets/images/digid-logo.svg"
                />
                <strong>Inloggen bij</strong>
                <br />
                Mijn DigiD
              </h1>
            </div>
            <h2 className="orange_heading" id="authentication_heading">
              Hoe wilt u inloggen?
            </h2>
            <p
              aria-live="assertive"
              data-finished='&lt;strong&gt;Helaas kunt u niet verder:&lt;/strong&gt;&lt;br /&gt; Er was langer dan 15 minuten geen activiteit in het scherm.&lt;br /&gt; &lt;br /&gt; Begin opnieuw met &lt;a href="#"&gt;Inloggen bij &lt;strong&gt;Mijn DigiD&lt;/strong&gt;&lt;/a&gt; of ga naar de homepage van DigiD (&lt;a href="#"&gt;www.digid.nl&lt;/a&gt;).&lt;br /&gt; &lt;br /&gt; Lukt het niet? &lt;ul class="parent"&gt; &lt;li&gt;Sluit en open de browser&lt;/li&gt; &lt;li&gt;Of verwijder de oude cookies en wis de browsergeschiedenis&lt;/li&gt; &lt;li&gt;Of log in via een andere browser&lt;/li&gt; &lt;/ul&gt;'
              data-minutes="15"
              data-progress="U hebt nog #countdown minuten om in te loggen. Daarna verloopt uw sessie."
              id="session_countdown"
            >
              U hebt nog tot 15:43 uur (Nederlandse tijd) om in te loggen.
              Daarna verloopt uw sessie.
            </p>
            <div className="authentications">
              {" "}
              <a
                className="authentication login_tile app active"
                href={appLink}
                id="authentication_type_account_app"
              >
                <h2>
                  <span>Met de DigiD app</span>
                  <br />
                  <span className="description">
                    De makkelijkste manier om veilig in te loggen
                  </span>
                </h2>
                <i
                  className="icon-3941-delta-links-24px right"
                  aria-hidden="true"
                ></i>
              </a>{" "}
              <a
                className="authentication login_tile"
                href={appLink}
                id="authentication_type_account_midden"
              >
                <h2>
                  {" "}
                  <i className="icon-midden" aria-hidden="true"></i>
                  <span>Met een sms-controle</span>
                </h2>{" "}
                <i
                  className="icon-3941-delta-links-24px right"
                  aria-hidden="true"
                ></i>
              </a>{" "}
              <a
                className="authentication login_tile"
                href={appLink}
                id="authentication_type_account_hoog_driving_licence"
              >
                <h2>
                  {" "}
                  <i
                    className="icon-hoog_driving_licence"
                    aria-hidden="true"
                  ></i>
                  <span>Met mijn rijbewijs</span>
                </h2>{" "}
                <i
                  className="icon-3941-delta-links-24px right"
                  aria-hidden="true"
                ></i>
              </a>{" "}
              <a
                className="authentication login_tile"
                href={appLink}
                id="authentication_type_account_hoog_id_card"
              >
                <h2>
                  {" "}
                  <i className="icon-hoog_id_card" aria-hidden="true"></i>
                  <span>Met mijn identiteitskaart</span>
                </h2>{" "}
                <i
                  className="icon-3941-delta-links-24px right"
                  aria-hidden="true"
                ></i>
              </a>
            </div>
            <div className="actions">
              <form
                className="button_to"
                method="get"
                action="/inloggen/zakelijk"
              >
                <button className="actions__left--button arrow" type="submit">
                  Annuleren
                </button>
              </form>
            </div>
            Kunt u niet verder? Download dan de{" "}
            <a target="_blank" href="#">
              DigiD app
            </a>{" "}
            [opent in een nieuw venster] of activeer de{" "}
            <a target="_blank" href="#">
              sms-controle
            </a>{" "}
            [opent in een nieuw venster]
            <ul className="list-with-arrows margin-bottom-48px">
              <li id="request-new-digid">
                {" "}
                <a href="#">Nog geen DigiD? Vraag uw DigiD aan</a>
              </li>
            </ul>
          </section>
          <div className="bld-footer-ribbon"></div>
        </main>
      </div>
      <footer className="footer">
        <div className="footer-questions">
          <h4>Vraag en antwoord</h4>
          <ul className="questions">
            <li className="questions-item">
              {" "}
              <a className="questions-question" href="#">
                {" "}
                <i
                  className="icon-3941-delta-links-24px faq"
                  aria-hidden="true"
                ></i>{" "}
                Ik ben mijn gebruikersnaam vergeten
                <div className="accessibility__information">
                  Dit antwoord is momenteel verborgen. Selecteer de vraag om het
                  antwoord te openen.
                </div>
              </a>
              <div className="questions-answer">
                <p>
                  U kunt uw gebruikersnaam op twee manieren opvragen. U kunt
                  inloggen in Mijn DigiD met een geactiveerde DigiD app. Daar
                  kunt u uw gebruikersnaam bekijken. Of u kunt uw BSN en
                  DigiD-wachtwoord invullen om uw gebruikersnaam op te vragen.
                  Uw telefoonnummer en e-mailadres moeten wel bij DigiD bekend
                  zijn.
                </p>

                <p>
                  Klik <a href="#">hier</a> om uw gebruikersnaam op te vragen.
                </p>
              </div>
            </li>
            <li className="questions-item">
              {" "}
              <a className="questions-question" href="#">
                {" "}
                <i
                  className="icon-3941-delta-links-24px faq"
                  aria-hidden="true"
                ></i>{" "}
                Hoe kan ik de sms-controle activeren?
                <div className="accessibility__information">
                  Dit antwoord is momenteel verborgen. Selecteer de vraag om het
                  antwoord te openen.
                </div>
              </a>
              <div className="questions-answer">
                <p>
                  U kunt de sms-controle activeren via Mijn DigiD. Log in en
                  kies voor ‘sms-controle aanvragen’.
                </p>
              </div>
            </li>
            <li className="questions-item">
              {" "}
              <a className="questions-question" href="#">
                {" "}
                <i
                  className="icon-3941-delta-links-24px faq"
                  aria-hidden="true"
                ></i>{" "}
                Waar download ik de DigiD app?
                <div className="accessibility__information">
                  Dit antwoord is momenteel verborgen. Selecteer de vraag om het
                  antwoord te openen.
                </div>
              </a>
              <div className="questions-answer">
                <p>
                  Download de app alleen via de officiële stores. Voordat u de
                  app kunt gebruiken, moet u deze activeren. Meer informatie
                  vindt u op <a href="#">www.digid.nl</a>
                </p>
              </div>
            </li>
          </ul>
          <h4>Geen antwoord op uw vraag?</h4>
          <p>
            {" "}
            <a target="_blank" href="#">
              Bekijk de DigiD website
            </a>{" "}
            [opent in een nieuw venster] of{" "}
            <a target="_blank" href="#">
              neem contact op
            </a>{" "}
            [opent in een nieuw venster] met de DigiD helpdesk.
          </p>
        </div>
      </footer>
    </div>
  );
}
