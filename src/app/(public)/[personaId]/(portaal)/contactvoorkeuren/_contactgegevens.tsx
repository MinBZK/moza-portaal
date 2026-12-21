"use client";

import type { DemoProfielIdentiteit } from "@/demo";
import ContactBlock from "./_contactBlock";

/**
 * Contactgegevens met demo-data; wijzigingen blijven alleen in de componentstate.
 */
const Contactgegevens = ({ contactgegevens }: DemoProfielIdentiteit) => (
  <ContactBlock initialValues={contactgegevens} />
);

export default Contactgegevens;
