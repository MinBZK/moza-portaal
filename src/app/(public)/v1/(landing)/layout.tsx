import Link from "next/link";
import Image from "next/image";

const digidInlogpad = "/inloggen/digid/zakelijk?vervolg=%2Fv1%2Fkiezen";

export default function V1LandingLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="rhc-v1-landing">
      <header className="rhc-v1-landing__header">
        <div className="rhc-v1-landing__topbar">
          <Link
            className="rhc-v1-landing__brand"
            href="/v1"
            aria-label="MijnOverheid Zakelijk"
          >
            <Image
              src="/v1/logo-rijksoverheid-wapen.svg"
              alt=""
              width={38}
              height={32}
              unoptimized
            />
          </Link>
          <Link
            className="rhc-v1-landing__english"
            href="/v1"
            aria-label="English"
          >
            English
          </Link>
        </div>
        <div className="rhc-v1-landing__hero">
          <h1>MijnOverheid Zakelijk</h1>
          <p className="rhc-v1-landing__intro">
            Makkelijk zakendoen met de overheid
            <br />
            Uw zakelijke gegevens op één plek
          </p>
          <div className="rhc-v1-landing__actions">
            <a
              className="rhc-v1-landing__digid"
              href={digidInlogpad}
              aria-label="Inloggen met DigiD"
            >
              <Image
                src="/v1/digid-logo.svg"
                alt=""
                width={40}
                height={40}
                unoptimized
              />
              <span>Inloggen met DigiD</span>
            </a>
            <a className="rhc-v1-landing__secondary" href={digidInlogpad}>
              Ik ben nieuw
            </a>
          </div>
        </div>
      </header>
      {children}
    </div>
  );
}
