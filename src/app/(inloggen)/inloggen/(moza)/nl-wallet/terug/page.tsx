import type { Metadata } from "next";
import Script from "next/script";

export const metadata: Metadata = { title: "Inloggen met NL Wallet" };

export default function WalletTerugkeer() {
  return (
    <>
      <main>
        <article id="hoofd-inhoud" data-nl-wallet-terug>
          <h1>
            Inloggen met <b>NL Wallet</b>
          </h1>

          <div
            className="feedback feedback-info"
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
              <p>Uw gegevens worden opgehaald.</p>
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
                <b data-nl-wallet-onderneming></b>.
              </p>
              <p>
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
                Inloggen met NL Wallet is niet gelukt. Probeer het opnieuw of
                kies een ander inlogmiddel.
              </p>
              <p>
                <a href="/inloggen/zakelijk">Opnieuw proberen</a>
              </p>
            </div>
          </div>
        </article>
      </main>
      <Script src="/inloggen/assets/moza/javascript/nl-wallet-inloggen.js" />
    </>
  );
}
