# Õpirakenduse plaan

Koostatud 17.12.2026 intervjuu põhjal. Oletused on märgitud sõnaga **OLETUS**.

## 1. Mis see rakendus on (ühe lausega)

Rakendus, kuhu õpilane lisab pärast kooli või vahetunnis tunnimaterjali, saab AI-lt abi arusaamatute kohtade jaoks ja kordab iga päev ~5 minutit fakte nii, et enne kontrolltööd näeb ta selgelt: **„kui teeksid töö praegu, saaksid umbes X%"** ja kui palju aega on veel jäänud.

**Sihtgrupp:** gümnaasiumi- ja ülikooliõpilased üle Eesti. Keeled: eesti, inglise, vene.
**Ained:** kõik võrdsed, aga alguses rõhk reaalainetel (matemaatika, füüsika, keemia).

## 2. Tooteplaan

### MVP ehk esimene versioon (eesmärk: kasutad ise hiljemalt ~31.12.2026)

1. **Sisselogimine ja konto loomine** e-posti või Google'iga (kinnitatud).
2. **Ained → teemad → konspekt.** Iga teema all on konspekt, mida saab täiendada.
3. **Faktikaardid.** Õpilane lisab ise fakte, mõisteid, valemeid, sõnu.
4. **AI faktisoovitused.** AI loeb konspekti ja pakub kaarte; õpilane kinnitab, muudab või viskab ära.
5. **Igapäevane kordamine** (~5 min) FSRS algoritmiga. FSRS teab iga kaardi kohta, kui suure tõenäosusega sa seda praegu mäletad.
6. **Kontrolltööd:** kuupäev, kellaaeg, teemad ja **countdown**.
7. **Valmisoleku protsent ehk sooritusprognoos:** FSRS mäletamise tõenäosuste põhjal arvutatud „kui teeksid töö praegu" protsent + soovitus „sul on veel N päeva, korda iga päev M kaarti".
8. **Küsi AI-lt (tekst):** õpilane valib, kas tahab **vihjet** või **vastust**.
9. **Motivatsioon:** päevaseeria (streak) ja punktid.
10. **Keeled:** alguses eesti keel, aga rakendus ehitatakse nii, et inglise ja vene keele lisamine on lihtne (kõik tekstid ühes tõlkefailis).

Rakendus töötab MVP-s **brauseris** (ka Windowsis) ning **Androidis ja iPhone'is** tasuta Expo Go äpi kaudu.

### Hiljem (järjekord on soovituslik)

| Etapp | Funktsioon |
|---|---|
| 2 | Teavitused (igapäevane kordamine, lähenev kontrolltöö) |
| 2 | Inglise ja vene keele tõlked |
| 2 | Pildist küsimine: pildi lugemine, täpsustavad küsimused, **sarnased ülesanded**, lühikokkuvõte „mida kaasa võtta" |
| 2 | Häälega küsimine AI-lt; keeleõppes häälduse ja vestluse harjutamine |
| 3 | Õpigrupid (alla 18: ainult oma kooli/kutsega), küsimused-vastused, vastavad õpilased ja AI |
| 3 | Klassisisene ja individuaalne võistlus, edetabelid |
| 3 | Tasuline pakett (pildid, rohkem AI-d) ja maksed |
| 4 | **Olümpiaadilaste kogukond** (ka rahvusvaheline), häälkõned keeruliste ülesannete aruteluks |
| 4 | Stuudiumi/eKooli liidestus (vajab juriidilist ja tehnilist uurimist) |
| 4 | Poodides avaldamine (Google Play, App Store), koostöö koolidega |

Uued ideed lähevad faili [IDEED.md](IDEED.md).

## 3. Tehnoloogia valik

| Osa | Valik | Miks |
|---|---|---|
| Rakendus | **Expo (React Native) + TypeScript** | Üks koodibaas: veeb, Android ja iPhone. Suur kogukond, palju õppematerjali, AI-tööriistad oskavad seda hästi. Telefonis saab proovida kohe Expo Go äpiga. |
| Andmebaas, sisselogimine, failid | **Supabase** | Tasuta algtase, valmis sisselogimine, Postgresi andmebaas, piltide hoidmine, EL-i andmekeskus. Turvareeglid (RLS) tagavad, et igaüks näeb ainult oma andmeid. |
| AI | **Claude API**, kutsutakse Supabase Edge Functioni kaudu | API võti ei ole kunagi äpi sees (muidu saaks keegi selle varastada). Serveris saab panna kasutajatele päevalimiidid. |
| Kordamisalgoritm | **FSRS** (teek `ts-fsrs`) | Täpsem kui SM-2 ja annab mäletamise tõenäosuse, mida vajame sooritusprognoosiks. |
| Veebi avaldamine | EAS Hosting või Vercel | Tasuta algtase, üks käsk avaldamiseks. |

