---
name: lamarr-github-issues
description: Issues aanmaken en het bord bijhouden voor Team Lamarr in GitHub-project MijnOverheid Zakelijk (MinBZK project 40): labels, fase, epic, status en story-format.
---

# Lamarr GitHub-proces (MOZa project 40)

Werkafspraken van Team Lamarr voor issues in het GitHub-project **MijnOverheid Zakelijk**. Een collega van een ander MOZa-team vervangt overal het teamlabel `Lamarr` door het eigen teamlabel, bijvoorbeeld `Turing` of `Lovelace`.

## Vaste gegevens

- Repo: `MinBZK/MijnOverheidZakelijk`. Sommige sub-issues staan in `MinBZK/moza-site`.
- Project: https://github.com/orgs/MinBZK/projects/40 (project 40, "MijnOverheid Zakelijk").
- Epic-view Lamarr: https://github.com/orgs/MinBZK/projects/40/views/44. Filter van die view: `label:epic label:lamarr -status:"✔ Klaar" -sub-issues.status:"✔ Klaar"`.
- Labels hebben een vaste spelling:
  - Typelabels: `Story`, `Taak`, `feature`, `epic`
  - Fase: `Fase 5` (met hoofdletter), `fase 6` (zonder hoofdletter)
  - Team: `Lamarr`
- Statussen op het bord: Ideeën, 🔖 To do, 🏃 In uitvoering, 👀 In review, In Test, In afwachting, ✔ Klaar.
- GitHub-namen voor toewijzen: Swie = `swieoei`, Tessa = `tessasuper`. Bij een onbekende naam: vraag ernaar.
- Sprints (milestones) duren 2 weken en heten `Sprint <n> - Lamarr`.
- Een fase loopt vier maanden. Fase 5 loopt tot en met januari 2027, fase 6 begint daarna (februari tot en met mei 2027). De fasedata staan niet in GitHub, dus houd ze hier bij.
- Leid de fase af uit de sprint: valt de einddatum van de milestone uiterlijk op 31 januari 2027, dan is het Fase 5, anders fase 6. Zonder sprint geldt de fase van de epic.

## Toegang

- Werk via de ingebouwde browser van de Claude-app, met de gebruiker zelf ingelogd op GitHub. Die login blijft bewaard.
- Typ nooit zelf een wachtwoord. Als de gebruiker niet is ingelogd, vraag dan of hij of zij inlogt in het browserpaneel.
- Werk je in Claude Code met een `gh` die schrijfrechten heeft, dan kun je ook `gh issue create` gebruiken. De regels hieronder gelden dan net zo.

## Nieuw issue aanmaken

1. **Controleer of het issue al bestaat.** Zoek op een trefwoord in de repo. Een bestaand issue aanvullen is beter dan een tweede aanmaken.
2. **Bepaal de fase** uit de sprint of de epic (zie Vaste gegevens). Vraag er alleen naar als je hem zo niet kunt afleiden.
3. **Kies de epic** in die fase. Een epic heeft het label `epic`, het teamlabel en het fase-label. Stel de juiste epic voor. Als er geen past, stel dan een nieuwe epic voor.
4. **Geef elk issue**:
   - het teamlabel (`Lamarr`)
   - precies een typelabel (`Story`, `Taak`, `feature` of `epic`), standaard `Story`
   - het fase-label
   - project 40
   - de status **🔖 To do**
   - een koppeling als sub-issue aan de gekozen epic of feature
   - als de gebruiker erom vraagt: een milestone en een toegewezen persoon. "Deze sprint" of "huidige sprint" betekent de milestone `Sprint <n> - Lamarr` met de eerstvolgende einddatum na vandaag. Zet die milestone.
5. **Stories en taken maak je met het repo-sjabloon "Story/Taak template (NL)"** (zie hieronder). Features en epics krijgen het eigen format. Verzin geen acceptatiecriteria. Als de gebruiker ze niet geeft, vraag ernaar of zet een duidelijke placeholder.
6. **Laat het concept eerst zien**: titel, labels, epic en omschrijving. Maak het issue pas aan na akkoord.
7. **Geen @-vermeldingen** zonder bekende GitHub-naam, want een @ stuurt meteen een melding. Een tekstverwijzing zoals "Willem van KvK" is genoeg.
8. **Een nieuwe epic** krijgt de labels `epic`, teamlabel en fase. De titel volgt de conventie `Fase 5 - <naam>`. Noem in de omschrijving een eventuele voorganger, bijvoorbeeld "Vervolg op #1136".
9. **Verwijs naar een issue met alleen het nummer**, bijvoorbeeld `#1136`. GitHub toont daar zelf de titel bij, dus de titel erachter zetten levert dubbele tekst op.

