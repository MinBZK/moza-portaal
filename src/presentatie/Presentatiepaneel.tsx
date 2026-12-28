"use client";

/* eslint-disable mox/geen-tailwind -- Gebruikt de bestaande inlogstijl van het prototype. */
import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { flushSync } from "react-dom";
import { presentatieOpslagsleutel } from "./modus";
import "./presentation.css";

const sneltoetsHint = "Shift+P toont of verbergt";

function bewaarModus(actief: boolean) {
  try {
    sessionStorage.setItem(presentatieOpslagsleutel, String(actief));
  } catch {
    // De bediening blijft werken als de browser sessieopslag blokkeert.
  }
}

function wissel(update: () => void) {
  if (
    document.startViewTransition &&
    !matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    document.startViewTransition({
      update: () => flushSync(update),
      types: ["presentatie"],
    });
  } else {
    update();
  }
}

export default function Presentatiepaneel({
  pagina,
  stappen,
  label = "Presentatiemodus",
  openingsparameter,
}: {
  pagina: string;
  stappen: ReactNode[];
  label?: string;
  openingsparameter?: string;
}) {
  const [stap, setStap] = useState(0);
  const [vorigePagina, setVorigePagina] = useState(pagina);
  if (pagina !== vorigePagina) {
    setVorigePagina(pagina);
    setStap(0);
  }

  const paneel = useRef<HTMLElement>(null);
  const inhoud = useRef<HTMLDivElement>(null);
  const vorigeFocus = useRef<HTMLElement | null>(null);

  useLayoutEffect(() => {
    const html = document.documentElement;
    const directOpenen =
      openingsparameter !== undefined &&
      new URLSearchParams(location.search).get(openingsparameter) === "1";
    if (directOpenen) {
      bewaarModus(true);
      html.setAttribute("data-presentatiemodus", "");
      if (document.activeElement === document.body && stappen.length > 0) {
        paneel.current?.focus({ preventScroll: true });
      }
    }
    if (inhoud.current) inhoud.current.scrollTop = 0;

    function herstelNaTerugkeer(event: PageTransitionEvent) {
      if (!event.persisted) return;
      try {
        const open =
          sessionStorage.getItem(presentatieOpslagsleutel) === "true";
        html.toggleAttribute("data-presentatiemodus", open);
      } catch {
        // Bij geblokkeerde sessieopslag blijft de stand van dit document gelden.
      }
      setStap(0);
    }
    window.addEventListener("pageshow", herstelNaTerugkeer);
    return () => window.removeEventListener("pageshow", herstelNaTerugkeer);
  }, [pagina, openingsparameter, stappen.length]);

  function zetModus(open: boolean) {
    bewaarModus(open);
    wissel(() => {
      if (!open && paneel.current?.contains(document.activeElement)) {
        if (vorigeFocus.current?.isConnected)
          vorigeFocus.current.focus({ preventScroll: true });
      }
      if (open)
        vorigeFocus.current =
          document.activeElement instanceof HTMLElement
            ? document.activeElement
            : null;
      document.documentElement.toggleAttribute("data-presentatiemodus", open);
      setStap(0);
    });
  }

  function navigeer(richting: number) {
    const doel = stap + richting;
    if (doel < 0 || doel >= stappen.length) return;
    wissel(() => {
      if (inhoud.current?.contains(document.activeElement))
        paneel.current?.focus({ preventScroll: true });
      if (inhoud.current) inhoud.current.scrollTop = 0;
      setStap(doel);
    });
  }

  useEffect(() => {
    function toetsen(event: KeyboardEvent) {
      if (
        event.defaultPrevented ||
        event.isComposing ||
        event.ctrlKey ||
        event.metaKey ||
        event.altKey
      )
        return;
      const pad = event.composedPath();
      const actief = document.documentElement.hasAttribute(
        "data-presentatiemodus",
      );
      const inVeld = pad.some(
        (element) =>
          element instanceof HTMLElement &&
          (element.isContentEditable ||
            element.matches("input, textarea, select, [role='textbox']")),
      );

      if (
        event.shiftKey &&
        event.key.toLowerCase() === "p" &&
        !event.repeat &&
        !inVeld
      ) {
        event.preventDefault();
        zetModus(!actief);
      } else if (
        actief &&
        stappen.length > 0 &&
        !event.shiftKey &&
        event.key === "Escape"
      ) {
        // De wallet luistert ook naar Escape; één toetsaanslag sluit alleen het paneel.
        event.preventDefault();
        event.stopImmediatePropagation();
        zetModus(false);
      } else if (
        actief &&
        !event.shiftKey &&
        !inVeld &&
        stappen.length > 1 &&
        (event.key === "ArrowLeft" || event.key === "ArrowRight") &&
        !pad.some(
          (element) =>
            element instanceof Element &&
            element.matches(
              "dialog, [role='dialog'], [role='alertdialog'], nl-wallet-button",
            ),
        )
      ) {
        event.preventDefault();
        navigeer(event.key === "ArrowLeft" ? -1 : 1);
      }
    }
    window.addEventListener("keydown", toetsen, true);
    return () => window.removeEventListener("keydown", toetsen, true);
  });

  if (stappen.length === 0) {
    return (
      <aside
        ref={paneel}
        className="presentation-indicator"
        aria-label="Presentatiemodus actief"
      >
        <button
          className="toelichting-paneel__sluit presentation-indicator-close"
          type="button"
          onClick={() => zetModus(false)}
          aria-label="Presentatiemodus sluiten"
        >
          ×
        </button>
        <span className="presentation-indicator-label">
          <strong>Presentatiemodus</strong>
          <span>{sneltoetsHint}</span>
        </span>
      </aside>
    );
  }

  return (
    <aside
      ref={paneel}
      className="toelichting-paneel"
      aria-label={label}
      tabIndex={-1}
    >
      <p className="toelichting-paneel__label">Toelichting</p>
      <div ref={inhoud} className="toelichting-paneel__inhoud">
        {stappen.map((inhoud, index) => (
          <div
            className="presentation-step"
            key={index}
            hidden={stap !== index}
          >
            {inhoud}
          </div>
        ))}
      </div>
      <div className="toelichting-paneel__voet">
        <button
          className="toelichting-paneel__sluit"
          type="button"
          onClick={() => zetModus(false)}
          aria-label="Toelichting sluiten"
          aria-keyshortcuts="Escape"
        >
          ×
        </button>
        {stappen.length > 1 && (
          <nav
            className="presentation-controls"
            aria-label="Presentatiestappen"
          >
            <button
              className="toelichting-paneel__sluit"
              type="button"
              aria-label="Vorige stap"
              aria-keyshortcuts="ArrowLeft"
              aria-disabled={stap === 0}
              onClick={() => navigeer(-1)}
            >
              ←
            </button>
            <span role="status">
              Stap {stap + 1} van {stappen.length}
            </span>
            <button
              className="toelichting-paneel__sluit"
              type="button"
              aria-label="Volgende stap"
              aria-keyshortcuts="ArrowRight"
              aria-disabled={stap === stappen.length - 1}
              onClick={() => navigeer(1)}
            >
              →
            </button>
          </nav>
        )}
        <span className="toelichting-paneel__hint">{sneltoetsHint}</span>
      </div>
    </aside>
  );
}
