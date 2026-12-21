"use server";

import actualiteitenClient from "@/network/actualiteiten";

export const addPostcodeVoorkeur = async (postcode: string) => {
  const response = await actualiteitenClient.POST(
    "/api/actualiteitenservice/v1/voorkeuren/postcode",
    {
      body: { postcode: postcode.toUpperCase().replace(/\s/g, "") },
    },
  );
  return response.response.status;
};
