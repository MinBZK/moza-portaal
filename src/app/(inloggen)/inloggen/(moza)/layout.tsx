/* eslint-disable @next/next/no-img-element -- Behoud het beeldmerk uit het prototype. */
import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  description: "MijnOverheid Zakelijk",
};

export default function MozaInlogLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="nl" suppressHydrationWarning>
      <head>
        <link
          rel="stylesheet"
          href="/inloggen/assets/moza/style/style.css"
          precedence="default"
        />
      </head>
      <body className="page-login">
        <header>
          <a className="skip-link btn-cta" href="#hoofd-inhoud">
            Ga naar hoofdinhoud
          </a>
          <div className="logo">
            <figure>
              <Link href="/">
                <img
                  src="/beeldmerk-rijksoverheid.svg"
                  alt="Naar de homepage van MijnOverheid Zakelijk"
                />
              </Link>
            </figure>
            <a href="#" className="language-switch">
              English
            </a>
          </div>
          <a
            className="temp-moza-poc-banner"
            href="https://www.mijnoverheidzakelijk.nl/"
          >
            Proof of Concept
          </a>
        </header>
        {children}
      </body>
    </html>
  );
}
