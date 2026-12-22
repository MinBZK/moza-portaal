import type { Metadata } from "next";
import type { ReactNode } from "react";
import DigiDScripts from "./_digidScripts";

export const metadata: Metadata = {
  description:
    "Met uw persoonlijke DigiD kunt u zich identificeren op websites van de overheid. Zo weten overheidsinstellingen dat ze echt met u te maken hebben.",
  keywords: ["DigiD", "inloggen", "aanvragen", "activeren", "Mijn DigiD"],
  robots: { index: false, follow: false },
  icons: {
    shortcut: "/inloggen/assets/images/ro-favicon-wit.png",
    apple: [180, 167, 152].map((size) => ({
      url: `/inloggen/assets/images/digid_eo_rgb_${size}x${size}.png`,
      sizes: `${size}x${size}`,
    })),
  },
};

export default function DigiDLayout({ children }: { children: ReactNode }) {
  return (
    <html className="no-javascript" lang="nl">
      <head>
        <link
          rel="stylesheet"
          href="/inloggen/assets/css/digid.css"
          precedence="digid"
        />
        <link
          rel="stylesheet"
          href="/inloggen/assets/css/digid-prototype.css"
          precedence="prototype"
        />
      </head>
      <body>
        <div className="message-dialog" tabIndex={-1} />
        <nav id="skiplink">
          <ul>
            <li>
              <a href="#main_content">Ga direct naar: inhoud</a>
            </li>
          </ul>
        </nav>
        <a
          className="temp-moza-poc-banner"
          href="https://www.mijnoverheidzakelijk.nl/"
        >
          Proof of Concept
        </a>
        {children}
        <DigiDScripts />
      </body>
    </html>
  );
}
