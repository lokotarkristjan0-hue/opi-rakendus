// Matemaatika: analüüs, lineaaralgebra, diferentsiaalvõrrandid, kompleksarvud, arvutusmeetodid.
import { f, r, section } from "./build";

export const math2 = [
  section("mat", "tul", "Piirväärtus ja tuletis", [
    f("def", 1, "Tuletise definitsioon", r`f'(x)=\lim_{h\to0}\frac{f(x+h)-f(x)}{h}`, r`$h$ – argumendi muut`, "Hetkeline muutumiskiirus, graafiku puutuja tõus.", {
      d: [["Näide: $f(x)=x^2$.", r`\frac{(x+h)^2-x^2}{h}=\frac{2xh+h^2}{h}`], ["Lihtsusta ja lase $h$ nulli.", r`2x+h\to2x`]],
    }),
    f("piirid", 2, "Tähtsad piirväärtused", r`\lim_{x\to0}\frac{\sin x}{x}=1,\qquad\lim_{n\to\infty}\left(1+\frac1n\right)^n=e,\qquad\lim_{x\to0}\frac{e^x-1}{x}=1`, r`$x$ radiaanides, $e\approx2{,}71828$`, "Tuletiste tõestused, väikese nurga lähendus sin x ≈ x.", {
      d: [["Võrdle ühikringi sektorit kahe kolmnurgaga ($0<x<\\pi/2$).", r`\sin x<x<\tan x`], ["Jaga $\\sin x$-ga ja pööra murrud.", r`\cos x<\frac{\sin x}{x}<1`], ["Kui $x\\to0$, siis $\\cos x\\to1$, seega ka keskmine läheneb arvule 1."]],
    }),
    f("lhop", 2, "L'Hospitali reegel", r`\lim_{x\to a}\frac{f(x)}{g(x)}=\lim_{x\to a}\frac{f'(x)}{g'(x)}`, r`Ainult määramatuste $\frac00$ või $\frac\infty\infty$ korral ja kui parem piirväärtus on olemas`, "Määramatuste lahendamine. Kontrolli alati enne, kas tegu on määramatusega."),
    f("aste", 1, "Astmefunktsiooni tuletis", r`(x^n)'=nx^{n-1}`, r`$n$ – reaalarv`, "Polünoomid, juured (n = 1/2) ja murrud (n = −1).", {
      d: [["Kasuta binoomvalemit.", r`\frac{(x+h)^n-x^n}{h}=nx^{n-1}+\binom n2x^{n-2}h+\dots`], ["Kui $h\\to0$, jääb alles ainult esimene liige.", r`nx^{n-1}`]],
      c: { q: "Leia funktsiooni f(x) = {a}x³ tuletis kohal x = {x}.", v: { a: [2, 6, 1], x: [1, 6, 1] }, f: (v) => 3 * v.a * v.x ** 2, u: "" },
    }),
    f("elem", 1, "Põhifunktsioonide tuletised", r`\begin{aligned}(\sin x)'&=\cos x&(\cos x)'&=-\sin x\\ (e^x)'&=e^x&(a^x)'&=a^x\ln a\\ (\ln x)'&=\tfrac1x&(\tan x)'&=\tfrac1{\cos^2x}\end{aligned}`, r`$x$ radiaanides, $a>0$`, "Iga tuletise arvutamise alus."),
    f("arkus", 2, "Arkusfunktsioonide tuletised", r`(\arcsin x)'=\frac1{\sqrt{1-x^2}},\quad(\arccos x)'=-\frac1{\sqrt{1-x^2}},\quad(\arctan x)'=\frac1{1+x^2}`, r`arcsin ja arccos korral $|x|<1$`, "Tähtis eelkõige integraalide äratundmiseks.", {
      d: [["Olgu $y=\\arctan x$, seega $\\tan y=x$. Võta mõlemast poolest tuletis $x$ järgi.", r`\frac{y'}{\cos^2y}=1`], ["Kasuta $1/\\cos^2y=1+\\tan^2y$.", r`y'=\frac1{1+\tan^2y}=\frac1{1+x^2}`]],
    }),
    f("korrutis", 1, "Korrutise ja jagatise tuletis", r`(uv)'=u'v+uv',\qquad\left(\frac uv\right)'=\frac{u'v-uv'}{v^2}`, r`$u,v$ – $x$ funktsioonid, $v\neq0$`, "Keerulisemate avaldiste tuletised.", {
      d: [["Lisa ja lahuta $u(x)v(x+h)$.", r`\frac{[u(x+h)-u(x)]v(x+h)+u(x)[v(x+h)-v(x)]}{h}`], ["Lase $h\\to0$.", r`u'v+uv'`]],
    }),
    f("ahel", 1, "Liitfunktsiooni tuletis (ahelreegel)", r`\big(f(g(x))\big)'=f'(g(x))\cdot g'(x)`, r`$f$ – väline, $g$ – sisemine funktsioon`, "Nt $\\sin3x$, $e^{-x^2}$, $\\sqrt{1+x^2}$. Ka seotud kiiruste ülesanded.", {
      c: { q: "Leia funktsiooni f(x) = ({a}x + 1)² tuletis kohal x = {x}.", v: { a: [2, 7, 1], x: [1, 5, 1] }, f: (v) => 2 * v.a * (v.a * v.x + 1), u: "" },
    }),
    f("puutuja", 1, "Puutuja võrrand", r`y=f(x_0)+f'(x_0)(x-x_0)`, r`$x_0$ – puutepunkti abstsiss`, "Puutuja leidmine ja funktsiooni lineaarne lähendus: √4,1 ≈ 2 + 0,1/4."),
    f("ekstreemum", 1, "Ekstreemumi tingimus", r`f'(x_0)=0;\quad f''(x_0)>0\Rightarrow\min,\quad f''(x_0)<0\Rightarrow\max`, r`Kui $f''(x_0)=0$, uuri esimese tuletise märgi muutust`, "Optimeerimine: suurim pindala, vähim kulu. Lõigul kontrolli ka otspunkte."),
    f("lagrangekv", 3, "Lagrange'i keskväärtusteoreem", r`f'(c)=\frac{f(b)-f(a)}{b-a},\qquad c\in(a,b)`, r`$f$ on pidev lõigul $[a,b]$ ja diferentseeruv vahemikus $(a,b)$`, "Võrratuste tõestamine, nt |sin a − sin b| ≤ |a − b|.", {
      d: [["Lahuta funktsioonist kõõl.", r`g(x)=f(x)-f(a)-\frac{f(b)-f(a)}{b-a}(x-a)`], ["Siis $g(a)=g(b)=0$ ja Rolle'i teoreemi järgi leidub $c$, kus $g'(c)=0$.", r`f'(c)=\frac{f(b)-f(a)}{b-a}`]],
    }),
    f("leibniz", 3, "Leibnizi valem", r`(uv)^{(n)}=\sum_{k=0}^{n}\binom nku^{(k)}v^{(n-k)}`, r`$u^{(k)}$ – $k$-ndat järku tuletis`, "Korrutise kõrgemat järku tuletised, kui üks tegur on polünoom."),
    f("implits", 2, "Ilmutamata funktsiooni tuletis", r`F(x,y)=0\;\Rightarrow\;\frac{dy}{dx}=-\frac{\partial F/\partial x}{\partial F/\partial y}`, r`$\partial F/\partial y\neq0$`, "Puutuja kõverale, mida ei saa kujul y = f(x) kirjutada, nt ellipsile."),
    f("kover", 3, "Joone kõverus", r`\kappa=\frac{|y''|}{\left(1+y'^2\right)^{3/2}},\qquad\rho=\frac1\kappa`, r`$\rho$ – kõverusraadius`, "Kesktõmbekiirendus kõveral teel, tala paindumine."),
  ]),

  section("mat", "int", "Integraal", [
    f("tabel", 1, "Põhiintegraalid", r`\begin{aligned}\int x^n\,dx&=\frac{x^{n+1}}{n+1}+C\;(n\neq-1)&\int\frac{dx}x&=\ln|x|+C\\ \int e^x\,dx&=e^x+C&\int a^x\,dx&=\frac{a^x}{\ln a}+C\\ \int\sin x\,dx&=-\cos x+C&\int\cos x\,dx&=\sin x+C\end{aligned}`, r`$C$ – integreerimiskonstant`, "Iga integraali algus. Kontrolli vastust tuletist võttes."),
    f("tabel2", 2, "Arkuseid andvad integraalid", r`\int\frac{dx}{a^2+x^2}=\frac1a\arctan\frac xa+C,\qquad\int\frac{dx}{\sqrt{a^2-x^2}}=\arcsin\frac xa+C`, r`$a>0$`, "Murdavaldised, mille nimetaja ei tegurdu; ringjoonega seotud integraalid."),
    f("nl", 1, "Newtoni–Leibnizi valem", r`\int_a^bf(x)\,dx=F(b)-F(a)`, r`$F'=f$ – algfunktsioon`, "Pindala, läbitud teepikkus, töö muutuva jõu korral.", {
      d: [["Vaata pindala funktsiooni $S(x)=\\int_a^xf(t)\\,dt$. Lisa kitsas riba laiusega $h$.", r`S(x+h)-S(x)\approx f(x)h`], ["Seega on $S$ funktsiooni $f$ algfunktsioon.", r`S'(x)=f(x),\quad S(x)=F(x)-F(a)`]],
      c: { q: "Arvuta funktsiooni {a}x² määratud integraal 0-st {b}-ni.", v: { a: [2, 9, 1], b: [2, 6, 1] }, f: (v) => (v.a * v.b ** 3) / 3, u: "" },
    }),
    f("ositi", 2, "Ositi integreerimine", r`\int u\,dv=uv-\int v\,du`, r`$u$ vali nii, et tuletis läheks lihtsamaks`, "Korrutised nagu x·eˣ, x·sin x, ln x.", {
      d: [["Integreeri korrutise tuletise valemit.", r`uv=\int u'v\,dx+\int uv'\,dx`], ["Avalda teine integraal.", r`\int u\,dv=uv-\int v\,du`]],
    }),
    f("asendus", 2, "Muutuja vahetus", r`\int_a^bf(g(x))\,g'(x)\,dx=\int_{g(a)}^{g(b)}f(t)\,dt`, r`$t=g(x)$, $dt=g'(x)\,dx$`, "Kui integraalis on sisemise funktsiooni tuletis näha. Ära unusta rajasid vahetada."),
    f("maht", 1, "Pöördkeha ruumala", r`V=\pi\int_a^bf(x)^2\,dx`, r`Kõver $y=f(x)$ pöörleb ümber $x$-telje`, "Kera, koonuse ja vaasikujuliste kehade ruumala.", {
      d: [["Lõika keha ketasteks paksusega $dx$ ja raadiusega $f(x)$.", r`dV=\pi f(x)^2\,dx`], ["Liida kettad integraaliga."]],
      c: { q: "Sirge y = {k}x pöörleb ümber x-telje (0 ≤ x ≤ {b}). Leia keha ruumala.", v: { k: [1, 4, 1], b: [2, 6, 1] }, f: (v) => (Math.PI * v.k ** 2 * v.b ** 3) / 3, u: "" },
    }),
    f("kaar", 2, "Joone pikkus ja pöördpind", r`L=\int_a^b\sqrt{1+f'(x)^2}\,dx,\qquad S=2\pi\int_a^bf(x)\sqrt{1+f'(x)^2}\,dx`, r`$L$ – kaare pikkus, $S$ – pöördpinna pindala`, "Köie pikkus, kuplite pindala.", {
      d: [["Väike lõik kõveral on täisnurkse kolmnurga hüpotenuus.", r`dl=\sqrt{dx^2+dy^2}=\sqrt{1+\left(\tfrac{dy}{dx}\right)^2}\,dx`]],
    }),
    f("keskmine", 2, "Funktsiooni keskmine väärtus", r`\bar f=\frac1{b-a}\int_a^bf(x)\,dx`, r`$[a,b]$ – lõik`, "Keskmine kiirus, vahelduvvoolu keskmine võimsus."),
    f("gauss", 3, "Gaussi integraal", r`\int_{-\infty}^{\infty}e^{-ax^2}\,dx=\sqrt{\frac\pi a}`, r`$a>0$`, "Normaaljaotus, Maxwelli jaotus, kvantmehaanika.", {
      d: [["Tõsta integraal ruutu ja mine polaarkoordinaatidesse.", r`I^2=\iint e^{-a(x^2+y^2)}dx\,dy=\int_0^{2\pi}\!\!\int_0^\infty e^{-ar^2}r\,dr\,d\varphi`], ["Sisemine integraal on nüüd lihtne.", r`I^2=2\pi\cdot\frac1{2a}=\frac\pi a`]],
    }),
    f("gamma", 3, "Gammafunktsioon", r`\Gamma(n+1)=\int_0^\infty x^ne^{-x}\,dx=n!,\qquad\Gamma\left(\tfrac12\right)=\sqrt\pi`, r`$n\ge0$ täisarv; $\Gamma(z+1)=z\,\Gamma(z)$`, "Faktoriaali üldistus, statistilise füüsika integraalid."),
    f("parsimeeter", 3, "Parameetri järgi diferentseerimine", r`\frac{d}{dt}\int_{a(t)}^{b(t)}\!f(x,t)\,dx=\int_a^b\frac{\partial f}{\partial t}\,dx+f(b,t)\,b'-f(a,t)\,a'`, r`$t$ – parameeter`, "Keeruliste integraalide arvutamine (Feynmani võte)."),
  ]),

  section("mat", "read", "Read", [
    f("taylor", 2, "Taylori rida", r`f(x)=\sum_{n=0}^{\infty}\frac{f^{(n)}(a)}{n!}(x-a)^n`, r`$a$ – arenduskoht ($a=0$ on Maclaurini rida)`, "Lähendused füüsikas, piirväärtused, funktsiooni arvutamine.", {
      d: [["Otsi rida kujul $f(x)=c_0+c_1(x-a)+c_2(x-a)^2+\\dots$ ja diferentseeri $n$ korda."], ["Pane $x=a$, alles jääb üks liige.", r`f^{(n)}(a)=n!\,c_n`]],
    }),
    f("tuntud", 2, "Tuntud arendused", r`\begin{aligned}e^x&=1+x+\tfrac{x^2}{2!}+\tfrac{x^3}{3!}+\dots\\ \sin x&=x-\tfrac{x^3}{3!}+\tfrac{x^5}{5!}-\dots\\ \cos x&=1-\tfrac{x^2}{2!}+\tfrac{x^4}{4!}-\dots\\ \ln(1+x)&=x-\tfrac{x^2}2+\tfrac{x^3}3-\dots\end{aligned}`, r`Esimesed kolm iga $x$ korral, logaritm kui $-1<x\le1$`, "Väikeste suuruste lähendused, arvulised hinnangud."),
    f("binrida", 2, "Väikese suuruse lähendus", r`(1+x)^\alpha\approx1+\alpha x,\qquad|x|\ll1`, r`$\alpha$ – suvaline reaalarv. Järgmine liige on $\frac{\alpha(\alpha-1)}2x^2$`, "Füüsikaolümpiaadi kõige kasulikum lähendus: väikesed parandid.", {
      c: { q: "Arvuta lähendusega (1 + x)^α ≈ 1 + αx avaldise (1 + 0,0{a})^{n} väärtus.", v: { a: [1, 4, 1], n: [2, 6, 1] }, f: (v) => 1 + (v.n * v.a) / 100, u: "" },
    }),
    f("jaak", 3, "Lagrange'i jääkliige", r`R_n(x)=\frac{f^{(n+1)}(\xi)}{(n+1)!}(x-a)^{n+1}`, r`$\xi$ asub $a$ ja $x$ vahel`, "Kui täpne on Taylori lähendus."),
    f("suhte", 3, "D'Alembert'i ja Cauchy tunnus", r`q=\lim_{n\to\infty}\left|\frac{a_{n+1}}{a_n}\right|,\qquad q=\lim_{n\to\infty}\sqrt[n]{|a_n|}`, r`$q<1$ koondub, $q>1$ hajub, $q=1$ korral tunnus ei otsusta`, "Rea koonduvus, võimsusrea koonduvusraadius."),
    f("prida", 3, "Harmooniline ja p-rida", r`\sum_{n=1}^\infty\frac1{n^p}\text{ koondub}\iff p>1,\qquad\sum_{n=1}^\infty\frac1{n^2}=\frac{\pi^2}6`, r`$p=1$ – harmooniline rida, hajub`, "Võrdlustunnuse etalon.", {
      d: [["Võrdle summat integraaliga (integraaltunnus).", r`\int_1^\infty\frac{dx}{x^p}=\frac1{p-1}\quad(p>1)`], ["Kui $p\\le1$, on integraal lõpmatu ja rida hajub."]],
    }),
    f("fourier", 3, "Fourier' rida", r`f(x)=\frac{a_0}2+\sum_{n=1}^\infty\left(a_n\cos\frac{n\pi x}L+b_n\sin\frac{n\pi x}L\right)`, r`Periood $2L$; $a_n=\frac1L\int_{-L}^Lf\cos\frac{n\pi x}L\,dx$, $b_n=\frac1L\int_{-L}^Lf\sin\frac{n\pi x}L\,dx$`, "Heli ja signaalide sagedused, soojusjuhtivus, võnkuv keel.", {
      d: [["Siinused ja koosinused on omavahel ristuvad (ortogonaalsed).", r`\int_{-L}^L\cos\frac{n\pi x}L\cos\frac{m\pi x}L\,dx=L\,\delta_{nm}`], ["Korruta rida $\\cos\\frac{m\\pi x}L$-ga ja integreeri, alles jääb üks kordaja.", r`a_m=\frac1L\int_{-L}^Lf(x)\cos\frac{m\pi x}L\,dx`]],
    }),
    f("ftrans", 3, "Fourier' teisendus", r`\hat f(\omega)=\int_{-\infty}^\infty f(t)e^{-i\omega t}\,dt,\qquad f(t)=\frac1{2\pi}\int_{-\infty}^\infty\hat f(\omega)e^{i\omega t}\,d\omega`, r`$\omega$ – ringsagedus. Tuletisest saab korrutamine: $f'\to i\omega\hat f$`, "Spektrid, signaalitöötlus, kvantmehaanika impulsiesitus."),
  ]),

  section("mat", "lin", "Lineaaralgebra", [
    f("det", 1, "2×2 ja 3×3 determinant", r`\begin{vmatrix}a&b\\c&d\end{vmatrix}=ad-bc,\qquad\begin{vmatrix}a_1&a_2&a_3\\b_1&b_2&b_3\\c_1&c_2&c_3\end{vmatrix}=a_1\begin{vmatrix}b_2&b_3\\c_2&c_3\end{vmatrix}-a_2\begin{vmatrix}b_1&b_3\\c_1&c_3\end{vmatrix}+a_3\begin{vmatrix}b_1&b_2\\c_1&c_2\end{vmatrix}`, r`Suuremad determinandid arendatakse samamoodi rea või veeru järgi`, "Kas süsteemil on ainus lahend (det ≠ 0), ruumalad, vektorkorrutis.", {
      c: { q: "Arvuta 2×2 determinant ridadega ({a}; {b}) ja (3; {d}).", v: { a: [2, 9, 1], b: [2, 9, 1], d: [4, 12, 1] }, f: (v) => v.a * v.d - 3 * v.b, u: "" },
    }),
    f("detom", 3, "Determinandi omadused", r`\det(AB)=\det A\det B,\quad\det A^T=\det A,\quad\det(cA)=c^n\det A,\quad\det A^{-1}=\frac1{\det A}`, r`$A,B$ – $n\times n$ maatriksid`, "Determinandi arvutamine ilma suure arenduseta."),
    f("poord", 2, "Pöördmaatriks", r`A^{-1}=\frac1{\det A}\operatorname{adj}A,\qquad\begin{pmatrix}a&b\\c&d\end{pmatrix}^{-1}=\frac1{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}`, r`$\operatorname{adj}A$ – algebraliste täiendite maatriksi transponeeritu, $\det A\neq0$`, "Süsteemi Ax = b lahend on x = A⁻¹b."),
    f("cramer", 2, "Crameri valemid", r`x_i=\frac{\det A_i}{\det A}`, r`$A_i$ – maatriks $A$, mille $i$-s veerg on asendatud vabaliikmetega`, "Väikesed lineaarsed võrrandisüsteemid.", {
      c: { q: "Lahenda süsteem x + 2y = {a}, 3x − y = {b}. Leia x.", v: { a: [2, 20, 1], b: [1, 20, 1] }, f: (v) => (v.a + 2 * v.b) / 7, u: "" },
    }),
    f("omav", 3, "Omaväärtused ja omavektorid", r`A\vec v=\lambda\vec v,\qquad\det(A-\lambda I)=0`, r`$\lambda$ – omaväärtus, $\vec v\neq0$ – omavektor`, "Võnkesagedused, stabiilsus, peateljed, kvantmehaanika mõõtetulemused.", {
      d: [["Vii kõik ühele poole.", r`(A-\lambda I)\vec v=0`], ["Nullist erinev lahend on olemas ainult siis, kui maatriksil pole pöördmaatriksit.", r`\det(A-\lambda I)=0`]],
      c: { q: "Leia sümmeetrilise maatriksi ridadega ({a}; {b}) ja ({b}; {a}) suurim omaväärtus.", v: { a: [1, 9, 1], b: [1, 9, 1] }, f: (v) => v.a + v.b, u: "" },
    }),
    f("jalg", 3, "Jälg ja determinant omaväärtuste kaudu", r`\operatorname{tr}A=\sum\lambda_i,\qquad\det A=\prod\lambda_i`, r`$\operatorname{tr}A$ – peadiagonaali summa`, "Kiire kontroll omaväärtuste arvutamisel."),
    f("diag", 3, "Diagonaliseerimine", r`A=PDP^{-1},\qquad A^n=PD^nP^{-1}`, r`$P$ veergudes on omavektorid, $D$ diagonaalil omaväärtused`, "Maatriksi astmed, rekursioonid, diferentsiaalvõrrandite süsteemid."),
    f("ch", 3, "Cayley–Hamiltoni teoreem", r`p(\lambda)=\det(\lambda I-A)\;\Rightarrow\;p(A)=0`, r`$p$ – maatriksi karakteristlik polünoom`, "Kõrgete astmete ja pöördmaatriksi avaldamine madalamate astmete kaudu."),
    f("astak", 3, "Astaku ja tuuma seos", r`\operatorname{rank}A+\dim\ker A=n`, r`$n$ – veergude arv, $\ker A$ – võrrandi $A\vec x=0$ lahendite ruum`, "Mitu vaba muutujat on süsteemi lahendis."),
    f("gs", 3, "Projektsioon ja Grami–Schmidti protsess", r`\operatorname{proj}_{\vec u}\vec v=\frac{\vec v\cdot\vec u}{\vec u\cdot\vec u}\,\vec u,\qquad\vec u_k=\vec v_k-\sum_{j<k}\operatorname{proj}_{\vec u_j}\vec v_k`, r`$\vec u_k$ – ristuvad vektorid`, "Ristuva baasi ehitamine, QR-lahutus, jõu komponendid."),
    f("normaalv", 3, "Vähimruutude normaalvõrrandid", r`A^TA\,\hat x=A^T\vec b`, r`$\hat x$ – parim ligikaudne lahend, kui $A\vec x=\vec b$ ei lahendu täpselt`, "Regressioon, mudeli sobitamine andmetele.", {
      d: [["Viga $\\vec b-A\\hat x$ peab olema risti $A$ kõigi veergudega.", r`A^T(\vec b-A\hat x)=0`]],
    }),
    f("poore", 2, "Pööramise maatriks", r`R(\varphi)=\begin{pmatrix}\cos\varphi&-\sin\varphi\\ \sin\varphi&\cos\varphi\end{pmatrix}`, r`$\varphi$ – pöördenurk vastupäeva`, "Koordinaatide pööramine, arvutigraafika. Det R = 1 ja R⁻¹ = Rᵀ."),
  ]),

  section("mat", "mitu", "Mitme muutuja analüüs", [
    f("taisd", 3, "Täisdiferentsiaal", r`df=\frac{\partial f}{\partial x}dx+\frac{\partial f}{\partial y}dy+\frac{\partial f}{\partial z}dz`, r`$\partial f/\partial x$ – osatuletis, teised muutujad hoitakse konstantsena`, "Vigade levimine, termodünaamika seosed."),
    f("grad", 3, "Gradient ja suunatuletis", r`\nabla f=\left(\frac{\partial f}{\partial x},\frac{\partial f}{\partial y},\frac{\partial f}{\partial z}\right),\qquad\frac{\partial f}{\partial\vec e}=\nabla f\cdot\vec e`, r`$\vec e$ – ühikvektor. Gradient näitab kiireima kasvu suunda`, "Jõud potentsiaalist (F = −∇U), optimeerimine, masinõpe.", {
      c: { q: "f(x; y) = {a}x² + {b}y². Leia gradiendi pikkus punktis (1; 1).", v: { a: [1, 9, 1], b: [1, 9, 1] }, f: (v) => 2 * Math.hypot(v.a, v.b), u: "" },
    }),
    f("lagr", 3, "Lagrange'i kordajad", r`\nabla f=\lambda\nabla g,\qquad g(x,y)=c`, r`$f$ – optimeeritav, $g$ – lisatingimus, $\lambda$ – kordaja`, "Ekstreemum lisatingimusega: suurim ruumala antud pindala juures, Boltzmanni jaotuse tuletus.", {
      d: [["Ekstreemumis ei tohi $f$ muutuda, kui liigume mööda kõverat $g=c$."], ["Seega on $\\nabla f$ kõveraga risti. Ka $\\nabla g$ on kõveraga risti, järelikult on nad paralleelsed.", r`\nabla f=\lambda\nabla g`]],
    }),
    f("hesse", 3, "Kahe muutuja ekstreemumi tunnus", r`D=f_{xx}f_{yy}-f_{xy}^2`, r`Punktis, kus $\nabla f=0$: $D>0,f_{xx}>0$ miinimum; $D>0,f_{xx}<0$ maksimum; $D<0$ sadulpunkt`, "Statsionaarsete punktide liigitamine."),
    f("jacobi", 3, "Muutujate vahetus ja jakobiaan", r`\iint f\,dx\,dy=\iint f\,|J|\,du\,dv,\qquad J=\begin{vmatrix}\partial x/\partial u&\partial x/\partial v\\ \partial y/\partial u&\partial y/\partial v\end{vmatrix}`, r`$|J|$ – pindala suurenduskordaja`, "Integraalid ringil, ellipsil ja viltustes koordinaatides."),
    f("koord", 3, "Pindala- ja ruumielement", r`dS=r\,dr\,d\varphi,\qquad dV_{\text{sil}}=r\,dr\,d\varphi\,dz,\qquad dV_{\text{sf}}=r^2\sin\theta\,dr\,d\theta\,d\varphi`, r`Polaar-, silindri- ja sfäärkoordinaadid; $\theta$ – nurk $z$-teljest`, "Massikeskmed, inertsimomendid, sümmeetrilised väljad.", {
      d: [["Polaarkoordinaatides $x=r\\cos\\varphi$, $y=r\\sin\\varphi$. Arvuta jakobiaan.", r`J=\begin{vmatrix}\cos\varphi&-r\sin\varphi\\ \sin\varphi&r\cos\varphi\end{vmatrix}=r`]],
    }),
    f("divrot", 3, "Divergents, rootor ja laplasiaan", r`\nabla\cdot\vec F=\frac{\partial F_x}{\partial x}+\frac{\partial F_y}{\partial y}+\frac{\partial F_z}{\partial z},\quad\nabla\times\vec F=\begin{vmatrix}\vec i&\vec j&\vec k\\ \partial_x&\partial_y&\partial_z\\ F_x&F_y&F_z\end{vmatrix},\quad\nabla^2f=\nabla\cdot\nabla f`, r`Divergents – allika tugevus, rootor – pöörise tugevus`, "Maxwelli võrrandid, vedelike voolamine. Alati ∇×∇f = 0 ja ∇·(∇×F) = 0."),
    f("green", 3, "Greeni teoreem", r`\oint_{\partial D}P\,dx+Q\,dy=\iint_D\left(\frac{\partial Q}{\partial x}-\frac{\partial P}{\partial y}\right)dx\,dy`, r`$D$ – piirkond, rajakõverat läbitakse vastupäeva`, "Joonintegraal pindintegraaliks ja vastupidi; pindala rajakõvera järgi."),
    f("gausst", 3, "Gaussi–Ostrogradski teoreem", r`\oint_{\partial V}\vec F\cdot d\vec S=\int_V\nabla\cdot\vec F\,dV`, r`$\partial V$ – ruumala $V$ kinnine pind, normaal suunaga välja`, "Elektrivälja voog, jäävusseadused.", {
      d: [["Väikesest kuubist väljuv voog on divergents korda ruumala.", r`d\Phi=\left(\partial_xF_x+\partial_yF_y+\partial_zF_z\right)dV`], ["Kuupe kokku liites tühistub voog läbi sisemiste tahkude, alles jääb välispind."]],
    }),
    f("stokes", 3, "Stokesi teoreem", r`\oint_{\partial S}\vec F\cdot d\vec l=\int_S(\nabla\times\vec F)\cdot d\vec S`, r`$\partial S$ – pinna $S$ rajakõver (parema käe reegel)`, "Elektromagnetiline induktsioon, välja tsirkulatsioon. Kui rootor on null, on väli potentsiaalne."),
  ]),

  section("mat", "dv", "Diferentsiaalvõrrandid", [
    f("eralduv", 2, "Eralduvate muutujatega võrrand", r`\frac{dy}{dx}=g(x)h(y)\;\Rightarrow\;\int\frac{dy}{h(y)}=\int g(x)\,dx`, r`Kontrolli eraldi lahendeid $h(y)=0$`, "Radioaktiivne lagunemine, jahtumine, langemine õhutakistusega."),
    f("eksp", 2, "Eksponentsiaalne kasv ja kahanemine", r`\frac{dy}{dt}=ky\;\Rightarrow\;y=y_0e^{kt}`, r`$y_0$ – algväärtus, $k>0$ kasv, $k<0$ kahanemine`, "Lagunemine, 1. järku reaktsioonid, kondensaatori tühjenemine.", {
      d: [["Eralda muutujad.", r`\frac{dy}y=k\,dt`], ["Integreeri mõlemad pooled.", r`\ln y=kt+C`], ["Algtingimus $y(0)=y_0$ annab konstandi.", r`y=y_0e^{kt}`]],
      c: { q: "y' = −0,{k}·y ja y(0) = {y}. Leia y(5).", v: { k: [1, 9, 1], y: [10, 100, 5] }, f: (v) => v.y * Math.exp(-0.5 * v.k), u: "" },
    }),
    f("lin1", 3, "Esimest järku lineaarne võrrand", r`y'+p(x)y=q(x)\;\Rightarrow\;y=\frac1\mu\left(\int\mu q\,dx+C\right),\quad\mu=e^{\int p\,dx}`, r`$\mu$ – integreeriv tegur`, "RL- ja RC-ahelad, segunemisülesanded.", {
      d: [["Korruta võrrand teguriga $\\mu$, kus $\\mu'=p\\mu$.", r`\mu y'+\mu py=(\mu y)'`], ["Integreeri.", r`\mu y=\int\mu q\,dx+C`]],
    }),
    f("lin2", 3, "Konstantsete kordajatega teist järku võrrand", r`ay''+by'+cy=0,\qquad a\lambda^2+b\lambda+c=0`, r`Erinevad reaalsed: $C_1e^{\lambda_1x}+C_2e^{\lambda_2x}$; võrdsed: $(C_1+C_2x)e^{\lambda x}$; $\lambda=\alpha\pm i\beta$: $e^{\alpha x}(C_1\cos\beta x+C_2\sin\beta x)$`, "Vedrupendel, sumbuv võnkumine, RLC-ahel.", {
      d: [["Otsi lahendit kujul $y=e^{\\lambda x}$.", r`(a\lambda^2+b\lambda+c)e^{\lambda x}=0`], ["Eksponent pole kunagi null, seega peab ruutvõrrand kehtima. Üldlahend on kahe lahendi lineaarkombinatsioon."]],
    }),
    f("mitteh", 3, "Mittehomogeenne võrrand", r`y=y_h+y_e`, r`$y_h$ – vastava homogeense võrrandi üldlahend, $y_e$ – üks erilahend`, "Sundvõnkumine. Erilahendit proovi samal kujul nagu parem pool."),
    f("var", 3, "Konstantide varieerimine", r`y_e=-y_1\int\frac{y_2g}{W}\,dx+y_2\int\frac{y_1g}{W}\,dx,\qquad W=y_1y_2'-y_1'y_2`, r`$y''+p(x)y'+q(x)y=g(x)$; $y_1,y_2$ – homogeense võrrandi lahendid, $W$ – Wronski determinant`, "Erilahend siis, kui paremat poolt ei saa ära arvata."),
    f("laplace", 3, "Laplace'i teisendus", r`F(s)=\int_0^\infty f(t)e^{-st}\,dt,\qquad\mathcal L\{f'\}=sF(s)-f(0)`, r`Tuntud paarid: $1\to\frac1s$, $e^{at}\to\frac1{s-a}$, $\sin\omega t\to\frac\omega{s^2+\omega^2}$, $\cos\omega t\to\frac s{s^2+\omega^2}$`, "Diferentsiaalvõrrandi muutmine algebraliseks, juhtimissüsteemid.", {
      d: [["Integreeri ositi.", r`\int_0^\infty f'e^{-st}dt=\left[fe^{-st}\right]_0^\infty+s\int_0^\infty fe^{-st}dt`], ["Ülemine raja annab nulli.", r`-f(0)+sF(s)`]],
    }),
    f("osad", 3, "Lainevõrrand, soojusvõrrand, Laplace'i võrrand", r`\frac{\partial^2u}{\partial t^2}=c^2\nabla^2u,\qquad\frac{\partial u}{\partial t}=\alpha\nabla^2u,\qquad\nabla^2u=0`, r`$c$ – laine kiirus, $\alpha$ – temperatuurijuhtivus`, "Kolm klassikalist osatuletistega võrrandit. Lahendatakse muutujate eraldamisega ja Fourier' ridadega."),
    f("logist", 2, "Logistiline kasv", r`\frac{dN}{dt}=rN\left(1-\frac NK\right)\;\Rightarrow\;N=\frac K{1+\left(\frac K{N_0}-1\right)e^{-rt}}`, r`$K$ – keskkonna kandevõime, $r$ – kasvukiirus`, "Populatsioonid, haiguste levik, turu küllastumine."),
  ]),

  section("mat", "komp", "Kompleksarvud ja kompleksmuutuja", [
    f("euler", 2, "Euleri valem", r`e^{i\varphi}=\cos\varphi+i\sin\varphi,\qquad e^{i\pi}+1=0`, r`$i^2=-1$, $\varphi$ radiaanides`, "Vahelduvvool, lained, trigonomeetria valemite tuletamine.", {
      d: [["Pane $x=i\\varphi$ eksponendi Taylori ritta.", r`e^{i\varphi}=1+i\varphi-\frac{\varphi^2}{2!}-\frac{i\varphi^3}{3!}+\frac{\varphi^4}{4!}+\dots`], ["Eralda reaal- ja imaginaarosa: need on koosinuse ja siinuse read.", r`\left(1-\tfrac{\varphi^2}{2!}+\dots\right)+i\left(\varphi-\tfrac{\varphi^3}{3!}+\dots\right)`]],
    }),
    f("kuju", 2, "Moodul ja trigonomeetriline kuju", r`z=a+bi=|z|(\cos\varphi+i\sin\varphi)=|z|e^{i\varphi},\qquad|z|=\sqrt{a^2+b^2}`, r`$\varphi=\arg z$, $\tan\varphi=b/a$ (vaata veerandit!)`, "Korrutamine ja jagamine: moodulid korrutatakse, nurgad liidetakse.", {
      c: { q: "Leia kompleksarvu {a} + {b}i moodul.", v: { a: [2, 12, 1], b: [2, 12, 1] }, f: (v) => Math.hypot(v.a, v.b), u: "" },
    }),
    f("moivre", 2, "Moivre'i valem", r`(\cos\varphi+i\sin\varphi)^n=\cos n\varphi+i\sin n\varphi`, r`$n$ – täisarv`, "Kompleksarvu astmed, sin nφ ja cos nφ avaldised."),
    f("juured", 2, "Kompleksarvu juured", r`\sqrt[n]z=\sqrt[n]{|z|}\left(\cos\frac{\varphi+2\pi k}n+i\sin\frac{\varphi+2\pi k}n\right)`, r`$k=0,1,\dots,n-1$ – kokku $n$ erinevat juurt`, "Võrrand zⁿ = a, korrapärased hulknurgad, ühikujuured olümpiaadil."),
    f("cr", 3, "Cauchy–Riemanni tingimused", r`\frac{\partial u}{\partial x}=\frac{\partial v}{\partial y},\qquad\frac{\partial u}{\partial y}=-\frac{\partial v}{\partial x}`, r`$f(z)=u(x,y)+iv(x,y)$ on analüütiline`, "Kontroll, kas kompleksne funktsioon on diferentseeruv; tasandilised väljad."),
    f("cauchy", 3, "Cauchy integraalvalem", r`f^{(n)}(a)=\frac{n!}{2\pi i}\oint_\gamma\frac{f(z)}{(z-a)^{n+1}}\,dz`, r`$f$ on analüütiline kontuuri $\gamma$ sees ja peal, $a$ asub sees`, "Kontuurintegraalid, analüütiliste funktsioonide omadused."),
    f("residuum", 3, "Resiidide teoreem", r`\oint_\gamma f(z)\,dz=2\pi i\sum_k\operatorname{Res}(f,a_k)`, r`$a_k$ – isoleeritud iseärasused kontuuri sees. Lihtsa pooluse korral $\operatorname{Res}=\lim_{z\to a}(z-a)f(z)$`, "Raskete reaalsete integraalide arvutamine, pöörd-Laplace'i teisendus."),
  ]),

  section("mat", "num", "Arvutusmeetodid", [
    f("newton", 2, "Newtoni meetod", r`x_{n+1}=x_n-\frac{f(x_n)}{f'(x_n)}`, r`$x_0$ – alglähend juure lähedal`, "Võrrandite ligikaudne lahendamine arvutil või kalkulaatoril.", {
      d: [["Asenda funktsioon punktis $x_n$ puutujaga.", r`0=f(x_n)+f'(x_n)(x_{n+1}-x_n)`], ["Avalda, kus puutuja lõikab $x$-telge.", r`x_{n+1}=x_n-\frac{f(x_n)}{f'(x_n)}`]],
      c: { q: "Lahenda x² = {a} Newtoni meetodiga. Alusta x₀ = {x} ja tee üks samm. Leia x₁.", v: { a: [10, 60, 1], x: [4, 8, 1] }, f: (v) => (v.x + v.a / v.x) / 2, u: "" },
    }),
    f("trapets", 2, "Trapetsvalem", r`\int_a^bf\,dx\approx h\left(\frac{f_0+f_n}2+f_1+\dots+f_{n-1}\right)`, r`$h=\frac{b-a}n$, $f_i=f(a+ih)$`, "Pindala mõõteandmete või graafiku järgi. Viga ~h²."),
    f("simpson", 3, "Simpsoni valem", r`\int_a^bf\,dx\approx\frac h3\left(f_0+4f_1+2f_2+4f_3+\dots+4f_{n-1}+f_n\right)`, r`$n$ – paarisarv, $h=\frac{b-a}n$`, "Täpsem kui trapetsvalem, viga ~h⁴."),
    f("eulerm", 3, "Euleri meetod", r`y_{n+1}=y_n+h\,g(x_n,y_n)`, r`$y'=g(x,y)$, $h$ – samm`, "Diferentsiaalvõrrandi lahendamine arvutis, simulatsioonid. Täpsem on Runge–Kutta meetod.", {
      c: { q: "y' = y, y(0) = {y}, samm h = 0,1. Leia Euleri meetodiga y(0,2).", v: { y: [1, 20, 1] }, f: (v) => v.y * 1.21, u: "" },
    }),
  ]),
];
