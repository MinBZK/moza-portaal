import Image from "next/image";
import Link from "next/link";
import type { V1Organisatie } from "../../_data";
import { Icon, VisuallyHidden } from "@/components/rhc";

type V1CompanyHeaderProps = {
  organisaties: readonly V1Organisatie[];
  selectedKvkNummer?: string;
};

export default function V1CompanyHeader({
  organisaties,
  selectedKvkNummer,
}: V1CompanyHeaderProps) {
  const selectedOrganisatie = organisaties.find(
    ({ kvkNummer }) => kvkNummer === selectedKvkNummer,
  );

  return (
    <header className="rhc-v1-company__header">
      <Link
        className="rhc-v1-company__brand"
        href="/v1"
        aria-label="MijnOverheid Zakelijk"
      >
        <Image
          src="/beeldmerk-rijksoverheid.svg"
          alt=""
          width={50}
          height={100}
          unoptimized
        />
        <span>MijnOverheid Zakelijk</span>
      </Link>
      <Link className="rhc-v1-company__language" href="/v1">
        English
      </Link>
      <div className="rhc-v1-company__account">
        <span className="rhc-v1-company__user">
          <Icon icon="user" aria-hidden="true" />
          <VisuallyHidden>Uw gebruikersnaam: </VisuallyHidden>
          R. Bakker
        </span>
        {selectedOrganisatie && (
          <details className="rhc-v1-company__organization">
            <summary>
              <span className="rhc-v1-company__visually-hidden">
                Gekozen organisatie:
              </span>
              {selectedOrganisatie.naam}
              <Icon icon="chevron-down" aria-hidden="true" />
            </summary>
            <ul>
              {organisaties.map((organisatie) => (
                <li key={organisatie.kvkNummer}>
                  {organisatie.kvkNummer === selectedKvkNummer ? (
                    <span aria-current="true">{organisatie.naam}</span>
                  ) : (
                    <Link href={`/v1/kvk-gegevens/${organisatie.kvkNummer}`}>
                      {organisatie.naam}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </details>
        )}
        <Link className="rhc-v1-company__logout" href="/v1">
          <Icon icon="uitloggen" aria-hidden="true" />
          Uitloggen
        </Link>
      </div>
    </header>
  );
}
