# Testrapport for LingoQuest 8.1.0

## Innhold

Den generelle engelske språkbanken har 4 142 unike ord og uttrykk som i 8.0.
Fagengelsk er et eget spor som er tilgjengelig fra treningsmenyen når engelsk er valgt.
Det har 295 termkort med engelske forklaringer, norske oversettelser og 295 ulike
kollokasjoner eller brukseksempler. Det har også 24 arbeidsoppgaver med to mulige svar
og kriterier for egenvurdering.

| Nivå | Fagtermer | Arbeidsoppgaver |
|---|---:|---:|
| B2 | 89 | 8 |
| C1 | 127 | 8 |
| C2 | 79 | 8 |

De åtte fagområdene omfatter overlevering og klinisk dokumentasjon, forskningsdesign,
statistikk, akademisk skriving, operativ samhandling, forhandling, datasporbarhet og opplæring.
Nivåplasseringene er pedagogiske anslag.

## Verifisert

| Testmiljø | Bestått | Omfang |
|---|---:|---|
| Node | 46 av 46 | Migrering, kister, kartrotasjon og atlas, betaling og XP-saldo per språk, tre bonusspill, dialog, fagengelsk og sikkerhetskopi |
| Simulert service worker | 5 av 5 | 71 ressurser forhåndslagret, bytte av hurtiglager, startside og ressurser uten nett, avgrenset nettsted |
| QtWebEngine / Chromium | 41 av 41 | 390 og 1 280 CSS-piksler, faktisk kartbilde ved nivåendring, fritekst i dialog, XP-kjøp, simulert berøringsdrag og trykkalternativ, fagkatalog og import |

Node-testene følger med. Kjør `node tests/verify.cjs` og `node tests/offline.cjs` fra den
utpakkede mappen. Node trengs bare for testene.

## Gjenstår å prøve på iPhone

Installasjon fra Safari, gjenåpning i flymodus, fysisk berøringsdrag, stemmekvalitet
og oppdatering fra Hjem-skjermen bør inngå på hver telefon i prøveperioden.
De automatiserte nettlesertestene bruker Chromium. Dialogene går videre etter valgt
hensikt og tilhørende forhåndsskrevne replikker. Appen analyserer ikke brukerens frie
tekst eller muntlige replikk.
