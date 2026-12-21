"use server";

import actualiteitenClient from "@/network/actualiteiten";

export const addOnderwerpVoorkeur = async (onderwerp: string) => {
  const response = await actualiteitenClient.POST(
    "/api/actualiteitenservice/v1/voorkeuren/onderwerp",
    {
      body: { onderwerp },
    },
  );
  return response.response.status;
};