**Kaalutud alternatiivid:**
- *Flutter:* hea äppide jaoks, aga keel (Dart) on vähem levinud ja veebiversioon nõrgem. Ei soovita.
- *Ainult veebirakendus (Next.js, PWA):* kõige lihtsam alguses, aga teavitused iPhone'is ja poodidesse saamine on keerulisem. Sobiks varuplaaniks.

**Tööriistad, mis paigaldame 1. etapis:** Node.js, VS Code, Git, Expo Go telefoni.

## 4. Etapiplaan (iga samm on eraldi testitav)

**Seis 17.12.2026:** etapid 0, 1, 3, 4, 5 ja osa 8-st on tehtud (veebis, andmed seadmes). Järgmised: 2 (Supabase + sisselogimine), 6 ja 7 (AI). Otsus: arendame veebi-esimesena.

| # | Samm | Kuidas ise proovid | ~Päev |
|---|---|---|---|
| 0 | Tööriistad + tühi Expo projekt | Näed „Tere!" ekraani brauseris ja telefonis | 1 |
| 1 | Ained ja teemad (andmed alguses ainult seadmes) | Lisad aine „Matemaatika" ja teema „Logaritmid" | 2 |
| 2 | Supabase + sisselogimine, andmed pilve | Logid sisse arvutis, näed samu aineid telefonis | 3–4 |
| 3 | Konspektid | Kirjutad konspekti, see salvestub | 5 |
| 4 | Faktikaardid + FSRS kordamine | Teed 5-min kordamise, kaardid tulevad õigel päeval tagasi | 6–7 |
| 5 | Kontrolltööd, countdown, valmisoleku % | Lisad töö 10 päeva pärast, näed protsenti muutumas | 8–9 |
| 6 | AI faktisoovitused konspektist | Kleebid konspekti, AI pakub 10 kaarti, kinnitad 7 | 10–11 |
| 7 | Küsi AI-lt (vihje või vastus) | Küsid ülesande kohta, valid „vihje" | 12 |
| 8 | Päevaseeria, punktid, kujundus, veebi avaldamine | Avad rakenduse oma lingilt ja kasutad päriselt | 13–14 |

Iga etapi lõpus kirjutan lühidalt, mida tegin ja kuidas seda proovida.

## 5. Riskid ja kuidas neid maandada

### AI API kulud
- Lihtne tekstipäring maksab alla 1 sendi, pildi lugemine veidi rohkem. Ohtlik pole üks päring, vaid see, kui tuhanded kasutajad (või pahatahtlik bot) teevad neid lõputult.
- **Maandus:** iga kasutaja päevalimiit; lihtsad tööd odavama mudeliga; kulupiirang Anthropic Console'is; pildid tasulises paketis. **OLETUS:** alguses kuni ~20 € kuus (seda pole veel kinnitanud).

### Alaealiste andmete ja piltide privaatsus
- Gümnaasiumiõpilased on sageli alla 18. Kehtib GDPR; Eestis võib alates 13. eluaastast ise andmetöötlusega nõustuda, seega gümnaasiumis vanema nõusolekut tavaliselt vaja pole (kontrollida enne avalikku avaldamist).
- Pildil võivad olla klassikaaslaste näod, nimed, hinded.
- **Maandus:** kõik materjalid vaikimisi privaatsed; andmed EL-is; kasutaja saab konto ja andmed kustutada; privaatsuspoliitika enne teiste kasutajate lisamist; pilte ei kasutata millekski muuks.

### Chati ja kõnede modereerimine
- Avalikus chatis on oht kiusamiseks, sobimatuks sisuks ja võõraste täiskasvanute kontaktiks alaealistega. Kõnesid on peaaegu võimatu automaatselt modereerida.
- **Maandus:** alla 18 ainult oma kooli/kutsega gruppides (otsustatud); teatamis- ja blokeerimisnupp; AI-filter sõnumitele; rahvusvaheline kogukond ja kõned alles hiljem, selgete reeglite ja vanusekontrolliga.

### Muud riskid
- **2 nädala ajakava** on algaja jaoks tihe. Seepärast on MVP väike; pildid, hääl ja grupid tulevad hiljem.
- **Sooritusprognoos** on hinnang, mitte garantii. Rakenduses tuleb see nii ka sõnastada.
- **Stuudium:** andmete võtmine vajab luba ja lepingut, mitte ainult tehnilist lahendust.
- **Poodide tasud:** Apple 99 $/aastas, Google Play 25 $ ühekordselt (alles hilisemas etapis).

## 6. Lahtised küsimused
- AI kuueelarve alguses (OLETUS: kuni 20 €).
- Rakenduse nimi ja visuaalne stiil (värvid, maskott?).
