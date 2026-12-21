"use server";

import actualiteitenClient from "@/network/actualiteiten";
import type { components } from "@/network/actualiteiten/generated";

type SruPublicatie = components["schemas"]["SruPublicatie"];

export const getBerichten = async (): Promise<SruPublicatie[]> => {
  const { data } = await actualiteitenClient.GET(
    "/api/actualiteitenservice/v1/berichten",
  );

  return data ?? [];
};
