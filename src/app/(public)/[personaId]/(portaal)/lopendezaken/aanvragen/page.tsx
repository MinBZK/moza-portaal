import { redirect } from "next/navigation";

/** Het kruimelpad linkt hierheen; er is geen lijst met aanvragen meer. */
const AanvragenPage = async ({
  params,
}: {
  params: Promise<{ personaId: string }>;
}) => {
  const { personaId } = await params;
  redirect(`/${personaId}/lopendezaken`);
};

export default AanvragenPage;
