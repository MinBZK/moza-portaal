"use client";

import { useRef, useState, type FormEvent } from "react";
import { z } from "zod";
import {
  ActionGroup,
  Alert,
  Button,
  DataSummary,
  DataSummaryItem,
  FormFieldSelect,
  FormFieldTextInput,
  Icon,
  LinkButton,
  SelectOption,
  VisuallyHidden,
} from "@/components/rhc";
import { LANGUAGES, languageLabel } from "@/components/languageSelect";
import type { DemoContactgegevens } from "@/demo";

type Field = keyof DemoContactgegevens;
type Values = DemoContactgegevens;

const schemas = {
  email: z
    .string()
    .email("Vul een e-mailadres in, bijvoorbeeld naam@bedrijf.nl"),
  phone: z
    .string()
    .min(8, "Vul een telefoonnummer in, bijvoorbeeld 06 12 34 56 78")
    .max(18, "Vul een telefoonnummer in, bijvoorbeeld 06 12 34 56 78"),
};

const LANGUAGE_VALUES: { value: string; lang: string }[] = [
  { value: "Nederlands", lang: "nl" },
  { value: "Engels", lang: "en" },
  { value: "Fries", lang: "fy" },
  { value: "Papiamento", lang: "pap-AW" },
  { value: "Papiamentu", lang: "pap-CW" },
];

const languageName = (value: string) => {
  const lang = LANGUAGE_VALUES.find((option) => option.value === value)?.lang;
  const language = LANGUAGES.find((option) => option.lang === lang);
  return language ? languageLabel(language) : value;
};

const ContactBlock = ({ initialValues }: { initialValues: Values }) => {
  const [savedValues, setSavedValues] = useState(initialValues);
  const [values, setValues] = useState(initialValues);
  const [editing, setEditing] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [notice, setNotice] = useState(false);

  const editButtonRef = useRef<HTMLDivElement>(null);
  const salutationRef = useRef<HTMLInputElement>(null);
  const languageRef = useRef<HTMLSelectElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);

  const focusField = (field: Field) =>
    ({
      salutation: salutationRef,
      language: languageRef,
      email: emailRef,
      phone: phoneRef,
    })[field].current?.focus();

  const focusEditButton = () =>
    requestAnimationFrame(() =>
      editButtonRef.current?.querySelector("button")?.focus(),
    );

  const startEditing = () => {
    setValues(savedValues);
    setErrors({});
    setNotice(false);
    setEditing(true);
    requestAnimationFrame(() => focusField("salutation"));
  };

  const cancel = () => {
    setValues(savedValues);
    setEditing(false);
    setErrors({});
    focusEditButton();
  };

  const setValue = (field: Field, value: string) =>
    setValues((current) => ({ ...current, [field]: value }));

  const save = (event: FormEvent) => {
    event.preventDefault();
    const changed = (Object.keys(values) as Field[]).filter(
      (field) => values[field] !== savedValues[field],
    );

    const invalid: Partial<Record<Field, string>> = {};
    for (const field of ["email", "phone"] as const) {
      if (!changed.includes(field)) continue;
      const result = schemas[field].safeParse(values[field]);
      if (!result.success) invalid[field] = result.error.issues[0].message;
    }
    if (Object.keys(invalid).length > 0) {
      setErrors(invalid);
      const first = (["email", "phone"] as const).find(
        (field) => invalid[field],
      );
      if (first) focusField(first);
      return;
    }

    setSavedValues(values);
    setErrors({});
    setEditing(false);
    setNotice(changed.length > 0);
    focusEditButton();
  };

  return (
    <div className="rhc-mox-row-gap">
      <div role="status">
        {notice && (
          <Alert type="ok" closable onClose={() => setNotice(false)}>
            Uw gegevens zijn opgeslagen.
          </Alert>
        )}
      </div>

      {editing ? (
        <form
          className="rhc-mox-stack rhc-mox-stack--2xl"
          noValidate
          onSubmit={save}
        >
          <FormFieldTextInput
            label="Aanhef"
            inputRef={salutationRef}
            placeholder="Bijvoorbeeld Geachte R. Vogel"
            value={values.salutation}
            invalid={!!errors.salutation}
            errorMessage={errors.salutation}
            onChange={(event) =>
              setValue("salutation", (event.target as HTMLInputElement).value)
            }
          />
          <FormFieldSelect
            label="Taalvoorkeur"
            selectRef={languageRef}
            value={values.language}
            invalid={!!errors.language}
            errorMessage={errors.language}
            onChange={(event) => setValue("language", event.target.value)}
          >
            <SelectOption value="">Selecteer een taal</SelectOption>
            {LANGUAGE_VALUES.map(({ value }) => (
              <SelectOption key={value} value={value}>
                {languageName(value)}
              </SelectOption>
            ))}
          </FormFieldSelect>
          <FormFieldTextInput
            label="E-mailadres"
            inputRef={emailRef}
            type="email"
            name="Email"
            autoComplete="email"
            value={values.email}
            invalid={!!errors.email}
            errorMessage={errors.email}
            onChange={(event) =>
              setValue("email", (event.target as HTMLInputElement).value)
            }
          />
          <FormFieldTextInput
            label="Telefoonnummer"
            inputRef={phoneRef}
            type="tel"
            name="Telefoonnummer"
            autoComplete="tel"
            value={values.phone}
            invalid={!!errors.phone}
            errorMessage={errors.phone}
            onChange={(event) =>
              setValue("phone", (event.target as HTMLInputElement).value)
            }
          />
          <ActionGroup direction="row">
            <Button appearance="primary-action-button" type="submit">
              Opslaan
            </Button>
            <Button appearance="secondary-action-button" onClick={cancel}>
              Annuleren
            </Button>
          </ActionGroup>
        </form>
      ) : (
        <>
          <div ref={editButtonRef}>
            <LinkButton inline onClick={startEditing}>
              <Icon icon="bewerken" />
              Aanpassen <VisuallyHidden>contactgegevens</VisuallyHidden>
            </LinkButton>
          </div>
          <DataSummary appearance="row">
            <DataSummaryItem
              itemKey="Aanhef"
              itemValue={savedValues.salutation || "Niet opgegeven"}
            />
            <DataSummaryItem
              itemKey="Taalvoorkeur"
              itemValue={
                savedValues.language
                  ? languageName(savedValues.language)
                  : "Niet opgegeven"
              }
            />
            <DataSummaryItem
              itemKey="E-mailadres"
              itemValue={savedValues.email || "Niet opgegeven"}
            />
            <DataSummaryItem
              itemKey="Telefoonnummer"
              itemValue={savedValues.phone || "Niet opgegeven"}
            />
          </DataSummary>
        </>
      )}
    </div>
  );
};

export default ContactBlock;
