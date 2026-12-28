import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { marked, type Token } from "marked";
import { parse } from "yaml";
import { z } from "zod";
import { genormaliseerdPad, type PresentatieIndex } from "./routes";

const directory = path.join(process.cwd(), "content/presentatie");
const metadataSchema = z.strictObject({
  pathname: z.string().regex(/^\/(?!\/)[^?#\s]*$/),
  personaId: z.string().min(1).optional(),
});

async function loadIndex() {
  const index: PresentatieIndex = new Map();
  for (const file of await readdir(directory, { withFileTypes: true })) {
    if (!file.isFile() || !file.name.endsWith(".md")) continue;

    try {
      const source = await readFile(path.join(directory, file.name), "utf8");
      const match = /^---[ \t]*\r?\n([\s\S]*?)^---[ \t]*\r?\n/m.exec(source);
      if (!match || match.index !== 0) throw new Error("Frontmatter ontbreekt");

      const { pathname, personaId } = metadataSchema.parse(parse(match[1]));
      const route = genormaliseerdPad(pathname);
      const slides =
        index.get(route) ?? new Map<string | undefined, string[]>();
      if (slides.has(personaId)) {
        throw new Error("Pathname en personaId zijn al in gebruik");
      }

      const steps: Token[][] = [[]];
      for (const token of marked.lexer(source.slice(match[0].length))) {
        if (token.type === "hr") steps.push([]);
        else steps[steps.length - 1].push(token);
      }
      const html = steps.map((step) => marked.parser(step).trim());
      if (html.some((step) => !step)) throw new Error("Lege presentatiestap");

      slides.set(personaId, html);
      index.set(route, slides);
    } catch (error) {
      throw new Error(`Ongeldige presentatie in ${file.name}`, {
        cause: error,
      });
    }
  }
  return index;
}

let indexPromise: ReturnType<typeof loadIndex> | undefined;

export function getPresentatieIndex() {
  return process.env.NODE_ENV === "development"
    ? loadIndex()
    : (indexPromise ??= loadIndex());
}
