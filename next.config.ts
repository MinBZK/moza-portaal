import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  output: "standalone",
  agentRules: false,

  // De inlogflow uit moza-poc staat als losse HTML in public/inloggen, met de
  // eigen CSS en bestanden van moza-poc en DigiD in public/inloggen/assets.
  async rewrites() {
    return [
      {
        source: "/inloggen/zakelijk",
        destination: "/inloggen/zakelijk.html",
      },
      {
        source: "/inloggen/nl-wallet/terug",
        destination: "/inloggen/nl-wallet-terug.html",
      },
      {
        source: "/inloggen/nl-wallet/app",
        destination: "/inloggen/nl-wallet-app.html",
      },
      {
        source: "/inloggen/digid/zakelijk",
        destination: "/inloggen/digid-zakelijk.html",
      },
      {
        source: "/inloggen/digid-app/zakelijk",
        destination: "/inloggen/digid-app-zakelijk.html",
      },
      {
        source: "/contactherstel-brieventest",
        destination: "/contactherstel-brieventest/index.html",
      },
    ];
  },

  async redirects() {
    return [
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
