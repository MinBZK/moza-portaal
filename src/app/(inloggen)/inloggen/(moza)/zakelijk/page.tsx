/* eslint-disable @next/next/no-img-element -- Behoud de afbeeldingen uit het prototype. */
import type { Metadata } from "next";
import Script from "next/script";
import WalletToelichting from "./_walletToelichting";

export const metadata: Metadata = {
  title: "Inloggen bij MijnOverheid Zakelijk",
};

export default function Inlogkeuze() {
  return (
    <>
      <main>
        <article id="hoofd-inhoud">
          <h1>
            Inloggen bij <b>MijnOverheid Zakelijk</b>
          </h1>
          <p>
            Kies een inlogmiddel. <a href="#">Hoe kies ik een inlogmiddel?</a>
          </p>

          <div className="nl-wallet-meldingen">
            <div
              className="feedback feedback-info"
              hidden
              data-nl-wallet-status="bezig"
              role="status"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                aria-hidden="true"
                focusable="false"
              >
                <path d="M22.04 3.78c-.16-.95-.88-1.67-1.83-1.83-2.73-.45-7.3-.45-8.21-.45-.91 0-5.48 0-8.22.46-.94.15-1.67.88-1.82 1.82C1.5 6.52 1.5 11.09 1.5 12s0 5.48.46 8.22c.16.95.88 1.67 1.83 1.83 2.74.46 7.3.46 8.22.46.91 0 5.48 0 8.22-.46.95-.16 1.67-.88 1.83-1.83.46-2.74.46-7.3.46-8.22-.02-2.74-.02-5.48-.48-8.22z" />
                <path
                  className="icon-color-inverse"
                  d="M10.71 6.93c0-.34.11-.63.33-.88.22-.25.54-.38.95-.38.41 0 .72.12.94.36.22.24.33.54.33.9 0 .32-.11.61-.33.86s-.54.37-.94.37c-.41 0-.72-.12-.95-.35-.22-.24-.33-.53-.33-.88zm2.4 2.39v8.96H10.9V9.41l2.21-.09z"
                />
              </svg>

              <div>
                <p>Uw gegevens uit NL Wallet worden opgehaald.</p>
              </div>
            </div>

            <div
              className="feedback feedback-success"
              hidden
              data-nl-wallet-status="ingelogd"
              role="status"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                aria-hidden="true"
                focusable="false"
              >
                <path
                  fillRule="evenodd"
                  d="M22.04 3.78c-.16-.95-.88-1.67-1.83-1.83-2.73-.45-7.3-.45-8.21-.45-.91 0-5.48 0-8.22.46-.95.15-1.67.87-1.82 1.82C1.5 6.52 1.5 11.09 1.5 12s0 5.48.46 8.22c.16.95.88 1.67 1.83 1.83 2.74.46 7.3.46 8.22.46.91 0 5.48 0 8.22-.46.95-.16 1.67-.88 1.83-1.83.46-2.74.46-7.3.46-8.22-.02-2.74-.02-5.48-.48-8.22z M16.5 7.35a.755.755 0 0 0-1.01.1l-4.4 4.95-2.65-2.3a.743.743 0 0 0-.97 0c-.28.24-.35.65-.16.97l3.2 5.38c.14.23.38.37.64.37s.51-.14.64-.36l4.89-8.09c.21-.35.13-.78-.18-1.02z"
                />
              </svg>

              <div>
                <p>
                  U bent ingelogd als <b data-nl-wallet-naam></b> voor{" "}
                  <b data-nl-wallet-onderneming></b>.{" "}
                  <a href="/" data-nl-wallet-vervolg>
                    Verder naar MijnOverheid Zakelijk
                  </a>
                </p>
              </div>
            </div>

            <div
              className="feedback feedback-error"
              hidden
              data-nl-wallet-status="mislukt"
              role="alert"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                aria-hidden="true"
                focusable="false"
              >
                <circle cx="12" cy="12" r="10.5" />
                <path
                  className="icon-color-inverse"
                  d="M15.12 7.71 12 10.48 8.88 7.71a.858.858 0 0 0-1.15.02c-.3.32-.31.81-.02 1.14L10.48 12l-2.77 3.12c-.29.33-.29.83.02 1.14.32.3.81.31 1.14.02L12 13.52l3.12 2.77c.33.29.83.28 1.14-.02.3-.32.31-.81.02-1.14L13.52 12l2.77-3.12c.29-.33.29-.83-.02-1.14a.848.848 0 0 0-1.15-.03M12 12.01l-.01-.01.01-.01.01-.01.01.01.01.01-.03.01z"
                />
              </svg>

              <div>
                <p>
                  Inloggen met NL Wallet is niet gelukt. Controleer of uw
                  bevoegdheid voor uw onderneming in uw NL Wallet staat en
                  probeer het opnieuw.
                </p>
              </div>
            </div>

            <div
              className="feedback feedback-error"
              hidden
              data-nl-wallet-status="andere-persoon"
              role="alert"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                aria-hidden="true"
                focusable="false"
              >
                <circle cx="12" cy="12" r="10.5" />
                <path
                  className="icon-color-inverse"
                  d="M15.12 7.71 12 10.48 8.88 7.71a.858.858 0 0 0-1.15.02c-.3.32-.31.81-.02 1.14L10.48 12l-2.77 3.12c-.29.33-.29.83.02 1.14.32.3.81.31 1.14.02L12 13.52l3.12 2.77c.33.29.83.28 1.14-.02.3-.32.31-.81.02-1.14L13.52 12l2.77-3.12c.29-.33.29-.83-.02-1.14a.848.848 0 0 0-1.15-.03M12 12.01l-.01-.01.01-.01.01-.01.01.01.01.01-.03.01z"
                />
              </svg>

              <div>
                <p>
                  Deze bevoegdheid komt uit de NL Wallet van iemand anders dan
                  wie is ingelogd. Voeg een onderneming toe met uw eigen NL
                  Wallet.
                </p>
              </div>
            </div>

            <div
              className="feedback feedback-warning"
              hidden
              data-nl-wallet-bevoegdheid-status="niet-ingericht"
              role="status"
            >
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
                  Een bevoegdheid toevoegen aan NL Wallet kan in deze omgeving
                  nog niet.
                </p>
              </div>
            </div>
          </div>

          <p hidden>
            <span data-nl-wallet-bevoegdheid-links></span>
          </p>

          <div className="login-selection">
            <section>
              <section>
                <section>
                  <details className="card card-inloggen-options" open>
                    <summary>
                      <h3>
                        <img
                          src="/inloggen/assets/images/digid-logo.svg"
                          alt=""
                        />
                        DigiD
                      </h3>
                    </summary>
                    <div>
                      <ul>
                        <li
                          data-feature="Inloggen voor mijn onderneming"
                          data-feature-type="functionaliteit"
                        >
                          {" "}
                          <a href="/inloggen/digid/zakelijk">
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              viewBox="0 0 20 20"
                              aria-hidden="true"
                              focusable="false"
                            >
                              <path
                                fill="currentColor"
                                d="M11.304 12.871v.621c0 .342-.298.62-.665.62h-1.33c-.366 0-.663-.278-.663-.62v-.62c0-.01.005-.018.005-.027-2.808-.105-4.78-.52-5.986-.875v4.004c0 .343.322.62.69.62h13.29a.62.62 0 0 0 .64-.62v-3.989c-1.218.353-3.192.762-5.987.863.001.008.006.015.006.023m.69-7.446h-1.355v3.723h-1.33V5.425H8.008v-.87c0-.052.077-.14.117-.147a10.653 10.653 0 0 1 3.748 0c.044.008.121.095.121.148v.869Zm5.465.543c-.042-.31-.324-.543-.658-.543h-3.479v-.87c0-.643-.524-1.243-1.197-1.366a12.078 12.078 0 0 0-4.252 0c-.67.123-1.196.723-1.196 1.367v.869H3.199c-.334 0-.616.233-.658.543l-.536 3.957a.613.613 0 0 0 .415.655c.974.347 3.456 1.05 7.58 1.05 4.124 0 6.605-.703 7.58-1.05a.613.613 0 0 0 .415-.655l-.536-3.957Z"
                              />
                            </svg>
                            Inloggen <b>voor mijn onderneming</b>
                          </a>
                        </li>
                        <li
                          data-feature="Inloggen met een machtiging"
                          data-feature-type="functionaliteit"
                        >
                          {" "}
                          <a href="#">
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              viewBox="0 0 64 64"
                              aria-hidden="true"
                              focusable="false"
                            >
                              <path
                                fill="currentColor"
                                d="M42.99 29.8c4.69 0 7.4-3.35 7.4-8.16 0-5.49-2.83-8.43-7.4-8.43-4.81 0-7.4 3.48-7.4 8.43 0 5.22 2.71 8.16 7.4 8.16M21 26.83c4.69 0 7.4-3.35 7.4-8.16 0-5.49-2.84-8.43-7.4-8.43-4.81 0-7.4 3.48-7.4 8.43 0 5.22 2.71 8.16 7.4 8.16m36.17 11.66c-2.27 1.13-6.41 2.86-11.48 3.4-4.15.45-8.69.37-12.69-.11v12.21h19.76v-8.93s.46-.16.68.5c.5 1.48.9 4.57 1.04 8.43h5.73c-.2-5.98-.89-11.72-3.04-15.51"
                              />
                              <path
                                fill="currentColor"
                                d="M45.46 39.71c4.15-.45 7.65-1.75 9.87-2.77 1.1-.51 2.04-1.02 2.54-1.33-.66-3.31-4.91-3.53-7.67-3.2-2.76.33-6.45.83-11.86.61-4.14-.17-6.45-1.63-10.82-2.38-2.03-.35-3.91-.49-5.95-.52-3.14-.05-6.29.25-8.92.89C4.89 32.91 3.79 43.18 3.66 54h5.75v-.1c0-5.22.51-9.3 1.15-11.33.19-.62.62-.5.62-.5V54H31V40.44c0-.55.45-1 1-1s0-.01 0-.01 6.29 1.05 13.46.28"
                              />
                            </svg>
                            Inloggen <b>met een machtiging</b>
                          </a>
                        </li>
                      </ul>
                    </div>
                  </details>
                  <div className="card">
                    <details className="card card-inloggen-options">
                      <summary>
                        <h3>
                          <img
                            src="/inloggen/assets/images/logo-cleverbase.png"
                            alt=""
                          />
                          Cleverbase
                        </h3>
                      </summary>
                    </details>
                  </div>
                  <div className="card">
                    <details className="card card-inloggen-options">
                      <summary>
                        <h3>
                          <img
                            src="/inloggen/assets/images/logo-digidentity.png"
                            alt=""
                          />
                          Digidentity
                        </h3>
                      </summary>
                    </details>
                  </div>
                  <div className="card">
                    <details className="card card-inloggen-options">
                      <summary>
                        <h3>
                          <img
                            src="/inloggen/assets/images/logo-itsme.svg"
                            alt=""
                          />
                          Itsme
                        </h3>
                      </summary>
                    </details>
                  </div>
                  <div className="card">
                    {" "}
                    <a href="/?persona=9999">
                      <h3>
                        <img src="/inloggen/assets/images/logo-eh.svg" alt="" />
                        eHerkenning voor bedrijven
                      </h3>
                    </a>
                  </div>
                  <div className="card">
                    {" "}
                    <a href="#">
                      <h3>
                        <img
                          src="/inloggen/assets/images/logo-eidas.svg"
                          alt=""
                        />
                        European login
                      </h3>
                    </a>
                  </div>
                  <div className="card">
                    {" "}
                    <a href="#" data-nl-wallet-inloggen>
                      <h3>
                        <img
                          src="/inloggen/assets/images/logo-wallets.svg"
                          alt=""
                        />
                        Inloggen met een wallet
                      </h3>
                    </a>
                  </div>
                </section>
                <div className="login-faq">
                  <details>
                    <summary>
                      Ik wil inloggen voor iemand anders. Hoe werkt dat?
                    </summary>
                    <p>
                      U kunt voor iemand anders inloggen als die persoon u
                      daarvoor heeft gemachtigd via DigiD Machtigen. Bent u
                      bewindvoerder, curator of mentor? Dan logt u in met uw
                      eigen DigiD en kiest u daarna voor wie u iets wilt
                      regelen.
                    </p>
                  </details>
                  <details>
                    <summary>
                      Kan ik een ander inlogmiddel dan DigiD gebruiken?
                    </summary>
                    <p>
                      Ja. Naast DigiD kunt u inloggen met eHerkenning, een
                      European login (eIDAS) of een privaat inlogmiddel zoals
                      Digidentity, Itsme of Cleverbase. Welk middel u kiest,
                      hangt af van uw situatie en het betrouwbaarheidsniveau dat
                      de dienst vraagt.
                    </p>
                  </details>
                </div>{" "}
                <a href="#">Meer hulp en informatie over inloggen</a>
              </section>
            </section>

            <div className="feedback feedback-info login-own-credentials">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                aria-hidden="true"
                focusable="false"
              >
                <path d="M22.04 3.78c-.16-.95-.88-1.67-1.83-1.83-2.73-.45-7.3-.45-8.21-.45-.91 0-5.48 0-8.22.46-.94.15-1.67.88-1.82 1.82C1.5 6.52 1.5 11.09 1.5 12s0 5.48.46 8.22c.16.95.88 1.67 1.83 1.83 2.74.46 7.3.46 8.22.46.91 0 5.48 0 8.22-.46.95-.16 1.67-.88 1.83-1.83.46-2.74.46-7.3.46-8.22-.02-2.74-.02-5.48-.48-8.22z" />
                <path
                  className="icon-color-inverse"
                  d="M10.71 6.93c0-.34.11-.63.33-.88.22-.25.54-.38.95-.38.41 0 .72.12.94.36.22.24.33.54.33.9 0 .32-.11.61-.33.86s-.54.37-.94.37c-.41 0-.72-.12-.95-.35-.22-.24-.33-.53-.33-.88zm2.4 2.39v8.96H10.9V9.41l2.21-.09z"
                />
              </svg>

              <div>
                <p>
                  Log altijd in met uw eigen inloggegevens. Ook als u voor
                  iemand anders wilt inloggen.
                </p>
              </div>
            </div>
          </div>

          <div className="action-group">
            <form action="/">
              <button className="secondary" type="submit">
                Inloggen annuleren
              </button>
            </form>
          </div>
        </article>
      </main>
      <WalletToelichting />
      <p
        className="nl-wallet-overlay-titel"
        hidden
        data-nl-wallet-overlay="bevoegdheid"
      >
        Bevoegdheid voor{" "}
        <span data-nl-wallet-titel-onderneming>uw onderneming</span> toevoegen
        aan uw NL Wallet
      </p>
      <p
        className="nl-wallet-overlay-hint"
        hidden
        data-nl-wallet-overlay="bevoegdheid"
      >
        Staat uw bevoegdheid in uw NL Wallet?{" "}
        <a href="#" data-nl-wallet-naar-inloggen>
          Ga verder met inloggen
        </a>
      </p>

      <div data-nl-wallet-knoppen></div>
      <Script
        type="module"
        src="/inloggen/assets/moza/javascript/vendor/nl-wallet-web.iife.js"
      />
      <Script src="/inloggen/assets/moza/javascript/nl-wallet-inloggen.js" />
      <Script src="/inloggen/assets/moza/javascript/nl-wallet-toelichting.js" />
    </>
  );
}
