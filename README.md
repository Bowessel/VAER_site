# VAER Sleepdienst website

Statische website (HTML, CSS en JavaScript) voor VAER Sleepdienst: sleep- en duwtransport over water vanuit Amsterdam-Noord. Vervangt de oude site op vaer.nl.

Zusterbedrijf voor de pleziervaart: SleepJeSloepje, met een eigen repository: https://github.com/Bowessel/SleepjeSloepje_site.

## Bekijken

Open `index.html` in je browser. Er is geen installatie of build nodig.

## Structuur

```
index.html                 Homepage
404.html                   Foutpagina (gebruikt absolute paden, voor op de server)
robots.txt, sitemap.xml    Voor zoekmachines
CNAME                      Het domein (vaer.nl), voor GitHub Pages
.nojekyll                  Laat GitHub Pages de bestanden ongewijzigd publiceren
pages/
  diensten.html            Woonboten, schepen, waterbouw, berging, bijzonder, partners
  vloot.html               Tommy, Schie en Assistent met specificaties, plus hulpmaterieel
  projecten.html           Fotogalerij met filter en vergrote weergave
  over-ons.html            Geschiedenis, team en bedrijfsgegevens
  contact.html             Bellen en mailen
assets/
  css/style.css            Alle opmaak (kleuren en lettertypes staan bovenaan bij :root)
  css/responsive.css       Aanpassingen voor tablet en mobiel
  js/main.js               Menu, header bij scrollen, galerij
  images/logo/             VAER-logo: logo_VAER.jpeg (bron), vaer-logo.png (embleem, voor de site),
                           vaer-logo-lijn.png (alleen groen, voor donkere achtergronden), favicons
  images/foto/             Foto's van de boten en het werk (webversies, max. 1600 px breed)
```

Alleen op je eigen computer, niet in git (zie `.gitignore`):

```
_bronfoto/                De aangeleverde originele foto's (niet nodig op de server)
_oude-fotos/              Oude foto's met de boten in hun oude kleuren (niet meer in gebruik)
```

## Vloot

De drie boten staan in `pages/vloot.html`: E-tug Tommy (hybride), de Schie (zwaar werk) en de Assistent (compact). Tommy staat ook uitgelicht op de homepage, met een korte lijst kenmerken. Verandert er iets aan een boot, pas dan beide plekken aan. De homepage noemt "3 eigen boten" en "1700 m³" (de Schie) in de cijferbalk. Tommy heeft een duwcertificaat en sleept en duwt tot 40 meter; de generator staat op de Schie.

## Veelvoorkomende aanpassingen

- **Specificatie invullen:** vervang `<td class="nog-invullen">Volgt</td>` door bijvoorbeeld `<td>16 m x 4,5 m</td>`.
- **Foto aan de galerij toevoegen:** zet de foto in `assets/images/foto/` en kopieer in `pages/projecten.html` een `<figure class="fotoraster__item">` blok. De uitleg staat als commentaar boven de galerij.
- **Kleuren aanpassen:** wijzig de variabelen bovenaan `assets/css/style.css`. Het neongroen (`#06fb08`) komt uit het logo. Op witte achtergronden gebruikt de site donkergroen (`#0b7a14`) voor tekst en dunne lijnen, omdat neongroen op wit slecht leesbaar is.
- **Telefoonnummer wijzigen:** zoek in alle bestanden op `+31629111652` (belknoppen) en `06-29 111 652` (zichtbare tekst).

## Foto's

Tommy en de Assistent zijn groen en staan alleen in hun nieuwe kleuren op de site. Foto's waarop ze nog rood of geel zijn, staan in `_oude-fotos/` en worden niet gebruikt. Van `hijswerk-woonark.jpg`, `sleep-evenementponton.jpg` en `sleep-zeilschip.jpg` is een uitsnede gemaakt zonder de oude Tommy.

