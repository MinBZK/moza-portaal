"use client";

import { useEffect } from "react";

export default function WalletToelichtingLinks() {
  useEffect(() => {
    const bron = document.querySelector("[data-nl-wallet-bevoegdheid-links]");
    const plek = document.querySelector("[data-toelichting-bevoegdheden]");
    if (!bron || !plek) return;
    const standaardtekst = plek.textContent;

    function toonLinks(bron: Element, plek: Element) {
      const links = Array.from(
        bron.querySelectorAll<HTMLAnchorElement>(
          "[data-nl-wallet-bevoegdheid-toevoegen]",
        ),
      );
      if (links.length === 0) {
        plek.textContent = standaardtekst;
        return;
      }

      plek.replaceChildren();
      links.forEach((origineel, index) => {
        if (index > 0) plek.append(index === links.length - 1 ? " of " : ", ");
        const link = document.createElement("a");
        link.href = origineel.href;
        link.textContent = origineel.textContent;
        link.addEventListener("click", (event) => {
          event.preventDefault();
          origineel.click();
        });
        plek.append(link);
      });
      plek.append(".");
    }

    const update = () => toonLinks(bron, plek);
    const observer = new MutationObserver(update);
    observer.observe(bron, { childList: true });
    update();
    return () => {
      observer.disconnect();
      plek.textContent = standaardtekst;
    };
  }, []);

  return null;
}
