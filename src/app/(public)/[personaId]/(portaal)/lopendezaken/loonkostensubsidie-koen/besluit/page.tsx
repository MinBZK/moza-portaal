import { redirect } from "next/navigation";

/** Oude link naar het besluit van de gemeente. */
const BesluitPage = async ({
  params,
}: {
  params: Promise<{ personaId: string }>;
}) => {
  const { personaId } = await params;
  redirect(`/${personaId}/lopendezaken/iemand-aannemen/gemeente/besluit`);
};

export default BesluitPage;
