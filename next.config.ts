import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  output: "standalone",
  outputFileTracingIncludes: {
    "/**": ["./content/presentatie/*.md"],
  },
  agentRules: false,

  async rewrites() {
    return [
      {
        source: "/contactherstel-brieventest",
        destination: "/contactherstel-brieventest/index.html",
      },
    ];
  },

  async redirects() {
    return [
      ...[
        ["zakelijk", "zakelijk"],
        ["nl-wallet-terug", "nl-wallet/terug"],
        ["nl-wallet-app", "nl-wallet/app"],
        ["digid-zakelijk", "digid/zakelijk"],
        ["digid-app-zakelijk", "digid-app/zakelijk"],
      ].map(([bestand, route]) => ({
        source: `/inloggen/${bestand}.html`,
        destination: `/inloggen/${route}`,
        permanent: true,
      })),
      {
        // De componentenvoorbeelden staan nu op /demo.
        source: "/componenten-voorbeeld",
        destination: "/demo",
        permanent: true,
      },
      {
        // Oude naam van de stap Controleren en versturen.
        source: "/:personaId/personeel/iemand-aannemen/indienen",
        destination: "/:personaId/personeel/iemand-aannemen/versturen",
        permanent: true,
      },
      {
        source: "/:personaId/contactgegevens",
        destination: "/:personaId/contactvoorkeuren",
        permanent: true,
      },
      {
        source: "/:personaId/aanvragen",
        destination: "/:personaId/lopendezaken",
        permanent: true,
      },
      {
        source: "/:personaId/medewerkers",
        destination: "/:personaId/personeel",
        permanent: true,
      },
      {
        source: "/:personaId/omgevingsberichten",
        destination: "/:personaId/buurtberichten",
        permanent: true,
      },
      {
        source: "/:personaId/ondernemingsgegevens",
        destination: "/:personaId/bedrijfsgegevens",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
