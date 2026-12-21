"use client";

import ContactBlock from "@/app/(public)/[personaId]/(portaal)/contactvoorkeuren/_contactBlock";
import { DEMO_CONTACTGEGEVENS } from "@/demo";

const Prive = () => <ContactBlock initialValues={DEMO_CONTACTGEGEVENS.prive} />;

export default Prive;
