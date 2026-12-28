---
pathname: /inloggen/zakelijk
---

## Inloggen met een wallet

Een ondernemer logt in bij MijnOverheid Zakelijk door gegevens te delen uit de NL Wallet op de telefoon. Geen gebruikersnaam of wachtwoord, en de bevoegdheid voor de onderneming komt mee.

- MijnOverheid Zakelijk vraagt twee attestaties: de naam uit de persoonsgegevens (PID) en de bevoegdheid voor de onderneming.
- De ondernemer scant de QR-code en ziet in de app precies welke gegevens gevraagd worden. Delen gebeurt met de pincode.
- Met de gedeelde bevoegdheid opent MijnOverheid Zakelijk direct de juiste onderneming.
- MijnOverheid Zakelijk krijgt alleen de naam en de bevoegdheid, geen BSN.
- Dit is een proof of concept met een eigen testomgeving en fictieve gegevens. De officiële NL Wallet werkt hier (nog) niet.

---

## Zelf proberen

1. **App installeren.** Installeer NL Wallet MOZa op een Android-telefoon. <a href="/inloggen/nl-wallet/app" target="_blank" rel="noopener">Installatie-instructies</a> · <a href="/downloads/nl-wallet-moza.apk" download>Download de app (APK)</a>
2. **Persoonsgegevens toevoegen.** Kies in de app _Inloggen met DigiD_ en kies op de testpagina Karin Jansen (fictief). Zij krijgt de attestatie met persoonsgegevens (PID).
3. **Bevoegdheid toevoegen.** Scan de QR-code voor de attestatie van KVK Demo: <span data-toelichting-bevoegdheden>de links per onderneming verschijnen hier zodra de testomgeving bereikbaar is.</span>
4. **Inloggen.** Kies _Inloggen met een wallet_ en scan de QR-code. Deel daarna naam en bevoegdheid.

---

## Attestaties in de wallet

<dl class="toelichting-paneel__attestaties">
  <div>
    <dt>Persoonsgegevens (PID)</dt>
    <dd>Karin Jansen (fictief), met onder meer naam, geboortedatum en BSN. Bij de registratie haalt Karin deze gegevens eenmalig op met DigiD (bron: Basisregistratie Personen) en zet ze daarmee in de wallet.</dd>
  </div>
  <div>
    <dt>Bevoegdheid Koffiezaak Noon</dt>
    <dd>KVK 85234567, eenmanszaak, eigenaar. Bij het toevoegen deelt de wallet het BSN met KVK Demo (fictief). Die zoekt daarmee de bevoegdheid op.</dd>
  </div>
  <div>
    <dt>Bevoegdheid Koffiebranderij Blend</dt>
    <dd>KVK 91827364, besloten vennootschap, eigenaar. Bij het toevoegen deelt de wallet het BSN met KVK Demo (fictief). Die zoekt daarmee de bevoegdheid op.</dd>
  </div>
</dl>
