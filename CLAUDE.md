# Õpi rakendus

## Eesmärk
Õpirakendus (veeb + Android + iPhone, üks koodibaas), mis aitab gümnaasiumi- ja ülikooliõpilastel õppida igapäevaselt ~5 minutit ja hajutatult, et vältida stressi enne kontrolltöid. Täisplaan: [docs/PLAAN.md](docs/PLAAN.md). Ideed: [docs/IDEED.md](docs/IDEED.md).

## Tööreeglid
- Arendaja Kristjan on programmeerimises algaja. Räägi eesti keeles ja selgita lihtsalt.
- Tee väikeste sammudena. Pärast iga etappi selgita lühidalt, mida tegid ja kuidas seda ise proovida.
- Kui Kristjanil pole arvamust, paku 2–3 varianti plusside, miinuste ja soovitusega.
- Uued ideed kirjuta faili docs/IDEED.md, mitte kohe koodi.
- Ehita nii, et uusi funktsioone saab hiljem lisada: iga funktsioon oma kaustas, tekstid tõlkefailis (et, hiljem en, ru).

## Tehtud otsused (17.12.2026)
- Tehnoloogia: Expo (React Native) + TypeScript, Supabase (andmebaas, sisselogimine, failid, Edge Functions), Claude API ainult serveri kaudu, FSRS (`ts-fsrs`).
- Sihtgrupp: gümnaasium + ülikool, kogu Eesti. Keeled: eesti, inglise, vene. Alguses rõhk reaalainetel.
- AI: õpilane valib „vihje" või „vastus". AI pakub fakte, õpilane kinnitab.
- Kontrolltööd sisestab õpilane ise; Stuudium hiljem.
- Materjalid vaikimisi privaatsed. Alla 18: ainult oma kooli/kutsega gruppides.
- Ärimudel: tasuta + tasuline pakett (nt pildid). Peab olema kasumlik.
- Sisselogimine: e-post või Google.
- MVP tähtaeg: ~31.12.2026.

## Koodi ülesehitus
- `src/app/` – ekraanid (Expo Router). `(tabs)/` = alumise menüü ekraanid: Täna, Ained, Tööd, Grupid, Olümpiaad.
- `src/components/ui/` – kujunduse põhiosad (Sticker, Button, Input, ProgressRing …). Kujundus: `src/theme`.
- `src/data/store.ts` – kõik andmed (zustand). Praegu salvestus seadmesse (AsyncStorage/localStorage); hiljem Supabase.
- `src/features/` – loogika funktsioonide kaupa: `review` (FSRS), `exams` (valmisolek, countdown, kiirtest `check.ts` + ekraan `src/app/valmis/[id].tsx`), `progress` (seeria, punktid, tasemed `levels.ts`), `overview` (aine ülevaade), `facts` („Minu faktid" ekraan `src/app/faktid.tsx`, PDF: veebis printimisaken, telefonis `expo-print` + `expo-sharing`). Kordamiste ajalugu: `reviewLog` ja `snapshots` poes.
- Failid ja AI: `src/features/materials` (Storage kaust `materjalid`, tabel `materials`), `src/features/ai` (kutsub Edge Functionit `supabase/functions/ai-abi`; harjutustestid tabelis `practice_tests`, päevalimiit `ai_usage` + `ai_kasuta()`). SQL: `supabase/02_materjalid_ja_ai.sql`. AI pakkuja on vahetatav: Supabase secret `GEMINI_API_KEY` (Google, tasuta kvoot, ainult testimiseks) või `ANTHROPIC_API_KEY` (Claude); valik `AI_PROVIDER`. Võtmed ainult secretites.
- Õpiruumid (grupid): `src/features/rooms`, ekraanid `src/app/(tabs)/grupid.tsx`, `src/app/ruum/`. Ainult pilves; liitumine kutsekoodiga (`loo_ruum()`, `liitu_ruumiga()`), sisu näevad ainult liikmed (`on_ruumi_liige()`). SQL: `supabase/03_oppegrupid.sql`.
- Valemilehed: sisu `src/features/formulas/content` (matemaatika, füüsika, keemia; iga valem: tase 1–3 (1 = kool, klass failis `content/grades.ts`; 2 = olümpiaad; 3 = ülikool), tähised, kasutuskoht, tuletus, arvutusülesanne), ekraanid `src/app/valemid/`, osad `src/components/formulas`. Olümpiaadivalemid on tavalistest eraldi: leht `/valemid/[leht]?rada=olump` (link olümpiaadinurgas), ainult olümpiaadi võtted ja koolivalemite avatavad vihjed on failis `content/olympiad.ts`, jaotus `stages.ts`. Valemid on LaTeXis (r`...`), joonistab MathJax → SVG (`MathView`, `RichText`). Valemi id-d ei tohi muuta (nende järgi on salvestatud edenemine ja mõtted). Õpilase andmed `features/formulas/store.ts`, pilves tabel `formula_data`. SQL: `supabase/04_valemid.sql`. Autoriõigusega materjalile ainult viitame (`sources`). Animatsioonid: `features/formulas/demos` (iga `Demo` = suurused `params`, lohistatavad punktid `handles`, joonis `draw(v, t)` 320×200, tulemus `result`), mängija `components/formulas/DemoPlayer.tsx`; uue animatsiooni lisamiseks lisa valemi id järgi kirje vastavasse faili. Näidisülesanded: `content/examples.ts` (igal koolivalemil peab olema).
- Olümpiaadinurk: `src/features/olympiad`, ekraanid `src/app/(tabs)/olumpiaad.tsx` ja `src/app/olumpiaad/`. Rajad ja ülesanded on failides `content/*.ts` (matemaatika, fyysika, keemia ja nende täiendus `*Lisa.ts`; `index.ts` paneb sammud etapi järjekorda, etapp 0 = algus neile, kes pole olümpiaadil käinud); viited päris voorude ülesannetele on failis `content/rounds.ts` (ainult number ja link); ülesande `id` ei tohi muuta, sest selle järgi salvestub edenemine. Ülesanded on oma sõnastusega, võõrast materjali ainult viidatakse (`resources`). Sammu klass (`grade`) ja eelteadmised (`needs`) tulevad failist [docs/KLASSID.md](docs/KLASSID.md). Edenemine: `progress.ts` (seade) + `cloud.ts` (pilv). SQL: `supabase/05_olumpiaad.sql`; kaaslaste lahendust näeb alles pärast enda oma jagamist.
- Külaline: rakendus avaneb ilma kontota. Kõik, mis salvestab õpilase enda asju, käib läbi `requireAccount()` (`src/features/account/gate.ts`): sisselogitul salvestab kohe, külalisele avab teate `AccountPrompt` ja salvestab pooleli asja pärast sisselogimist. Külalise punktid ja lahendused on seadmes ning liidetakse kontoga. `ownerId` poes = kelle andmed seadmes on (null = külaline).
- Tekstid: `src/i18n/et.ts`. Ära kirjuta teksti otse ekraanile.
- React Compiler on sees: ära kutsu `new Date()` otse ekraani renderis ega kasuta `useMemo(..., [])` püsiväärtuseks. Kasuta `useNow()` ja `useState`.
- Kontroll enne commiti: `npx tsc --noEmit` ja `npx expo export --platform web`.

## Turvalisus
- API võtmeid ei tohi kunagi panna äpi koodi ega Giti. Need on ainult serveris (Supabase secrets).
- Igal tabelil peab olema Supabase RLS reegel: kasutaja näeb ainult oma andmeid.
- AI päringutel on kasutajapõhine päevalimiit.
