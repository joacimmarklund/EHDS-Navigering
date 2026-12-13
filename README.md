# EHDS – kurs och navigator

Kurs och navigeringsverktyg för **Europaparlamentets och rådets förordning (EU) 2025/327 om det europeiska hälsodataområdet (EHDS)**.

Webbplatsen är statisk (HTML, CSS och JavaScript utan beroenden) och kan publiceras direkt med GitHub Pages.

## Innehåll

| Del | Vad den gör |
|---|---|
| **Kursen** | 10 moduler med 57 presentationsbilder, manus, lärandemål, reflektionsfrågor, kunskapskontroller, tidslinje och en kravövning. Presentationsläge i helskärm (tangent F, pilar för att byta bild). |
| **Lyssna** | Uppläsning av bilder, hela moduler, artiklar, skäl och bilagor med webbläsarens svenska talsyntes. Röst och hastighet väljs i spelaren. |
| **Förordningen** | Alla 105 artiklar, 115 skäl och 4 bilagor i kapitel- och avsnittsstruktur. Hänvisningar mellan artiklar är klickbara, och varje artikel visar vad den hänvisar till och vad som hänvisar till den. |
| **Sök** | Fritextsökning i artiklar, skäl, bilagor och kursmaterial, med filter per typ och kapitel, fraser inom citattecken och markerade träffar. |
| **Jämför** | Upp till tre artiklar, skäl eller bilagor sida vid sida, med markering av gemensamma begrepp eller ett valt ord samt färdiga jämförelseförslag. |
| **Begrepp** | Begreppslista med länkar till definitionerna. |

## Installera som app

Webbplatsen är en installerbar webbapp (PWA). Öppna den via GitHub Pages och välj **📲 Installera app** i menyn. Den fungerar på dator (Edge, Chrome), Android och iPhone/iPad (Safari → Dela → Lägg till på hemskärmen). Den installerade appen fungerar även offline.

## Publicera på GitHub Pages

Alla filer ligger direkt i repots rot – inga undermappar.

1. Ladda upp alla filer med *Add file → Upload files* och klicka på *Commit changes*.
2. Gå till **Settings → Pages**, välj *Deploy from a branch*, gren `main` och mapp `/ (root)`.

## Filer

```
index.html               Skal och navigering
style.css                Utseende (ljust och mörkt läge)
app.js                   Router, presentationer, uppläsning, sök, jämför och installation
ehds.js                  Förordningstexten, strukturerad (genererad)
kurs.js                  Kursmoduler, bilder, manus, frågor och begrepp (redigera här)
manifest.webmanifest     Appens namn, färger och ikoner
sw.js                    Service worker för offlineläge – höj VERSION när filer ändras
icon-*.png, apple-touch-icon.png, favicon.png   Ikoner
extract.py, structure.py Skript som genererar ehds.js från EUT-PDF:en
```

### Redigera kursen

All kurstext finns i `kurs.js`. Varje modul har `slides` (titel, punkter, artikelhänvisningar och `notes` som används som manus och uppläsningstext), `reflect` och `quiz`.

### Generera om förordningstexten

```bash
pip install pdfplumber
python3 extract.py OJ_L_202500327_SV_TXT.pdf paras.json
python3 structure.py paras.json ehds.json
python3 -c "import json;d=json.load(open('ehds.json'));open('ehds.js','w').write('window.EHDS = '+json.dumps(d,ensure_ascii=False)+';')"
```

## Uppläsning

Uppläsningen använder Web Speech API. Vilka svenska röster som finns beror på operativsystem och webbläsare. Om ingen svensk röst finns kan du installera svenska som talspråk i operativsystemet (Windows: *Inställningar → Tid och språk → Tal*; macOS: *Hjälpmedel → Uppläst innehåll*).

## Källa, upphovsrätt och ansvar

- Förordningstexten: Europaparlamentets och rådets förordning (EU) 2025/327, EUT L, 2025/327, 5.3.2025, ELI: <http://data.europa.eu/eli/reg/2025/327/oj>. © Europeiska unionen, <https://eur-lex.europa.eu>. Återanvändning är tillåten med angivande av källa. Endast den version som publicerats i Europeiska unionens officiella tidning är autentisk.
- Texten har strukturerats automatiskt: fotnoter har tagits bort, avstavningar har slagits ihop och hänvisningar mellan artiklar har identifierats maskinellt, vilket kan ge enstaka fel.
- Kursmaterialet är en pedagogisk sammanfattning och inte juridisk rådgivning.
- Sidan använder inga spårare. Framsteg och val sparas bara lokalt i webbläsaren.
