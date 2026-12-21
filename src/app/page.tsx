import PublicPage from "./(public)/_landing";
import { PublicLayout } from "./(public)/[personaId]/layout";

export default function Page() {
  return (
    <PublicLayout withNavigation={false} signedIn={false} keycloakLogin>
      <PublicPage />
    </PublicLayout>
  );
}
