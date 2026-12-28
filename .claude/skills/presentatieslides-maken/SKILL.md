---
name: presentatieslides-maken
description: "Gebruik wanneer de gebruiker presentatieslides of presentatiestappen voor een pagina in de presentatiemodus van het MOZa-portaal wil maken. Vraag naar het pad, de doelgroep en de inhoud en sla de slides op in content/presentatie."
---

# Presentatieslides maken

1. Vraag voor welke pagina de presentatie is. Gebruik als `pathname` het pad dat in de adresbalk staat, bijvoorbeeld `/contactvoorkeuren`. Laat het domein, queryparameters en het fragment weg.
2. Vraag of de slides voor alle persona's zijn of voor één specifieke persona. Vraag in dat laatste geval naar de exacte `personaId`. Controleer die zo nodig in `src/demo/personas.json`.
3. Vraag wat er op de slide moet staan. Vraag alleen naar gegevens die de gebruiker nog niet heeft gegeven. Als de inhoud meerdere onderwerpen of veel tekst bevat, stel dan een verdeling in korte stappen voor, elk met een eigen kop. Stem de verdeling af voordat je het bestand schrijft, tenzij de gebruiker al duidelijk heeft aangegeven hoe de inhoud verdeeld moet worden.
4. Sla de presentatie op als één Markdown-bestand in `content/presentatie/`. Gebruik een herkenbare bestandsnaam, bijvoorbeeld `contactvoorkeuren-sherida.md`. Kijk eerst of er al een bestand met dezelfde combinatie van `pathname` en `personaId` bestaat. Vraag bij een bestaand bestand of je stappen moet toevoegen of vervangen als dat nog niet duidelijk is.
5. Meld welk bestand je hebt opgeslagen, op welk pad de slides verschijnen, voor welke persona's en hoeveel stappen er zijn.

## Bestandsformaat

- Zet de YAML-frontmatter bovenaan tussen twee regels met `---`. `pathname` is verplicht. Laat `personaId` helemaal weg als de presentatie voor alle persona's is.
- Gebruik een `##`-kop per stap. Scheid de stappen met `---` op een eigen regel, met een lege regel ervoor en erna. De volgorde in het bestand bepaalt de volgorde van de slides.
- Schrijf kort en helder, met één hoofdboodschap per stap. Gebruik de termen die op de pagina staan en controleer beweringen over wat de gebruiker er kan doen.

```markdown
---
pathname: /contactvoorkeuren
personaId: sherida
---

## Zakelijke en privégegevens

Sherida kan haar contactgegevens voor zakelijk en privé apart instellen.

---

## Voorkeuren per organisatie

Sherida bekijkt welke contactvoorkeuren per organisatie gelden.
```
