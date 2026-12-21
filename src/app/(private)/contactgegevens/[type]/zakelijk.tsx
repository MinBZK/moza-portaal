"use client";

import ContactBlock from "@/app/(public)/[personaId]/(portaal)/contactvoorkeuren/_contactBlock";
import { DEMO_CONTACTGEGEVENS } from "@/demo";

const Zakelijk = () => (
  <ContactBlock initialValues={DEMO_CONTACTGEGEVENS.zakelijk} />
);

export default Zakelijk;
