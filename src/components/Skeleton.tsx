import type { CSSProperties } from "react";
import { Paragraph, VisuallyHidden } from "@/components/rhc";

/**
 * Grey bars in place of content that is still loading, so the page does not
 * jump when it arrives. The bars are decorative. With a label, a screen
 * reader reads it as a status message; without, the skeleton is hidden from
 * screen readers, for when the waiting is announced elsewhere.
 */
const Skeleton = ({ label, lines = 3 }: { label?: string; lines?: number }) => (
  <Paragraph
    className="rhc-mox-skeleton"
    style={{ "--rhc-mox-skeleton-lines": lines } as CSSProperties}
    {...(label ? { role: "status" } : { "aria-hidden": true })}
  >
    {label && <VisuallyHidden>{label}</VisuallyHidden>}
  </Paragraph>
);

export default Skeleton;
