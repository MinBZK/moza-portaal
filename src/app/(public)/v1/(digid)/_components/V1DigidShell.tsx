import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { VisuallyHidden } from "@/components/rhc";

export default function V1DigidShell({
  children,
  footer,
}: Readonly<{ children: ReactNode; footer: ReactNode }>) {
  return (
    <div className="rhc-v1-digid__window">
      <div className="rhc-v1-digid__card">
        <header className="rhc-v1-digid__header">
          <Link href="https://www.digid.nl" aria-label="DigiD">
            <Image
              src="/v1/digid/ro-logo.svg"
              alt="Rijksoverheid"
              width={44}
              height={77}
              unoptimized
            />
          </Link>
        </header>
        {children}
      </div>
      {footer}
    </div>
  );
}

export function V1DigidSupport({ heading }: Readonly<{ heading: string }>) {
  return (
    <section className="rhc-v1-digid__support">
      <h2>{heading}</h2>
      <p>
        <Link
          href="https://www.digid.nl"
          target="_blank"
          rel="external noopener noreferrer"
        >
          Bekijk de DigiD-website
          <VisuallyHidden> (opent in een nieuw tabblad)</VisuallyHidden>
        </Link>{" "}
        of{" "}
        <Link
          href="https://www.digid.nl/contact/"
          target="_blank"
          rel="external noopener noreferrer"
        >
          neem contact op
          <VisuallyHidden> (opent in een nieuw tabblad)</VisuallyHidden>
        </Link>{" "}
        met de DigiD-helpdesk.
      </p>
    </section>
  );
}
