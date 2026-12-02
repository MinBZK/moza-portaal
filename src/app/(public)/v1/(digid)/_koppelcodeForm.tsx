"use client";

import { useRef } from "react";
import Link from "next/link";
import { Icon } from "@/components/rhc";

export default function KoppelcodeForm() {
  const inputs = useRef<Array<HTMLInputElement | null>>([]);

  const setLetter = (index: number, value: string) => {
    const input = inputs.current[index];
    if (!input) return;

    input.value = value
      .replace(/[^a-z]/gi, "")
      .slice(-1)
      .toUpperCase();
    if (input.value) inputs.current[index + 1]?.focus();
  };

  return (
    <form className="rhc-v1-digid__code" action="/v1/kiezen">
      <fieldset>
        <legend>Vul daarna de koppelcode in die u in de DigiD-app ziet.</legend>
        <div className="rhc-v1-digid__code-fields">
          {["B", "C", "D", "F"].map((letter, index) => (
            <input
              key={index}
              ref={(input) => {
                inputs.current[index] = input;
              }}
              name={`koppelcode-${index + 1}`}
              defaultValue={letter}
              maxLength={1}
              pattern="[A-Za-z]"
              autoComplete={index === 0 ? "one-time-code" : "off"}
              aria-label={`Letter ${index + 1} van de koppelcode`}
              aria-describedby="koppelcode-uitleg"
              onChange={(event) => setLetter(index, event.currentTarget.value)}
              onKeyDown={(event) => {
                if (
                  event.key === "Backspace" &&
                  !event.currentTarget.value &&
                  index > 0
                ) {
                  inputs.current[index - 1]?.focus();
                }
              }}
              onFocus={(event) => event.currentTarget.select()}
              onPaste={(event) => {
                if (index !== 0) return;
                const code = event.clipboardData
                  .getData("text")
                  .replace(/[^a-z]/gi, "")
                  .slice(0, 4)
                  .toUpperCase();
                if (code.length !== 4) return;

                event.preventDefault();
                code.split("").forEach((value, codeIndex) => {
                  setLetter(codeIndex, value);
                });
                inputs.current[3]?.focus();
              }}
              required
            />
          ))}
        </div>
        <p id="koppelcode-uitleg">
          De DigiD-app laat de koppelcode zien. Deze bestaat uit 4 letters. Vul
          de code in de 4 invoervelden hieronder in.
        </p>
      </fieldset>
      <div className="rhc-v1-digid__actions">
        <Link className="rhc-v1-digid__cancel" href="/v1/digid">
          Vorige
        </Link>
        <button type="submit">
          Volgende
          <Icon icon="chevron-right" aria-hidden="true" />
        </button>
      </div>
    </form>
  );
}
