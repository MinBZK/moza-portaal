"use server";

import { GetKvknummersByBsn } from "@/network/kvk/organisatieregister/fetchers/getKvknummersByBsn";

export type V1Organisatie = {
  kvkNummer: string;
  naam: string;
  rechtsvorm: string;
  functies: string;
  sbi?: string;
  telefoonnummer?: string;
  email?: string;
  website?: string;
};

const terugvalOrganisaties: V1Organisatie[] = [
  {
    kvkNummer: "50000004",
    naam: "Stichting De juiste naam",
    rechtsvorm: "Eenmanszaak",
    functies: "Eigenaar",
    sbi: "0010 activiteiten code",
    telefoonnummer: "0031-0123456789",
    email: "mijn@overheid.nl",
    website: "https://www.test.org",
  },
  {
    kvkNummer: "50000005",
    naam: "Bakker en De Wit VOF",
    rechtsvorm: "Vennootschap onder firma",
    functies: "Vennoot",
    sbi: "6201 activiteiten code",
    telefoonnummer: "0031-0123456790",
    email: "info@overheid.nl",
    website: "https://www.test.nl",
  },
];

export async function getV1Organisaties(): Promise<V1Organisatie[]> {
  try {
    const response = await GetKvknummersByBsn("123456789");
    if (!response.organisaties?.length) {
      return terugvalOrganisaties;
    }

    return response.organisaties.map((organisatie) => ({
      kvkNummer: organisatie.kvkNummer,
      naam:
        organisatie.administratieveHandelsnaam ??
        `Organisatie ${organisatie.kvkNummer}`,
      rechtsvorm: organisatie.rechtsvorm,
      functies:
        organisatie.functies?.map((functie) => String(functie)).join(", ") ??
        "",
      sbi: organisatie.sbi,
      telefoonnummer: organisatie.telefoonnummer,
      email: organisatie.email,
      website: organisatie.website,
    }));
  } catch {
    return terugvalOrganisaties;
  }
}
