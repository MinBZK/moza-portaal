"use client";

import { useEffect, useRef, useState } from "react";
import LoadingStatus from "@/components/LoadingStatus";
import { useRouter } from "next/navigation";
import { usePersonaHref } from "@/app/(public)/_personaLink";
import { isIngediend, nieuweAanvraag, useAannemen } from "./_useAannemen";

/**
 * The entry of Iemand aannemen, from Personeel en rollen and the search
 * results. It begins at Lees wat er kan, or with `?naar=aanvragen`
 * (Regelingen aanvragen) directly at Kandidaat kiezen. After a submitted
 * request it starts a new, empty one. The cases in Lopende zaken stay.
 */
const IemandAannemenPage = () => {
  const router = useRouter();
  const personaHref = usePersonaHref();
  const { staat, werkBij } = useAannemen();
  const gestart = useRef(false);
  const [direct, setDirect] = useState(false);

  useEffect(() => {
    if (!staat || gestart.current) return;
    gestart.current = true;
    // Read here, not with useSearchParams: that needs a Suspense boundary.
    const naarAanvragen =
      new URLSearchParams(window.location.search).get("naar") === "aanvragen";
    setDirect(naarAanvragen);
    const nieuw = isIngediend(staat);
    if (nieuw) nieuweAanvraag();
    if (naarAanvragen) {
      // Zonder eerdere voorbeeldberekening geen voorbeeldbedragen.
      if (nieuw || staat.voorbeeldBerekend !== true)
        werkBij({ voorbeeldBerekend: false });
      router.replace(personaHref("/personeel/iemand-aannemen/gegevens"));
    } else router.replace(personaHref("/personeel/iemand-aannemen/uitleg"));
  }, [staat, router, werkBij, personaHref]);

  return (
    <LoadingStatus>
      {direct ? "Wij openen de aanvraag…" : "Wij openen de uitleg…"}
    </LoadingStatus>
  );
};

export default IemandAannemenPage;