### Stories en taken: Story/Taak template (NL)

Stories en taken maak je altijd met het sjabloon van de repo: [story-task-template.yml](https://github.com/MinBZK/MijnOverheidZakelijk/blob/main/.github/ISSUE_TEMPLATE/story-task-template.yml). Lees het sjabloon elke keer opnieuw, want de velden kunnen veranderen. Op dit moment zijn het:

| Veld (id) | Verplicht | Wat erin komt |
|---|---|---|
| Meerwaarde voor stakeholders (`meerwaarde`) | nee | Eén zin: "Als [gebruiker, team of organisatie] wil ik [...], zodat [...]". Vul dit in bij functionele en onderzoekende tickets; bij puur technisch werk mag het leeg blijven. |
| Waarom (`waarom`) | ja | In een of enkele zinnen waarom dit ticket relevant is. |
| Wat (`wat`) | ja | In enkele zinnen het doel van het ticket. |
| Acceptatiecriteria (`acceptatiecriteria`) | ja | Concreet wanneer het af is, bijvoorbeeld: onderzoeksvraag beantwoord en bevindingen gelinkt, advies of besluit over het vervolg, document besproken en feedback verwerkt. |
| Achtergrond informatie (`achtergrond_informatie`) | nee | Aanleiding, samenhang met andere tickets ("onderdeel van #1766", "bouwt voort op #123"), links naar documentatie en bredere overheidscontext. |

Werkwijze:
- Open het sjabloon met een vooraf ingevulde URL. De velden vul je via hun id:
  `https://github.com/MinBZK/MijnOverheidZakelijk/issues/new?template=story-task-template.yml&title=...&meerwaarde=...&waarom=...&wat=...&acceptatiecriteria=...&achtergrond_informatie=...&labels=Story,Lamarr,Fase%205&projects=MinBZK/40&milestone=...&assignees=...`
  Codeer alle waarden met URL-encoding.
- **Geef `labels` altijd mee in de URL.** Die vervangen de standaardlabels van het sjabloon (`Story`, `Taak`, `Turing-Team`, `Lovelace`, `Lamarr`, `refine`). Zonder `labels` krijgt het issue al die labels, ook die van andere teams. Geef mee: `Lamarr`, precies een typelabel (`Story` of `Taak`) en het fase-label. Controleer de labels in de zijbalk voordat je op Create klikt.
- Laat in het concept voor de gebruiker de vijf velden zien, met dezelfde koppen als het sjabloon.
- Verwijs in Achtergrond informatie naar de parent met alleen het nummer, bijvoorbeeld "Onderdeel van #1766".

### Features en epics

Features en epics vallen niet onder het Story/Taak-sjabloon. Gebruik daarvoor dit format:

```
**[Feature | Epic]**
Als [type gebruiker / rol]
Wil ik [een bepaalde actie uitvoeren / functionaliteit]
Zodat [het doel / de meerwaarde die het oplevert]

**Context / Toelichting**
- [Achtergrond, links, onderdeel van #...]

**Acceptatiecriteria**
- [Wanneer is het af?]
```

- Titel en tekst zijn functioneel en niet-technisch, zodat de Product Owner ze kan volgen. Technische details horen onder Context / Toelichting of Achtergrond informatie.
- Vergelijkbare features krijgen dezelfde opbouw en titelvorm, zodat je ze makkelijk naast elkaar kunt lezen. Een voorbeeld is `eHerkenning integreren in het MOZa-platform: functioneel en technisch` naast `DigiD integreren in het MOZa-platform: functioneel en technisch`.
- Komt er een titel met het voorvoegsel `[Story / Taak]` voorbij, dan komt die nog uit een oude versie van het sjabloon. Haal het voorvoegsel weg als je de titel aanpast.

### Handige werkwijze in de browser

- Een feature of epic open je vooraf ingevuld met een URL (zonder sjabloon):
  `https://github.com/MinBZK/MijnOverheidZakelijk/issues/new?title=...&body=...&labels=feature,Lamarr,Fase%205&projects=MinBZK/40&milestone=Sprint%2017%20-%20Lamarr&assignees=<github-naam>`
  Codeer de waarden met URL-encoding. Controleer de labels, het project, de milestone en de toegewezen persoon in de zijbalk en klik dan op Create. Voor stories en taken: zie het Story/Taak-sjabloon hierboven.
- Een issue koppel je als sub-issue vanaf de epic of feature. Het snelst gaat het met de sneltoets **⌥⇧A** (Alt+Shift+A) op de pagina van de parent: die opent "Add existing issue". Typ de titel en druk op Enter.
  - Zonder sneltoets: **Create sub-issue ▾ > Add existing issue**. Bij een epic met veel sub-issues staat die knop onderaan de lijst. Scroll er eerst naartoe en maak dan een screenshot voordat je klikt, want de pagina verschuift tijdens het laden.
  - Via Relationships > Add parent op het child werkte de koppeling niet.
  - Controleer de koppeling daarna via `https://api.github.com/repos/MinBZK/MijnOverheidZakelijk/issues/<epic>/sub_issues`.
- De status zet je in de project-view via de Status-cel. Klik dezelfde optie niet nog een keer aan, want dan wordt de status weer leeg.
- De titel wijzig je op de issuepagina via "Edit issue title".

## Bord bijhouden (alleen open issues)

Pas deze regels toe op de epics in view 44 en hun open sub-issues, en op features met sub-issues onder die epics.

1. **Status Ideeën of geen status** wordt **🔖 To do**.
2. **Geen typelabel**: een issue zonder `Story`, `Taak`, `feature` of `epic` krijgt `Story`. Bestaande labels blijven staan.
3. **Parent volgt het werk**: een parent (epic of feature) gaat naar **🏃 In uitvoering** zodra minstens een child op In uitvoering, In review, In Test of Klaar staat.
   - In afwachting telt niet als gestart.
   - Zet een parent nooit terug naar een eerdere status.
   - Als alle children Klaar zijn, meld dat dan. De parent kan dan waarschijnlijk naar Klaar of dicht.
4. Laat gesloten issues met rust, tenzij de gebruiker iets anders vraagt.
5. Sub-issues onder een eigen epic kunnen van andere teams zijn, bijvoorbeeld met het label BA of Logius. Meld dat bij bulkwijzigingen.

### Bulkwijzigingen

- Filter de view via de URL, bijvoorbeeld:
  `https://github.com/orgs/MinBZK/projects/40/views/44?filterQuery=is:open parent-issue:MinBZK/MijnOverheidZakelijk#843,MinBZK/MijnOverheidZakelijk#1136`
  Sla de view niet op, want het filter is alleen tijdelijk.
- De pagina bevat de items als JSON in `script#memex-paginated-items-data`. De statusopties en hun id's staan in `script#memex-columns-data`. Lees de id's daar elke keer opnieuw, want ze kunnen veranderen.
- De interface zelf wijzigt items met `PUT /memexes/<projectId>/items` en een body als `{"memexProjectItemId":<id>,"fieldIds":["Title","Status"],"memexProjectColumnValues":[{"memexProjectColumnId":"Status","value":"<optie-id>"}]}`.
  - Bij labels is `value` de volledige lijst label-id's. Stuur dus altijd de bestaande labels mee.
  - Neem de headers over van een wijziging die je eerst via de interface hebt gedaan.
  - Bij de milestone is `value` het id van de milestone (getal), bijvoorbeeld `{"memexProjectColumnId":"Milestone","value":<milestone-id>}`.
  - Dit is een interne, niet-gedocumenteerde route. Test eerst op een enkel item en controleer daarna het resultaat.
- Je hoeft niet steeds naar een view te navigeren. Met `fetch` op de view-URL (met `filterQuery`) krijg je de HTML terug, en daarin staat dezelfde `memex-paginated-items-data`.
- **Sub-issues koppelen in bulk:** de interface gebruikt `POST /MinBZK/MijnOverheidZakelijk/issues/<parent>/sub_issues?queryId=<id>` met body `{"input":{"subIssueId":"<globalRelayId>","replaceParent":true}}`.
  - Haal `queryId` en de headers op door eerst één koppeling via ⌥⇧A te doen en die aanvraag af te vangen.
  - De `globalRelayId` van een issue staat in `memex-paginated-items-data` onder `content.globalRelayId`.
  - `replaceParent: true` verplaatst een issue dat al ergens onder hangt.
- De publieke API (`api.github.com`) heeft zonder token een limiet van 60 aanvragen per uur. Gebruik die alleen om te controleren, niet voor bulkwerk. Haal gegevens voor bulkwerk uit het projectbord.
- Laat na afloop zien wat er is gewijzigd en wat niet, met links.

## Automatisering

GitHub heeft geen ingebouwde workflow die de status van een parent aanpast op basis van de children. Het project heeft wel: Item closed, Pull request merged, Auto-close issue en Auto-add sub-issues. Wil je het volledig automatisch? Dan is een GitHub Action in de repo nodig, met een token met schrijfrechten op het project. Die kan alleen iemand met beheerrechten plaatsen. Zonder Action pas je de regels toe als de gebruiker erom vraagt.

## Stijl

- Communiceer in het Nederlands, kort en direct.
- Gebruik geen lange gedachtestreepjes, alleen gewone streepjes (-).
- Meld inconsistenties uit jezelf, zoals afwijkende spelling van labels of titels die iemand anders heeft aangepast.
