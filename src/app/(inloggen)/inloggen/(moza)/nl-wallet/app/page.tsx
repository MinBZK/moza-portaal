import type { Metadata } from "next";

export const metadata: Metadata = { title: "NL Wallet MOZa installeren" };

export default function WalletInstallatie() {
  return (
    <>
      <main>
        <article id="hoofd-inhoud">
          <h1>NL Wallet MOZa installeren</h1>
          <p>
            Met NL Wallet MOZa probeert u inloggen bij MijnOverheid Zakelijk met
            een wallet. De app is een testversie van NL Wallet met een fictieve
            testpersoon: Karin Jansen, eigenaar van Koffiezaak Noon en
            Koffiebranderij Blend.
          </p>

          <div className="feedback feedback-warning">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              aria-hidden="true"
              focusable="false"
            >
              <path d="M23.38 19.64 13.67 2.47c-.73-1.3-2.6-1.3-3.34 0L.62 19.64c-.72 1.28.2 2.86 1.67 2.86h19.43c1.46 0 2.38-1.58 1.66-2.86z" />
              <path
                className="icon-color-inverse"
                d="M10.54 17.45c0-.44.12-.82.36-1.12.24-.31.6-.46 1.09-.46.48 0 .85.14 1.1.4.25.27.38.66.38 1.18 0 .43-.12.8-.36 1.09-.24.29-.6.44-1.09.44-.48 0-.85-.13-1.1-.39-.25-.25-.38-.63-.38-1.14zm.31-10.27 2.48-.2-.22 5.51v2.63l-2.27.05V7.18z"
              />
            </svg>

            <div>
              <p>
                Dit is een testversie met fictieve gegevens. Gebruik geen echte
                gegevens. Heeft u de officiële NL Wallet al, dan kunt u beide
                apps naast elkaar gebruiken.
              </p>
            </div>
          </div>

          <p>NL Wallet MOZa is er voor Android.</p>

          <h2>1. App installeren</h2>
          <ol>
            <li>
              Open deze pagina op uw Android-telefoon en kies{" "}
              <b>Download NL Wallet MOZa</b>.
            </li>
            <li>
              Open het gedownloade bestand. Vraagt uw telefoon om toestemming om
              apps uit deze bron te installeren, geef die dan. Op een Samsung
              vindt u dit ook onder <b>Instellingen</b>,
              <b>Beveiliging en privacy</b>,<b>Onbekende apps installeren</b>.
            </li>
            <li>
              Kies <b>Installeren</b>. De app heet <b>NL Wallet MOZa</b>.
            </li>
          </ol>

          <div className="action-group">
            {" "}
            <a
              className="btn-cta"
              href="/downloads/nl-wallet-moza.apk"
              download
            >
              Download NL Wallet MOZa
            </a>
          </div>

          <h2>2. Karin Jansen in uw wallet zetten</h2>
          <ol>
            <li>
              Open <b>NL Wallet MOZa</b>, doorloop de introductie en stel een
              pincode in.
            </li>
            <li>
              Kies <b>Inloggen met DigiD</b>. U komt op een testpagina in plaats
              van DigiD; kies daar <b>Karin Jansen</b>.
            </li>
            <li>Controleer de gegevens en voeg ze toe met uw pincode.</li>
          </ol>
          <p>
            Staat de vorige testpersoon Claudia van Dam nog in uw wallet?
            Verwijder dan de app of wis de app-opslag, en zet Karin Jansen er
            opnieuw in.
          </p>

          <h2>3. Bevoegdheid voor een onderneming toevoegen</h2>
          <ol>
            <li>
              Open op uw computer{" "}
              <a href="/inloggen/zakelijk?toelichting=1">
                Inloggen bij MijnOverheid Zakelijk
              </a>{" "}
              met links de toelichting. Staat die er niet, druk dan op Shift+P.
            </li>
            <li>
              Kies in de toelichting bij stap 3 de onderneming. Boven het
              venster staat voor welke onderneming de QR-code is.
            </li>
            <li>
              Kies in NL Wallet MOZa de knop om een QR-code te scannen en scan
              de code op uw computer.
            </li>
            <li>
              Deel uw burgerservicenummer en voeg de bevoegdheid toe met uw
              pincode.
            </li>
          </ol>

          <h2>4. Inloggen</h2>
          <ol>
            <li>
              Kies onderaan het venster <b>Ga verder met inloggen</b>, of sluit
              het venster.
            </li>
            <li>
              Scan de nieuwe QR-code met NL Wallet MOZa. Heeft u beide
              bevoegdheden, kies dan in de app voor welke onderneming u inlogt.
            </li>
            <li>
              Deel uw naam en bevoegdheid met uw pincode. MijnOverheid Zakelijk
              opent vanzelf.
            </li>
            <li>
              Wilt u de andere onderneming ook zien? Kies bovenaan bij{" "}
              <b>Mijn ondernemingen</b> voor{" "}
              <b>Andere onderneming toevoegen met NL Wallet</b> en scan opnieuw.
            </li>
          </ol>

          <h2>Loopt u vast?</h2>
          <dl className="data-overview">
            <div>
              <dt>“Inloggen niet gelukt” bij DigiD</dt>
              <dd>
                Probeer het opnieuw en kies op de testpagina Karin Jansen.
              </dd>
            </div>
            <div>
              <dt>De app meldt dat er gegevens ontbreken</dt>
              <dd>
                De bevoegdheid voor uw onderneming staat nog niet in uw wallet.
                Voeg die eerst toe, zie stap 3.
              </dd>
            </div>
            <div>
              <dt>Het toevoegen of inloggen mislukt meteen</dt>
              <dd>
                Ververs de pagina op uw computer en scan de nieuwe QR-code.
              </dd>
            </div>
            <div>
              <dt>Het blijft mislukken</dt>
              <dd>
                Wis de gegevens van NL Wallet MOZa via <b>Instellingen</b>,
                <b>Apps</b>,<b>NL Wallet MOZa</b>,<b>Opslag</b> en begin opnieuw
                bij stap 2.
              </dd>
            </div>
          </dl>
        </article>
      </main>
    </>
  );
}
