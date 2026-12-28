export const presentatieOpslagsleutel = "presentatiemodus:actief";
export const toelichtingPad = "/inloggen/zakelijk";

export const initialiseerPresentatiemodus = `
  (() => {
    const directOpenen = location.pathname === ${JSON.stringify(toelichtingPad)} &&
      new URLSearchParams(location.search).get("toelichting") === "1";
    let actief = directOpenen;
    try {
      if (directOpenen) sessionStorage.setItem(${JSON.stringify(presentatieOpslagsleutel)}, "true");
      else actief = sessionStorage.getItem(${JSON.stringify(presentatieOpslagsleutel)}) === "true";
    } catch {}
    document.documentElement.toggleAttribute("data-presentatiemodus", actief);
  })();
`;
