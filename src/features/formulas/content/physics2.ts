// Füüsika: elekter, magnetism, optika, relatiivsus, kvant- ja tuumafüüsika, teoreetiline mehaanika, mõõtmine.
import { f, r, section } from "./build";

const rad = Math.PI / 180;

export const physics2 = [
  section("fys", "ele", "Elektrostaatika", [
    f("coulomb", 1, "Coulomb'i seadus", r`F=k\frac{|q_1q_2|}{\varepsilon r^2},\qquad k=\frac1{4\pi\varepsilon_0}\approx9\cdot10^9\ \frac{\text{N}\cdot\text{m}^2}{\text{C}^2}`, r`$q$ – laengud (C), $r$ – kaugus, $\varepsilon$ – aine dielektriline läbitavus`, "Laetud kehade vastastikmõju.", {
      c: { q: "Kaks laengut {a} μC ja {b} μC on vaakumis {r} cm kaugusel. Leia jõud (k = 9·10⁹).", v: { a: [1, 9, 1], b: [1, 9, 1], r: [10, 50, 5] }, f: (v) => (9e9 * v.a * v.b * 1e-12) / (v.r / 100) ** 2, u: "N" },
    }),
    f("vali", 1, "Elektrivälja tugevus", r`\vec E=\frac{\vec F}q,\qquad E_{\text{punkt}}=\frac{k|Q|}{r^2},\qquad E_{\text{plaat}}=\frac\sigma{2\varepsilon_0}`, r`$\sigma$ – laengu pindtihedus; kahe vastaslaenguga plaadi vahel $E=\sigma/\varepsilon_0$`, "Väljad liituvad vektoriaalselt (superpositsioon)."),
    f("gausss", 2, "Gaussi seadus", r`\oint\vec E\cdot d\vec S=\frac{Q_{\text{sees}}}{\varepsilon_0}`, r`$Q_{\text{sees}}$ – kinnise pinna sees olev kogulaeng`, "Sümmeetriliste laengute väljad: kera, juhe, tasand.", {
      d: [["Näide: lõpmatu juhe joontihedusega $\\lambda$. Võta silinder raadiusega $r$ ja pikkusega $l$.", r`E\cdot2\pi rl=\frac{\lambda l}{\varepsilon_0}`], ["Avalda väli.", r`E=\frac\lambda{2\pi\varepsilon_0r}`]],
    }),
    f("potents", 1, "Potentsiaal ja pinge", r`\varphi=\frac{kQ}r,\qquad U=\varphi_1-\varphi_2=\frac Aq,\qquad E=\frac Ud,\qquad\vec E=-\nabla\varphi`, r`$A$ – välja töö, $d$ – kaugus piki ühtlast välja`, "Laengu kiirendamine: qU = mv²/2.", {
      c: { q: "Plaatide vahe on {d} mm ja pinge {U} V. Leia elektrivälja tugevus (kV/m).", v: { d: [1, 20, 1], U: [100, 2000, 100] }, f: (v) => v.U / v.d, u: "kV/m" },
    }),
    f("mahtuvus", 1, "Kondensaator", r`C=\frac QU,\qquad C=\frac{\varepsilon\varepsilon_0S}d,\qquad W=\frac{CU^2}2=\frac{Q^2}{2C}`, r`$S$ – plaadi pindala, $d$ – vahe. Rööbiti $C=C_1+C_2$, järjestikku $\frac1C=\frac1{C_1}+\frac1{C_2}$`, "Välklamp, filtrid, energia salvestamine.", {
      d: [["Plaatide vahel on väli $E=\\frac Q{\\varepsilon\\varepsilon_0S}$ ja pinge $U=Ed$.", r`C=\frac QU=\frac{\varepsilon\varepsilon_0S}d`], ["Energia: liiguta laeng väikeste portsjonitena.", r`W=\int_0^Q\frac qC\,dq=\frac{Q^2}{2C}`]],
      c: { q: "Kondensaator mahtuvusega {C} μF on laetud pingeni {U} V. Leia energia millidžaulides.", v: { C: [10, 500, 10], U: [10, 300, 10] }, f: (v) => (v.C * 1e-6 * v.U ** 2 * 1000) / 2, u: "mJ" },
    }),
    f("energiat", 2, "Elektrivälja energiatihedus", r`w=\frac{\varepsilon\varepsilon_0E^2}2`, r`$w$ – energia ruumalaühikus`, "Välja energia, lainete intensiivsus."),
    f("dipool", 3, "Elektriline dipool", r`\vec p=q\vec l,\qquad\vec M=\vec p\times\vec E,\qquad W=-\vec p\cdot\vec E,\qquad\varphi=\frac{k\,\vec p\cdot\hat r}{r^2}`, r`$\vec p$ – dipoolmoment, $\hat r$ – ühikvektor vaatluspunkti suunas`, "Vee molekul, mikrolaineahi, antennid. Dipooli väli kahaneb kui 1/r³."),
    f("peegel", 3, "Peegellaengu meetod", r`F=\frac{kq^2}{(2d)^2}`, r`Laeng $q$ kaugusel $d$ maandatud juhtivast tasandist; juht asendatakse laenguga $-q$ peegelpunktis`, "Laeng metallpinna lähedal, olümpiaadi klassika."),
  ]),

  section("fys", "vool", "Alalisvool", [
    f("ohm", 1, "Ohmi seadus", r`I=\frac UR,\qquad I=\frac{\mathcal E}{R+r}`, r`$U$ – pinge, $R$ – takistus, $\mathcal E$ – elektromotoorjõud, $r$ – allika sisetakistus`, "Iga vooluringi arvutus.", {
      c: { q: "Patarei elektromotoorjõud on {E} V ja sisetakistus 0,5 Ω. Sellega ühendatakse takisti {R} Ω. Leia vool.", v: { E: [3, 24, 1.5], R: [2, 30, 1] }, f: (v) => v.E / (v.R + 0.5), u: "A" },
    }),
    f("takistus", 1, "Juhi takistus", r`R=\rho\frac lS,\qquad\rho=\rho_0(1+\alpha\Delta T)`, r`$\rho$ – eritakistus, $l$ – pikkus, $S$ – ristlõikepindala, $\alpha$ – temperatuuritegur`, "Juhtmete valik, termomeetrid.", {
      c: { q: "Leia vaskjuhtme takistus: pikkus {l} m, ristlõige {S} mm² (ρ = 0,0175 Ω·mm²/m).", v: { l: [10, 200, 10], S: [0.5, 4, 0.5] }, f: (v) => (0.0175 * v.l) / v.S, u: "Ω" },
    }),
    f("jada", 1, "Jada- ja rööpühendus", r`R_{\text{jada}}=R_1+R_2+\dots,\qquad\frac1{R_{\text{rööp}}}=\frac1{R_1}+\frac1{R_2}+\dots`, r`Jadaühenduses on vool sama, rööpühenduses pinge sama`, "Vooluringi lihtsustamine. Kahe rööptakisti jaoks R = R₁R₂/(R₁+R₂).", {
      d: [["Rööpühenduses voolud liituvad, pinge on ühine.", r`I=\frac U{R_1}+\frac U{R_2}`], ["Jaga pingega.", r`\frac1R=\frac1{R_1}+\frac1{R_2}`]],
      c: { q: "Takistid {a} Ω ja {b} Ω on ühendatud rööbiti. Leia kogutakistus.", v: { a: [2, 50, 2], b: [3, 60, 3] }, f: (v) => (v.a * v.b) / (v.a + v.b), u: "Ω" },
    }),
    f("voimsus", 1, "Voolu võimsus ja soojus", r`P=UI=I^2R=\frac{U^2}R,\qquad Q=I^2Rt`, r`$t$ – aeg. Suurim kasulik võimsus on siis, kui $R=r$`, "Kodumasinad, elektriarve, kadu ülekandeliinis.", {
      d: [["Suurim võimsus: $P=\\frac{\\mathcal E^2R}{(R+r)^2}$. Võta tuletis $R$ järgi.", r`\frac{dP}{dR}=\mathcal E^2\frac{r-R}{(R+r)^3}=0`], ["Seega on maksimum siis, kui $R=r$.", r`P_{max}=\frac{\mathcal E^2}{4r}`]],
      c: { q: "Küttekeha takistus on {R} Ω, pinge 230 V. Leia võimsus.", v: { R: [20, 200, 5] }, f: (v) => 230 ** 2 / v.R, u: "W" },
    }),
    f("kirch", 2, "Kirchhoffi seadused", r`\sum_{\text{sõlm}}I_k=0,\qquad\sum_{\text{kontuur}}\mathcal E_k=\sum I_kR_k`, r`Vali voolude suunad ja kontuuri läbimise suund; negatiivne vastus tähendab vastupidist suunda`, "Keerulised ahelad mitme allikaga. Esimene on laengu, teine energia jäävus."),
    f("rc", 2, "RC-ahel", r`q=C\mathcal E\left(1-e^{-t/RC}\right),\qquad q=q_0e^{-t/RC},\qquad\tau=RC`, r`Vasakul laadumine, keskel tühjenemine, $\tau$ – ajakonstant`, "Taimerid, filtrid, südamestimulaator.", {
      d: [["Tühjenemisel on pinged võrdsed.", r`\frac qC=-R\frac{dq}{dt}`], ["Eralda muutujad ja integreeri.", r`q=q_0e^{-t/RC}`]],
      c: { q: "Kondensaator {C} μF tühjeneb läbi {R} kΩ takisti. Mitu protsenti laengust on alles 1 s pärast?", v: { C: [100, 500, 50], R: [5, 20, 1] }, f: (v) => 100 * Math.exp(-1 / (v.C * 1e-6 * v.R * 1e3)), u: "%" },
    }),
    f("voolut", 2, "Voolutihedus", r`\vec j=nq\vec v,\qquad\vec j=\frac{\vec E}\rho`, r`$n$ – laengukandjate kontsentratsioon, $v$ – triivikiirus`, "Elektronide triivikiirus on vaid murdosa mm/s."),
    f("elektrol", 1, "Faraday elektrolüüsi seadus", r`m=\frac{M\,I\,t}{zF}`, r`$M$ – molaarmass, $z$ – ülekantud elektronide arv, $F=96485$ C/mol`, "Metallide katmine, elektrolüüs."),
  ]),

  section("fys", "mag", "Magnetism ja induktsioon", [
    f("lorentz", 1, "Lorentzi ja Ampère'i jõud", r`\vec F=q(\vec E+\vec v\times\vec B),\qquad F=BIl\sin\alpha`, r`$B$ – magnetiline induktsioon (T), $\alpha$ – nurk juhtme (või kiiruse) ja välja vahel`, "Elektrimootor, kineskoop, massispektromeeter.", {
      c: { q: "Juhe pikkusega {l} cm vooluga {I} A on risti magnetväljaga {B} T. Leia jõud.", v: { l: [10, 100, 10], I: [1, 20, 1], B: [0.1, 1, 0.1] }, f: (v) => (v.B * v.I * v.l) / 100, u: "N" },
    }),
    f("tsyklo", 2, "Laengu ringliikumine magnetväljas", r`R=\frac{mv}{qB},\qquad T=\frac{2\pi m}{qB}`, r`Kiirus on väljaga risti; periood ei sõltu kiirusest`, "Tsüklotron, massispektromeeter, virmalised.", {
      d: [["Magnetjõud on kesktõmbejõud.", r`qvB=\frac{mv^2}R`], ["Avalda raadius ja periood $T=2\\pi R/v$.", r`R=\frac{mv}{qB},\quad T=\frac{2\pi m}{qB}`]],
    }),
    f("bs", 3, "Biot'–Savart'i seadus", r`d\vec B=\frac{\mu_0}{4\pi}\frac{I\,d\vec l\times\hat r}{r^2}`, r`$\mu_0=4\pi\cdot10^{-7}$ T·m/A, $\hat r$ – ühikvektor vooluelemendist punkti`, "Suvalise kujuga juhtme magnetväli."),
    f("valjad", 1, "Juhtme, rõnga ja pooli magnetväli", r`B_{\text{sirge}}=\frac{\mu_0I}{2\pi r},\qquad B_{\text{rõngas}}=\frac{\mu_0I}{2R},\qquad B_{\text{pool}}=\mu_0\frac NlI`, r`$r$ – kaugus juhtmest, $R$ – rõnga raadius (väli keskpunktis), $N$ – keerdude arv, $l$ – pooli pikkus`, "Elektromagnetid, kahe juhtme vastastikmõju.", {
      c: { q: "Pikas poolis on {n} keerdu ühe meetri kohta ja vool {I} A. Leia väli millitesladega.", v: { n: [500, 5000, 100], I: [1, 10, 1] }, f: (v) => 4 * Math.PI * 1e-7 * v.n * v.I * 1000, u: "mT" },
    }),
    f("ampere", 2, "Ampère'i tsirkulatsiooniseadus", r`\oint\vec B\cdot d\vec l=\mu_0I_{\text{sees}}`, r`$I_{\text{sees}}$ – kontuuri läbiv vool`, "Sümmeetrilised väljad: sirge juhe, pool, toroid.", {
      d: [["Sirge juhtme ümber vali ringjoon raadiusega $r$.", r`B\cdot2\pi r=\mu_0I`], ["Avalda väli.", r`B=\frac{\mu_0I}{2\pi r}`]],
    }),
    f("faraday", 1, "Faraday induktsiooniseadus", r`\mathcal E=-\frac{d\Phi}{dt},\qquad\Phi=BS\cos\alpha,\qquad\mathcal E_{\text{juhe}}=Blv`, r`$\Phi$ – magnetvoog (Wb); $N$ keerdu annab $N$ korda suurema pinge. Miinus on Lenzi reegel`, "Generaatorid, transformaator, induktsioonpliit.", {
      d: [["Juhe liigub kiirusega $v$ mööda rööpaid, pindala kasvab.", r`d\Phi=B\,l\,v\,dt`], ["Jaga ajaga.", r`|\mathcal E|=Blv`]],
      c: { q: "Pooli {N} keerdu läbiv voog muutub {t} s jooksul {F} mWb võrra. Leia keskmine elektromotoorjõud.", v: { N: [50, 500, 50], t: [0.1, 1, 0.1], F: [1, 20, 1] }, f: (v) => (v.N * v.F * 1e-3) / v.t, u: "V" },
    }),
    f("indukt", 2, "Induktiivsus", r`\Phi=LI,\qquad\mathcal E=-L\frac{dI}{dt},\qquad W=\frac{LI^2}2,\qquad L_{\text{pool}}=\frac{\mu_0N^2S}l`, r`$L$ – induktiivsus (H)`, "Drosselid, süütepool, energia magnetväljas."),
    f("rl", 2, "RL-ahel", r`I=\frac{\mathcal E}R\left(1-e^{-Rt/L}\right),\qquad\tau=\frac LR`, r`$\tau$ – ajakonstant`, "Relee sisselülitumine, voolu kasv poolis."),
    f("magm", 2, "Magnetmoment", r`\vec p_m=IS\,\hat n,\qquad\vec M=\vec p_m\times\vec B,\qquad W=-\vec p_m\cdot\vec B`, r`$S$ – kontuuri pindala, $\hat n$ – normaal`, "Kompass, elektrimootor, aatomite magnetism."),
    f("magen", 2, "Magnetvälja energiatihedus", r`w=\frac{B^2}{2\mu_0}`, r`$w$ – energia ruumalaühikus; see on ka magnetrõhk`, "Elektromagneti tõstejõud F = B²S/2μ₀."),
  ]),

  section("fys", "vah", "Vahelduvvool ja elektromagnetlained", [
    f("efekt", 1, "Efektiivväärtused", r`I_{ef}=\frac{I_m}{\sqrt2},\qquad U_{ef}=\frac{U_m}{\sqrt2},\qquad P=U_{ef}I_{ef}\cos\varphi`, r`$I_m,U_m$ – maksimumväärtused, $\varphi$ – faasinihe, $\cos\varphi$ – võimsustegur`, "Pistikupesa 230 V on efektiivväärtus.", {
      d: [["Keskmine võimsus takistil.", r`\overline{I_m^2R\sin^2\omega t}=\frac{I_m^2R}2`], ["Võrdsusta alalisvoolu võimsusega $I_{ef}^2R$.", r`I_{ef}=\frac{I_m}{\sqrt2}`]],
      c: { q: "Vahelduvpinge maksimumväärtus on {U} V. Leia efektiivväärtus.", v: { U: [10, 400, 10] }, f: (v) => v.U / Math.SQRT2, u: "V" },
    }),
    f("reakt", 2, "Reaktiivtakistused ja impedants", r`X_L=\omega L,\qquad X_C=\frac1{\omega C},\qquad Z=\sqrt{R^2+(X_L-X_C)^2}`, r`$\tan\varphi=\frac{X_L-X_C}R$. Komplekskujul $Z=R+i\omega L+\frac1{i\omega C}$`, "Filtrid, kõlarid, raadiovastuvõtja.", {
      d: [["Kirjuta vool $I=I_me^{i\\omega t}$. Tuletis korrutab $i\\omega$-ga, integraal jagab.", r`U=\left(R+i\omega L+\frac1{i\omega C}\right)I`], ["Impedants on kompleksarvu moodul.", r`Z=\sqrt{R^2+\left(\omega L-\frac1{\omega C}\right)^2}`]],
      c: { q: "Jadaahelas R = {R} Ω, X_L = {L} Ω, X_C = {C} Ω. Leia impedants.", v: { R: [10, 60, 5], L: [20, 90, 5], C: [5, 60, 5] }, f: (v) => Math.hypot(v.R, v.L - v.C), u: "Ω" },
    }),
    f("lc", 1, "Võnkering (Thomsoni valem)", r`T=2\pi\sqrt{LC},\qquad\omega_0=\frac1{\sqrt{LC}}`, r`$L$ – induktiivsus, $C$ – mahtuvus`, "Raadio häälestamine, resonants.", {
      d: [["Kontuuri pingete summa on null.", r`L\ddot q+\frac qC=0`], ["See on harmooniline võnkumine.", r`\omega_0^2=\frac1{LC}`]],
      c: { q: "Võnkeringis on L = {L} mH ja C = {C} nF. Leia sagedus kilohertsides.", v: { L: [1, 20, 1], C: [1, 50, 1] }, f: (v) => 1 / (2 * Math.PI * Math.sqrt(v.L * 1e-3 * v.C * 1e-9)) / 1000, u: "kHz" },
    }),
    f("trafo", 1, "Transformaator", r`\frac{U_1}{U_2}=\frac{N_1}{N_2},\qquad U_1I_1\approx U_2I_2`, r`$N_1,N_2$ – keerdude arvud`, "Laadijad, elektri ülekanne kõrgepingel.", {
      c: { q: "Transformaatori primaarmähises on {a} ja sekundaarmähises {b} keerdu, sisendpinge on 230 V. Leia väljundpinge.", v: { a: [500, 2000, 100], b: [20, 400, 20] }, f: (v) => (230 * v.b) / v.a, u: "V" },
    }),
    f("maxwell", 3, "Maxwelli võrrandid", r`\begin{aligned}\nabla\cdot\vec E&=\frac\rho{\varepsilon_0}&\nabla\cdot\vec B&=0\\ \nabla\times\vec E&=-\frac{\partial\vec B}{\partial t}&\nabla\times\vec B&=\mu_0\vec j+\mu_0\varepsilon_0\frac{\partial\vec E}{\partial t}\end{aligned}`, r`$\rho$ – laengutihedus, $\vec j$ – voolutihedus`, "Kogu klassikaline elektromagnetism nelja võrrandiga."),
    f("emlaine", 3, "Elektromagnetlaine", r`c=\frac1{\sqrt{\varepsilon_0\mu_0}},\qquad E=cB,\qquad\nabla^2\vec E=\frac1{c^2}\frac{\partial^2\vec E}{\partial t^2}`, r`$c\approx3\cdot10^8$ m/s; $\vec E\perp\vec B\perp\vec k$`, "Valgus, raadio, röntgen on kõik samad lained.", {
      d: [["Võta vaakumis rootor Faraday seadusest.", r`\nabla\times(\nabla\times\vec E)=-\frac{\partial}{\partial t}(\nabla\times\vec B)`], ["Kasuta samasust ja $\\nabla\\cdot\\vec E=0$.", r`-\nabla^2\vec E=-\mu_0\varepsilon_0\frac{\partial^2\vec E}{\partial t^2}`], ["See on lainevõrrand kiirusega $c=1/\\sqrt{\\varepsilon_0\\mu_0}$."]],
    }),
    f("poynting", 3, "Poyntingi vektor ja valguse rõhk", r`\vec S=\frac1{\mu_0}\vec E\times\vec B,\qquad I=\frac12\varepsilon_0cE_0^2,\qquad p=\frac Ic(1+R)`, r`$I$ – intensiivsus, $E_0$ – amplituud, $R$ – peegeldustegur`, "Päikesepuri, antenni võimsus."),
  ]),

  section("fys", "opt", "Optika", [
    f("snell", 1, "Murdumisseadus", r`n_1\sin\alpha=n_2\sin\beta,\qquad n=\frac cv,\qquad\sin\alpha_{\text{piir}}=\frac{n_2}{n_1}`, r`$n$ – murdumisnäitaja, nurgad pinnanormaalist. Täielik peegeldus on võimalik, kui $n_1>n_2$`, "Läätsed, prismad, valguskaabel.", {
      d: [["Fermat' printsiip: valgus valib vähima ajaga tee.", r`t(x)=\frac{n_1}c\sqrt{a^2+x^2}+\frac{n_2}c\sqrt{b^2+(d-x)^2}`], ["Võta tuletis ja võrdsusta nulliga.", r`n_1\sin\alpha-n_2\sin\beta=0`]],
      c: { q: "Valgus langeb õhust vette (n = 1,33) nurga {a}° all. Leia murdumisnurk kraadides.", v: { a: [10, 80, 5] }, f: (v) => Math.asin(Math.sin(v.a * rad) / 1.33) / rad, u: "°" },
    }),
    f("laats", 1, "Õhukese läätse valem", r`\frac1f=\frac1a+\frac1k,\qquad D=\frac1f,\qquad s=\frac ka`, r`$a$ – eseme, $k$ – kujutise kaugus, $f$ – fookuskaugus, $D$ – optiline tugevus (dptr), $s$ – suurendus. Näiva kujutise või fookuse märk on negatiivne`, "Prillid, fotoaparaat, luup. Peeglil sama valem, f = R/2.", {
      d: [["Kiir läbi keskpunkti annab sarnased kolmnurgad.", r`\frac{h'}h=\frac ka`], ["Fookust läbiv kiir annab teise paari.", r`\frac{h'}h=\frac{k-f}f`], ["Võrdsusta ja jaga $k$-ga.", r`\frac1a=\frac1f-\frac1k`]],
      c: { q: "Kumerläätse fookuskaugus on {f} cm, ese on {a} cm kaugusel. Leia kujutise kaugus.", v: { f: [5, 20, 1], a: [25, 80, 5] }, f: (v) => (v.f * v.a) / (v.a - v.f), u: "cm" },
    }),
    f("slaats", 2, "Läätse valmistaja valem", r`\frac1f=(n-1)\left(\frac1{R_1}+\frac1{R_2}\right)`, r`$n$ – läätse suhteline murdumisnäitaja, $R_1,R_2$ – kumerate pindade raadiused (nõgusal negatiivne)`, "Läätse kuju ja materjali valik. Kõrvuti läätsedel D = D₁ + D₂."),
    f("young", 1, "Kahe pilu interferents", r`d\sin\theta=m\lambda\;\text{(max)},\qquad\Delta x=\frac{\lambda L}d`, r`$d$ – pilude vahe, $L$ – kaugus ekraanini, $\Delta x$ – ribade vahe. Miinimum: $d\sin\theta=(m+\frac12)\lambda$`, "Valguse lainepikkuse mõõtmine.", {
      d: [["Kahe kiire käiguvahe on $d\\sin\\theta$; maksimumis täisarv lainepikkusi.", r`d\sin\theta=m\lambda`], ["Väikese nurga korral $\\sin\\theta\\approx x/L$.", r`x_m=\frac{m\lambda L}d`]],
      c: { q: "Pilude vahe on {d} mm, ekraan {L} m kaugusel, λ = {l} nm. Leia ribade vahe millimeetrites.", v: { d: [0.1, 0.5, 0.05], L: [1, 4, 0.5], l: [400, 700, 50] }, f: (v) => (v.l * 1e-9 * v.L * 1000) / (v.d * 1e-3), u: "mm" },
    }),
    f("vore", 1, "Difraktsioonivõre", r`d\sin\theta=m\lambda,\qquad R=\frac\lambda{\Delta\lambda}=mN`, r`$d$ – võrekonstant, $m$ – järk, $N$ – valgustatud pilude arv, $R$ – lahutusvõime`, "Spektromeetrid, CD-plaadi värvid."),
    f("ypilu", 2, "Ühe pilu difraktsioon", r`a\sin\theta=m\lambda\;\text{(min)},\qquad I=I_0\left(\frac{\sin\beta}\beta\right)^2,\quad\beta=\frac{\pi a\sin\theta}\lambda`, r`$a$ – pilu laius, $m=\pm1,\pm2,\dots$`, "Miks kitsas pilu annab laia kujutise."),
    f("rayleigh", 2, "Lahutusvõime (Rayleigh' tingimus)", r`\theta_{min}=1{,}22\,\frac\lambda D`, r`$D$ – ava läbimõõt, $\theta$ radiaanides`, "Teleskoobid, mikroskoobid, silma teravus.", {
      c: { q: "Teleskoobi läbimõõt on {D} cm, λ = 550 nm. Leia vähim lahutatav nurk mikroradiaanides.", v: { D: [5, 200, 5] }, f: (v) => (1.22 * 550e-9 * 1e6) / (v.D / 100), u: "μrad" },
    }),
    f("kile", 2, "Interferents õhukeses kiles", r`2nd\cos\beta+\frac\lambda2=m\lambda`, r`$n$ – kile murdumisnäitaja, $d$ – paksus, $\beta$ – nurk kile sees. Pool lainepikkust lisandub, kui ainult ühel pinnal peegeldub valgus tihedamalt keskkonnalt`, "Seebimulli värvid, prillide peegeldusvastane kate. Võrrand on peegeldunud valguse maksimumi jaoks."),
    f("malus", 2, "Polarisatsioon: Maluse ja Brewsteri seadus", r`I=I_0\cos^2\varphi,\qquad\tan\alpha_B=\frac{n_2}{n_1}`, r`$\varphi$ – polarisaatorite nurk, $\alpha_B$ – nurk, mille juures peegeldunud valgus on täielikult polariseeritud`, "Päikeseprillid, LCD-ekraanid.", {
      c: { q: "Polariseeritud valgus läbib polarisaatori, mille telg on {a}° nurga all. Mitu protsenti intensiivsusest läbib?", v: { a: [10, 80, 5] }, f: (v) => 100 * Math.cos(v.a * rad) ** 2, u: "%" },
    }),
  ]),

  section("fys", "rel", "Erirelatiivsusteooria", [
    f("gamma", 1, "Aja aeglustumine ja pikkuse lühenemine", r`\Delta t=\gamma\Delta t_0,\qquad l=\frac{l_0}\gamma,\qquad\gamma=\frac1{\sqrt{1-v^2/c^2}}`, r`$\Delta t_0$ – omaaeg, $l_0$ – omapikkus, $\gamma$ – Lorentzi tegur`, "Müüonid, GPS, kiirendid.", {
      d: [["Valguskell: valgus liigub peeglite vahel. Seisvas süsteemis on tee kaldu.", r`(c\Delta t)^2=(c\Delta t_0)^2+(v\Delta t)^2`], ["Avalda $\\Delta t$.", r`\Delta t=\frac{\Delta t_0}{\sqrt{1-v^2/c^2}}`]],
      c: { q: "Kosmoselaev liigub kiirusega 0,{b}c. Laevas möödub {t} aastat. Mitu aastat möödub Maal?", v: { b: [5, 9, 1], t: [1, 10, 1] }, f: (v) => v.t / Math.sqrt(1 - (v.b / 10) ** 2), u: "a" },
    }),
    f("lorentzt", 2, "Lorentzi teisendused", r`x'=\gamma(x-vt),\qquad t'=\gamma\left(t-\frac{vx}{c^2}\right)`, r`Süsteem $S'$ liigub kiirusega $v$ piki $x$-telge`, "Samaaegsuse suhtelisus, sündmuste koordinaadid. Jääv on s² = c²t² − x²."),
    f("kiirl", 2, "Kiiruste liitmine suurel kiirusel", r`u=\frac{u'+v}{1+\frac{u'v}{c^2}}`, r`$u'$ – kiirus liikuvas süsteemis`, "Tulemus ei ületa kunagi valguse kiirust.", {
      d: [["Jaga Lorentzi pöördteisendused.", r`u=\frac{dx}{dt}=\frac{\gamma(dx'+v\,dt')}{\gamma(dt'+v\,dx'/c^2)}`], ["Jaga lugeja ja nimetaja $dt'$-ga."]],
      c: { q: "Rakett kiirusega 0,{a}c tulistab ettepoole osakese kiirusega 0,{b}c enda suhtes. Leia osakese kiirus Maa suhtes (c ühikutes).", v: { a: [3, 9, 1], b: [3, 9, 1] }, f: (v) => (v.a / 10 + v.b / 10) / (1 + (v.a * v.b) / 100), u: "c" },
    }),
    f("energia", 1, "Energia ja impulss", r`E=\gamma mc^2,\qquad p=\gamma mv,\qquad E^2=(pc)^2+(mc^2)^2`, r`$mc^2$ – seisuenergia; kineetiline energia $E_k=(\gamma-1)mc^2$; footonil $E=pc$`, "Osakeste põrked, tuumaenergia.", {
      d: [["Asenda $E=\\gamma mc^2$ ja $pc=\\gamma mvc$.", r`E^2-(pc)^2=\gamma^2m^2c^4\left(1-\frac{v^2}{c^2}\right)`], ["Sulgudes on $1/\\gamma^2$.", r`E^2-(pc)^2=(mc^2)^2`]],
      c: { q: "Elektroni seisuenergia on 511 keV. Leia koguenergia (keV), kui kiirus on 0,{b}c.", v: { b: [5, 9, 1] }, f: (v) => 511 / Math.sqrt(1 - (v.b / 10) ** 2), u: "keV" },
    }),
    f("dopplerr", 2, "Relativistlik Doppleri efekt", r`f=f_0\sqrt{\frac{1+\beta}{1-\beta}},\qquad\beta=\frac vc`, r`Lähenemisel; eemaldumisel vaheta märgid. Punanihe $z=\frac{\Delta\lambda}{\lambda_0}$`, "Galaktikate kiirused, eksoplaneedid. Väikesel kiirusel z ≈ v/c."),
  ]),

  section("fys", "kva", "Kvant- ja aatomifüüsika", [
    f("footon", 1, "Footon", r`E=hf=\frac{hc}\lambda,\qquad p=\frac h\lambda`, r`$h=6{,}626\cdot10^{-34}$ J·s; $hc\approx1240$ eV·nm`, "Valguse energia, päikesepaneelid, LED.", {
      c: { q: "Leia footoni energia elektronvoltides, kui lainepikkus on {l} nm (hc = 1240 eV·nm).", v: { l: [200, 1000, 20] }, f: (v) => 1240 / v.l, u: "eV" },
    }),
    f("foto", 1, "Fotoefekt", r`hf=A+\frac{mv_{max}^2}2,\qquad eU_p=\frac{mv_{max}^2}2`, r`$A$ – väljumistöö, $U_p$ – pidurduspinge`, "Miks punane valgus ei löö elektrone välja, kui tahes ere see on.", {
      c: { q: "Metalli väljumistöö on {A} eV, valguse lainepikkus {l} nm. Leia elektroni suurim kineetiline energia (hc = 1240 eV·nm).", v: { A: [1.5, 2.5, 0.1], l: [200, 450, 10] }, f: (v) => 1240 / v.l - v.A, u: "eV" },
    }),
    f("compton", 2, "Comptoni efekt", r`\Delta\lambda=\frac h{m_ec}(1-\cos\theta)`, r`$\theta$ – hajumisnurk, $\frac h{m_ec}=2{,}43$ pm`, "Tõestus, et footonil on impulss.", {
      d: [["Impulsi jäävus: $\\vec p_e=\\vec p-\\vec p\\,'$.", r`p_e^2=p^2+p'^2-2pp'\cos\theta`], ["Energia jäävus.", r`(pc-p'c+m_ec^2)^2=(p_ec)^2+(m_ec^2)^2`], ["Kõrvalda $p_e$ ja asenda $p=h/\\lambda$.", r`\lambda'-\lambda=\frac h{m_ec}(1-\cos\theta)`]],
    }),
    f("broglie", 1, "De Broglie' lainepikkus", r`\lambda=\frac hp=\frac h{mv}`, r`$p$ – osakese impulss. Pingega $U$ kiirendatud elektronil $\lambda\approx\frac{1{,}23\ \text{nm}}{\sqrt{U/\text{V}}}$`, "Elektronmikroskoop, elektronide difraktsioon.", {
      c: { q: "Elektroni kiirendati pingega {U} V. Leia lainepikkus pikomeetrites (λ = 1226 pm / √U).", v: { U: [50, 5000, 50] }, f: (v) => 1226 / Math.sqrt(v.U), u: "pm" },
    }),
    f("bohr", 1, "Vesiniku energiatasemed", r`E_n=-\frac{13{,}6\ \text{eV}}{n^2},\qquad\frac1\lambda=RZ^2\left(\frac1{n_1^2}-\frac1{n_2^2}\right)`, r`$n$ – peakvantarv, $R=1{,}097\cdot10^7$ m⁻¹ – Rydbergi konstant`, "Spektrijooned, tähtede koostis. n₁ = 2 on nähtav Balmeri seeria.", {
      d: [["Bohri kvantimistingimus ja kesktõmbejõud.", r`mvr=n\hbar,\qquad\frac{mv^2}r=\frac{ke^2}{r^2}`], ["Avalda raadius.", r`r_n=\frac{n^2\hbar^2}{mke^2}=0{,}053\ \text{nm}\cdot n^2`], ["Koguenergia on pool potentsiaalsest.", r`E_n=-\frac{ke^2}{2r_n}=-\frac{13{,}6\ \text{eV}}{n^2}`]],
      c: { q: "Vesiniku elektron läheb tasemelt {n} tasemele 2. Leia kiiratud footoni energia (eV).", v: { n: [3, 9, 1] }, f: (v) => 13.6 * (0.25 - 1 / v.n ** 2), u: "eV" },
    }),
    f("heis", 2, "Heisenbergi määramatuse seos", r`\Delta x\,\Delta p\ge\frac\hbar2,\qquad\Delta E\,\Delta t\ge\frac\hbar2`, r`$\hbar=\frac h{2\pi}$`, "Miks elektron ei kuku tuuma, spektrijoone laius."),
    f("schr", 3, "Schrödingeri võrrand", r`i\hbar\frac{\partial\Psi}{\partial t}=-\frac{\hbar^2}{2m}\nabla^2\Psi+U\Psi,\qquad\hat H\psi=E\psi`, r`$\Psi$ – lainefunktsioon, $|\Psi|^2$ – tõenäosustihedus`, "Kvantmehaanika põhivõrrand: aatomid, molekulid, pooljuhid."),
    f("kast", 3, "Osake potentsiaaliaugus", r`E_n=\frac{n^2\pi^2\hbar^2}{2mL^2},\qquad\psi_n=\sqrt{\frac2L}\sin\frac{n\pi x}L`, r`$L$ – augu laius, lõpmata kõrged seinad`, "Kvantpunktid, värvainete spektrid.", {
      d: [["Augu sees $U=0$.", r`\psi''=-k^2\psi,\qquad k=\frac{\sqrt{2mE}}\hbar`], ["Servades $\\psi=0$, seega mahub täisarv poollaineid.", r`kL=n\pi`], ["Avalda energia.", r`E_n=\frac{\hbar^2k^2}{2m}=\frac{n^2\pi^2\hbar^2}{2mL^2}`]],
      c: { q: "Elektron on {L} nm laiuses potentsiaaliaugus. Leia põhitaseme energia (eV), kui E₁ = 0,376 eV·nm² / L².", v: { L: [0.2, 2, 0.1] }, f: (v) => 0.376 / v.L ** 2, u: "eV" },
    }),
    f("ostsill", 3, "Kvantostsillaator", r`E_n=\hbar\omega\left(n+\frac12\right)`, r`$n=0,1,2,\dots$; nullpunkti energia on $\frac{\hbar\omega}2$`, "Molekulide võnkumised, infrapunaspekter."),
    f("tunnel", 3, "Tunneliefekt", r`T\approx e^{-2\kappa a},\qquad\kappa=\frac{\sqrt{2m(U_0-E)}}\hbar`, r`$a$ – barjääri laius, $U_0>E$ – barjääri kõrgus`, "Tunnelmikroskoop, alfalagunemine, tuumasüntees Päikeses."),
    f("kommut", 3, "Operaatorid ja kommutaator", r`\hat p=-i\hbar\frac\partial{\partial x},\qquad[\hat x,\hat p]=i\hbar,\qquad\langle A\rangle=\int\Psi^*\hat A\Psi\,dx`, r`$\langle A\rangle$ – suuruse $A$ keskväärtus`, "Mõõdetavate suuruste arvutamine; kommuteerumatud suurused pole korraga täpsed.", {
      d: [["Rakenda kommutaatorit funktsioonile.", r`-i\hbar\left(x\psi'-(x\psi)'\right)`], ["Ava tuletis.", r`-i\hbar(x\psi'-\psi-x\psi')=i\hbar\psi`]],
    }),
    f("impm", 3, "Impulsimomendi kvantimine", r`L^2=\hbar^2l(l+1),\qquad L_z=m\hbar,\quad m=-l,\dots,l`, r`$l$ – orbitaalkvantarv; elektroni spinn $s=\frac12$, $S_z=\pm\frac\hbar2$`, "Aatomiorbitaalid, Zeemani efekt, perioodilisustabel."),
    f("planck", 3, "Plancki kiirgusseadus", r`B_f=\frac{2hf^3}{c^2}\,\frac1{e^{hf/kT}-1}`, r`$B_f$ – musta keha spektraalne heledus`, "Tähtede ja reliktkiirguse spekter. Integreerides saad Stefani–Boltzmanni seaduse."),
  ]),

  section("fys", "tuum", "Tuumafüüsika ja astronoomia", [
    f("lagun", 1, "Radioaktiivne lagunemine", r`N=N_0e^{-\lambda t}=N_0\,2^{-t/T_{1/2}},\qquad T_{1/2}=\frac{\ln2}\lambda,\qquad A=\lambda N`, r`$\lambda$ – lagunemiskonstant, $T_{1/2}$ – poolestusaeg, $A$ – aktiivsus (Bq)`, "Radiosüsiniku meetod, meditsiin, tuumajäätmed.", {
      d: [["Lagunemiste arv on võrdeline tuumade arvuga.", r`dN=-\lambda N\,dt`], ["Integreeri.", r`N=N_0e^{-\lambda t}`], ["Poolestusajal $N=N_0/2$.", r`T_{1/2}=\frac{\ln2}\lambda`]],
      c: { q: "Isotoobi poolestusaeg on {T} päeva. Mitu protsenti on alles {t} päeva pärast?", v: { T: [5, 30, 1], t: [5, 40, 5] }, f: (v) => 100 * 2 ** (-v.t / v.T), u: "%" },
    }),
    f("seose", 1, "Massidefekt ja seoseenergia", r`E_s=\left(Zm_p+Nm_n-m_{\text{tuum}}\right)c^2,\qquad1\ \text{u}\cdot c^2=931{,}5\ \text{MeV}`, r`$Z$ – prootonite, $N$ – neutronite arv`, "Tuumareaktsioonide energia, miks rauatuum on kõige püsivam.", {
      c: { q: "Reaktsioonis kaob massi 0,00{a} u. Leia vabanev energia (MeV).", v: { a: [1, 9, 1] }, f: (v) => (v.a / 1000) * 931.5, u: "MeV" },
    }),
    f("neeld", 2, "Kiirguse neeldumine", r`I=I_0e^{-\mu d},\qquad d_{1/2}=\frac{\ln2}\mu`, r`$\mu$ – nõrgenemistegur, $d$ – kihi paksus`, "Kiirguskaitse, röntgenipilt."),
    f("raadius", 2, "Tuuma raadius", r`R=R_0A^{1/3},\qquad R_0\approx1{,}2\ \text{fm}`, r`$A$ – massiarv`, "Tuuma tihedus on kõigil tuumadel peaaegu sama."),
    f("tahesuurus", 2, "Tähesuurused ja kaugus", r`m_1-m_2=-2{,}5\lg\frac{I_1}{I_2},\qquad m-M=5\lg\frac d{10\ \text{pc}}`, r`$m$ – näiv, $M$ – absoluutne tähesuurus, $d$ – kaugus parsekites`, "Tähtede heledus. Viis tähesuurust = 100-kordne heleduse erinevus.", {
      c: { q: "Tähe näiv tähesuurus on {m} ja absoluutne {M}. Leia kaugus parsekites.", v: { m: [5, 12, 1], M: [-2, 4, 1] }, f: (v) => 10 * 10 ** ((v.m - v.M) / 5), u: "pc" },
    }),
    f("hubble", 2, "Hubble'i seadus", r`v=H_0d,\qquad H_0\approx70\ \frac{\text{km/s}}{\text{Mpc}}`, r`$d$ – galaktika kaugus, $v$ – eemaldumiskiirus`, "Universumi paisumine, vanuse hinnang 1/H₀.", {
      c: { q: "Galaktika kaugus on {d} Mpc. Leia eemaldumiskiirus (H₀ = 70 km/s/Mpc).", v: { d: [10, 500, 10] }, f: (v) => 70 * v.d, u: "km/s" },
    }),
    f("schwarz", 2, "Schwarzschildi raadius", r`r_s=\frac{2GM}{c^2}`, r`$M$ – keha mass; Päikesel umbes 3 km`, "Mustad augud, gravitatsiooniline ajanihe $\\sqrt{1-r_s/r}$."),
  ]),

  section("fys", "teo", "Teoreetiline mehaanika", [
    f("lagrange", 3, "Euleri–Lagrange'i võrrand", r`\frac{d}{dt}\frac{\partial L}{\partial\dot q}-\frac{\partial L}{\partial q}=0,\qquad L=T-U`, r`$q$ – üldistatud koordinaat, $T$ – kineetiline, $U$ – potentsiaalne energia`, "Keerulised süsteemid (topeltpendel) ilma sidemejõudeta.", {
      d: [["Mõju $S=\\int L\\,dt$ on tegelikul teel statsionaarne.", r`\delta S=\int\left(\frac{\partial L}{\partial q}\delta q+\frac{\partial L}{\partial\dot q}\delta\dot q\right)dt=0`], ["Integreeri teine liige ositi, otspunktides $\\delta q=0$.", r`\int\left(\frac{\partial L}{\partial q}-\frac d{dt}\frac{\partial L}{\partial\dot q}\right)\delta q\,dt=0`], ["See peab kehtima iga $\\delta q$ korral, seega on sulgavaldis null."]],
    }),
    f("hamilton", 3, "Hamiltoni võrrandid", r`H=\sum p_i\dot q_i-L,\qquad\dot q_i=\frac{\partial H}{\partial p_i},\qquad\dot p_i=-\frac{\partial H}{\partial q_i}`, r`$p_i=\frac{\partial L}{\partial\dot q_i}$ – üldistatud impulss`, "Faasiruum, statistiline füüsika, üleminek kvantmehaanikale."),
    f("noether", 3, "Noetheri teoreem", r`\frac{\partial L}{\partial q}=0\;\Rightarrow\;p=\frac{\partial L}{\partial\dot q}=\text{const}`, r`Lihtsaim juht: koordinaat, mis Lagrange'i funktsioonis ei esine`, "Miks on jäävusseadused: aja, ruumi ja pöörete sümmeetria annavad energia, impulsi ja impulsimomendi jäävuse."),
  ]),

  section("fys", "moot", "Mõõtmine ja määramatus", [
    f("levik", 2, "Määramatuse levik", r`\Delta y=\sqrt{\sum_i\left(\frac{\partial y}{\partial x_i}\Delta x_i\right)^2}`, r`$\Delta x_i$ – mõõdetud suuruste (sõltumatud) määramatused`, "Laboritööd, katseülesanded olümpiaadil.", {
      d: [["Väike muutus avaldub täisdiferentsiaaliga.", r`dy=\sum\frac{\partial y}{\partial x_i}dx_i`], ["Sõltumatute vigade ristliikmed on keskmiselt nullid, liituvad ruudud."]],
    }),
    f("suhtl", 1, "Suhteline määramatus astmete korral", r`y=\frac{a^mb^n}{c^k}\;\Rightarrow\;\frac{\Delta y}y=\sqrt{\left(m\frac{\Delta a}a\right)^2+\left(n\frac{\Delta b}b\right)^2+\left(k\frac{\Delta c}c\right)^2}`, r`Lihtsam ülemine hinnang on liikmete summa ilma juureta`, "Kiire hinnang korrutistele ja jagatistele.", {
      c: { q: "g = 4π²l/T². Pikkuse suhteline viga on {a}%, perioodi oma {b}%. Leia g suhteline viga protsentides (ruutkeskmiselt).", v: { a: [1, 5, 0.5], b: [0.5, 4, 0.5] }, f: (v) => Math.hypot(v.a, 2 * v.b), u: "%" },
    }),
  ]),
];
