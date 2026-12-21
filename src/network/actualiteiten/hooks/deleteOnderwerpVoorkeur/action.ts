"use server";

import actualiteitenClient from "@/network/actualiteiten";

export const deleteOnderwerpVoorkeur = async (id: number) => {
  const response = await actualiteitenClient.DELETE(
    "/api/actualiteitenservice/v1/voorkeuren/onderwerp/{id}",
    {
      params: { path: { id } },
    },
  );
  return response.response.status;
};
