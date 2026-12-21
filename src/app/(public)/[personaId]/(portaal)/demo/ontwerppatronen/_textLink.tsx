"use client";

import type { ComponentProps } from "react";
import { PersonaLink } from "@/app/(public)/_personaLink";

const PersonaTextLink = (props: ComponentProps<typeof PersonaLink>) => (
  <PersonaLink {...props} className="utrecht-link utrecht-link--html-a" />
);

export default PersonaTextLink;
