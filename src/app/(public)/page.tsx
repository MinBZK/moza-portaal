import PublicPage from "./_landing";
import { PublicLayout } from "./[personaId]/layout";

export default function Page() {
  return (
    <PublicLayout withNavigation={false} signedIn={false}>
      <PublicPage />
    </PublicLayout>
  );
}
