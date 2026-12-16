"use client";

import { useSyncExternalStore } from "react";

/**
 * When the berichtenbox last fetched the messages from the organisations, per
 * source: the stelsel recipient, or `demo:<persona>` for demo messages. The
 * homepage does not fetch itself; it shows how old its list is.
 *
 * In sessionStorage: like the session at the stelsel, it ends with the visit.
 */

const SLEUTEL = "moza-berichtenbox-opgehaald";

const luisteraars = new Set<() => void>();

const subscribe = (luisteraar: () => void) => {
  luisteraars.add(luisteraar);
  return () => luisteraars.delete(luisteraar);
};

const leesAlles = (): Record<string, string> => {
  try {
    const gelezen: unknown = JSON.parse(
      window.sessionStorage.getItem(SLEUTEL) ?? "{}",
    );
    return gelezen && typeof gelezen === "object"
      ? (gelezen as Record<string, string>)
      : {};
  } catch {
    return {};
  }
};

/** Five minutes: a newer list is fresh enough; no new fetch from the homepage. */
const VERS_MS = 5 * 60 * 1000;

/** Did the berichtenbox fetch less than five minutes ago? */
export const isVersOpgehaald = (bron: string) => {
  const iso = leesAlles()[bron];
  return !!iso && Date.now() - Date.parse(iso) < VERS_MS;
};

export const markeerOpgehaald = (bron: string) => {
  try {
    window.sessionStorage.setItem(
      SLEUTEL,
      JSON.stringify({ ...leesAlles(), [bron]: new Date().toISOString() }),
    );
  } catch {
    return;
  }
  luisteraars.forEach((luisteraar) => luisteraar());
};

/** ISO time of the last fetch, or null if there was none this visit. */
export const useLaatstOpgehaald = (bron: string) =>
  useSyncExternalStore(
    subscribe,
    () => leesAlles()[bron] ?? null,
    () => null,
  );
