"use client";

import Script from "next/script";
import { useState } from "react";

const assets = "/inloggen/assets/js";

export default function DigiDScripts() {
  const [tekstenGeladen, setTekstenGeladen] = useState(false);
  const [digidGeladen, setDigidGeladen] = useState(false);

  return (
    <>
      <Script
        src={`${assets}/constants_nl.js`}
        onReady={() => setTekstenGeladen(true)}
      />
      {tekstenGeladen && (
        <Script
          src={`${assets}/application.js`}
          onReady={() => setDigidGeladen(true)}
        />
      )}
      {digidGeladen && <Script src={`${assets}/vervolg.js`} />}
    </>
  );
}
