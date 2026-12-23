// Füüsika: mehaanika, võnkumised, vedelikud, soojus ja statistiline füüsika.
import { f, r, section } from "./build";

const rad = Math.PI / 180;
const G = 9.81;

export const physics1 = [
  section("fys", "kin", "Kinemaatika", [
    f("kiirus", 1, "Kiirus ja kiirendus", r`v=\frac{dx}{dt},\qquad a=\frac{dv}{dt}=\frac{d^2x}{dt^2}`, r`$x$ – koordinaat (m), $v$ – kiirus (m/s), $a$ – kiirendus (m/s²)`, "Liikumise kirjeldus. Graafikul: kiirus on x(t) tõus, teepikkus on v(t) alune pindala."),
    f("uhtlane", 1, "Ühtlaselt muutuv liikumine", r`v=v_0+at,\qquad x=x_0+v_0t+\frac{at^2}2`, r`$v_0$ – algkiirus, $a$ – kiirendus (konstantne), $t$ – aeg`, "Pidurdamine, kiirendamine, vabalangemine (a = g).", {
      d: [["Kiirendus on konstantne, integreeri aja järgi.", r`v=\int a\,dt=v_0+at`], ["Integreeri kiirust veel kord.", r`x=x_0+\int_0^t(v_0+at)\,dt=x_0+v_0t+\frac{at^2}2`]],
      c: { q: "Auto alustab paigalt kiirendusega {a} m/s². Kui kaugele jõuab ta {t} s jooksul?", v: { a: [1, 5, 0.5], t: [3, 12, 1] }, f: (v) => (v.a * v.t ** 2) / 2, u: "m" },
    }),
    f("ajata", 1, "Kiirus ilma ajata", r`v^2-v_0^2=2as`, r`$s$ – nihe, $a$ – kiirendus`, "Pidurdusteekond, kiirus maapinnale jõudes: v = √(2gh).", {
      d: [["Avalda aeg: $t=\\frac{v-v_0}a$. Asenda nihke valemisse.", r`s=\frac{v+v_0}2\cdot\frac{v-v_0}a`], ["Korruta $2a$-ga ja kasuta ruutude vahet.", r`2as=v^2-v_0^2`]],
      c: { q: "Auto kiirus on {v} m/s ja see pidurdab kiirendusega {a} m/s². Leia pidurdusteekond.", v: { v: [10, 35, 1], a: [3, 8, 0.5] }, f: (v) => v.v ** 2 / (2 * v.a), u: "m" },
    }),
    f("vise", 1, "Kaldu horisondiga visatud keha", r`L=\frac{v_0^2\sin2\alpha}g,\qquad H=\frac{v_0^2\sin^2\alpha}{2g},\qquad T=\frac{2v_0\sin\alpha}g`, r`$L$ – lennukaugus, $H$ – suurim kõrgus, $T$ – lennuaeg, $\alpha$ – viskenurk. Maandub samale kõrgusele, õhutakistuseta`, "Palli- ja kuulivise. Kaugeim lend on 45° juures.", {
      d: [["Vaata liikumist telgede kaupa.", r`x=v_0\cos\alpha\,t,\qquad y=v_0\sin\alpha\,t-\frac{gt^2}2`], ["Maandumisel $y=0$.", r`T=\frac{2v_0\sin\alpha}g`], ["Pane aeg $x$ avaldisse ja kasuta $2\\sin\\alpha\\cos\\alpha=\\sin2\\alpha$.", r`L=\frac{v_0^2\sin2\alpha}g`]],
      c: { q: "Pall visatakse kiirusega {v} m/s nurga {a}° all. Leia lennukaugus (g = 9,81 m/s²).", v: { v: [8, 30, 1], a: [20, 70, 5] }, f: (v) => (v.v ** 2 * Math.sin(2 * v.a * rad)) / G, u: "m" },
    }),
    f("traj", 2, "Viskeparabool", r`y=x\tan\alpha-\frac{gx^2}{2v_0^2\cos^2\alpha}`, r`$x,y$ – koordinaadid viskekohast`, "Kas pall läheb üle aia? Ohutusparabool on y = v₀²/2g − gx²/2v₀²."),
    f("ring", 1, "Ringliikumine", r`v=\omega r,\qquad\omega=\frac{2\pi}T=2\pi f,\qquad a_n=\frac{v^2}r=\omega^2r`, r`$\omega$ – nurkkiirus (rad/s), $T$ – periood, $f$ – sagedus, $a_n$ – kesktõmbekiirendus`, "Kurvid, satelliidid, pöörlevad seadmed.", {
      d: [["Kirjuta asukoht nurga kaudu ja võta kaks korda tuletist.", r`\vec r=r(\cos\omega t,\sin\omega t)`], ["Kiirendus on suunatud keskpunkti.", r`\vec a=-\omega^2\vec r,\qquad a=\omega^2r=\frac{v^2}r`]],
      c: { q: "Auto läbib kurvi raadiusega {r} m kiirusega {v} m/s. Leia kesktõmbekiirendus.", v: { r: [20, 150, 10], v: [8, 25, 1] }, f: (v) => v.v ** 2 / v.r, u: "m/s²" },
    }),
    f("kogukiir", 2, "Kiirenduse komponendid", r`a=\sqrt{a_t^2+a_n^2},\qquad a_t=\frac{d|v|}{dt},\qquad a_n=\frac{v^2}\rho`, r`$a_t$ – tangentsiaal-, $a_n$ – normaalkiirendus, $\rho$ – trajektoori kõverusraadius`, "Kõverjooneline liikumine, trajektoori kõverusraadius."),
    f("suhteline", 1, "Kiiruste liitmine", r`\vec v=\vec v\,'+\vec u`, r`$\vec v\,'$ – kiirus liikuvas süsteemis, $\vec u$ – süsteemi kiirus`, "Paat jões, lennuk tuules. Olümpiaadil vali taustsüsteem, kus ülesanne lihtsustub."),
    f("polaark", 3, "Kiirendus polaarkoordinaatides", r`\vec a=(\ddot r-r\dot\varphi^2)\,\hat r+(r\ddot\varphi+2\dot r\dot\varphi)\,\hat\varphi`, r`$\hat r,\hat\varphi$ – ühikvektorid`, "Planeetide liikumine, keha pöörleval vardal."),
  ]),

  section("fys", "dyn", "Dünaamika", [
    f("newton2", 1, "Newtoni teine seadus", r`\vec F=m\vec a=\frac{d\vec p}{dt}`, r`$\vec F$ – resultantjõud (N), $m$ – mass, $\vec p=m\vec v$ – impulss`, "Joonista jõud, vali teljed ja kirjuta võrrand iga telje kohta.", {
      c: { q: "Kehale massiga {m} kg mõjub resultantjõud {F} N. Leia kiirendus.", v: { m: [2, 20, 1], F: [10, 100, 5] }, f: (v) => v.F / v.m, u: "m/s²" },
    }),
    f("hoore", 1, "Hõõrdejõud", r`F_h=\mu N,\qquad F_{\text{seisu}}\le\mu_sN`, r`$\mu$ – hõõrdetegur, $N$ – toereaktsioon`, "Libisemine, pidurdamine. Seisuhõõrdejõud on täpselt nii suur, kui vaja, kuni maksimumini.", {
      c: { q: "Kast massiga {m} kg libiseb horisontaalsel põrandal, hõõrdetegur on 0,{u}. Leia hõõrdejõud (g = 9,81).", v: { m: [5, 50, 5], u: [1, 6, 1] }, f: (v) => (v.u / 10) * v.m * G, u: "N" },
    }),
    f("kald", 1, "Kaldpind", r`a=g(\sin\alpha-\mu\cos\alpha)`, r`$\alpha$ – kaldenurk, $\mu$ – hõõrdetegur. Keha libiseb, kui $\tan\alpha>\mu$`, "Suusatamine, kaldteed.", {
      d: [["Pinnaga risti jõud tasakaalustuvad.", r`N=mg\cos\alpha`], ["Piki pinda kehtib Newtoni II seadus.", r`ma=mg\sin\alpha-\mu mg\cos\alpha`]],
      c: { q: "Keha libiseb hõõrdeta alla kaldpinnalt nurgaga {a}°. Leia kiirendus (g = 9,81).", v: { a: [10, 60, 5] }, f: (v) => G * Math.sin(v.a * rad), u: "m/s²" },
    }),
    f("atwood", 2, "Atwoodi masin", r`a=\frac{m_1-m_2}{m_1+m_2}g,\qquad T=\frac{2m_1m_2}{m_1+m_2}g`, r`$m_1>m_2$ – koormised üle kaaluta ploki, $T$ – niidi pinge`, "Plokiülesannete alus.", {
      d: [["Kirjuta Newtoni II seadus kummalegi koormisele.", r`m_1g-T=m_1a,\qquad T-m_2g=m_2a`], ["Liida võrrandid, pinge kaob.", r`(m_1-m_2)g=(m_1+m_2)a`]],
      c: { q: "Üle kerge ploki ripuvad koormised {a} kg ja {b} kg. Leia kiirenduse suurus (g = 9,81).", v: { a: [5, 10, 1], b: [1, 4, 1] }, f: (v) => ((v.a - v.b) / (v.a + v.b)) * G, u: "m/s²" },
    }),
    f("hooke", 1, "Hooke'i seadus", r`F=-kx`, r`$k$ – jäikus (N/m), $x$ – deformatsioon. Järjestikku $\frac1k=\frac1{k_1}+\frac1{k_2}$, rööbiti $k=k_1+k_2$`, "Vedrud, dünamomeeter, väikesed võnkumised.", {
      c: { q: "Vedru jäikus on {k} N/m ja seda venitatakse {x} cm. Leia elastsusjõud.", v: { k: [50, 500, 25], x: [1, 10, 1] }, f: (v) => (v.k * v.x) / 100, u: "N" },
    }),
    f("young", 2, "Materjali tõmbetugevus", r`\sigma=\frac FS=E\varepsilon,\qquad\varepsilon=\frac{\Delta l}{l}`, r`$\sigma$ – mehaaniline pinge, $E$ – Youngi moodul, $\varepsilon$ – suhteline pikenemine`, "Trosside, traatide ja talade pikenemine. Vardal k = ES/l."),
    f("takistus", 2, "Õhutakistus ja piirkiirus", r`F_t=\frac12C\rho Sv^2,\qquad v_p=\sqrt{\frac{2mg}{C\rho S}}`, r`$C$ – takistustegur, $\rho$ – keskkonna tihedus, $S$ – ristlõikepindala`, "Langevarjurid, autod. Piirkiirusel on takistusjõud võrdne raskusjõuga."),
    f("stokesj", 2, "Stokesi seadus", r`F=6\pi\eta rv`, r`$\eta$ – viskoossus, $r$ – kuulikese raadius, väike kiirus`, "Kuulikese langemine vedelikus, Millikani katse, setete vajumine."),
    f("inertsj", 2, "Inertsijõud", r`\vec F_{in}=-m\vec a_0,\qquad F_{tsf}=m\omega^2r,\qquad\vec F_C=2m\,\vec v\times\vec\omega`, r`$\vec a_0$ – taustsüsteemi kiirendus, $\vec v$ – kiirus pöörlevas süsteemis; tsentrifugaal- ja Coriolisi jõud`, "Ülesanded kiirenevas vagunis või pöörleval alusel, tuulte kaldumine."),
    f("kapstan", 2, "Köis ümber posti (Euleri valem)", r`T_2=T_1e^{\mu\varphi}`, r`$\varphi$ – haardenurk radiaanides, $\mu$ – hõõrdetegur`, "Miks saab laeva hoida paari köietiiruga ümber pollari.", {
      d: [["Vaata väikest köietükki nurgaga $d\\varphi$.", r`dN=T\,d\varphi,\qquad dT=\mu\,dN`], ["Eralda muutujad ja integreeri.", r`\int_{T_1}^{T_2}\frac{dT}T=\mu\varphi`]],
      c: { q: "Köis teeb ümber posti {n} täistiiru, hõõrdetegur on 0,3. Mitu korda on pinged erinevad?", v: { n: [1, 3, 0.5] }, f: (v) => Math.exp(0.3 * 2 * Math.PI * v.n), u: "" },
    }),
  ]),

  section("fys", "ene", "Töö, energia ja impulss", [
    f("too", 1, "Töö ja võimsus", r`A=Fs\cos\alpha=\int\vec F\cdot d\vec s,\qquad N=\frac At=\vec F\cdot\vec v`, r`$\alpha$ – jõu ja nihke vaheline nurk, $N$ – võimsus (W)`, "Mootorid, tõstmine, elektrikulu.", {
      c: { q: "Mootor tõstab {m} kg massiga koormise {h} m kõrgusele {t} s jooksul. Leia kasulik võimsus (g = 9,81).", v: { m: [20, 200, 10], h: [2, 20, 1], t: [5, 30, 1] }, f: (v) => (v.m * G * v.h) / v.t, u: "W" },
    }),
    f("kinen", 1, "Kineetiline energia", r`E_k=\frac{mv^2}2=\frac{p^2}{2m}`, r`$m$ – mass, $v$ – kiirus, $p$ – impulss`, "Resultantjõu töö võrdub kineetilise energia muuduga: $A=\\Delta E_k$.", {
      d: [["Integreeri Newtoni II seadust mööda teed.", r`A=\int m\frac{dv}{dt}\,dx=\int mv\,dv`], ["Paigalseisust kiiruseni $v$.", r`A=\frac{mv^2}2`]],
      c: { q: "Leia {m} kg massiga keha kineetiline energia kiirusel {v} m/s.", v: { m: [1, 20, 1], v: [2, 20, 1] }, f: (v) => (v.m * v.v ** 2) / 2, u: "J" },
    }),
    f("poten", 1, "Potentsiaalne energia", r`E_p=mgh,\qquad E_{\text{vedru}}=\frac{kx^2}2,\qquad F=-\frac{dE_p}{dx}`, r`$h$ – kõrgus nulltasemest, $k$ – jäikus, $x$ – deformatsioon`, "Energia jäävuse ülesanded. Tasakaal on seal, kus $dE_p/dx=0$; miinimumis on see stabiilne.", {
      c: { q: "Vedru jäikusega {k} N/m surutakse kokku {x} cm. Leia salvestunud energia.", v: { k: [100, 1000, 50], x: [2, 15, 1] }, f: (v) => (v.k * (v.x / 100) ** 2) / 2, u: "J" },
    }),
    f("jaavus", 1, "Mehaanilise energia jäävus", r`E_{k1}+E_{p1}=E_{k2}+E_{p2}+A_{\text{takistus}}`, r`$A_{\text{takistus}}$ – hõõrdumisele kulunud energia`, "Kiirused eri kõrgustel ilma aega ja kiirendust leidmata.", {
      c: { q: "Pall langeb paigalt {h} m kõrguselt. Leia kiirus maapinnal (õhutakistuseta, g = 9,81).", v: { h: [1, 40, 1] }, f: (v) => Math.sqrt(2 * G * v.h), u: "m/s" },
    }),
    f("impulss", 1, "Impulsi jäävus", r`\sum m_i\vec v_i=\text{const},\qquad\Delta\vec p=\vec F\,\Delta t`, r`Kehtib suletud süsteemis (välisjõudude summa null)`, "Põrked, tagasilöök, plahvatused.", {
      d: [["Kahe keha vastastikused jõud on vastassuunalised (Newtoni III seadus).", r`\frac{d\vec p_1}{dt}=\vec F,\qquad\frac{d\vec p_2}{dt}=-\vec F`], ["Liida: koguimpulss ei muutu.", r`\frac{d(\vec p_1+\vec p_2)}{dt}=0`]],
      c: { q: "Vagun massiga {a} t kiirusega {v} m/s haakub seisva {b} t massiga vaguniga. Leia ühine kiirus.", v: { a: [10, 40, 5], v: [1, 6, 0.5], b: [10, 40, 5] }, f: (v) => (v.a * v.v) / (v.a + v.b), u: "m/s" },
    }),
    f("elast", 2, "Elastne tsentraalne põrge", r`v_1'=\frac{(m_1-m_2)v_1+2m_2v_2}{m_1+m_2},\qquad v_2'=\frac{(m_2-m_1)v_2+2m_1v_1}{m_1+m_2}`, r`$v_1,v_2$ – kiirused enne, $v_1',v_2'$ – pärast põrget`, "Kuulikesed, piljard, neutronite aeglustamine.", {
      d: [["Kirjuta impulsi ja energia jäävus ning rühmita kehade kaupa.", r`m_1(v_1-v_1')=m_2(v_2'-v_2),\quad m_1(v_1^2-v_1'^2)=m_2(v_2'^2-v_2^2)`], ["Jaga teine esimesega: suhteline kiirus vahetab märki.", r`v_1+v_1'=v_2+v_2'`], ["Lahenda lineaarne süsteem impulsi jäävusega."]],
      c: { q: "Kuul massiga {a} kg ja kiirusega {v} m/s põrkub elastselt seisva {b} kg kuuliga. Leia teise kuuli kiirus.", v: { a: [1, 9, 1], v: [1, 10, 1], b: [1, 9, 1] }, f: (v) => (2 * v.a * v.v) / (v.a + v.b), u: "m/s" },
    }),
    f("restit", 2, "Taastumistegur ja energiakadu", r`e=\frac{v_2'-v_1'}{v_1-v_2},\qquad\Delta E=\frac12\,\frac{m_1m_2}{m_1+m_2}(1-e^2)(v_1-v_2)^2`, r`$e=1$ elastne, $e=0$ täiesti mitteelastne põrge`, "Põrkav pall: kõrgus pärast põrget on e²h."),
    f("massik", 1, "Massikese", r`\vec r_c=\frac{\sum m_i\vec r_i}{\sum m_i},\qquad M\vec a_c=\vec F_{\text{välis}}`, r`$\vec r_i$ – osade asukohad. Massikese liigub nii, nagu mõjuksid kõik välisjõud ühele punktile`, "Tasakaal, süsteemi liikumine, plahvatused."),
    f("rakett", 2, "Raketi valem (Tsiolkovski)", r`\Delta v=u\ln\frac{m_0}{m}`, r`$u$ – gaasi väljumiskiirus raketi suhtes, $m_0$ ja $m$ – mass enne ja pärast`, "Kosmoselennud, reaktiivliikumine.", {
      d: [["Impulsi jäävus väikese kütusekoguse väljapaiskamisel.", r`m\,dv=-u\,dm`], ["Eralda muutujad ja integreeri.", r`\Delta v=-u\int_{m_0}^m\frac{dm}m=u\ln\frac{m_0}m`]],
      c: { q: "Gaasi väljumiskiirus on {u} m/s ja rakett kulutab kütust nii, et mass väheneb {k} korda. Leia kiiruse juurdekasv.", v: { u: [2000, 4500, 100], k: [2, 10, 1] }, f: (v) => v.u * Math.log(v.k), u: "m/s" },
    }),
  ]),

  section("fys", "rot", "Pöördliikumine ja staatika", [
    f("moment", 1, "Jõumoment ja tasakaal", r`M=Fl=rF\sin\alpha,\qquad\sum\vec F=0,\quad\sum\vec M=0`, r`$l$ – jõu õlg telje suhtes`, "Kang, kiiged, redelid. Vali telg sinna, kus mõjub tundmatu jõud.", {
      c: { q: "Kangi lühikesel õlal ({a} cm) on koormis kaaluga {F} N. Kui suur jõud on vaja pikal õlal ({b} cm)?", v: { a: [10, 30, 5], F: [100, 800, 50], b: [60, 150, 10] }, f: (v) => (v.F * v.a) / v.b, u: "N" },
    }),
    f("poordn", 1, "Pöördliikumise põhivõrrand", r`M=I\varepsilon,\qquad I=\sum m_ir_i^2=\int r^2\,dm`, r`$I$ – inertsimoment (kg·m²), $\varepsilon=\frac{d\omega}{dt}$ – nurkkiirendus`, "Hoorattad, massiga plokid. Newtoni II seaduse vaste pöörlemisele."),
    f("inerts", 2, "Inertsimomendid", r`\begin{aligned}\text{ketas, silinder: }&\tfrac12mr^2&\text{rõngas: }&mr^2\\ \text{kera: }&\tfrac25mr^2&\text{kerapind: }&\tfrac23mr^2\\ \text{varras (keskpunkt): }&\tfrac1{12}ml^2&\text{varras (ots): }&\tfrac13ml^2\end{aligned}`, r`Telg läbib massikeset (v.a varda ots)`, "Veeremine, füüsikaline pendel.", {
      d: [["Näide: varras otsa suhtes. Tüki mass on $dm=\\frac ml\\,dx$.", r`I=\int_0^lx^2\frac ml\,dx=\frac{ml^2}3`], ["Näide: ketas. Rõnga mass on $dm=\\frac{m}{\\pi R^2}2\\pi r\\,dr$.", r`I=\int_0^Rr^2\frac{2m}{R^2}r\,dr=\frac{mR^2}2`]],
      c: { q: "Leia {m} kg massiga ja {r} cm raadiusega ühtlase ketta inertsimoment telje suhtes.", v: { m: [1, 20, 1], r: [10, 50, 5] }, f: (v) => 0.5 * v.m * (v.r / 100) ** 2, u: "kg·m²" },
    }),
    f("steiner", 2, "Steineri lause", r`I=I_c+ma^2`, r`$I_c$ – inertsimoment massikeset läbiva paralleelse telje suhtes, $a$ – telgede kaugus`, "Inertsimoment suvalise telje suhtes.", {
      d: [["Mõõda asukohti massikeskmest: $\\vec r=\\vec a+\\vec r\\,'$.", r`I=\sum m_i(\vec a+\vec r_i\,')^2`], ["Ristliige kaob, sest massikeskme suhtes $\\sum m_i\\vec r_i\\,'=0$.", r`I=ma^2+\sum m_ir_i'^2`]],
    }),
    f("impmom", 2, "Impulsimoment", r`\vec L=\vec r\times\vec p=I\vec\omega,\qquad\frac{d\vec L}{dt}=\vec M`, r`Kui välisjõudude moment on null, siis $L$ on jääv`, "Piruett (käed kokku = kiirem pöörlemine), planeedid, güroskoop.", {
      c: { q: "Uisutaja inertsimoment väheneb {a} kg·m² pealt {b} kg·m² peale. Algul oli {n} pööret sekundis. Mitu pööret sekundis on lõpus?", v: { a: [3, 6, 0.5], b: [1, 2.5, 0.5], n: [1, 3, 0.5] }, f: (v) => (v.a * v.n) / v.b, u: "1/s" },
    }),
    f("veer", 2, "Veereva keha energia ja kiirendus", r`E=\frac{mv^2}2\left(1+\frac I{mr^2}\right),\qquad a=\frac{g\sin\alpha}{1+\frac I{mr^2}}`, r`Libisemata veeremine: $v=\omega r$`, "Mis jõuab kaldpinnalt esimesena alla: kera, silinder või rõngas?", {
      d: [["Liida kulg- ja pöördliikumise energia.", r`E=\frac{mv^2}2+\frac{I\omega^2}2,\qquad\omega=\frac vr`], ["Energia jäävusest $mgs\\sin\\alpha=E$ ja $v^2=2as$ saad kiirenduse.", r`a=\frac{g\sin\alpha}{1+I/mr^2}`]],
      c: { q: "Ühtlane silinder veereb libisemata alla kaldpinnalt nurgaga {a}°. Leia kiirendus (g = 9,81).", v: { a: [10, 40, 5] }, f: (v) => (2 / 3) * G * Math.sin(v.a * rad), u: "m/s²" },
    }),
    f("pretsess", 3, "Güroskoobi pretsessioon", r`\Omega=\frac{M}{L}=\frac{mgl}{I\omega}`, r`$\Omega$ – pretsessiooni nurkkiirus, $l$ – massikeskme kaugus toetuspunktist`, "Vurr, jalgratas, Maa telje pretsessioon."),
  ]),

  section("fys", "gra", "Gravitatsioon", [
    f("seadus", 1, "Gravitatsiooniseadus", r`F=G\frac{m_1m_2}{r^2},\qquad g=\frac{GM}{R^2}`, r`$G=6{,}674\cdot10^{-11}$ N·m²/kg², $r$ – keskpunktide kaugus, $M$, $R$ – planeedi mass ja raadius`, "Planeedid, satelliidid, raskuskiirendus.", {
      c: { q: "Planeedi raadius on Maa omast {k} korda suurem, mass aga {n} korda suurem. Leia raskuskiirendus (Maal 9,81 m/s²).", v: { k: [2, 5, 0.5], n: [3, 50, 1] }, f: (v) => (G * v.n) / v.k ** 2, u: "m/s²" },
    }),
    f("epot", 2, "Gravitatsiooniline potentsiaalne energia", r`E_p=-\frac{GMm}r`, r`Nulltase on lõpmatuses`, "Kosmoselennud, kus mgh enam ei kehti.", {
      d: [["Töö keha toomisel lõpmatusest kaugusele $r$.", r`E_p=\int_\infty^r\frac{GMm}{x^2}\,dx=-\frac{GMm}r`]],
    }),
    f("kosmk", 1, "Esimene ja teine kosmiline kiirus", r`v_1=\sqrt{\frac{GM}r},\qquad v_2=\sqrt{\frac{2GM}r}=\sqrt2\,v_1`, r`$v_1$ – ringorbiidi kiirus, $v_2$ – paokiirus`, "Satelliidid (Maa lähedal 7,9 km/s) ja lahkumine Maalt (11,2 km/s).", {
      d: [["Ringorbiidil annab kesktõmbekiirenduse gravitatsioon.", r`\frac{mv_1^2}r=\frac{GMm}{r^2}`], ["Paokiirusel on koguenergia null.", r`\frac{mv_2^2}2-\frac{GMm}r=0`]],
      c: { q: "Leia satelliidi kiirus {h} km kõrgusel ringorbiidil (R = 6371 km, g = 9,81 m/s² pinnal). Vastus km/s.", v: { h: [200, 2000, 100] }, f: (v) => Math.sqrt((G * 6371e3 ** 2) / (6371e3 + v.h * 1e3)) / 1000, u: "km/s" },
    }),
    f("kepler3", 1, "Kepleri III seadus", r`\frac{T^2}{a^3}=\frac{4\pi^2}{GM}`, r`$T$ – tiirlemisperiood, $a$ – orbiidi suur pooltelg, $M$ – keskse keha mass`, "Planeetide kaugused ja perioodid. Tähe massi leidmine.", {
      d: [["Ringorbiidil on $v=2\\pi r/T$.", r`\frac{4\pi^2r}{T^2}=\frac{GM}{r^2}`], ["Korrasta. Ellipsi korral asendub $r$ suure poolteljega $a$."]],
      c: { q: "Planeet tiirleb Päikesest {a} a.ü. kaugusel. Leia tiirlemisperiood aastates.", v: { a: [1.5, 30, 0.5] }, f: (v) => v.a ** 1.5, u: "a" },
    }),
    f("visviva", 2, "Orbiidi energia ja kiirus", r`E=-\frac{GMm}{2a},\qquad v^2=GM\left(\frac2r-\frac1a\right)`, r`$a$ – suur pooltelg, $r$ – hetkekaugus`, "Kiirus elliptilise orbiidi igas punktis, orbiidimanöövrid."),
    f("kepler2", 2, "Kepleri II seadus", r`\frac{dS}{dt}=\frac L{2m}=\text{const}`, r`$S$ – raadiusvektori kaetud pindala, $L$ – impulsimoment`, "Periheelis liigub planeet kiiremini: r₁v₁ = r₂v₂.", {
      d: [["Väikese aja jooksul kaetud kolmnurga pindala.", r`dS=\frac12|\vec r\times\vec v|\,dt=\frac L{2m}\,dt`], ["Gravitatsioonijõud on suunatud keskpunkti, tema moment on null ja $L$ on jääv."]],
    }),
  ]),

  section("fys", "von", "Võnkumised ja lained", [
    f("harm", 1, "Harmooniline võnkumine", r`x=A\cos(\omega t+\varphi_0),\qquad\ddot x+\omega^2x=0,\qquad v_{max}=A\omega,\quad a_{max}=A\omega^2`, r`$A$ – amplituud, $\omega=2\pi f$ – ringsagedus, $\varphi_0$ – algfaas`, "Kui jõud on võrdeline hälbega, on liikumine alati harmooniline võnkumine.", {
      d: [["Vedru korral kehtib Newtoni II seadus.", r`m\ddot x=-kx`], ["Võrrandi $\\ddot x=-\\omega^2x$ lahend on siinus või koosinus sagedusega", r`\omega=\sqrt{\frac km}`]],
    }),
    f("perioodid", 1, "Pendlite perioodid", r`T_{\text{vedru}}=2\pi\sqrt{\frac mk},\qquad T_{\text{mat}}=2\pi\sqrt{\frac lg}`, r`$k$ – jäikus, $l$ – niidi pikkus; väikesed nurgad`, "Kellad, raskuskiirenduse mõõtmine.", {
      d: [["Pendlil on tagasiviiv jõud $-mg\\sin\\varphi\\approx-mg\\frac xl$.", r`\ddot x=-\frac glx`], ["Seega $\\omega^2=g/l$.", r`T=\frac{2\pi}\omega=2\pi\sqrt{\frac lg}`]],
      c: { q: "Leia {l} cm pikkuse matemaatilise pendli periood (g = 9,81).", v: { l: [20, 200, 10] }, f: (v) => 2 * Math.PI * Math.sqrt(v.l / 100 / G), u: "s" },
    }),
    f("fpendel", 2, "Füüsikaline pendel", r`T=2\pi\sqrt{\frac I{mgl}}`, r`$I$ – inertsimoment telje suhtes, $l$ – telje kaugus massikeskmest`, "Võnkuv varras, keha riputatuna. Taandatud pikkus on I/(ml)."),
    f("vaike", 2, "Väikesed võnkumised potentsiaaliaugus", r`\omega=\sqrt{\frac{U''(x_0)}{m}}`, r`$x_0$ – potentsiaalse energia miinimum, $U''$ – teine tuletis`, "Olümpiaadide üldine võte: arenda energia miinimumi ümber ritta.", {
      d: [["Arenda energia Taylori ritta. Miinimumis on esimene tuletis null.", r`U(x)\approx U(x_0)+\frac12U''(x_0)(x-x_0)^2`], ["See on vedru energia jäikusega $k=U''(x_0)$."]],
    }),
    f("sumbuv", 3, "Sumbuv võnkumine", r`\ddot x+2\beta\dot x+\omega_0^2x=0,\quad x=A_0e^{-\beta t}\cos(\omega t+\varphi),\quad\omega=\sqrt{\omega_0^2-\beta^2}`, r`$\beta=\frac{b}{2m}$ – sumbuvustegur, takistusjõud $F=-bv$. Hüvetegur $Q=\frac{\omega_0}{2\beta}$`, "Amortisaatorid, RLC-ahel."),
    f("sund", 3, "Sundvõnkumine ja resonants", r`A=\frac{F_0/m}{\sqrt{(\omega_0^2-\omega^2)^2+4\beta^2\omega^2}},\qquad\omega_{res}=\sqrt{\omega_0^2-2\beta^2}`, r`$F_0$ – sundiva jõu amplituud, $\omega$ – selle sagedus`, "Resonants sildades, raadios, muusikariistades.", {
      d: [["Kasuta kompleksset lahendit $x=\\tilde Ae^{i\\omega t}$.", r`(-\omega^2+2i\beta\omega+\omega_0^2)\tilde A=\frac{F_0}m`], ["Amplituud on kompleksarvu moodul.", r`A=|\tilde A|`], ["Maksimum on seal, kus nimetaja on vähim: võta juurealusest avaldisest tuletis $\\omega^2$ järgi."]],
    }),
    f("lainek", 1, "Laine kiirus ja võrrand", r`v=\lambda f,\qquad y=A\sin(\omega t-kx),\qquad k=\frac{2\pi}\lambda`, r`$\lambda$ – lainepikkus, $f$ – sagedus, $k$ – lainearv`, "Heli, valgus, veelained.", {
      c: { q: "Heli kiirus on 340 m/s. Leia {f} Hz sagedusega heli lainepikkus.", v: { f: [100, 2000, 50] }, f: (v) => 340 / v.f, u: "m" },
    }),
    f("keel", 2, "Laine kiirus keelel ja gaasis", r`v_{\text{keel}}=\sqrt{\frac T\mu},\qquad v_{\text{heli}}=\sqrt{\frac{\gamma RT}M}`, r`Keelel: $T$ – pinge, $\mu$ – mass pikkusühiku kohta. Gaasis: $T$ – temperatuur (K), $\gamma$ – adiabaadi näitaja, $M$ – molaarmass`, "Pillikeelte häälestamine, heli kiirus sõltub temperatuurist."),
    f("seisev", 1, "Seisevlained", r`f_n=n\frac v{2L}\;\text{(kaks sama otsa)},\qquad f_n=(2n-1)\frac v{4L}\;\text{(eri otsad)}`, r`$L$ – keele või toru pikkus, $n=1,2,3,\dots$`, "Pillikeel, vilepill (lahtine toru) ja ühest otsast kinnine toru.", {
      c: { q: "Pillikeele pikkus on {L} cm ja laine kiirus sellel {v} m/s. Leia põhitooni sagedus.", v: { L: [30, 90, 5], v: [150, 500, 10] }, f: (v) => v.v / (2 * (v.L / 100)), u: "Hz" },
    }),
    f("doppler", 1, "Doppleri efekt", r`f=f_0\,\frac{c\pm v_v}{c\mp v_a}`, r`$c$ – laine kiirus, $v_v$ – vastuvõtja, $v_a$ – allika kiirus. Ülemised märgid lähenemisel`, "Kiirabisireen, kiirusmõõtja, tähtede liikumine.", {
      c: { q: "Sireen sagedusega {f} Hz läheneb kiirusega {v} m/s. Millist sagedust kuuleb seisja (c = 340 m/s)?", v: { f: [400, 1000, 50], v: [10, 40, 5] }, f: (v) => (v.f * 340) / (340 - v.v), u: "Hz" },
    }),
    f("detsibell", 1, "Helitugevus detsibellides", r`L=10\lg\frac I{I_0},\qquad I_0=10^{-12}\ \text{W/m}^2`, r`$I$ – heli intensiivsus. Punktallikal $I=\frac P{4\pi r^2}$`, "Müra hindamine: 10 korda tugevam heli on +10 dB.", {
      c: { q: "Heli intensiivsus kasvab {k} korda. Mitme detsibelli võrra kasvab helitugevus?", v: { k: [2, 100, 1] }, f: (v) => 10 * Math.log10(v.k), u: "dB" },
    }),
    f("tuiklem", 2, "Tuiklemine", r`f_t=|f_1-f_2|`, r`$f_1,f_2$ – kaks lähedast sagedust`, "Pillide häälestamine kuulmise järgi.", {
      d: [["Liida kaks võnkumist summa korrutiseks valemiga.", r`\cos\omega_1t+\cos\omega_2t=2\cos\tfrac{\omega_1-\omega_2}2t\,\cos\tfrac{\omega_1+\omega_2}2t`], ["Valjusest käib perioodi jooksul läbi kaks maksimumi, seega on tuiklemise sagedus $|f_1-f_2|$."]],
    }),
    f("grupp", 3, "Faasi- ja rühmakiirus", r`v_f=\frac\omega k,\qquad v_g=\frac{d\omega}{dk}`, r`$\omega(k)$ – dispersiooniseos`, "Lainepaketid, veelained, optilised kiud, osakeste kvantkirjeldus."),
  ]),

  section("fys", "ved", "Vedelikud ja gaasid", [
    f("rohk", 1, "Rõhk vedelikus", r`p=\frac FS,\qquad p=p_0+\rho gh`, r`$\rho$ – vedeliku tihedus, $h$ – sügavus, $p_0$ – rõhk pinnal`, "Sukeldumine, tammid, baromeeter, hüdrauliline press.", {
      c: { q: "Leia vee rõhk (ilma õhurõhuta) {h} m sügavusel (ρ = 1000 kg/m³, g = 9,81). Vastus kPa.", v: { h: [1, 50, 1] }, f: (v) => (1000 * G * v.h) / 1000, u: "kPa" },
    }),
    f("arch", 1, "Archimedese seadus", r`F_{\text{ü}}=\rho_{\text{v}}gV`, r`$\rho_{\text v}$ – vedeliku või gaasi tihedus, $V$ – vedeliku sees oleva osa ruumala`, "Ujumine, laevad, õhupallid. Ujuval kehal on üleslükkejõud võrdne raskusjõuga.", {
      d: [["Kujuta kehakujulist vedelikuosa. See on tasakaalus, seega kannab ümbritsev vedelik tema kaalu.", r`F=\rho_{\text v}Vg`], ["Rõhud ei sõltu sellest, mis on pinna sees, seega mõjub sama jõud kehale."]],
      c: { q: "Leia vees mõjuv üleslükkejõud kehale ruumalaga {V} dm³ (g = 9,81).", v: { V: [1, 30, 1] }, f: (v) => v.V * G, u: "N" },
    }),
    f("pidev", 1, "Pidevuse võrrand", r`S_1v_1=S_2v_2`, r`$S$ – toru ristlõikepindala, $v$ – voolukiirus (kokkusurumatu vedelik)`, "Voolik: kitsamas kohas voolab vesi kiiremini."),
    f("bernoulli", 2, "Bernoulli võrrand", r`p+\frac{\rho v^2}2+\rho gh=\text{const}`, r`Statsionaarne, hõõrdeta, kokkusurumatu voolamine piki voolujoont`, "Lennukitiib, Venturi toru, vee väljavool.", {
      d: [["Rõhujõudude töö ruumala $\\Delta V$ läbiminekul.", r`A=(p_1-p_2)\Delta V`], ["See läheb kineetilise ja potentsiaalse energia muuduks.", r`(p_1-p_2)\Delta V=\rho\Delta V\left(\frac{v_2^2-v_1^2}2+g(h_2-h_1)\right)`], ["Jaga $\\Delta V$-ga ja rühmita."]],
    }),
    f("torr", 2, "Torricelli valem", r`v=\sqrt{2gh}`, r`$h$ – vedelikusamba kõrgus ava kohal`, "Väljavoolukiirus anumast. Tuleb Bernoulli võrrandist.", {
      c: { q: "Paagi põhja lähedal on väike ava {h} m allpool veepinda. Leia väljavoolu kiirus (g = 9,81).", v: { h: [0.5, 10, 0.5] }, f: (v) => Math.sqrt(2 * G * v.h), u: "m/s" },
    }),
    f("pois", 3, "Poiseuille' valem", r`Q=\frac{\pi r^4\Delta p}{8\eta L}`, r`$Q$ – ruumala ajaühikus, $r$, $L$ – toru raadius ja pikkus, $\eta$ – viskoossus`, "Veresooned, torustikud. Raadiuse poole võrra vähendamine vähendab voolu 16 korda.", {
      d: [["Silindrile raadiusega $x$ mõjuv rõhujõud tasakaalustab viskoosse hõõrde.", r`\Delta p\,\pi x^2=-\eta\,2\pi xL\frac{dv}{dx}`], ["Integreeri kiirusprofiil ($v(r)=0$).", r`v(x)=\frac{\Delta p}{4\eta L}(r^2-x^2)`], ["Liida vool üle ristlõike.", r`Q=\int_0^rv\,2\pi x\,dx=\frac{\pi r^4\Delta p}{8\eta L}`]],
    }),
    f("reynolds", 3, "Reynoldsi arv", r`Re=\frac{\rho vL}\eta`, r`$L$ – iseloomulik mõõde (torul läbimõõt)`, "Kas voolamine on laminaarne (torus Re < ~2300) või turbulentne."),
    f("pindpin", 2, "Pindpinevus ja kapillaarsus", r`F=\sigma l,\qquad\Delta p=\frac{2\sigma}R,\qquad h=\frac{2\sigma\cos\theta}{\rho gr}`, r`$\sigma$ – pindpinevustegur, $R$ – tilga raadius, $\theta$ – märgumisnurk, $r$ – kapillaari raadius. Seebimullil $\Delta p=4\sigma/R$`, "Tilgad, mullid, vee tõus taimedes ja paberis.", {
      d: [["Lõika tilk pooleks: rõhk hoiab tasakaalus serva pindpinevust.", r`\Delta p\,\pi R^2=\sigma\,2\pi R`], ["Kapillaaris on $R=r/\\cos\\theta$ ja $\\Delta p=\\rho gh$.", r`h=\frac{2\sigma\cos\theta}{\rho gr}`]],
    }),
    f("ns", 3, "Navier'–Stokesi võrrand", r`\rho\left(\frac{\partial\vec v}{\partial t}+(\vec v\cdot\nabla)\vec v\right)=-\nabla p+\eta\nabla^2\vec v+\rho\vec g,\qquad\nabla\cdot\vec v=0`, r`$\vec v$ – kiirusväli, kokkusurumatu vedelik`, "Ilmaennustus, aerodünaamika. Newtoni II seadus vedelikuosakese jaoks."),
  ]),

  section("fys", "soo", "Soojus ja termodünaamika", [
    f("soojus", 1, "Soojushulk", r`Q=cm\Delta T,\qquad Q=\lambda m,\qquad Q=Lm`, r`$c$ – erisoojus, $\lambda$ – sulamissoojus, $L$ – aurustumissoojus`, "Soojusbilanss: antud soojus = saadud soojus.", {
      c: { q: "Kui palju energiat kulub {m} kg vee soojendamiseks {T} kraadi võrra (c = 4200 J/(kg·K))? Vastus kJ.", v: { m: [0.5, 5, 0.5], T: [10, 80, 5] }, f: (v) => 4.2 * v.m * v.T, u: "kJ" },
    }),
    f("paisum", 1, "Soojuspaisumine", r`\Delta l=\alpha l_0\Delta T,\qquad\Delta V=3\alpha V_0\Delta T`, r`$\alpha$ – joonpaisumistegur`, "Sillad, rööpad, bimetall."),
    f("ideaal", 1, "Ideaalse gaasi olekuvõrrand", r`pV=nRT=NkT`, r`$n$ – moolide arv, $R=8{,}314$ J/(mol·K), $k=1{,}381\cdot10^{-23}$ J/K, $T$ kelvinites`, "Gaasi olek. Kahe oleku võrdlus: pV/T = const.", {
      c: { q: "Anumas ruumalaga {V} dm³ on {n} mol gaasi temperatuuril {t} °C. Leia rõhk (kPa).", v: { V: [5, 50, 5], n: [1, 5, 0.5], t: [0, 100, 10] }, f: (v) => (v.n * 8.314 * (v.t + 273.15)) / v.V, u: "kPa" },
    }),
    f("mkt", 1, "Molekulaarkineetiline põhivõrrand", r`p=\frac13nm_0\overline{v^2},\qquad\bar E_k=\frac32kT,\qquad v_{rk}=\sqrt{\frac{3RT}M}`, r`$n$ – molekulide arv ruumalaühikus, $m_0$ – molekuli mass, $v_{rk}$ – ruutkeskmine kiirus, $M$ – molaarmass (kg/mol)`, "Mida tähendab temperatuur mikroskoopiliselt.", {
      d: [["Molekul põrkub seinaga: impulss muutub $2m_0v_x$, põrgete vahe on $2L/v_x$.", r`F_1=\frac{m_0v_x^2}L`], ["Liida üle $N$ molekuli; suunad on võrdväärsed, $\\overline{v_x^2}=\\frac13\\overline{v^2}$.", r`p=\frac{N}{V}\,\frac{m_0\overline{v^2}}3`], ["Võrdle olekuvõrrandiga $p=nkT$.", r`\frac{m_0\overline{v^2}}2=\frac32kT`]],
      c: { q: "Leia lämmastiku molekulide ruutkeskmine kiirus temperatuuril {T} K (M = 0,028 kg/mol).", v: { T: [250, 600, 10] }, f: (v) => Math.sqrt((3 * 8.314 * v.T) / 0.028), u: "m/s" },
    }),
    f("esimene", 1, "Termodünaamika I seadus", r`Q=\Delta U+A,\qquad A=\int p\,dV`, r`$Q$ – gaasile antud soojus, $\Delta U$ – siseenergia muut, $A$ – gaasi tehtud töö`, "Energia jäävus soojusprotsessides.", {
      c: { q: "Gaasile antakse {Q} J soojust ja gaas teeb {A} J tööd. Leia siseenergia muut.", v: { Q: [200, 1000, 50], A: [50, 900, 50] }, f: (v) => v.Q - v.A, u: "J" },
    }),
    f("moolsoo", 2, "Moolsoojused", r`U=\frac i2nRT,\qquad C_V=\frac i2R,\qquad C_p=C_V+R,\qquad\gamma=\frac{C_p}{C_V}=\frac{i+2}i`, r`$i$ – vabadusastmete arv: 3 (üheaatomiline), 5 (kaheaatomiline)`, "Soojushulgad isohoorses ja isobaarses protsessis.", {
      d: [["Konstantsel ruumalal läheb kogu soojus siseenergiaks.", r`C_V=\frac1n\frac{dU}{dT}=\frac i2R`], ["Konstantsel rõhul teeb gaas lisaks tööd $p\\,dV=nR\\,dT$.", r`C_p=C_V+R`]],
    }),
    f("isoterm", 2, "Isotermilise protsessi töö", r`A=nRT\ln\frac{V_2}{V_1}`, r`$T$ – konstantne; $\Delta U=0$, seega $Q=A$`, "Aeglane paisumine termostaadis.", {
      d: [["Avalda rõhk olekuvõrrandist ja integreeri.", r`A=\int_{V_1}^{V_2}\frac{nRT}V\,dV=nRT\ln\frac{V_2}{V_1}`]],
      c: { q: "{n} mol gaasi paisub isotermiliselt 300 K juures {k} korda. Leia töö (J).", v: { n: [1, 5, 1], k: [2, 6, 1] }, f: (v) => v.n * 8.314 * 300 * Math.log(v.k), u: "J" },
    }),
    f("adiabaat", 2, "Adiabaatiline protsess", r`pV^\gamma=\text{const},\qquad TV^{\gamma-1}=\text{const},\qquad A=\frac{p_1V_1-p_2V_2}{\gamma-1}`, r`$Q=0$, $\gamma=C_p/C_V$`, "Kiire kokkusurumine: diiselmootor, pumba soojenemine, heli.", {
      d: [["Soojusvahetust pole.", r`nC_V\,dT=-p\,dV=-\frac{nRT}V\,dV`], ["Eralda muutujad, kasuta $R/C_V=\\gamma-1$.", r`\frac{dT}T=-(\gamma-1)\frac{dV}V`], ["Integreeri.", r`TV^{\gamma-1}=\text{const}`]],
      c: { q: "Õhk (γ = 1,4) temperatuuril 300 K surutakse adiabaatiliselt kokku {k} korda. Leia lõpptemperatuur.", v: { k: [2, 20, 1] }, f: (v) => 300 * v.k ** 0.4, u: "K" },
    }),
    f("kasutegur", 1, "Soojusmasina kasutegur", r`\eta=\frac A{Q_1}=1-\frac{Q_2}{Q_1}\le\eta_{\text{Carnot}}=1-\frac{T_2}{T_1}`, r`$Q_1$ – soojendajalt saadud, $Q_2$ – jahutajale antud soojus, $T_1>T_2$ kelvinites`, "Mootorid, elektrijaamad. Külmiku tegur on Q₂/A ≤ T₂/(T₁−T₂).", {
      d: [["Carnot' tsükli isotermidel on soojused", r`Q_1=nRT_1\ln\frac{V_2}{V_1},\qquad Q_2=nRT_2\ln\frac{V_3}{V_4}`], ["Adiabaatidest järeldub $V_2/V_1=V_3/V_4$, logaritmid taanduvad.", r`\eta=1-\frac{T_2}{T_1}`]],
      c: { q: "Leia Carnot' masina kasutegur protsentides, kui T₁ = {a} K ja T₂ = {b} K.", v: { a: [500, 900, 50], b: [280, 400, 10] }, f: (v) => 100 * (1 - v.b / v.a), u: "%" },
    }),
    f("entroopia", 3, "Entroopia ja II seadus", r`dS=\frac{\delta Q_{\text{pöör}}}T,\qquad\Delta S_{\text{suletud}}\ge0,\qquad S=k\ln W`, r`$W$ – mikroolekute arv. Pööratavas protsessis $\delta Q=T\,dS$`, "Protsesside suund. Ideaalsel gaasil $\\Delta S=nC_V\\ln\\frac{T_2}{T_1}+nR\\ln\\frac{V_2}{V_1}$.", {
      c: { q: "Leia entroopia muut, kui {m} g jääd sulab 273 K juures (λ = 334 J/g).", v: { m: [10, 200, 10] }, f: (v) => (334 * v.m) / 273, u: "J/K" },
    }),
    f("potents", 3, "Termodünaamilised potentsiaalid", r`\begin{aligned}dU&=T\,dS-p\,dV&dH&=T\,dS+V\,dp\\ dF&=-S\,dT-p\,dV&dG&=-S\,dT+V\,dp\end{aligned}`, r`$H=U+pV$, $F=U-TS$, $G=H-TS$`, "Tasakaalu tingimused: konstantsel T, V on F vähim; konstantsel T, p on G vähim."),
    f("maxwellr", 3, "Maxwelli seosed", r`\left(\frac{\partial S}{\partial V}\right)_T=\left(\frac{\partial p}{\partial T}\right)_V,\qquad\left(\frac{\partial S}{\partial p}\right)_T=-\left(\frac{\partial V}{\partial T}\right)_p`, r`Indeks näitab, mis hoitakse konstantsena`, "Mõõtmatute suuruste (entroopia) asendamine mõõdetavatega.", {
      d: [["Võta $dF=-S\\,dT-p\\,dV$. Segatuletised on võrdsed.", r`\frac{\partial^2F}{\partial V\partial T}=\frac{\partial^2F}{\partial T\partial V}`], ["Seega", r`\left(\frac{\partial S}{\partial V}\right)_T=\left(\frac{\partial p}{\partial T}\right)_V`]],
    }),
    f("vdw", 2, "Van der Waalsi võrrand", r`\left(p+\frac{an^2}{V^2}\right)(V-nb)=nRT`, r`$a$ – molekulide tõmbumine, $b$ – molekulide enda ruumala`, "Reaalsed gaasid suurel rõhul, veeldumine. Kriitiline temperatuur $T_k=\\frac{8a}{27Rb}$."),
    f("clapeyron", 3, "Clausiuse–Clapeyroni võrrand", r`\frac{dp}{dT}=\frac L{T\Delta V},\qquad\ln\frac{p_2}{p_1}=\frac{L_m}R\left(\frac1{T_1}-\frac1{T_2}\right)`, r`$L$ – siirdesoojus, $L_m$ – molaarne aurustumissoojus`, "Keemistemperatuur mägedes, kiirkeedupott."),
    f("juhtivus", 2, "Soojusjuhtivus", r`\frac Qt=\frac{\kappa S\Delta T}d,\qquad\vec q=-\kappa\nabla T`, r`$\kappa$ – soojusjuhtivustegur, $S$ – pindala, $d$ – paksus`, "Majade soojustus. Mitu kihti järjest: soojustakistused d/(κS) liituvad.", {
      c: { q: "Seina pindala on {S} m², paksus {d} cm, κ = 0,04 W/(m·K), temperatuuride vahe {T} K. Leia soojuskadu vattides.", v: { S: [10, 60, 5], d: [10, 40, 5], T: [10, 40, 5] }, f: (v) => (0.04 * v.S * v.T) / (v.d / 100), u: "W" },
    }),
    f("newtonj", 2, "Newtoni jahtumisseadus", r`T(t)=T_k+(T_0-T_k)e^{-kt}`, r`$T_k$ – keskkonna temperatuur, $T_0$ – algtemperatuur, $k$ – jahtumistegur`, "Tee jahtumine, kohtumeditsiin.", {
      d: [["Jahtumiskiirus on võrdeline temperatuuride vahega.", r`\frac{dT}{dt}=-k(T-T_k)`], ["Eralda muutujad ja integreeri.", r`\ln\frac{T-T_k}{T_0-T_k}=-kt`]],
    }),
    f("sb", 1, "Stefani–Boltzmanni ja Wieni seadus", r`P=\sigma ST^4,\qquad\lambda_{max}T=b`, r`$\sigma=5{,}67\cdot10^{-8}$ W/(m²K⁴), $b=2{,}898\cdot10^{-3}$ m·K, $S$ – pindala; mustal kehal`, "Tähtede temperatuur ja võimsus, kasvuhooneefekt.", {
      c: { q: "Tähe pinnatemperatuur on {T} K. Leia kiirgusmaksimumi lainepikkus nanomeetrites.", v: { T: [3000, 12000, 500] }, f: (v) => 2.898e6 / v.T, u: "nm" },
    }),
  ]),

  section("fys", "stat", "Statistiline füüsika", [
    f("boltz", 3, "Boltzmanni jaotus", r`P_i=\frac{e^{-E_i/kT}}Z,\qquad Z=\sum_ie^{-E_i/kT}`, r`$E_i$ – oleku energia, $Z$ – statistiline summa`, "Olekute täidetus, keemiline tasakaal, laser. Keskmine energia on −∂lnZ/∂β, kus β = 1/kT.", {
      d: [["Suure termostaadi mikroolekute arv sõltub sellest, kui palju energiat talle jääb.", r`P_i\propto W(E-E_i)=e^{S(E-E_i)/k}`], ["Arenda entroopia ritta ja kasuta $\\partial S/\\partial E=1/T$.", r`P_i\propto e^{-E_i/kT}`]],
    }),
    f("baro", 2, "Baromeetriline valem", r`p=p_0e^{-\frac{Mgh}{RT}}`, r`$M$ – õhu molaarmass (0,029 kg/mol), $h$ – kõrgus, $T$ konstantne`, "Õhurõhk mägedes.", {
      d: [["Õhukihi tasakaal ja ideaalse gaasi tihedus.", r`dp=-\rho g\,dh=-\frac{pM}{RT}g\,dh`], ["Eralda muutujad ja integreeri.", r`\ln\frac p{p_0}=-\frac{Mgh}{RT}`]],
      c: { q: "Mitu protsenti maapinna õhurõhust on {h} m kõrgusel (T = 280 K, M = 0,029 kg/mol, g = 9,81)?", v: { h: [500, 8000, 500] }, f: (v) => 100 * Math.exp((-0.029 * G * v.h) / (8.314 * 280)), u: "%" },
    }),
    f("maxw", 3, "Maxwelli kiiruste jaotus", r`f(v)=4\pi\left(\frac{m}{2\pi kT}\right)^{3/2}v^2e^{-\frac{mv^2}{2kT}}`, r`Tõenäoseim kiirus $\sqrt{\frac{2kT}m}$, keskmine $\sqrt{\frac{8kT}{\pi m}}$, ruutkeskmine $\sqrt{\frac{3kT}m}$`, "Gaasi molekulide kiirused, aurustumine, atmosfääri kadu."),
    f("vabatee", 2, "Keskmine vaba tee", r`\bar l=\frac1{\sqrt2\,\pi d^2n}`, r`$d$ – molekuli läbimõõt, $n$ – kontsentratsioon`, "Vaakum, difusioon, gaaside soojusjuhtivus."),
    f("fdbe", 3, "Fermi–Diraci ja Bose–Einsteini jaotus", r`\bar n_{FD}=\frac1{e^{(E-\mu)/kT}+1},\qquad\bar n_{BE}=\frac1{e^{(E-\mu)/kT}-1}`, r`$\mu$ – keemiline potentsiaal. Fermionid (elektronid) ja bosonid (footonid)`, "Metallid, pooljuhid, laserid, Bose–Einsteini kondensaat."),
    f("difus", 3, "Difusioon ja juhuslik ekslemine", r`J=-D\frac{\partial c}{\partial x},\qquad\overline{x^2}=2Dt,\qquad D=\frac{kT}{6\pi\eta r}`, r`$D$ – difusioonitegur, $c$ – kontsentratsioon, $\eta$ – viskoossus`, "Browni liikumine, lõhna levik, rakubioloogia."),
  ]),
];
