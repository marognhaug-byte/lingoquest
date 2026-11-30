# LingoQuest på iPhone

Du kan prøve appen fra Hjem-skjermen ved å publisere filene på GitHub Pages. Da får du én fast HTTPS-adresse som kan brukes på begge iPhonene. Vanlig GitHub Free fungerer med et offentlig repositorium. Selve appfilene blir offentlig tilgjengelige. Brukerprofiler og progresjon ligger på enheten, så hold sikkerhetskopiene utenfor repositoriet.

## Første gang på PC

1. Last ned og velg **Pakk ut alle**. Gå inn i den utpakkede mappen. Der ligger `index.html` sammen med appfilene og mappen `grafikk`.
2. På [github.com/new](https://github.com/new) oppretter du et **Public** repositorium som heter `lingoquest`. Velg **Add a README file** hvis du vil opprette grenen `main` med en gang.
3. Åpne fanen **Code** og velg **Add file → Upload files**. Dra inn innholdet i den utpakkede mappen, inkludert `grafikk`. Behold mappestrukturen. Sjekk at `index.html` ligger i roten av repositoriet med `grafikk` ved siden av. Velg **Commit changes**.
4. Gå til **Settings → Pages**. Under **Build and deployment** velger du **Deploy from a branch**, grenen **main** og mappen **/(root)**. Trykk **Save**.
5. Vent til **Settings → Pages** viser den publiserte adressen. Den ser vanligvis ut som `https://DITT-BRUKERNAVN.github.io/lingoquest/`. Åpne adressen på PC og sjekk at kartet vises og at **Profil** viser versjon 8.1.0.

GitHubs veiledninger dekker [opplasting via nettleser](https://docs.github.com/en/repositories/working-with-files/managing-files/adding-a-file-to-a-repository?platform=windows) og [publisering fra en gren](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).

## På hver iPhone

1. Åpne den faste HTTPS-adressen i **Safari**.
2. Trykk **Del → Legg til på Hjem-skjerm**. På versjoner som viser valget **Åpne som nettapp**, slå det på og trykk **Legg til**.
3. Åpne LingoQuest fra det nye ikonet med nettforbindelse. Opprett profil der, eller velg **Gjenopprett fra fil** hvis du har en sikkerhetskopi. Gjør dette på hver telefon.
4. Etter første pålasting kan du teste om appen åpner fra ikonet i flymodus. Selve språkbanken og bildene ligger i appens hurtiglager etter vellykket installasjon. Stemme og mikrofon avhenger av iPhone og nettleser. For en god prøverunde kan du teste ett bonusspill og én dialog, og kontrollere at fremgangen vises etter at du lukker og åpner appen.
5. Bruk **Profil → Sikkerhetskopi** for å lagre en JSON-fil i Filer underveis i prøveperioden. Oppbevar en kopi fra hver telefon.

[Apples veiledning for å installere en nettapp fra Safari](https://support.apple.com/en-ie/guide/iphone/iphea86e5236/ios).

## Når det kommer en ny versjon

1. Ta en sikkerhetskopi fra hver telefon. Behold forrige ZIP-fil til dere har sjekket den nye versjonen.
2. Pakk ut den nye versjonen på PC. Last opp appfilene til **samme** repositorium, i **samme** gren og mappe som sist. La nye filer erstatte gamle med samme navn. Oppdateringen skal bruke den samme HTTPS-adressen.
3. Bekreft i **Settings → Pages** eller **Actions** at publiseringen er fullført. Åpne nettappen på iPhone med nettforbindelse. Bruk **Oppdater** hvis meldingen vises. Lukk appen og åpne den på nytt ved behov.
4. Kontroller versjonsnummer, XP-saldo og siste stopp under prøveåpningen. Du kan beholde ikonet på Hjem-skjermen. Hvis en profil må gjenopprettes, bruk JSON-filen. Import lager en egen profil dersom navnet allerede finnes.

## Når vi utvikler neste versjon

Lever en ny ZIP med samme mappestruktur og test den med en eksisterende profil før publisering. Behold nettadresse, manifestidentitet, lokal lagringsnøkkel og oppgave-ID-er. Hvis datastrukturen endres, behold import og migrering fra tidligere utgaver. Oppdater versjonsnummeret i `extras.js`, ressursadressene i `index.html` og hurtiglagerets versjon og filliste i `sw.js` i samme leveranse. Kjør `node tests/verify.cjs` og `node tests/offline.cjs` før publisering. Test samme ikon og samme profil på iPhone etterpå.
