import { z } from "zod";

/**
 * Flags uit het Flags-paneel van moza-poc. `werkt: false` betekent dat de flag
 * in het paneel staat, maar dat de functie in dit prototype nog niet bestaat.
 */
export const MOX_FLAGS = [
  {
    key: "mox_huidigeHuisstijl",
    label: "Huidige MijnOverheid huisstijl (in plaats van de nieuwe)",
    groep: "huisstijl",
    standaard: false,
    werkt: true,
  },
  // Functionaliteit.
  {
    key: "mox_berichtenboxUnhappyFlow",
    label: "Berichtenbox met foutmeldingen",
    groep: "functionaliteit",
    standaard: false,
    werkt: true,
  },
  {
    key: "mox_dynamischeBerichten",
    label: "Dynamische berichten",
    groep: "functionaliteit",
    standaard: false,
    werkt: true,
  },
  {
    key: "mox_statusBronnenAssistent",
    label: "Status van bronnen in de digitale assistent",
    groep: "functionaliteit",
    standaard: false,
    werkt: true,
  },
  {
    key: "mox_digitaleAssistent",
    label: "Digitale assistent (AI) in het menu",
    groep: "functionaliteit",
    standaard: false,
    werkt: true,
  },
  {
    key: "mox_onderwerpenMenu",
    label:
      "Huidige navigatie met onderwerpen (in plaats van taakgerichte ingangen)",
    groep: "functionaliteit",
    standaard: false,
    werkt: true,
  },
] as const;

export type MoxFlagKey = (typeof MOX_FLAGS)[number]["key"];

const moxFlagsShape = Object.fromEntries(
  MOX_FLAGS.map((flag) => [flag.key, z.boolean()]),
) as Record<MoxFlagKey, z.ZodBoolean>;

// Define the schema with explicit keys
export const featureFlagsSchema = z.object({
  ...moxFlagsShape,
});

export type FeatureFlags = z.infer<typeof featureFlagsSchema>;
export type FeatureFlagKey = keyof FeatureFlags;

export const defaultFlags: FeatureFlags = {
  ...(Object.fromEntries(
    MOX_FLAGS.map((flag) => [flag.key, flag.standaard]),
  ) as Record<MoxFlagKey, boolean>),
};

/**
 * Berichtenbox A/B/C-test uit moza-poc. Eén variant tegelijk, bewaard in een
 * cookie. Met ?variant=b in de URL kies je er een voor een onderzoek.
 */
export const BERICHTENBOX_VARIANTEN = [
  { waarde: "a", label: "A: Huidige berichtenbox" },
  { waarde: "b", label: "B: Bericht met pdf-voorbeeld" },
  { waarde: "c", label: "C: Bericht met directe acties" },
] as const;

export type BerichtenboxVariant =
  (typeof BERICHTENBOX_VARIANTEN)[number]["waarde"];

export const BERICHTENBOX_VARIANT_COOKIE = "berichtenboxVariant";

export const isBerichtenboxVariant = (
  waarde: string | undefined | null,
): waarde is BerichtenboxVariant =>
  BERICHTENBOX_VARIANTEN.some((variant) => variant.waarde === waarde);
