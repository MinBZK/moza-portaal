import { redirect } from "next/navigation";

/**
 * Stap 2 heeft één vorm, ook zonder aanvraag: Controleren en dossier indienen.
 * Oude links naar het overzicht komen daar uit.
 */
const OverzichtPage = async ({
  params,
}: {
  params: Promise<{ personaId: string }>;
}) => {
  const { personaId } = await params;
  redirect(`/${personaId}/personeel/iemand-aannemen/concept-aanvraag`);
};

export default OverzichtPage;
