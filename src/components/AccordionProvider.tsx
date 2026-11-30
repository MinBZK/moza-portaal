"use client";

import { useEffect, useRef, type ComponentProps, type ReactNode } from "react";
import { AccordionProvider as RhcAccordionProvider } from "@rijkshuisstijl-community/components-react/no-side-effects";
import { ChevronDownIcon } from "@/components/icons/chevronDownIcon";

type RhcProps = ComponentProps<typeof RhcAccordionProvider>;
type Section = Omit<RhcProps["sections"][number], "label"> & {
  label: ReactNode;
};

/**
 * Turns on the open and close animation once the accordion is on screen, so
 * a section that starts open is open right away instead of opening on load.
 */
const AnimateAfterFirstPaint = ({ children }: { children: ReactNode }) => {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let frame = requestAnimationFrame(() => {
      frame = requestAnimationFrame(() =>
        ref.current?.classList.add("rhc-mox-accordion--animated"),
      );
    });
    return () => cancelAnimationFrame(frame);
  }, []);
  return (
    <div ref={ref} className="rhc-mox-accordion">
      {children}
    </div>
  );
};

/**
 * RHC AccordionProvider with our own chevron: decorative (aria-hidden) and
 * without the fixed ids of the Utrecht icon. Pass `icon` to use another one.
 * The label may contain markup, such as a text badge: Utrecht renders it in a
 * span in the button, but types it as a string.
 */
export const AccordionProvider = ({
  icon = <ChevronDownIcon />,
  sections,
  ...props
}: Omit<RhcProps, "sections"> & { sections: Section[] }) => (
  // Utrecht calls a hook per section and copies the sections into state
  // once. A new key remounts it when the sections change, such as after a
  // filter, instead of breaking the order of hooks or showing old sections.
  <AnimateAfterFirstPaint
    key={sections
      .map(
        ({ id, label }, index) =>
          id ?? (typeof label === "string" ? label : index),
      )
      .join("|")}
  >
    <RhcAccordionProvider
      icon={icon}
      sections={sections as RhcProps["sections"]}
      {...props}
    />
  </AnimateAfterFirstPaint>
);
