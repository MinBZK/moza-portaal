import { auth } from "@/auth";
import { getKvkOptionsFromCookie } from "@/utils/kvknummer";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import PublicPage from "./(public)/_landing";
import Dashboard from "./(private)/dashboard";
import PrivateLayout from "./(private)/_layout";
import { PublicLayout } from "./(public)/[personaId]/layout";

export default async function Page() {
  const session = await auth();

  if (session?.user?.bsn) {
    const cookieStore = await cookies();
    const kvk = cookieStore.get("kvk")?.value;
    if (!kvk) {
      const kvkOpties = await getKvkOptionsFromCookie();
      if (
        !cookieStore.has("kvkOpties") ||
        !Array.isArray(kvkOpties.organisaties) ||
        kvkOpties.organisaties.length > 0
      ) {
        redirect("/api/kvk-cookie");
      }
    }
  }

  // Zonder geldige sessie de landingspagina. Ontbreekt AUTH_SECRET (lokaal
  // zonder .env.local), dan geeft auth() geen null maar een object zonder
  // gebruiker; dat telt niet als ingelogd.
  if (!session?.user) {
    return (
      <PublicLayout withNavigation={false} signedIn={false} keycloakLogin>
        <PublicPage />
      </PublicLayout>
    );
  }

  return (
    <PrivateLayout>
      <Dashboard />
    </PrivateLayout>
  );
}