- **Nieuwe foto toevoegen:** maak hem eerst kleiner (maximaal 1600 px breed) en geef hem een korte naam zonder spaties, zoals `schie-duwt-schuit.jpg`. Zet hem in `assets/images/foto/`.
- **Geen dubbele foto's:** `_bronfoto/` bevat een paar foto's die twee keer zijn aangeleverd (soms in een andere resolutie). Op de site staat elke foto één keer; waar een scherpere versie was, is die gebruikt.
- **Niet gebruikt:** de foto's met een watermerk van MarineTraffic of VesselFinder staan wel in `_bronfoto/`, maar niet op de site.
- **Foto's van SleepJeSloepje:** de foto's van sloepen op sleeptouw staan alleen op de SleepJeSloepje-site (in die repository in `assets/images/boten/`).

## Contact

Bezoekers kunnen alleen bellen of mailen. Er is bewust geen offerte- of contactformulier. Belknoppen gebruiken `tel:+31629111652`, mailknoppen `mailto:info@vaer.nl`.

## Links naar SleepJeSloepje

De VAER-site linkt naar `https://sleepjesloepje.nl/`. Ook als je de site lokaal bekijkt, opent die link de live site.

## Google

In de zoekresultaten toont Google het favicon, de naam van de site en soms een foto.

- **Favicon:** `favicon.ico` in de hoofdmap en `assets/images/logo/favicon*.png`.
- **Naam en foto:** staan bovenaan `index.html`, in `og:image` en in de gestructureerde gegevens (`WebSite` en `LocalBusiness`). De foto is nu de homepagefoto.

Na een wijziging:

1. Zet de nieuwe bestanden online.
2. Open Google Search Console (search.google.com/search-console), kies **URL-inspectie**, vul `https://vaer.nl/` in en klik op **Indexering aanvragen**. Een nieuw favicon of een nieuwe foto kan daarna nog een paar dagen tot enkele weken duren.
3. Het blok met logo, foto's en kaart rechts in Google (of bovenaan op mobiel) komt uit het **Google Bedrijfsprofiel**, niet uit de website. Dat pas je aan op business.google.com.

## Online zetten

Deze repository bevat precies wat er op de server moet: `index.html` staat in de hoofdmap en er is geen build-stap nodig. Het bestand `CNAME` bevat het domein (`vaer.nl`) en `.nojekyll` zorgt dat GitHub Pages de bestanden ongewijzigd publiceert.

### Met GitHub Pages

1. Ga op GitHub naar deze repository, dan **Settings → Pages**.
2. Kies bij **Source** voor *Deploy from a branch*, branch `main`, map `/ (root)`, en klik op **Save**.
3. Bij **Custom domain** verschijnt `vaer.nl` vanzelf (uit het bestand `CNAME`).
4. Pas bij de partij waar het domein geregistreerd staat de DNS aan. Vervang de bestaande A-records van `@` en het record van `www` door:

   | Type  | Naam | Waarde            |
   |-------|------|-------------------|
   | A     | @    | 185.199.108.153   |
   | A     | @    | 185.199.109.153   |
   | A     | @    | 185.199.110.153   |
   | A     | @    | 185.199.111.153   |
   | CNAME | www  | bowessel.github.io |

   Laat de MX-records staan: die zijn voor de e-mail.
5. Zet in **Settings → Pages** het vinkje **Enforce HTTPS** aan zodra dat kan. GitHub maakt het certificaat zelf aan; dat kan tot een dag duren.

Na elke `git push` naar `main` staat de nieuwe versie binnen een paar minuten online.

Zolang de DNS nog niet is omgezet, stuurt GitHub het adres `bowessel.github.io/VAER_site` al door naar `vaer.nl`. Wil je de site eerst testen op het github.io-adres, haal dan tijdelijk het domein weg bij **Custom domain**.

### Met Netlify of Cloudflare Pages

Koppel deze repository, laat het build-commando leeg en kies de hoofdmap als publicatiemap. Het bestand `CNAME` wordt daar genegeerd; het domein stel je in het dashboard in.
