# Mun Wellness Massage — "Thai mode"-variant

Spekulativt site til salgsmøde 2026-07-20 med indehaver Chatuphon Kaison.

**Dette er en visuel duplikat af `/MunWellness`.** Samme fakta, tekst og struktur,
men går fuldt "all in" på farverne og stemningen fra hendes eget dørskilt og
visitkort: solnedgangs-gradient (magenta → orange → guld), script-logotype
("Mun wellness" i Alex Brush, som på skiltet), guld temple-ornamentik og hvide
blomster. Hovedvarianten er mere tilbageholdt/moderne; denne er den maksimalistiske
tvilling til at vise Christian/Chatuphon som et alternativ ved mødet. Hold de to
i sync på fakta (priser, åbningstider, kontaktoplysninger) — kun designet skal
afvige.

## Fakta og kilder

- **CVR 34249717**, startdato 16/06-2025, branche "Traditionelle, komplementære og alternative behandlingsformer".
- **Telefon**: **51 41 64 15** — bekræftet af Christian 2026-07-19 som det rigtige, kundevendte nummer (fra visitkortet). Nummeret i CVR-registeret (29 89 64 15) skal ikke bruges.
- **Adresse**: "Sønderbrogade 73, kl. tv" — "tv" (til venstre) er tilføjet ud fra visitkortet, stod ikke i CVR-opslaget.
- **E-mail**: privat gmail fra CVR-registeret (chatupsonkaison1978@gmail.com). Overvej om der findes/ønskes en mere kundevendt adresse.
- Facebook-side findes: https://www.facebook.com/p/MUN-Wellness-Massagen-61585037796025/ — kunne ikke scrapes (Facebook blokerer headless-adgang bag et cookie-samtykke, der kun vises for ikke-loggede-ind kald). Der ligger tilsyneladende rigtige fotos og evt. en video på siden — hent dem manuelt derfra hvis de skal bruges, og læg dem i `assets/billeder/`.
- **Åbningstider** (fra dørskilt, 2026-07-19): Mandag-fredag 09.00-18.00, lørdag 09.00-17.00, søndag lukket. Vist på kontaktsiden og i footer.
- **"Om os"-citat**: teksten i citat-boksen på om os-siden og pull-quoten i split-båndet på forsiden er hendes egne ord (fra dørskiltet), ikke noget jeg har opdigtet.

## Skal afklares med Chatuphon på mødet 2026-07-20

- **Priser og varighed** på behandlinger (`data/behandlinger.yaml`) — er IKKE Chatuphons rigtige priser. De er kopieret/tilpasset fra meekhun.dk's faktiske prisstruktur (en sammenlignelig thaimassage-klinik) på Christians eksplicitte instruks, som pladsholder til mødet ("bare lav nogle eller kopier for nu, den tager vi sammen med hende imorgen"). **Ret dem til de rigtige tal umiddelbart efter mødet, før sitet går live.**
- **Betaling** — MobilePay/kontant/kort? Nævn det på sitet, når det er afklaret.
- **E-mail** — der vises hendes private gmail nu. Se AFTALE i `marketing/kunder/munwellness/` — der er lagt op til professionel mail via Google Workspace.
- **Egne billeder** — nu 2 rigtige fotos af briksen (`behandlingsrum.jpg` fra Christian, `briks-facebook.jpg` hentet via Facebooks crawler-preview). Ingen Pexels-billeder tilbage på sitet. Flere billeder kræver enten at hun sender dem, eller at nogen henter dem manuelt fra Facebook-appen.
- **Gavekort** — tilbyder hun det? I så fald oplagt at nævne på behandlingssiden.
- **Stempel-/loyalitetskort** — bagsiden af visitkortet har et gitter med 9 tomme guld-ovaler, ligner et fysisk stempelkort (fx "9 stempler = gratis behandling"). Spørg hende om det stadig er aktivt, og hvad reglerne præcis er, før det evt. nævnes på sitet — gæt ikke på antal/præmie.
- **"Book online"** — dørskiltet nævner "Book online", men henviser ikke til nogen synlig platform/URL. Spørg hvilket system (hvis noget) hun bruger, og om der skal linkes til det fra sitet.

## Domæne

Domænet **munwellnessmassage.dk** var ledigt ved whois-opslag hos Punktum.dk 2026-07-19 ("No entries found"). Registrér det, inden sitet går live — og gerne før nogen anden gør.

## Design

Solnedgangs-gradient (magenta → orange → guld) på hero, side-hoveder og kontaktafslutning — samme farvegang som dørskiltet, ikke en dæmpet fortolkning. Logo (`assets/billeder/logo.png`) er hendes rigtige "MUN wellness"-plakette fra visitkortet, vist stort i selve heroen (ikke som script-tekst). Behandlingssektionen er samme to-kolonne spa-menukort med priser som hovedvarianten.

**Blomsterne i heroen er rigtige fotos, ikke tegninger.** `blomst-frangipani.png` og `blomst-orkide.png` er ægte Pexels-fotos (samme licens-sikre kilde som resten af sitet) med baggrunden fjernet lokalt via `rembg` (AI-baseret baggrundsfjernelse, kørt i et midlertidigt Python-venv) — ikke hentet som "gratis PNG" fra tredjepartssider som PNGMart/Vecteezy, hvor licensen enten var uklar eller decideret betalt (Vecteezy Pro). Kildefotos: Pexels #35350668 (frangipani) og #12495671 (orkide).
