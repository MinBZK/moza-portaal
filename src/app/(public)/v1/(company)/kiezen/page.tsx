import Link from "next/link";
import { getV1Organisaties } from "../../_data";
import V1CompanyHeader from "../_components/V1CompanyHeader";
import { Icon } from "@/components/rhc";

export const metadata = {
  title: "Kies een organisatie",
};

export default async function V1KiezenPage() {
  const organisaties = await getV1Organisaties();

  return (
    <>
      <V1CompanyHeader organisaties={organisaties} />
      <main
        id="hoofd-inhoud"
        className="rhc-v1-company__main rhc-v1-company__main--choice"
      >
        <h1>Voor welke organisatie wilt u inloggen?</h1>
        <section className="rhc-v1-company__card">
          <p>
            U bent bevoegd om te handelen namens meer dan één organisatie. Kies
            de organisatie waarvoor u zaken wilt doen. U kunt later in de balk
            bovenaan wisselen.
          </p>
          <ul className="rhc-v1-company__choices">
            {organisaties.map((organisatie) => (
              <li key={organisatie.kvkNummer}>
                <Link href={`/v1/kvk-gegevens/${organisatie.kvkNummer}`}>
                  <span>
                    <strong>{organisatie.naam}</strong>
                    <span>
                      KVK-nummer {organisatie.kvkNummer} ·{" "}
                      {organisatie.rechtsvorm}
                    </span>
                  </span>
                  <Icon icon="chevron-right" />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </main>
    </>
  );
}
