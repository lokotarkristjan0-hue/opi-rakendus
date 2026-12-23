// Keemia: moolid, lahused, termokeemia, tasakaal, happed-alused, kineetika, elektrokeemia, füüsikaline keemia, analüüs.
import { f, r, section } from "./build";

const R = 8.314;

export const chemistry = [
  section("kem", "mool", "Moolid ja reaktsioonid", [
    f("mool", 1, "Aine hulk", r`n=\frac mM=\frac N{N_A}=\frac V{V_m}`, r`$m$ – mass (g), $M$ – molaarmass (g/mol), $N_A=6{,}022\cdot10^{23}$ mol⁻¹, $V_m=22{,}4$ dm³/mol (gaas 0 °C, 101 325 Pa)`, "Iga arvutusülesande esimene samm: teisenda moolideks.", {
      c: { q: "Mitu mooli on {m} g vees (M = 18,0 g/mol)?", v: { m: [9, 200, 1] }, f: (v) => v.m / 18, u: "mol" },
    }),
    f("stoh", 1, "Reaktsioonivõrrandi suhe", r`\ce{aA + bB -> cC + dD},\qquad\frac{n_A}a=\frac{n_B}b=\frac{n_C}c=\frac{n_D}d`, r`$a,b,c,d$ – kordajad. Limiteeriv aine on see, mille $n/\text{kordaja}$ on vähim`, "Kui palju tekib või kulub ainet.", {
      c: { q: "2H₂ + O₂ → 2H₂O. Mitu grammi vett tekib {m} g vesinikust (M(H₂) = 2,0; M(H₂O) = 18,0 g/mol)?", v: { m: [1, 30, 1] }, f: (v) => (v.m / 2) * 18, u: "g" },
    }),
    f("saagis", 1, "Saagis ja puhtus", r`\eta=\frac{m_{\text{tegelik}}}{m_{\text{teoreetiline}}}\cdot100\%,\qquad w=\frac{m_{\text{aine}}}{m_{\text{segu}}}\cdot100\%`, r`$\eta$ – saagise protsent, $w$ – massiprotsent. Mitme etapi saagised korrutatakse`, "Sünteesid, maagi puhtus.", {
      c: { q: "Kolmeetapilise sünteesi iga etapi saagis on {p}%. Leia kogusaagis protsentides.", v: { p: [50, 95, 5] }, f: (v) => 100 * (v.p / 100) ** 3, u: "%" },
    }),
    f("elem", 1, "Elemendi massiprotsent ja lihtsaim valem", r`w(E)=\frac{k\,A_r(E)}{M}\cdot100\%,\qquad x:y:z=\frac{w_1}{A_1}:\frac{w_2}{A_2}:\frac{w_3}{A_3}`, r`$k$ – aatomite arv molekulis, $A_r$ – aatommass`, "Tundmatu aine valemi leidmine põlemisandmetest või koostisest."),
    f("tihed", 2, "Gaasi suhteline tihedus", r`D=\frac{M_1}{M_2},\qquad\rho=\frac{pM}{RT}`, r`Samal rõhul ja temperatuuril; õhu suhtes $M_2=29$ g/mol`, "Kas gaas on õhust kergem, tundmatu gaasi molaarmass.", {
      c: { q: "Gaasi tihedus õhu suhtes on {D}. Leia molaarmass (M(õhk) = 29 g/mol).", v: { D: [0.5, 3, 0.1] }, f: (v) => v.D * 29, u: "g/mol" },
    }),
    f("dou", 2, "Küllastamatuse aste", r`DU=\frac{2C+2+N-H-X}2`, r`$C,N,H,X$ – süsiniku, lämmastiku, vesiniku ja halogeeni aatomite arv; hapnik ei loe`, "Mitu tsüklit ja kaksiksidet on molekulis. Benseenituum annab 4.", {
      d: [["Küllastunud mittetsüklilises molekulis on $2C+2$ vesinikku; iga lämmastik lisab ühe, iga halogeen asendab ühe.", r`H_{max}=2C+2+N-X`], ["Iga side või tsükkel võtab ära kaks vesinikku.", r`DU=\frac{H_{max}-H}2`]],
      c: { q: "Süsivesiniku molekulis on {c} süsiniku ja {h} vesiniku aatomit. Leia küllastamatuse aste.", v: { c: [6, 10, 1], h: [6, 12, 2] }, f: (v) => (2 * v.c + 2 - v.h) / 2, u: "" },
    }),
  ]),

  section("kem", "lah", "Lahused ja gaasid", [
    f("molk", 1, "Molaarne kontsentratsioon", r`c=\frac nV,\qquad c=\frac{10\,w\,\rho}M`, r`$V$ – lahuse ruumala (dm³), $w$ – massiprotsent, $\rho$ – tihedus (g/cm³), $M$ – g/mol`, "Lahuste valmistamine, tiitrimine.", {
      d: [["Võta 1 dm³ ehk 1000 cm³ lahust; selle mass on $1000\\rho$ grammi."], ["Ainet on sellest $w$ protsenti.", r`n=\frac{1000\rho\cdot w/100}M=\frac{10w\rho}M`]],
      c: { q: "Lahuse massiprotsent on {w}%, tihedus 1,1 g/cm³ ja M = 40 g/mol (NaOH). Leia molaarne kontsentratsioon.", v: { w: [4, 20, 1] }, f: (v) => (10 * v.w * 1.1) / 40, u: "mol/dm³" },
    }),
    f("lahj", 1, "Lahjendamine", r`c_1V_1=c_2V_2`, r`Aine hulk ei muutu, muutub ainult ruumala`, "Lahjema lahuse valmistamine laboris.", {
      c: { q: "Kui palju {a} mol/dm³ lahust on vaja, et saada 500 cm³ 0,1 mol/dm³ lahust?", v: { a: [0.5, 12, 0.5] }, f: (v) => 50 / v.a, u: "cm³" },
    }),
    f("segu", 1, "Lahuste segamine", r`w=\frac{w_1m_1+w_2m_2}{m_1+m_2}`, r`$w_1,w_2$ – massiprotsendid, $m_1,m_2$ – lahuste massid`, "Kahe lahuse segamine, vee lisamine (w₂ = 0).", {
      c: { q: "Segatakse {a} g 10% ja {b} g 30% lahust. Leia segu massiprotsent.", v: { a: [50, 300, 50], b: [50, 300, 50] }, f: (v) => (10 * v.a + 30 * v.b) / (v.a + v.b), u: "%" },
    }),
    f("molaal", 2, "Molaalsus ja moolimurd", r`b=\frac{n_{\text{aine}}}{m_{\text{lahusti}}\,(\text{kg})},\qquad x_i=\frac{n_i}{\sum n_j}`, r`$b$ – molaalsus (mol/kg), $x_i$ – moolimurd`, "Kolligatiivsed omadused, sest molaalsus ei sõltu temperatuurist."),
    f("olek", 1, "Gaasi olekuvõrrand", r`pV=nRT,\qquad\frac{p_1V_1}{T_1}=\frac{p_2V_2}{T_2}`, r`$R=8{,}314$ J/(mol·K); $p$ kPa ja $V$ dm³ annavad samuti õige tulemuse; $T$ kelvinites`, "Gaasi ruumala muudel tingimustel kui normaaltingimused.", {
      c: { q: "Leia {n} mol gaasi ruumala temperatuuril {t} °C ja rõhul 100 kPa.", v: { n: [0.5, 5, 0.5], t: [0, 100, 5] }, f: (v) => (v.n * R * (v.t + 273.15)) / 100, u: "dm³" },
    }),
    f("dalton", 2, "Daltoni osarõhkude seadus", r`p=\sum p_i,\qquad p_i=x_ip`, r`$p_i$ – osarõhk, $x_i$ – moolimurd (ideaalsel gaasil võrdne ruumalamurruga)`, "Gaasisegud, tasakaalukonstant $K_p$, gaasi kogumine vee kohal."),
    f("henry", 2, "Henry seadus", r`c=k_Hp`, r`$k_H$ – Henry konstant (sõltub gaasist ja temperatuurist), $p$ – gaasi osarõhk`, "Gaseeritud joogid, sukeldumine, hapnik vees."),
    f("graham", 2, "Grahami seadus", r`\frac{v_1}{v_2}=\sqrt{\frac{M_2}{M_1}}`, r`$v$ – väljavoolu (difusiooni) kiirus, $M$ – molaarmass`, "Isotoopide lahutamine, gaaside levik.", {
      d: [["Samal temperatuuril on molekulide keskmine kineetiline energia sama.", r`\frac{M_1v_1^2}2=\frac{M_2v_2^2}2`]],
      c: { q: "Mitu korda kiiremini difundeerub vesinik (M = 2) kui gaas molaarmassiga {M} g/mol?", v: { M: [16, 100, 2] }, f: (v) => Math.sqrt(v.M / 2), u: "" },
    }),
  ]),

  section("kem", "term", "Termokeemia", [
    f("kalor", 2, "Kalorimeetria", r`q=mc\Delta T,\qquad\Delta H=-\frac qn`, r`$q$ – lahuse saadud soojus, $c=4{,}18$ J/(g·K) veel, $n$ – reageerinud aine hulk`, "Reaktsiooni soojusefekti mõõtmine. Eksotermilisel reaktsioonil ΔH < 0.", {
      c: { q: "{m} g vett soojenes reaktsioonis {T} K võrra. Leia eraldunud soojus (kJ, c = 4,18 J/(g·K)).", v: { m: [50, 500, 50], T: [2, 30, 1] }, f: (v) => (v.m * 4.18 * v.T) / 1000, u: "kJ" },
    }),
    f("hess", 2, "Hessi seadus", r`\Delta H^\circ=\sum\nu\,\Delta H_f^\circ(\text{saadused})-\sum\nu\,\Delta H_f^\circ(\text{lähteained})`, r`$\Delta H_f^\circ$ – tekkeentalpia (lihtainetel 0), $\nu$ – kordajad`, "Reaktsioonientalpia tabeliandmetest, ka siis, kui otse mõõta ei saa.", {
      d: [["Entalpia on olekufunktsioon: tulemus ei sõltu teest."], ["Kujuta tee läbi lihtainete: lagunda lähteained ($-\\Delta H_f$) ja ehita neist saadused ($+\\Delta H_f$)."]],
      c: { q: "CH₄ + 2O₂ → CO₂ + 2H₂O(v), ΔH = −890 kJ/mol. Kui palju soojust eraldub {m} g metaani põlemisel (M = 16 g/mol)?", v: { m: [4, 160, 4] }, f: (v) => (890 * v.m) / 16, u: "kJ" },
    }),
    f("sidemed", 1, "Entalpia sidemeenergiatest", r`\Delta H\approx\sum E(\text{katkevad})-\sum E(\text{tekkivad})`, r`$E$ – sidemeenergiad gaasifaasis (kJ/mol)`, "Ligikaudne hinnang, kui tekkeentalpiaid pole."),
    f("gibbs", 2, "Gibbsi energia", r`\Delta G=\Delta H-T\Delta S`, r`$\Delta G<0$ – iseeneslik, $\Delta G=0$ – tasakaal. NB! $\Delta S$ on tavaliselt J, $\Delta H$ kJ`, "Kas ja mis temperatuuril reaktsioon toimub: piir on T = ΔH/ΔS.", {
      d: [["Universumi entroopia peab kasvama.", r`\Delta S_{\text{kogu}}=\Delta S-\frac{\Delta H}T>0`], ["Korruta $-T$-ga.", r`\Delta H-T\Delta S<0`]],
      c: { q: "Reaktsiooni ΔH = {H} kJ/mol ja ΔS = {S} J/(mol·K). Mis temperatuurist (K) alates on reaktsioon iseeneslik?", v: { H: [40, 180, 10], S: [100, 250, 10] }, f: (v) => (v.H * 1000) / v.S, u: "K" },
    }),
    f("gk", 2, "Gibbsi energia ja tasakaalukonstant", r`\Delta G^\circ=-RT\ln K,\qquad\Delta G=\Delta G^\circ+RT\ln Q`, r`$K$ – tasakaalukonstant, $Q$ – hetke jagatis`, "Tasakaalukonstant termodünaamika andmetest.", {
      d: [["Iga aine keemiline potentsiaal sõltub aktiivsusest.", r`\mu_i=\mu_i^\circ+RT\ln a_i`], ["Liida kordajatega.", r`\Delta G=\Delta G^\circ+RT\ln Q`], ["Tasakaalus on $\\Delta G=0$ ja $Q=K$.", r`\Delta G^\circ=-RT\ln K`]],
      c: { q: "Reaktsiooni ΔG° = −{G} kJ/mol temperatuuril 298 K. Leia ln K.", v: { G: [5, 60, 5] }, f: (v) => (v.G * 1000) / (R * 298), u: "" },
    }),
    f("kirchh", 3, "Kirchhoffi seadus", r`\Delta H(T_2)=\Delta H(T_1)+\int_{T_1}^{T_2}\Delta C_p\,dT,\qquad\Delta S(T_2)=\Delta S(T_1)+\int_{T_1}^{T_2}\frac{\Delta C_p}T\,dT`, r`$\Delta C_p$ – saaduste ja lähteainete soojusmahtuvuste vahe`, "Reaktsioonientalpia muul temperatuuril kui 298 K."),
    f("hu", 2, "Entalpia ja siseenergia", r`\Delta H=\Delta U+\Delta n_gRT`, r`$\Delta n_g$ – gaasiliste ainete moolide arvu muut`, "Pommkalorimeetri (konstantne ruumala) tulemuse teisendamine.", {
      d: [["Entalpia definitsioon $H=U+pV$.", r`\Delta H=\Delta U+\Delta(pV)`], ["Gaasidel $pV=nRT$, kondenseeritud ainete ruumala on tühine.", r`\Delta(pV)=\Delta n_gRT`]],
    }),
  ]),

  section("kem", "tas", "Keemiline tasakaal", [
    f("k", 2, "Tasakaalukonstant", r`\ce{aA + bB <=> cC + dD},\qquad K_c=\frac{[C]^c[D]^d}{[A]^a[B]^b}`, r`Nurksulgudes on tasakaalukontsentratsioonid; tahkeid aineid ja lahustit sisse ei kirjutata`, "Tasakaalusegu koostis (koosta algus–muutus–lõpp tabel).", {
      d: [["Tasakaalus on päri- ja vastassuunalise elementaarreaktsiooni kiirused võrdsed.", r`k_1[A]^a[B]^b=k_{-1}[C]^c[D]^d`], ["Jaga konstandid.", r`K=\frac{k_1}{k_{-1}}`]],
      c: { q: "Reaktsioonis A ⇌ B on K = {K} ja algul on ainult A, 1 mol/dm³. Leia B tasakaalukontsentratsioon.", v: { K: [0.5, 9, 0.5] }, f: (v) => v.K / (1 + v.K), u: "mol/dm³" },
    }),
    f("kp", 2, "Tasakaalukonstant rõhkude ja kontsentratsioonide kaudu", r`K_p=K_c(RT)^{\Delta n}`, r`$\Delta n$ – gaaside moolide arvu muut, $R$ ja ühikud peavad sobima (nt bar: $R=0{,}08314$)`, "Gaasireaktsioonid, nt ammoniaagi süntees (Δn = −2).", {
      d: [["Osarõhk on $p_i=c_iRT$. Asenda $K_p$ avaldisse, tegurid $RT$ kogunevad astmesse $\\Delta n$."]],
    }),
    f("vanthoff", 2, "Van 't Hoffi võrrand", r`\ln\frac{K_2}{K_1}=-\frac{\Delta H^\circ}R\left(\frac1{T_2}-\frac1{T_1}\right)`, r`$\Delta H^\circ$ – reaktsioonientalpia (J/mol), loetakse konstantseks`, "Kuidas tasakaal temperatuuriga nihkub: endotermilisel K kasvab.", {
      d: [["Võrdsusta kaks avaldist $\\Delta G^\\circ$ jaoks.", r`-RT\ln K=\Delta H^\circ-T\Delta S^\circ`], ["Avalda $\\ln K$ ja lahuta kahe temperatuuri võrrandid.", r`\ln K=-\frac{\Delta H^\circ}{RT}+\frac{\Delta S^\circ}R`]],
    }),
    f("lechat", 1, "Le Chatelier' printsiip", r`Q<K\Rightarrow\text{pärisuunas},\qquad Q>K\Rightarrow\text{vastassuunas}`, r`$Q$ – sama avaldis nagu $K$, aga hetke kontsentratsioonidega`, "Rõhu, temperatuuri ja kontsentratsiooni mõju tasakaalule."),
    f("ks", 2, "Lahustuvuskorrutis", r`\ce{A_xB_y(s) <=> x A^{y+} + y B^{x-}},\qquad K_s=[A]^x[B]^y=x^xy^y\,s^{x+y}`, r`$s$ – molaarne lahustuvus. Sade tekib, kui ioonikorrutis ületab $K_s$`, "Sadestamine, veekaredus, ühise iooni mõju.", {
      d: [["Kui lahustub $s$ mol/dm³, tekib ioone vastavalt kordajatele.", r`[A]=xs,\qquad[B]=ys`], ["Asenda.", r`K_s=(xs)^x(ys)^y`]],
      c: { q: "Soola AB lahustuvuskorrutis on {K}·10⁻¹⁰. Leia lahustuvus ühikutes 10⁻⁵ mol/dm³.", v: { K: [1, 40, 1] }, f: (v) => Math.sqrt(v.K), u: "·10⁻⁵ mol/dm³" },
    }),
    f("jaotus", 2, "Jaotuskoefitsient ja ekstraktsioon", r`D=\frac{c_{\text{org}}}{c_{\text{vesi}}},\qquad\frac{m_n}{m_0}=\left(\frac{V_v}{V_v+DV_o}\right)^n`, r`$m_n$ – vette alles jäänud ainehulk pärast $n$ ekstraktsiooni, $V_v,V_o$ – vee ja orgaanilise lahusti ruumala`, "Mitu väikest portsjonit on parem kui üks suur.", {
      d: [["Ühe korra bilanss.", r`m_0=c_vV_v+Dc_vV_o`], ["Vette jääb osa", r`\frac{c_vV_v}{m_0}=\frac{V_v}{V_v+DV_o}`]],
      c: { q: "D = {D}, 100 cm³ vesilahust ekstraheeritakse {n} korda 50 cm³ eetriga. Mitu protsenti ainest jääb vette?", v: { D: [2, 10, 1], n: [1, 3, 1] }, f: (v) => 100 * (100 / (100 + v.D * 50)) ** v.n, u: "%" },
    }),
  ]),

  section("kem", "hap", "Happed ja alused", [
    f("ph", 2, "pH ja vee ioonkorrutis", r`pH=-\lg[\ce{H+}],\qquad pH+pOH=14,\qquad K_w=[\ce{H+}][\ce{OH-}]=10^{-14}`, r`Kontsentratsioonid mol/dm³, 25 °C`, "Tugevate hapete ja aluste lahused.", {
      c: { q: "Leia 0,00{c} mol/dm³ HCl lahuse pH.", v: { c: [1, 9, 1] }, f: (v) => -Math.log10(v.c / 1000), u: "" },
    }),
    f("ka", 2, "Dissotsiatsioonikonstant", r`K_a=\frac{[\ce{H+}][\ce{A-}]}{[\ce{HA}]},\qquad pK_a=-\lg K_a,\qquad K_aK_b=K_w`, r`$K_a$ – happe, $K_b$ – tema konjugeeritud aluse konstant`, "Nõrgad happed ja alused, hapete tugevuse võrdlus."),
    f("norkh", 2, "Nõrga happe pH", r`[\ce{H+}]\approx\sqrt{K_ac},\qquad pH\approx\frac12(pK_a-\lg c)`, r`$c$ – happe kontsentratsioon; kehtib, kui dissotsieerub alla ~5%`, "Äädikhape, sipelghape. Nõrga aluse jaoks sama valem pOH leidmiseks.", {
      d: [["Kui dissotsieerub $x$, siis $[\\ce{H+}]=[\\ce{A-}]=x$.", r`K_a=\frac{x^2}{c-x}`], ["Kui $x\\ll c$, siis $c-x\\approx c$.", r`x=\sqrt{K_ac}`]],
      c: { q: "Leia äädikhappe (pKa = 4,76) lahuse pH, kui kontsentratsioon on 0,{c} mol/dm³.", v: { c: [1, 9, 1] }, f: (v) => (4.76 - Math.log10(v.c / 10)) / 2, u: "" },
    }),
    f("ostwald", 2, "Ostwaldi lahjendusseadus", r`K=\frac{\alpha^2c}{1-\alpha}`, r`$\alpha$ – dissotsiatsiooniaste (0…1), $c$ – kontsentratsioon`, "Lahjendamisel dissotsiatsiooniaste kasvab."),
    f("hh", 2, "Puhverlahus (Hendersoni–Hasselbalchi võrrand)", r`pH=pK_a+\lg\frac{[\ce{A-}]}{[\ce{HA}]}`, r`$[\ce{A-}]$ – soola (konjugeeritud aluse), $[\ce{HA}]$ – happe kontsentratsioon`, "Veri, puhvrid laboris, tiitrimise poolpunkt: pH = pKa.", {
      d: [["Avalda vesinikioon.", r`[\ce{H+}]=K_a\frac{[\ce{HA}]}{[\ce{A-}]}`], ["Võta negatiivne logaritm.", r`pH=pK_a-\lg\frac{[\ce{HA}]}{[\ce{A-}]}`]],
      c: { q: "Puhvris on 0,{a} mol atsetaati ja 0,{h} mol äädikhapet (pKa = 4,76). Leia pH.", v: { a: [1, 9, 1], h: [1, 9, 1] }, f: (v) => 4.76 + Math.log10(v.a / v.h), u: "" },
    }),
    f("amfo", 3, "Amfolüüdi pH ja isoelektriline punkt", r`pH\approx\frac{pK_{a1}+pK_{a2}}2`, r`Vahevorm, nt $\ce{HCO3-}$ või aminohappe tsvitterioon`, "Hapusoolade lahused, aminohapete pI.", {
      c: { q: "Aminohappe pKa väärtused on 2,{a} ja 9,{b}. Leia isoelektriline punkt.", v: { a: [0, 9, 1], b: [1, 9, 1] }, f: (v) => (2 + v.a / 10 + 9 + v.b / 10) / 2, u: "" },
    }),
    f("tiit", 2, "Tiitrimine", r`\frac{c_hV_h}{\nu_h}=\frac{c_aV_a}{\nu_a}`, r`$h$ – hape, $a$ – alus, $\nu$ – kordajad reaktsioonivõrrandis`, "Tundmatu kontsentratsiooni leidmine.", {
      c: { q: "{V} cm³ H₂SO₄ lahuse neutraliseerimiseks kulus {b} cm³ 0,1 mol/dm³ NaOH lahust. Leia happe kontsentratsioon.", v: { V: [10, 25, 5], b: [10, 40, 2] }, f: (v) => (0.1 * v.b) / (2 * v.V), u: "mol/dm³" },
    }),
    f("ioont", 3, "Ioontugevus ja aktiivsustegur", r`I=\frac12\sum c_iz_i^2,\qquad\lg\gamma_i=-0{,}509\,z_i^2\sqrt I`, r`$z_i$ – iooni laeng, $\gamma_i$ – aktiivsustegur (Debye–Hückeli piirseadus, lahjad lahused 25 °C)`, "Täpsed pH- ja lahustuvusarvutused.", {
      c: { q: "Leia 0,0{c} mol/dm³ CaCl₂ lahuse ioontugevus.", v: { c: [1, 9, 1] }, f: (v) => 3 * (v.c / 100), u: "mol/dm³" },
    }),
  ]),

  section("kem", "kin", "Keemiline kineetika", [
    f("kiirus", 1, "Reaktsiooni kiirus", r`v=-\frac1a\frac{d[A]}{dt},\qquad v=k[A]^m[B]^n`, r`$k$ – kiiruskonstant, $m,n$ – järgud (leitakse katsest, mitte võrrandi kordajatest)`, "Kuidas kontsentratsioon mõjutab kiirust.", {
      c: { q: "Reaktsioon on aine A suhtes teist järku. Mitu korda kasvab kiirus, kui [A] suureneb {k} korda?", v: { k: [2, 9, 0.5] }, f: (v) => v.k ** 2, u: "" },
    }),
    f("jark0", 2, "Nullindat järku reaktsioon", r`[A]=[A]_0-kt,\qquad t_{1/2}=\frac{[A]_0}{2k}`, r`Kiirus ei sõltu kontsentratsioonist`, "Küllastunud katalüsaator või ensüüm, alkoholi lagunemine."),
    f("jark1", 2, "Esimest järku reaktsioon", r`[A]=[A]_0e^{-kt},\qquad\ln\frac{[A]_0}{[A]}=kt,\qquad t_{1/2}=\frac{\ln2}k`, r`$k$ ühik on s⁻¹; graafik $\ln[A]$ ajast on sirge`, "Lagunemisreaktsioonid, ravimid organismis, radioaktiivsus.", {
      d: [["Kiiruse võrrand.", r`\frac{d[A]}{dt}=-k[A]`], ["Eralda muutujad ja integreeri.", r`\ln\frac{[A]}{[A]_0}=-kt`]],
      c: { q: "Esimest järku reaktsiooni poolestusaeg on {T} min. Mitu protsenti lähteainest on alles {t} min pärast?", v: { T: [20, 60, 5], t: [10, 120, 10] }, f: (v) => 100 * 0.5 ** (v.t / v.T), u: "%" },
    }),
    f("jark2", 2, "Teist järku reaktsioon", r`\frac1{[A]}=\frac1{[A]_0}+kt,\qquad t_{1/2}=\frac1{k[A]_0}`, r`Kiirus $v=k[A]^2$; graafik $1/[A]$ ajast on sirge`, "Dimerisatsioon, paljud lahusereaktsioonid.", {
      d: [["Eralda muutujad.", r`-\frac{d[A]}{[A]^2}=k\,dt`], ["Integreeri.", r`\frac1{[A]}-\frac1{[A]_0}=kt`]],
      c: { q: "Teist järku reaktsioonis [A]₀ = 1 mol/dm³ ja k = 0,0{k} dm³/(mol·s). Leia [A] 60 s pärast.", v: { k: [1, 9, 1] }, f: (v) => 1 / (1 + 0.6 * v.k), u: "mol/dm³" },
    }),
    f("arrhenius", 2, "Arrheniuse võrrand", r`k=Ae^{-E_a/RT},\qquad\ln\frac{k_2}{k_1}=\frac{E_a}R\left(\frac1{T_1}-\frac1{T_2}\right)`, r`$E_a$ – aktivatsioonienergia (J/mol), $A$ – sagedustegur, $T$ kelvinites`, "Temperatuuri mõju kiirusele, aktivatsioonienergia leidmine kahest mõõtmisest.", {
      d: [["Võta logaritm.", r`\ln k=\ln A-\frac{E_a}{RT}`], ["Lahuta kahe temperatuuri võrrandid, $\\ln A$ kaob."]],
      c: { q: "Aktivatsioonienergia on {E} kJ/mol. Mitu korda kasvab kiirus, kui temperatuur tõuseb 298 K pealt 308 K peale?", v: { E: [30, 100, 5] }, f: (v) => Math.exp(((v.E * 1000) / R) * (1 / 298 - 1 / 308)), u: "" },
    }),
    f("q10", 1, "Van 't Hoffi reegel", r`\frac{v_2}{v_1}=\gamma^{\Delta T/10}`, r`$\gamma$ – temperatuuritegur, tavaliselt 2…4`, "Kiire hinnang: miks külmkapp säilitab toitu.", {
      c: { q: "Temperatuuritegur on {g}. Mitu korda kiireneb reaktsioon, kui temperatuur tõuseb {T} kraadi?", v: { g: [2, 4, 0.5], T: [10, 50, 10] }, f: (v) => v.g ** (v.T / 10), u: "" },
    }),
    f("eyring", 3, "Eyringi võrrand", r`k=\frac{k_BT}he^{\Delta S^\ddagger/R}e^{-\Delta H^\ddagger/RT}`, r`$\ddagger$ – siirdeoleku suurused, $k_B$ – Boltzmanni, $h$ – Plancki konstant`, "Siirdeoleku teooria, reaktsioonimehhanismid."),
    f("statsion", 2, "Statsionaarsuse lähendus", r`\frac{d[I]}{dt}\approx0`, r`$I$ – reaktsioonivõimeline vaheühend`, "Keeruka mehhanismi kiiruse avaldise tuletamine.", {
      d: [["Näide: $\\ce{A <=> I -> P}$ konstantidega $k_1,k_{-1},k_2$.", r`k_1[A]-k_{-1}[I]-k_2[I]=0`], ["Avalda $[I]$ ja saaduse tekke kiirus.", r`v=k_2[I]=\frac{k_1k_2}{k_{-1}+k_2}[A]`]],
    }),
    f("mm", 3, "Michaelise–Menteni võrrand", r`v=\frac{v_{max}[S]}{K_M+[S]},\qquad\frac1v=\frac{K_M}{v_{max}}\frac1{[S]}+\frac1{v_{max}}`, r`$[S]$ – substraadi kontsentratsioon, $K_M$ – Michaelise konstant; paremal Lineweaveri–Burki sirge`, "Ensüümid ja nende pidurdajad.", {
      d: [["Ensüüm seob substraadi: $\\ce{E + S <=> ES -> E + P}$. Statsionaarne olek:", r`k_1[E][S]=(k_{-1}+k_2)[ES]`], ["Ensüümi kogus on jääv: $[E]=[E]_0-[ES]$.", r`[ES]=\frac{[E]_0[S]}{K_M+[S]},\quad K_M=\frac{k_{-1}+k_2}{k_1}`], ["Kiirus on $k_2[ES]$ ja $v_{max}=k_2[E]_0$."]],
      c: { q: "K_M = {K} mmol/dm³ ja [S] = {S} mmol/dm³. Mitu protsenti maksimaalsest on kiirus?", v: { K: [1, 10, 1], S: [1, 30, 1] }, f: (v) => (100 * v.S) / (v.K + v.S), u: "%" },
    }),
    f("langmuir", 3, "Langmuiri isoterm", r`\theta=\frac{Kp}{1+Kp}`, r`$\theta$ – kaetud pinnaosa, $K$ – adsorptsiooni tasakaalukonstant, $p$ – rõhk`, "Katalüsaatori pind, aktiivsüsi.", {
      d: [["Tasakaalus on adsorptsiooni ja desorptsiooni kiirus võrdsed.", r`k_ap(1-\theta)=k_d\theta`], ["Avalda $\\theta$, $K=k_a/k_d$."]],
    }),
  ]),

  section("kem", "red", "Elektrokeemia", [
    f("emj", 2, "Galvaanielemendi elektromotoorjõud", r`E^\circ=E^\circ_{\text{katood}}-E^\circ_{\text{anood}}`, r`$E^\circ$ – standardsed redutseerumispotentsiaalid; katoodil toimub redutseerumine`, "Patareid, metallide pingerida, korrosioon.", {
      c: { q: "Katoodi E° = 0,{a} V ja anoodi E° = −0,{b} V. Leia elemendi elektromotoorjõud.", v: { a: [1, 9, 1], b: [1, 9, 1] }, f: (v) => (v.a + v.b) / 10, u: "V" },
    }),
    f("gibbse", 2, "Elektromotoorjõud ja Gibbsi energia", r`\Delta G=-zFE,\qquad\ln K=\frac{zFE^\circ}{RT}`, r`$z$ – ülekantud elektronide arv, $F=96485$ C/mol`, "Patarei maksimaalne töö, redoksreaktsiooni tasakaalukonstant.", {
      c: { q: "Elemendi E° = {E} V ja z = 2. Leia ΔG° absoluutväärtus (kJ/mol).", v: { E: [0.2, 2, 0.1] }, f: (v) => (2 * 96485 * v.E) / 1000, u: "kJ/mol" },
    }),
    f("nernst", 2, "Nernsti võrrand", r`E=E^\circ-\frac{RT}{zF}\ln Q=E^\circ-\frac{0{,}0592}z\lg Q\;(25\,^\circ\text{C})`, r`$Q$ – reaktsiooni jagatis`, "Potentsiaali sõltuvus kontsentratsioonist, pH-meeter.", {
      d: [["Võta Gibbsi energia sõltuvus koostisest.", r`\Delta G=\Delta G^\circ+RT\ln Q`], ["Asenda $\\Delta G=-zFE$ ja jaga $-zF$-ga.", r`E=E^\circ-\frac{RT}{zF}\ln Q`]],
      c: { q: "Vesinikelektroodi potentsiaal on E = −0,0592·pH. Leia potentsiaal, kui pH = {p}.", v: { p: [1, 14, 0.5] }, f: (v) => -0.0592 * v.p, u: "V" },
    }),
    f("faraday", 2, "Faraday seadus", r`m=\frac{MIt}{zF},\qquad n(e^-)=\frac{It}F`, r`$I$ – vool (A), $t$ – aeg (s), $z$ – elektronide arv ühe osakese kohta`, "Elektrolüüs, metallide katmine.", {
      d: [["Laeng $q=It$ vastab elektronide hulgale $q/F$. Ühe osakese jaoks kulub $z$ elektroni.", r`n=\frac{It}{zF}`]],
      c: { q: "Vase (M = 63,5 g/mol, z = 2) elektrolüüsil on vool {I} A ja aeg {t} min. Leia sadenenud vase mass.", v: { I: [1, 10, 0.5], t: [10, 120, 10] }, f: (v) => (63.5 * v.I * v.t * 60) / (2 * 96485), u: "g" },
    }),
    f("juhtiv", 3, "Molaarne elektrijuhtivus", r`\Lambda_m=\frac\kappa c,\qquad\alpha=\frac{\Lambda_m}{\Lambda_m^0}`, r`$\kappa$ – erijuhtivus, $\Lambda_m^0$ – väärtus lõpmatul lahjendusel, $\alpha$ – dissotsiatsiooniaste`, "Nõrkade elektrolüütide konstandid, konduktomeetriline tiitrimine."),
  ]),

  section("kem", "faas", "Faasid ja lahuste omadused", [
    f("raoult", 2, "Raoult' seadus", r`p_i=x_ip_i^*,\qquad p=\sum x_ip_i^*`, r`$p_i^*$ – puhta aine aururõhk, $x_i$ – moolimurd vedelikus. Ideaalne lahus`, "Destilleerimine, aururõhu alanemine.", {
      c: { q: "Segus on {x}% (moolid) ainet A, puhaste ainete aururõhud on 100 kPa (A) ja 40 kPa (B). Leia kogurõhk.", v: { x: [10, 90, 5] }, f: (v) => v.x + (100 - v.x) * 0.4, u: "kPa" },
    }),
    f("kolli", 2, "Külmumis- ja keemistäpi muutus", r`\Delta T_k=i\,K_k\,b,\qquad\Delta T_{\text{keem}}=i\,K_{\text{keem}}\,b`, r`$b$ – molaalsus, $i$ – osakeste arv valemi kohta (NaCl puhul 2). Vee jaoks $K_k=1{,}86$, $K_{\text{keem}}=0{,}512$ K·kg/mol`, "Teede soolamine, antifriis, molaarmassi määramine.", {
      c: { q: "Vees lahustati soola NaCl nii, et molaalsus on {b} mol/kg. Mitme kraadi võrra langeb külmumistemperatuur (K = 1,86)?", v: { b: [0.1, 2, 0.1] }, f: (v) => 2 * 1.86 * v.b, u: "K" },
    }),
    f("osmoos", 2, "Osmootne rõhk", r`\Pi=icRT`, r`$c$ – molaarne kontsentratsioon; kui $c$ on mol/dm³, tuleb $\Pi$ kPa`, "Rakud, füsioloogiline lahus, suurte molekulide molaarmass.", {
      c: { q: "Leia {c} mol/dm³ glükoosilahuse osmootne rõhk 298 K juures (kPa).", v: { c: [0.05, 1, 0.05] }, f: (v) => v.c * R * 298, u: "kPa" },
    }),
    f("clapey", 3, "Clausiuse–Clapeyroni võrrand", r`\ln\frac{p_2}{p_1}=-\frac{\Delta H_{\text{aur}}}R\left(\frac1{T_2}-\frac1{T_1}\right)`, r`$\Delta H_{\text{aur}}$ – aurustumisentalpia (J/mol)`, "Aururõhk ja keemistemperatuur eri rõhkudel."),
    f("gibbsf", 3, "Gibbsi faasireegel", r`F=C-P+2`, r`$F$ – vabadusastmed, $C$ – komponentide, $P$ – faaside arv`, "Faasidiagrammid: puhta aine kolmikpunktis F = 0.", {
      d: [["Muutujaid on $P(C-1)$ koostise jaoks ning lisaks $T$ ja $p$."], ["Tasakaalutingimusi (võrdsed keemilised potentsiaalid) on $C(P-1)$.", r`F=P(C-1)+2-C(P-1)=C-P+2`]],
    }),
    f("kangr", 3, "Kangireegel", r`\frac{n_\alpha}{n_\beta}=\frac{x_\beta-x_0}{x_0-x_\alpha}`, r`$x_0$ – üldkoostis, $x_\alpha,x_\beta$ – faaside koostised`, "Faaside hulgad faasidiagrammi järgi, sulamid."),
  ]),

  section("kem", "aat", "Aatom, molekul ja kristall", [
    f("foot", 2, "Kvandi energia", r`E=h\nu=\frac{hc}\lambda,\qquad E_m=\frac{N_Ahc}\lambda=\frac{119{,}6\ \text{MJ}\cdot\text{nm/mol}}{\lambda}`, r`$h=6{,}626\cdot10^{-34}$ J·s, $\lambda$ – lainepikkus, $E_m$ – energia mooli footonite kohta`, "Kas valgus lõhub keemilise sideme.", {
      c: { q: "Leia footonite energia mooli kohta (kJ/mol), kui λ = {l} nm.", v: { l: [200, 800, 20] }, f: (v) => 119627 / v.l, u: "kJ/mol" },
    }),
    f("rydb", 2, "Vesinikusarnase aatomi tasemed", r`E_n=-13{,}6\ \text{eV}\cdot\frac{Z^2}{n^2}`, r`$Z$ – tuumalaeng, $n$ – peakvantarv`, "Ioniseerimisenergia, spektrijooned.", {
      c: { q: "Leia energia (eV), mis on vaja vesiniku elektroni eemaldamiseks tasemelt n = {n}.", v: { n: [1, 6, 1] }, f: (v) => 13.6 / v.n ** 2, u: "eV" },
    }),
    f("kvantarv", 1, "Elektronide arv kihis", r`N_{\text{kiht}}=2n^2,\qquad N_{\text{alakiht}}=2(2l+1)`, r`$l=0$ (s), 1 (p), 2 (d), 3 (f)`, "Elektronvalemid, perioodilisustabeli ehitus.", {
      d: [["Iga $l$ korral on $2l+1$ orbitaali, igal kaks elektroni."], ["Liida üle $l=0,\\dots,n-1$.", r`\sum_{l=0}^{n-1}2(2l+1)=2n^2`]],
      c: { q: "Mitu elektroni mahub kihti n = {n}?", v: { n: [1, 6, 1] }, f: (v) => 2 * v.n ** 2, u: "" },
    }),
    f("slater", 3, "Efektiivne tuumalaeng (Slater)", r`Z_{ef}=Z-S`, r`$S$ – varjestuskonstant Slateri reeglite järgi`, "Aatomiraadiuste ja ioniseerimisenergiate muutus perioodis."),
    f("sidekord", 2, "Sidekord", r`BO=\frac{n_{\text{siduvad}}-n_{\text{lõdvendavad}}}2`, r`$n$ – elektronide arv molekulaarorbitaalidel`, "Kas molekul on püsiv; O₂ sidekord on 2 ja kaks paardumata elektroni.", {
      c: { q: "Molekulis on {a} siduvat ja {b} lõdvendavat elektroni. Leia sidekord.", v: { a: [6, 10, 1], b: [2, 5, 1] }, f: (v) => (v.a - v.b) / 2, u: "" },
    }),
    f("formal", 2, "Formaalne laeng", r`FC=V-N-\frac B2`, r`$V$ – valentselektronid, $N$ – vabade paaride elektronid, $B$ – sidemete elektronid`, "Parima Lewise struktuuri valik."),
    f("magnet", 3, "Magnetmoment paardumata elektronidest", r`\mu=\sqrt{n(n+2)}\ \mu_B`, r`$n$ – paardumata elektronide arv, $\mu_B$ – Bohri magneton`, "Kompleksühendite kõrge- ja madalaspinniline olek.", {
      c: { q: "Iooni paardumata elektronide arv on {n}. Leia magnetmoment (μB).", v: { n: [1, 7, 1] }, f: (v) => Math.sqrt(v.n * (v.n + 2)), u: "μB" },
    }),
    f("huckel", 3, "Hückeli reegel ja energiad", r`N_\pi=4n+2,\qquad E_k=\alpha+2\beta\cos\frac{2\pi k}N`, r`$N$ – aatomite arv tsüklis, $k=0,\pm1,\dots$; $\alpha,\beta$ – Hückeli integraalid ($\beta<0$)`, "Aromaatsus: benseenis on 6 π-elektroni."),
    f("kristall", 2, "Kristalli tihedus ja Braggi seadus", r`\rho=\frac{Z\,M}{N_A\,a^3},\qquad n\lambda=2d\sin\theta`, r`$Z$ – valemiühikuid elementaarrakus (tahkkeskendatud 4, ruumkeskendatud 2), $a$ – raku serv, $d$ – tasandite vahe`, "Röntgenstruktuuranalüüs, metallide aatomiraadius.", {
      d: [["Naabertasanditelt peegeldunud kiirte käiguvahe on kaks lõiku $d\\sin\\theta$.", r`2d\sin\theta=n\lambda`]],
      c: { q: "Metalli (M = {M} g/mol) tahkkeskendatud raku serv on 0,400 nm. Leia tihedus (g/cm³).", v: { M: [27, 200, 1] }, f: (v) => (4 * v.M) / (6.022e23 * 0.4e-7 ** 3), u: "g/cm³" },
    }),
    f("vore", 3, "Võreenergia (Borni–Landé)", r`U=-\frac{N_AMz_+z_-e^2}{4\pi\varepsilon_0r_0}\left(1-\frac1n\right)`, r`$M$ – Madelungi konstant (NaCl: 1,748), $z_\pm$ – laengute absoluutväärtused, $r_0$ – ioonide vahe, $n$ – Borni eksponent`, "Ioonsete ainete sulamistemperatuur ja lahustuvus; Borni–Haberi tsükkel."),
  ]),

  section("kem", "ana", "Analüüs ja spektroskoopia", [
    f("lb", 2, "Lamberti–Beeri seadus", r`A=\lg\frac{I_0}I=\varepsilon cl`, r`$A$ – neelduvus, $\varepsilon$ – molaarne neeldumistegur (dm³/(mol·cm)), $l$ – küveti pikkus (cm)`, "Lahuse kontsentratsiooni mõõtmine värvuse järgi.", {
      d: [["Õhuke kiht neelab valgust võrdeliselt intensiivsuse ja kontsentratsiooniga.", r`dI=-k\,c\,I\,dx`], ["Integreeri ja mine kümnendlogaritmile.", r`\lg\frac{I_0}I=\frac k{\ln10}cl=\varepsilon cl`]],
      c: { q: "Lahuse neelduvus on 0,{A} ja ε = 1000 dm³/(mol·cm), l = 1 cm. Leia kontsentratsioon (mmol/dm³).", v: { A: [1, 9, 1] }, f: (v) => v.A / 10, u: "mmol/dm³" },
    }),
    f("ir", 3, "Sideme võnkesagedus", r`\tilde\nu=\frac1{2\pi c}\sqrt{\frac k\mu},\qquad\mu=\frac{m_1m_2}{m_1+m_2}`, r`$\tilde\nu$ – lainearv, $k$ – sideme jõukonstant, $\mu$ – taandatud mass`, "Infrapunaspektrid: miks C–H neeldub kõrgemal kui C–C."),
    f("nmr", 3, "TMR keemiline nihe ja lõhenemine", r`\delta=\frac{\nu-\nu_{TMS}}{\nu_0}\cdot10^6,\qquad N_{\text{jooned}}=n+1`, r`$\delta$ – nihe (ppm), $\nu_0$ – seadme sagedus, $n$ – võrdväärsete naaberprootonite arv`, "Orgaanilise ühendi struktuuri määramine."),
    f("rf", 2, "Kromatograafia", r`R_f=\frac{\text{laigu tee}}{\text{lahusti tee}},\qquad R_s=\frac{2(t_2-t_1)}{w_1+w_2}`, r`$t$ – väljumisajad, $w$ – piikide laiused, $R_s$ – lahutusvõime`, "Ainete eraldamine ja tuvastamine.", {
      c: { q: "Aine laik liikus {a} cm ja lahusti front 10 cm. Leia Rf.", v: { a: [1, 9, 0.5] }, f: (v) => v.a / 10, u: "" },
    }),
    f("ee", 3, "Optiline pöörang ja enantiomeerne liig", r`[\alpha]=\frac\alpha{l\,c},\qquad ee=\frac{|R-S|}{R+S}\cdot100\%`, r`$l$ – toru pikkus (dm), $c$ – kontsentratsioon (g/cm³)`, "Kiraalsed ühendid, ravimite puhtus."),
    f("polym", 3, "Polümeeri keskmine molaarmass", r`M_n=\frac{\sum N_iM_i}{\sum N_i},\qquad M_w=\frac{\sum N_iM_i^2}{\sum N_iM_i},\qquad X_n=\frac1{1-p}`, r`$N_i$ – ahelate arv massiga $M_i$, $p$ – konversioon astmelisel polümerisatsioonil (Carothers)`, "Plastide omadused, polüdisperssus $M_w/M_n$.", {
      c: { q: "Astmelise polümerisatsiooni konversioon on {p}%. Leia keskmine polümerisatsiooniaste.", v: { p: [80, 99, 1] }, f: (v) => 1 / (1 - v.p / 100), u: "" },
    }),
  ]),
];
