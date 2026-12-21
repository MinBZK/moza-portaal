"use server";

import actualiteitenClient from "@/network/actualiteiten";

export const deletePostcodeVoorkeur = async (id: number) => {
  const response = await actualiteitenClient.DELETE(
    "/api/actualiteitenservice/v1/voorkeuren/postcode/{id}",
    {
      params: { path: { id } },
    },
  );
  return response.response.status;
};
