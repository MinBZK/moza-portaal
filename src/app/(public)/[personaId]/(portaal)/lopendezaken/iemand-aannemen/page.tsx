import { redirect } from "next/navigation";

/** De zaken van "Iemand aannemen" staan per situatie; deze map zelf heeft geen pagina. */
const IemandAannemenPage = async ({
  params,
}: {
  params: Promise<{ personaId: string }>;
}) => {
  const { personaId } = await params;
  redirect(`/${personaId}/lopendezaken`);
};

export default IemandAannemenPage;
