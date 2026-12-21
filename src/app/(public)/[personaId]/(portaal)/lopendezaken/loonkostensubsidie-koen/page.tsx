import { redirect } from "next/navigation";

/** Oude link: de zaak staat nu per situatie; een eerdere zaak hoort bij de gemeente. */
const ZaakPage = async ({
  params,
}: {
  params: Promise<{ personaId: string }>;
}) => {
  const { personaId } = await params;
  redirect(`/${personaId}/lopendezaken/iemand-aannemen/gemeente`);
};

export default ZaakPage;
