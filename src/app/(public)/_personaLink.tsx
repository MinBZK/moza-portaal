"use client";

import { useCallback, type ComponentProps } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

type Props = Omit<ComponentProps<typeof Link>, "href"> & { href: string };

export const usePersonaHref = () => {
  const pathname = usePathname();
  const personaId = pathname.split("/").filter(Boolean)[0];

  return useCallback(
    (href: string) => {
      if (!personaId || !href.startsWith("/") || href.startsWith("//"))
        return href;

      const personaPath = `/${personaId}`;
      if (
        href === personaPath ||
        href.startsWith(`${personaPath}/`) ||
        href.startsWith(`${personaPath}?`) ||
        href.startsWith(`${personaPath}#`)
      )
        return href;

      return href === "/" ? personaPath : `${personaPath}${href}`;
    },
    [personaId],
  );
};

export const PersonaLink = ({ href, ...props }: Props) => {
  const personaHref = usePersonaHref();
  return <Link {...props} href={personaHref(href)} />;
};
