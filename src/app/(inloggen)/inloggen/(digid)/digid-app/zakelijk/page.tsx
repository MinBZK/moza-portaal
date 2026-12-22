/* eslint-disable @next/next/no-img-element -- Behoud de afbeeldingen uit de DigiD-demo. */
import type { Metadata } from "next";
import { type DigiDZoekparameters, veiligVervolg } from "../../_vervolg";

export const metadata: Metadata = {
  title: "DigiD: Inloggen | DigiD app – koppelcode",
};

export default async function DigiDApp({
  searchParams,
}: {
  searchParams: DigiDZoekparameters;
}) {
  const vervolg = veiligVervolg((await searchParams).vervolg);

  return (
    <div className="window small">
      <div className="content">
        <header className="header">
          <div>
            {" "}
            <a href="https://digid.nl">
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
        <main className="main background background-koppelcode">
          <img
            alt="DigiD"
            className="mydigid-logo"
            src="/inloggen/assets/images/digid_eo_rgb.svg"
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
                  src="/inloggen/assets/images/digid_eo_rgb.svg"
                />
                <strong>Inloggen bij</strong>
                <br />
                Mijn DigiD
              </h1>
            </div>
            <p
              aria-live="assertive"
              data-finished='&lt;strong&gt;Helaas kunt u niet verder:&lt;/strong&gt;&lt;br /&gt; Er was langer dan 15 minuten geen activiteit in het scherm.&lt;br /&gt; &lt;br /&gt; Begin opnieuw met &lt;a href="https://www.digid.nl"&gt;Inloggen bij &lt;strong&gt;Mijn DigiD&lt;/strong&gt;&lt;/a&gt; of ga naar de homepage van DigiD (&lt;a href="https://digid.nl/"&gt;www.digid.nl&lt;/a&gt;).&lt;br /&gt; &lt;br /&gt; Lukt het niet? &lt;ul class="parent"&gt; &lt;li&gt;Sluit en open de browser&lt;/li&gt; &lt;li&gt;Of verwijder de oude cookies en wis de browsergeschiedenis&lt;/li&gt; &lt;li&gt;Of log in via een andere browser&lt;/li&gt; &lt;/ul&gt;'
              data-minutes="15"
              data-progress="U hebt nog #countdown minuten om in te loggen. Daarna verloopt uw sessie."
              id="session_countdown"
            >
              U hebt nog tot 18:16 uur (Nederlandse tijd) om in te loggen.
              Daarna verloopt uw sessie.
            </p>

            <p className="simple-step-counter">
              Stap <strong>1 van 3</strong>
            </p>
            <h2 className="orange_heading">
              Open de DigiD app en voer uw pincode in
            </h2>
            <form
              className="app_verification"
              data-vervolg={vervolg}
              id="new_app_verification_code"
              action="/"
              acceptCharset="UTF-8"
              method="get"
              autoComplete="off"
            >
              <input
                name="utf8"
                type="hidden"
                defaultValue="&#x2713;"
                autoComplete="off"
              />
              <input
                type="text"
                autoComplete="username"
                defaultValue=""
                tabIndex={-1}
                aria-hidden="true"
                className="digid-username"
              />
              <fieldset
                className="form__item code_field"
                aria-describedby="koppelcode-uitleg"
              >
                <legend className="form__item__label">
                  Vul daarna de koppelcode in die u in de DigiD app ziet.
                </legend>
                <div className="form__item__text" id="koppelcode-uitleg">
                  De DigiD app laat de koppelcode zien. Deze bestaat uit 4
                  letters. Vul de code in de 4 invoervelden hieronder in.
                  <span className="form__item__legend__visually__hidden">
                    Wanneer u een letter invult, dan verplaatst de cursor
                    automatisch naar het volgende invoerveld.
                  </span>
                </div>
                <input
                  data-minimum-length="4"
                  data-maximum-length="4"
                  data-capitals="true"
                  data-code-field-type="consonants"
                  className="form__item__field--medium validate"
                  maxLength={4}
                  {...{ fieldof: "Veld van" }}
                  autoComplete="one-time-code"
                  spellCheck={false}
                  data-pattern="^[BbCcDdFfGgHhJjKkLlMmNnPpQqRrSsTtVvWwXxZz]{4}"
                  placeholder=" "
                  size={4}
                  type="text"
                  defaultValue="BCDF"
                  name="app_verification_code[verification_code]"
                  id="app_verification_code_verification_code"
                />
              </fieldset>
              <div className="actions">
                <button
                  name="button"
                  type="submit"
                  disabled
                  className="actions__right--button primary--button arrow"
                >
                  Volgende
                </button>{" "}
                <a
                  role="button"
                  className="actions__left--button arrow"
                  href={`/inloggen/digid/zakelijk?${new URLSearchParams({ vervolg })}`}
                >
                  Vorige
                </a>
              </div>
            </form>

            <ul>
              <li>
                {" "}
                <a target="_blank" href="https://www.digid.nl/over-digid/app">
                  Nog geen DigiD app? Lees hoe u de DigiD app kunt installeren
                  en activeren.
                </a>
                [opent in een nieuw venster]
              </li>
            </ul>
          </section>
        </main>
      </div>
      <footer className="footer">
        <div className="footer-questions">
          <h4>Heeft u vragen of opmerkingen?</h4>
          <p>
            {" "}
            <a target="_blank" href="https://www.digid.nl">
              Bekijk de DigiD website
            </a>
            [opent in een nieuw venster] of{" "}
            <a target="_blank" href="https://www.digid.nl/contact">
              neem contact op
            </a>
            [opent in een nieuw venster] met de DigiD helpdesk.
          </p>
        </div>
      </footer>
    </div>
  );
}
