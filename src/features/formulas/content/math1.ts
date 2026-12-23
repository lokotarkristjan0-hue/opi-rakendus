// Matemaatika: algebra, võrratused, jadad, trigonomeetria, geomeetria, kombinatoorika, arvuteooria.
import { f, r, section } from "./build";

const rad = Math.PI / 180;

export const math1 = [
  section("mat", "alg", "Algebra", [
    f("ruut", 1, "Summa ja vahe ruut", r`(a\pm b)^2=a^2\pm 2ab+b^2`, r`$a$, $b$ – suvalised arvud või avaldised`, "Avaldiste lihtsustamine, täisruudu eraldamine, peast arvutamine: 51² = 2500 + 100 + 1.", {
      d: [["Kirjuta ruut korrutisena ja korruta sulud läbi.", r`(a+b)(a+b)=a^2+ab+ba+b^2`], ["Koonda sarnased liikmed. Vahe jaoks pane $b$ asemele $-b$.", r`a^2+2ab+b^2`]],
    }),
    f("ruutvahe", 1, "Ruutude vahe", r`a^2-b^2=(a-b)(a+b)`, r`$a$, $b$ – suvalised arvud või avaldised`, "Tegurdamine, murdude taandamine, juure kaotamine nimetajast, täisarvulised võrrandid (nt x² − y² = 15).", {
      d: [["Korruta parem pool läbi.", r`(a-b)(a+b)=a^2+ab-ab-b^2`], ["Keskmised liikmed koonduvad ära.", r`a^2-b^2`]],
    }),
    f("kuup", 1, "Summa ja vahe kuup", r`(a\pm b)^3=a^3\pm 3a^2b+3ab^2\pm b^3`, r`$a$, $b$ – suvalised arvud või avaldised`, "Kuupvõrrandid, binoomvalemi erijuht.", {
      d: [["Korruta ruut veel kord summaga.", r`(a+b)^3=(a^2+2ab+b^2)(a+b)`], ["Koonda sarnased liikmed.", r`a^3+3a^2b+3ab^2+b^3`]],
    }),
    f("kuupsumma", 1, "Kuupide summa ja vahe", r`a^3\pm b^3=(a\pm b)(a^2\mp ab+b^2)`, r`$a$, $b$ – suvalised arvud või avaldised`, "Tegurdamine ja jaguvus: a³ + b³ jagub alati arvuga a + b."),
    f("kolmkuup", 2, "Kolme kuubi samasus", r`a^3+b^3+c^3-3abc=(a+b+c)(a^2+b^2+c^2-ab-bc-ca)`, r`$a,b,c$ – suvalised arvud`, "Olümpiaadiülesanded: kui a + b + c = 0, siis a³ + b³ + c³ = 3abc.", {
      d: [["Asenda $a^3+b^3=(a+b)^3-3ab(a+b)$.", r`(a+b)^3+c^3-3ab(a+b)-3abc`], ["Kasuta kuupide summat arvudele $a+b$ ja $c$ ning võta $3ab$ sulgude ette.", r`(a+b+c)\left((a+b)^2-(a+b)c+c^2\right)-3ab(a+b+c)`], ["Too $a+b+c$ sulgude ette ja koonda.", r`(a+b+c)(a^2+b^2+c^2-ab-bc-ca)`]],
    }),
    f("astmevahe", 2, "Astmete vahe tegurdamine", r`a^n-b^n=(a-b)(a^{n-1}+a^{n-2}b+\dots+b^{n-1})`, r`$n$ – naturaalarv`, "Jaguvus: a − b jagab arvu aⁿ − bⁿ. Ka geomeetrilise jada summa ja xⁿ tuletis tulevad siit."),
    f("ruutvorrand", 1, "Ruutvõrrandi lahendid", r`x=\frac{-b\pm\sqrt{b^2-4ac}}{2a}`, r`$ax^2+bx+c=0$, $a\neq 0$. Diskriminant $D=b^2-4ac$ näitab lahendite arvu`, "Iga ruutvõrrand. D > 0: kaks lahendit, D = 0: üks, D < 0: reaalarvulisi lahendeid pole.", {
      d: [["Jaga võrrand arvuga $a$.", r`x^2+\frac{b}{a}x+\frac{c}{a}=0`], ["Eralda täisruut.", r`\left(x+\frac{b}{2a}\right)^2=\frac{b^2-4ac}{4a^2}`], ["Võta mõlemast poolest ruutjuur (kaks märki!).", r`x+\frac{b}{2a}=\pm\frac{\sqrt{b^2-4ac}}{2a}`], ["Vii $b/2a$ paremale poole.", r`x=\frac{-b\pm\sqrt{b^2-4ac}}{2a}`]],
      c: { q: "Leia võrrandi x² − {b}x − {c} = 0 suurem lahend.", v: { b: [2, 9, 1], c: [1, 20, 1] }, f: (v) => (v.b + Math.sqrt(v.b ** 2 + 4 * v.c)) / 2, u: "" },
    }),
    f("viete", 1, "Viète'i valemid", r`x_1+x_2=-\frac{b}{a},\qquad x_1x_2=\frac{c}{a}`, r`$x_1,x_2$ – võrrandi $ax^2+bx+c=0$ lahendid`, "Lahendite kontroll, peast lahendamine ja avaldised nagu x₁² + x₂² = (x₁ + x₂)² − 2x₁x₂.", {
      d: [["Ruutkolmliige tegurdub lahendite kaudu.", r`ax^2+bx+c=a(x-x_1)(x-x_2)`], ["Korruta parem pool läbi ja võrdle kordajaid.", r`a x^2-a(x_1+x_2)x+a x_1x_2`]],
      c: { q: "Võrrandi x² − {s}x + {p} = 0 lahendid on x₁ ja x₂. Leia x₁² + x₂².", v: { s: [6, 12, 1], p: [1, 8, 1] }, f: (v) => v.s ** 2 - 2 * v.p, u: "" },
    }),
    f("viete3", 2, "Viète'i valemid kuupvõrrandile", r`\begin{aligned}x_1+x_2+x_3&=-\tfrac{b}{a}\\ x_1x_2+x_2x_3+x_3x_1&=\tfrac{c}{a}\\ x_1x_2x_3&=-\tfrac{d}{a}\end{aligned}`, r`$x_1,x_2,x_3$ – võrrandi $ax^3+bx^2+cx+d=0$ lahendid`, "Sümmeetrilised süsteemid ja olümpiaadiülesanded, kus lahendeid endid pole vaja leida."),
    f("bezoutp", 2, "Bézout' teoreem polünoomidele", r`P(x)=(x-a)\,Q(x)+P(a)`, r`$P$ – polünoom, $Q$ – jagatis, $P(a)$ – jääk`, "Jäägi leidmine ilma jagamata. Kui P(a) = 0, siis jagub P(x) teguriga x − a.", {
      d: [["Jaga $P(x)$ avaldisega $x-a$. Jääk on arv $R$, sest jagaja aste on 1.", r`P(x)=(x-a)Q(x)+R`], ["Pane $x=a$.", r`P(a)=0\cdot Q(a)+R=R`]],
    }),
    f("astmed", 1, "Astmete reeglid", r`a^m a^n=a^{m+n},\quad \frac{a^m}{a^n}=a^{m-n},\quad (a^m)^n=a^{mn}`, r`$a>0$; $m,n$ – reaalarvud`, "Astmete lihtsustamine, eksponentvõrrandid, suurusjärgud füüsikas."),
    f("juur", 1, "Murruline ja negatiivne aste", r`a^{m/n}=\sqrt[n]{a^m},\qquad a^{-n}=\frac{1}{a^n}`, r`$a>0$; $n$ – naturaalarv`, "Juurte teisendamine astmeteks enne tuletise või integraali võtmist."),
    f("logdef", 1, "Logaritmi definitsioon", r`\log_a b=c\iff a^c=b`, r`$a>0$, $a\neq1$, $b>0$`, "Eksponentvõrrandi lahendamine: tundmatu tuuakse astendajast alla.", {
      c: { q: "Lahenda võrrand {a}ˣ = {b}. Leia x.", v: { a: [2, 9, 1], b: [10, 200, 5] }, f: (v) => Math.log(v.b) / Math.log(v.a), u: "" },
    }),
    f("logreeglid", 1, "Logaritmi reeglid", r`\log(xy)=\log x+\log y,\quad \log\frac{x}{y}=\log x-\log y,\quad \log x^k=k\log x`, r`$x,y>0$, kõigil sama alus`, "Logaritmvõrrandid, pH arvutused, andmete lineariseerimine.", {
      d: [["Olgu $x=a^m$ ja $y=a^n$, seega $m=\\log_a x$, $n=\\log_a y$.", r`xy=a^{m+n}`], ["Võta logaritm alusel $a$.", r`\log_a(xy)=m+n=\log_a x+\log_a y`]],
    }),
    f("logalus", 1, "Logaritmi aluse vahetus", r`\log_a b=\frac{\log_c b}{\log_c a}`, r`$c$ – uus alus, nt 10 või $e$`, "Suvalise alusega logaritmi arvutamine kalkulaatoril.", {
      d: [["Olgu $x=\\log_a b$, seega $a^x=b$. Võta logaritm alusel $c$.", r`x\log_c a=\log_c b`], ["Avalda $x$.", r`x=\frac{\log_c b}{\log_c a}`]],
    }),
    f("liitintress", 1, "Liitprotsendi valem", r`A=A_0\left(1+\frac{p}{100}\right)^n`, r`$A_0$ – algväärtus, $p$ – muutus protsentides perioodi kohta, $n$ – perioodide arv`, "Hoiused, laenud, rahvastik. Kahanemisel on p negatiivne.", {
      c: { q: "Hoiusele pannakse {A} eurot, aastaintress on {p}%. Kui palju raha on seal {n} aasta pärast?", v: { A: [500, 3000, 100], p: [2, 8, 0.5], n: [2, 10, 1] }, f: (v) => v.A * (1 + v.p / 100) ** v.n, u: "€" },
    }),
    f("absvorratus", 1, "Kolmnurga võrratus", r`|a+b|\le|a|+|b|`, r`$a,b$ – reaalarvud, kompleksarvud või vektorid`, "Hinnangud analüüsis, piirväärtuse tõestused, vektorite summa pikkus."),
  ]),

  section("mat", "vorr", "Võrratused", [
    f("amgm", 2, "Aritmeetilise ja geomeetrilise keskmise võrratus", r`\frac{x_1+\dots+x_n}{n}\ge\sqrt[n]{x_1x_2\cdots x_n}`, r`$x_i\ge0$. Võrdus kehtib siis, kui kõik $x_i$ on võrdsed`, "Kõige sagedasem olümpiaadivõrratus. Ka miinimumi leidmine ilma tuletiseta: x + 1/x ≥ 2.", {
      d: [["Kahe arvu korral alusta ruudust, mis pole kunagi negatiivne.", r`(\sqrt a-\sqrt b)^2\ge0`], ["Ava sulud.", r`a+b\ge2\sqrt{ab}`], ["Üldjuht tuleb induktsiooniga või Jenseni võrratusest nõgusa funktsiooni $\\ln x$ jaoks.", r`\ln\frac{x_1+\dots+x_n}{n}\ge\frac{\ln x_1+\dots+\ln x_n}{n}`]],
      c: { q: "Leia avaldise x + {a}/x vähim väärtus, kui x > 0.", v: { a: [2, 50, 1] }, f: (v) => 2 * Math.sqrt(v.a), u: "" },
    }),
    f("keskmised", 2, "Keskmiste ahel", r`\frac{2}{\frac1a+\frac1b}\le\sqrt{ab}\le\frac{a+b}{2}\le\sqrt{\frac{a^2+b^2}{2}}`, r`$a,b>0$. Vasakult: harmooniline, geomeetriline, aritmeetiline ja ruutkeskmine`, "Hinnangute ahel olümpiaadidel. Harmooniline keskmine on ka keskmine kiirus, kui teepooled on võrdsed.", {
      c: { q: "Auto sõidab pool teest kiirusega {a} km/h ja teise poole kiirusega {b} km/h. Leia keskmine kiirus.", v: { a: [40, 60, 5], b: [70, 110, 5] }, f: (v) => (2 * v.a * v.b) / (v.a + v.b), u: "km/h" },
    }),
    f("cs", 2, "Cauchy–Schwarzi võrratus", r`\left(\sum a_ib_i\right)^2\le\left(\sum a_i^2\right)\left(\sum b_i^2\right)`, r`$a_i,b_i$ – reaalarvud. Võrdus kehtib, kui jadad on võrdelised`, "Võrratuste tõestamine, vektorite nurk, tõenäosusteoorias korrelatsioon |ρ| ≤ 1.", {
      d: [["Vaata ruutude summat iga $t$ korral.", r`\sum(a_it-b_i)^2\ge0`], ["See on $t$ suhtes ruutkolmliige, mis pole kunagi negatiivne.", r`t^2\sum a_i^2-2t\sum a_ib_i+\sum b_i^2\ge0`], ["Seega ei saa diskriminant olla positiivne.", r`4\left(\sum a_ib_i\right)^2-4\sum a_i^2\sum b_i^2\le0`]],
    }),
    f("titu", 2, "Titu lemma (Engeli kuju)", r`\frac{a_1^2}{b_1}+\dots+\frac{a_n^2}{b_n}\ge\frac{(a_1+\dots+a_n)^2}{b_1+\dots+b_n}`, r`$b_i>0$`, "Murdudega võrratused, kus lugejates on ruudud või neid saab tekitada.", {
      d: [["Rakenda Cauchy–Schwarzi arvudele $a_i/\\sqrt{b_i}$ ja $\\sqrt{b_i}$.", r`\left(\sum a_i\right)^2\le\sum\frac{a_i^2}{b_i}\cdot\sum b_i`], ["Jaga summaga $b_1+\\dots+b_n$."]],
    }),
    f("bernoulli", 2, "Bernoulli võrratus", r`(1+x)^n\ge1+nx`, r`$x\ge-1$, $n$ – naturaalarv`, "Kiired hinnangud astmetele, induktsiooni klassikaline näide.", {
      d: [["Kehtib, kui $n=1$. Oletame, et kehtib $n$ korral, ja korrutame arvuga $1+x\\ge0$.", r`(1+x)^{n+1}\ge(1+nx)(1+x)`], ["Ava sulud, liige $nx^2$ pole negatiivne.", r`1+(n+1)x+nx^2\ge1+(n+1)x`]],
    }),
    f("jensen", 2, "Jenseni võrratus", r`\varphi\left(\frac{x_1+\dots+x_n}{n}\right)\le\frac{\varphi(x_1)+\dots+\varphi(x_n)}{n}`, r`$\varphi$ – kumer funktsioon ($\varphi''\ge0$). Nõgusa korral on märk vastupidi`, "Paljud võrratused korraga, nt kolmnurga nurkade siinuste summa hinnang. Tõenäosuses: φ(EX) ≤ Eφ(X)."),
    f("umber", 2, "Ümberjärjestusvõrratus", r`\sum a_ib_{n+1-i}\le\sum a_ib_{\sigma(i)}\le\sum a_ib_i`, r`$a_1\le\dots\le a_n$, $b_1\le\dots\le b_n$, $\sigma$ – suvaline järjestus`, "Sümmeetrilised võrratused: samas järjekorras jadade korrutiste summa on suurim."),
  ]),

  section("mat", "jada", "Jadad ja summad", [
    f("aritm", 1, "Aritmeetiline jada", r`a_n=a_1+(n-1)d,\qquad S_n=\frac{a_1+a_n}{2}\,n`, r`$d$ – jada vahe, $n$ – liikme number, $S_n$ – esimese $n$ liikme summa`, "Ühtlaselt kasvavad suurused, summa 1 + 2 + … + n = n(n+1)/2.", {
      d: [["Kirjuta summa kaks korda, teisel korral tagurpidi.", r`2S_n=(a_1+a_n)+(a_2+a_{n-1})+\dots+(a_n+a_1)`], ["Iga paar on sama suur ja paare on $n$.", r`2S_n=n(a_1+a_n)`]],
      c: { q: "Aritmeetilises jadas a₁ = {a} ja d = {d}. Leia esimese {n} liikme summa.", v: { a: [1, 10, 1], d: [2, 7, 1], n: [8, 30, 1] }, f: (v) => ((2 * v.a + (v.n - 1) * v.d) / 2) * v.n, u: "" },
    }),
    f("geom", 1, "Geomeetriline jada", r`a_n=a_1q^{n-1},\qquad S_n=a_1\frac{q^n-1}{q-1}`, r`$q\neq1$ – jada tegur, $n$ – liikme number`, "Korduv korrutamine: laenumaksed, bakterite paljunemine.", {
      d: [["Korruta summa teguriga $q$.", r`qS_n=a_1q+a_1q^2+\dots+a_1q^n`], ["Lahuta esialgne summa, keskmised liikmed kaovad.", r`qS_n-S_n=a_1q^n-a_1`]],
      c: { q: "Geomeetrilises jadas a₁ = {a} ja q = {q}. Leia esimese {n} liikme summa.", v: { a: [1, 6, 1], q: [2, 3, 1], n: [4, 8, 1] }, f: (v) => (v.a * (v.q ** v.n - 1)) / (v.q - 1), u: "" },
    }),
    f("geomlopmatu", 1, "Hääbuva geomeetrilise jada summa", r`S=\sum_{k=0}^{\infty}a_1q^k=\frac{a_1}{1-q}`, r`$|q|<1$`, "Perioodilised kümnendmurrud, lõpmatud protsessid (põrkav pall), võimsusread.", {
      d: [["Võta lõpliku summa valem.", r`S_n=a_1\frac{1-q^n}{1-q}`], ["Kui $|q|<1$, siis $q^n$ läheneb nullile.", r`\lim_{n\to\infty}S_n=\frac{a_1}{1-q}`]],
      c: { q: "Leia lõpmatu geomeetrilise jada summa, kui a₁ = {a} ja q = {q}.", v: { a: [1, 20, 1], q: [0.1, 0.9, 0.1] }, f: (v) => v.a / (1 - v.q), u: "" },
    }),
    f("ruutudesumma", 2, "Ruutude summa", r`\sum_{k=1}^{n}k^2=\frac{n(n+1)(2n+1)}{6}`, r`$n$ – naturaalarv`, "Riemanni summad, inertsimomendi arvutused, loendamisülesanded.", {
      d: [["Summeeri samasus $(k+1)^3-k^3=3k^2+3k+1$, vasak pool teleskoobib.", r`(n+1)^3-1=3\sum k^2+3\cdot\frac{n(n+1)}{2}+n`], ["Avalda $\\sum k^2$ ja tegurda.", r`\sum k^2=\frac{n(n+1)(2n+1)}{6}`]],
      c: { q: "Leia summa 1² + 2² + … + {n}².", v: { n: [8, 40, 1] }, f: (v) => (v.n * (v.n + 1) * (2 * v.n + 1)) / 6, u: "" },
    }),
    f("kuupidesumma", 2, "Kuupide summa", r`\sum_{k=1}^{n}k^3=\left(\frac{n(n+1)}{2}\right)^2`, r`$n$ – naturaalarv`, "Ilus fakt olümpiaadiks: kuupide summa on arvude summa ruut."),
    f("teleskoop", 2, "Teleskoopsumma", r`\sum_{k=1}^{n}\frac{1}{k(k+1)}=1-\frac{1}{n+1}`, r`Idee: $\frac{1}{k(k+1)}=\frac1k-\frac1{k+1}$`, "Kui liikme saab kirjutada kahe naabri vahena, jäävad alles ainult otsad.", {
      d: [["Lahuta liige osamurdudeks.", r`\frac1{k(k+1)}=\frac1k-\frac1{k+1}`], ["Kirjuta summa välja, naabrid taanduvad.", r`\left(1-\tfrac12\right)+\left(\tfrac12-\tfrac13\right)+\dots+\left(\tfrac1n-\tfrac1{n+1}\right)`]],
    }),
    f("rekursioon", 2, "Teist järku lineaarne rekursioon", r`x_{n+2}=p\,x_{n+1}+q\,x_n\;\Rightarrow\;x_n=A\lambda_1^n+B\lambda_2^n`, r`$\lambda_1\neq\lambda_2$ on võrrandi $\lambda^2=p\lambda+q$ lahendid; $A,B$ leitakse algliikmetest`, "Fibonacci jada, loendamisülesanded. Võrdsete lahendite korral on kuju (A + Bn)λⁿ.", {
      d: [["Otsi lahendit kujul $x_n=\\lambda^n$ ja jaga $\\lambda^n$-ga.", r`\lambda^2=p\lambda+q`], ["Võrrand on lineaarne, seega on lahend ka kahe lahendi summa.", r`x_n=A\lambda_1^n+B\lambda_2^n`]],
    }),
    f("binet", 2, "Fibonacci arvud (Binet' valem)", r`F_n=\frac{1}{\sqrt5}\left[\left(\frac{1+\sqrt5}{2}\right)^n-\left(\frac{1-\sqrt5}{2}\right)^n\right]`, r`$F_1=F_2=1$, $F_{n+2}=F_{n+1}+F_n$`, "Fibonacci arvu leidmine otse ja kasvukiiruse hindamine (kuldlõige).")
  ]),

  section("mat", "trig", "Trigonomeetria", [
    f("pohi", 1, "Põhisamasus", r`\sin^2\alpha+\cos^2\alpha=1`, r`$\alpha$ – suvaline nurk`, "Ühe funktsiooni leidmine teise kaudu, võrrandite lihtsustamine.", {
      d: [["Võta ühikringi punkt nurgaga $\\alpha$: koordinaadid on $(\\cos\\alpha,\\sin\\alpha)$."], ["Punkti kaugus keskpunktist on 1, kasuta Pythagorase teoreemi.", r`\cos^2\alpha+\sin^2\alpha=1`]],
    }),
    f("tan", 1, "Tangens", r`\tan\alpha=\frac{\sin\alpha}{\cos\alpha},\qquad 1+\tan^2\alpha=\frac{1}{\cos^2\alpha}`, r`$\cos\alpha\neq0$`, "Kalde tõus, võrrandid, integraalid. Teine kuju tuleb põhisamasuse jagamisel cos²α-ga."),
    f("sinsumma", 1, "Summa ja vahe siinus", r`\sin(\alpha\pm\beta)=\sin\alpha\cos\beta\pm\cos\alpha\sin\beta`, r`$\alpha,\beta$ – nurgad`, "Täpsed väärtused (sin 75°), lainete liitumine, siinuse tuletise tõestus.", {
      d: [["Kirjuta Euleri valem summa jaoks.", r`e^{i(\alpha+\beta)}=e^{i\alpha}e^{i\beta}`], ["Korruta parem pool läbi.", r`(\cos\alpha+i\sin\alpha)(\cos\beta+i\sin\beta)`], ["Võrdle imaginaarosi.", r`\sin(\alpha+\beta)=\sin\alpha\cos\beta+\cos\alpha\sin\beta`]],
    }),
    f("cossumma", 1, "Summa ja vahe koosinus", r`\cos(\alpha\pm\beta)=\cos\alpha\cos\beta\mp\sin\alpha\sin\beta`, r`$\alpha,\beta$ – nurgad`, "Täpsed väärtused, faasinihkega võnkumised, pööramise maatriks."),
    f("tansumma", 1, "Summa ja vahe tangens", r`\tan(\alpha\pm\beta)=\frac{\tan\alpha\pm\tan\beta}{1\mp\tan\alpha\tan\beta}`, r`Tangensid peavad olemas olema`, "Kahe sirge vaheline nurk, kui tõusud on teada."),
    f("kahekordne", 1, "Kahekordne nurk", r`\begin{aligned}\sin2\alpha&=2\sin\alpha\cos\alpha\\ \cos2\alpha&=\cos^2\alpha-\sin^2\alpha=2\cos^2\alpha-1=1-2\sin^2\alpha\end{aligned}`, r`$\alpha$ – nurk`, "Trigonomeetrilised võrrandid, viskekaugus v²·sin 2α/g, integraalid.", {
      d: [["Pane summa valemites $\\beta=\\alpha$.", r`\sin2\alpha=\sin\alpha\cos\alpha+\cos\alpha\sin\alpha`], ["Teised koosinuse kujud saad põhisamasusega.", r`\cos^2\alpha-(1-\cos^2\alpha)=2\cos^2\alpha-1`]],
    }),
    f("poolnurk", 1, "Poolnurk ja astme alandamine", r`\sin^2\frac{\alpha}{2}=\frac{1-\cos\alpha}{2},\qquad\cos^2\frac{\alpha}{2}=\frac{1+\cos\alpha}{2}`, r`$\alpha$ – nurk`, "Integraalid ∫sin²x dx, vahelduvvoolu efektiivväärtus.", {
      d: [["Võta $\\cos2x=1-2\\sin^2x$ ja pane $x=\\alpha/2$.", r`\cos\alpha=1-2\sin^2\frac\alpha2`], ["Avalda siinuse ruut.", r`\sin^2\frac\alpha2=\frac{1-\cos\alpha}{2}`]],
    }),
    f("summakorrutis", 2, "Summa korrutiseks", r`\begin{aligned}\sin\alpha+\sin\beta&=2\sin\tfrac{\alpha+\beta}{2}\cos\tfrac{\alpha-\beta}{2}\\ \cos\alpha+\cos\beta&=2\cos\tfrac{\alpha+\beta}{2}\cos\tfrac{\alpha-\beta}{2}\end{aligned}`, r`$\alpha,\beta$ – nurgad`, "Võrrandid kujul korrutis = 0, lainete interferents ja tuiklemine.", {
      d: [["Tähista $x=\\frac{\\alpha+\\beta}2$, $y=\\frac{\\alpha-\\beta}2$, siis $\\alpha=x+y$, $\\beta=x-y$."], ["Liida kaks summavalemit, teine liige kaob.", r`\sin(x+y)+\sin(x-y)=2\sin x\cos y`]],
    }),
    f("korrutissumma", 2, "Korrutis summaks", r`\begin{aligned}\sin\alpha\cos\beta&=\tfrac12[\sin(\alpha+\beta)+\sin(\alpha-\beta)]\\ \cos\alpha\cos\beta&=\tfrac12[\cos(\alpha-\beta)+\cos(\alpha+\beta)]\\ \sin\alpha\sin\beta&=\tfrac12[\cos(\alpha-\beta)-\cos(\alpha+\beta)]\end{aligned}`, r`$\alpha,\beta$ – nurgad`, "Trigonomeetrilised integraalid, Fourier' rea kordajad, signaalide segamine."),
    f("kolmekordne", 2, "Kolmekordne nurk", r`\sin3\alpha=3\sin\alpha-4\sin^3\alpha,\qquad\cos3\alpha=4\cos^3\alpha-3\cos\alpha`, r`$\alpha$ – nurk`, "Kuupvõrrandi trigonomeetriline lahendamine, olümpiaadigeomeetria."),
    f("abinurk", 1, "Abinurga valem", r`a\sin x+b\cos x=\sqrt{a^2+b^2}\,\sin(x+\varphi)`, r`$\cos\varphi=\frac{a}{\sqrt{a^2+b^2}}$, $\sin\varphi=\frac{b}{\sqrt{a^2+b^2}}$`, "Avaldise suurim ja vähim väärtus, kahe samasagedusliku võnkumise liitmine.", {
      c: { q: "Leia avaldise {a}·sin x + {b}·cos x suurim väärtus.", v: { a: [2, 12, 1], b: [2, 12, 1] }, f: (v) => Math.hypot(v.a, v.b), u: "" },
    }),
    f("weier", 2, "Universaalne asendus", r`t=\tan\frac x2:\quad\sin x=\frac{2t}{1+t^2},\;\cos x=\frac{1-t^2}{1+t^2},\;dx=\frac{2\,dt}{1+t^2}`, r`$x\neq\pi+2\pi k$`, "Muudab trigonomeetrilise integraali või võrrandi murdavaldiseks."),
  ]),

  section("mat", "plan", "Tasandigeomeetria", [
    f("pyth", 1, "Pythagorase teoreem", r`a^2+b^2=c^2`, r`$a,b$ – kaatetid, $c$ – hüpotenuus`, "Täisnurkne kolmnurk, kaugused, vektori pikkus.", {
      d: [["Pane neli võrdset täisnurkset kolmnurka ruutu küljega $a+b$. Keskele jääb ruut küljega $c$.", r`(a+b)^2=4\cdot\frac{ab}{2}+c^2`], ["Ava sulud ja lihtsusta.", r`a^2+b^2=c^2`]],
      c: { q: "Täisnurkse kolmnurga kaatetid on {a} cm ja {b} cm. Leia hüpotenuus.", v: { a: [2, 15, 1], b: [2, 15, 1] }, f: (v) => Math.hypot(v.a, v.b), u: "cm" },
    }),
    f("eukleides", 1, "Eukleidese ja kõrguse teoreem", r`a^2=f\,c,\qquad b^2=g\,c,\qquad h^2=f\,g`, r`$h$ – hüpotenuusile tõmmatud kõrgus, $f,g$ – kaatetite $a,b$ projektsioonid hüpotenuusil`, "Täisnurkse kolmnurga lõikude leidmine.", {
      d: [["Kõrgus jagab kolmnurga kaheks, mis on suure kolmnurgaga sarnased.", r`\frac{a}{c}=\frac{f}{a}`], ["Väikesed kolmnurgad on sarnased ka omavahel.", r`\frac{h}{f}=\frac{g}{h}`]],
    }),
    f("siinus", 1, "Siinusteoreem", r`\frac{a}{\sin\alpha}=\frac{b}{\sin\beta}=\frac{c}{\sin\gamma}=2R`, r`$\alpha,\beta,\gamma$ – külgede $a,b,c$ vastasnurgad, $R$ – ümberringjoone raadius`, "Kolmnurga lahendamine, kui on teada külg ja kaks nurka.", {
      d: [["Tõmba ümberringjoone diameeter ühest tipust. Tekib täisnurkne kolmnurk hüpotenuusiga $2R$."], ["Samale kaarele toetuvad piirdenurgad on võrdsed.", r`\sin\alpha=\frac{a}{2R}`]],
      c: { q: "Kolmnurgas a = {a} cm, α = {A}° ja β = {B}°. Leia külg b.", v: { a: [4, 15, 1], A: [30, 80, 5], B: [30, 80, 5] }, f: (v) => (v.a * Math.sin(v.B * rad)) / Math.sin(v.A * rad), u: "cm" },
    }),
    f("koosinus", 1, "Koosinusteoreem", r`c^2=a^2+b^2-2ab\cos\gamma`, r`$\gamma$ – külgede $a$ ja $b$ vaheline nurk`, "Kolmnurga lahendamine, kui on teada kaks külge ja nendevaheline nurk või kõik küljed.", {
      d: [["Kirjuta kolmas külg vektorina.", r`\vec c=\vec a-\vec b`], ["Korruta skalaarselt iseendaga.", r`|\vec c|^2=|\vec a|^2-2\vec a\cdot\vec b+|\vec b|^2`], ["Skalaarkorrutis on $ab\\cos\\gamma$.", r`c^2=a^2+b^2-2ab\cos\gamma`]],
      c: { q: "Kolmnurga küljed on {a} cm ja {b} cm, nende vaheline nurk on {g}°. Leia kolmas külg.", v: { a: [3, 12, 1], b: [3, 12, 1], g: [40, 130, 10] }, f: (v) => Math.sqrt(v.a ** 2 + v.b ** 2 - 2 * v.a * v.b * Math.cos(v.g * rad)), u: "cm" },
    }),
    f("pindala", 1, "Kolmnurga pindala", r`S=\frac{ah_a}{2}=\frac12ab\sin\gamma=rp=\frac{abc}{4R}`, r`$h_a$ – küljele $a$ tõmmatud kõrgus, $p=\frac{a+b+c}2$ – poolümbermõõt, $r$, $R$ – sise- ja ümberringjoone raadius`, "Vali kuju selle järgi, mis on antud. Eri kujude võrdsustamine annab r või R.", {
      d: [["Kõrgus küljele $a$ on $b\\sin\\gamma$.", r`S=\frac12a\cdot b\sin\gamma`], ["Asenda siinusteoreemist $\\sin\\gamma=c/2R$.", r`S=\frac{abc}{4R}`], ["Siseringjoone keskpunktist vaadates on kolm kolmnurka kõrgusega $r$.", r`S=\frac{ar+br+cr}{2}=rp`]],
      c: { q: "Kolmnurga küljed on {a} cm ja {b} cm, nendevaheline nurk on {g}°. Leia pindala.", v: { a: [3, 15, 1], b: [3, 15, 1], g: [30, 150, 10] }, f: (v) => 0.5 * v.a * v.b * Math.sin(v.g * rad), u: "cm²" },
    }),
    f("heron", 1, "Heroni valem", r`S=\sqrt{p(p-a)(p-b)(p-c)}`, r`$p=\frac{a+b+c}{2}$ – poolümbermõõt`, "Pindala ainult külgede järgi.", {
      d: [["Alusta pindalast ja põhisamasusest.", r`16S^2=4a^2b^2(1-\cos^2\gamma)`], ["Asenda koosinusteoreemist $2ab\\cos\\gamma=a^2+b^2-c^2$.", r`16S^2=4a^2b^2-(a^2+b^2-c^2)^2`], ["Tegurda kaks korda ruutude vahe valemiga.", r`16S^2=(a+b+c)(a+b-c)(a-b+c)(-a+b+c)`], ["Asenda $a+b+c=2p$ jne.", r`S^2=p(p-a)(p-b)(p-c)`]],
      c: { q: "Kolmnurga küljed on {a} cm, {b} cm ja {c} cm. Leia pindala.", v: { a: [7, 10, 1], b: [7, 10, 1], c: [4, 12, 1] }, f: (v) => { const p = (v.a + v.b + v.c) / 2; return Math.sqrt(p * (p - v.a) * (p - v.b) * (p - v.c)); }, u: "cm²" },
    }),
    f("mediaan", 2, "Mediaani pikkus", r`m_a^2=\frac{2b^2+2c^2-a^2}{4}`, r`$m_a$ – küljele $a$ tõmmatud mediaan`, "Mediaaniga ülesanded; tuleb rööpküliku samasusest või Stewarti teoreemist."),
    f("poolitaja", 1, "Nurgapoolitaja omadus", r`\frac{BD}{DC}=\frac{AB}{AC}`, r`$AD$ – tipu $A$ nurgapoolitaja, $D$ asub küljel $BC$`, "Külje jaotuse leidmine, sagedane samm olümpiaadigeomeetrias.", {
      d: [["Võrdle kolmnurkade $ABD$ ja $ACD$ pindalasid. Neil on sama kõrgus tipust $A$.", r`\frac{S_{ABD}}{S_{ACD}}=\frac{BD}{DC}`], ["Samas on nurk tipus $A$ mõlemal võrdne.", r`\frac{S_{ABD}}{S_{ACD}}=\frac{AB\cdot AD\sin\frac\alpha2}{AC\cdot AD\sin\frac\alpha2}=\frac{AB}{AC}`]],
    }),
    f("stewart", 2, "Stewarti teoreem", r`b^2m+c^2n=a(d^2+mn)`, r`Lõik $AD=d$ jagab külje $a$ osadeks $BD=m$, $DC=n$; $c=AB$, $b=AC$`, "Suvalise tipust tõmmatud lõigu pikkus.", {
      d: [["Kirjuta koosinusteoreem mõlemale väikesele kolmnurgale. Nurgad punktis $D$ annavad kokku 180°.", r`\begin{aligned}c^2&=d^2+m^2-2dm\cos\theta\\ b^2&=d^2+n^2+2dn\cos\theta\end{aligned}`], ["Korruta esimene $n$-ga, teine $m$-ga ja liida.", r`c^2n+b^2m=(m+n)(d^2+mn)`]],
    }),
    f("ceva", 2, "Ceva teoreem", r`\frac{AF}{FB}\cdot\frac{BD}{DC}\cdot\frac{CE}{EA}=1`, r`$D,E,F$ asuvad külgedel $BC,CA,AB$; sirged $AD,BE,CF$ lõikuvad ühes punktis`, "Tõestamaks, et kolm sirget lõikuvad ühes punktis.", {
      d: [["Olgu $P$ lõikepunkt. Suhe küljel on võrdne pindalade suhtega.", r`\frac{BD}{DC}=\frac{S_{ABP}}{S_{CAP}}`], ["Kirjuta sama teistele külgedele ja korruta, pindalad taanduvad.", r`\frac{S_{CAP}}{S_{BCP}}\cdot\frac{S_{ABP}}{S_{CAP}}\cdot\frac{S_{BCP}}{S_{ABP}}=1`]],
    }),
    f("menelaos", 2, "Menelaose teoreem", r`\frac{AF}{FB}\cdot\frac{BD}{DC}\cdot\frac{CE}{EA}=1`, r`Sirge lõikab kolmnurga külgi või nende pikendusi punktides $D,E,F$ (pikkused ilma märgita)`, "Tõestamaks, et kolm punkti asuvad ühel sirgel. Suundade arvestamisel on korrutis −1."),
    f("ptolemaios", 2, "Ptolemaiose teoreem", r`AC\cdot BD=AB\cdot CD+BC\cdot DA`, r`$ABCD$ – kõõlnelinurk (kõik tipud ringjoonel)`, "Kõõlnelinurga diagonaalid. Suvalise nelinurga korral kehtib ≤.", {
      d: [["Vali diagonaalil $BD$ punkt $K$ nii, et $\\angle BAK=\\angle CAD$."], ["Kolmnurgad $ABK$ ja $ACD$ on sarnased.", r`BK=\frac{AB\cdot CD}{AC}`], ["Ka $AKD$ ja $ABC$ on sarnased.", r`KD=\frac{BC\cdot DA}{AC}`], ["Liida: $BK+KD=BD$.", r`AC\cdot BD=AB\cdot CD+BC\cdot DA`]],
    }),
    f("punktiaste", 2, "Punkti aste ringjoone suhtes", r`PA\cdot PB=PC\cdot PD=|PO^2-R^2|`, r`Punkti $P$ läbivad sirged lõikavad ringjoont punktides $A,B$ ja $C,D$. Puutuja korral $PT^2=PA\cdot PB$`, "Kõõlud, lõikajad ja puutujad. Üks olümpiaadigeomeetria põhivõtteid.", {
      d: [["Kolmnurgad $PAC$ ja $PDB$ on sarnased, sest samale kaarele toetuvad piirdenurgad on võrdsed.", r`\frac{PA}{PD}=\frac{PC}{PB}`], ["Korruta risti.", r`PA\cdot PB=PC\cdot PD`]],
    }),
    f("piirdenurk", 1, "Piirdenurk ja kesknurk", r`\angle_{\text{piirde}}=\frac12\,\angle_{\text{kesk}}`, r`Mõlemad nurgad toetuvad samale kaarele`, "Ringjoone nurgad. Diameetrile toetuv piirdenurk on 90° (Thalese teoreem)."),
    f("ring", 1, "Ring, sektor ja kaar", r`C=2\pi r,\qquad S=\pi r^2,\qquad l=r\varphi,\qquad S_{\text{sektor}}=\frac{r^2\varphi}{2}`, r`$\varphi$ – kesknurk radiaanides, $l$ – kaare pikkus`, "Ringi osad, ringliikumine. Kraadidest radiaanidesse: korruta π/180.", {
      c: { q: "Ringi raadius on {r} cm, sektori kesknurk on {g}°. Leia sektori pindala.", v: { r: [2, 12, 1], g: [30, 300, 15] }, f: (v) => (v.r ** 2 * v.g * rad) / 2, u: "cm²" },
    }),
    f("nelinurgad", 1, "Nelinurkade pindalad", r`S_{\text{trapets}}=\frac{a+b}{2}h,\quad S_{\text{romb}}=\frac{d_1d_2}{2},\quad S_{\text{rööpkülik}}=ab\sin\alpha`, r`$a,b$ – küljed (trapetsil alused), $h$ – kõrgus, $d_1,d_2$ – diagonaalid`, "Kujundite pindalad, trapetsivalem arvulises integreerimises."),
    f("brahma", 2, "Brahmagupta valem", r`S=\sqrt{(p-a)(p-b)(p-c)(p-d)}`, r`Kõõlnelinurk külgedega $a,b,c,d$; $p$ – poolümbermõõt`, "Kõõlnelinurga pindala. Kui d = 0, saad Heroni valemi."),
    f("euler", 2, "Euleri valem kolmnurgas", r`OI^2=R(R-2r)`, r`$O$, $I$ – ümber- ja siseringjoone keskpunktid, $R$, $r$ – raadiused`, "Annab kohe võrratuse R ≥ 2r."),
    f("pick", 2, "Picki valem", r`S=I+\frac{B}{2}-1`, r`Hulknurga tipud on ruudustiku punktides; $I$ – seesmiste, $B$ – rajapunktide arv`, "Hulknurga pindala ruudulisel paberil.", {
      c: { q: "Ruudustikul oleva hulknurga sees on {i} punkti ja rajal {b} punkti. Leia pindala.", v: { i: [3, 30, 1], b: [4, 20, 1] }, f: (v) => v.i + v.b / 2 - 1, u: "" },
    }),
  ]),

  section("mat", "ruum", "Ruumigeomeetria", [
    f("prisma", 1, "Prisma ja silinder", r`V=S_ph,\qquad V_{\text{silinder}}=\pi r^2h,\qquad S_k=2\pi rh`, r`$S_p$ – põhja pindala, $h$ – kõrgus, $S_k$ – silindri külgpindala`, "Anumate ruumalad, torud."),
    f("pyramiid", 1, "Püramiid ja koonus", r`V=\frac13S_ph,\qquad V_{\text{koonus}}=\frac13\pi r^2h,\qquad S_k=\pi rm`, r`$m$ – koonuse moodustaja, $S_p$ – põhja pindala`, "Teravikuga kehad.", {
      d: [["Lõige kaugusel $x$ tipust on põhjaga sarnane.", r`S(x)=S_p\frac{x^2}{h^2}`], ["Liida õhukesed kihid integraaliga.", r`V=\int_0^hS_p\frac{x^2}{h^2}\,dx=\frac{S_ph}{3}`]],
      c: { q: "Koonuse põhja raadius on {r} cm ja kõrgus {h} cm. Leia ruumala.", v: { r: [2, 9, 1], h: [3, 15, 1] }, f: (v) => (Math.PI * v.r ** 2 * v.h) / 3, u: "cm³" },
    }),
    f("kera", 1, "Kera", r`V=\frac43\pi r^3,\qquad S=4\pi r^2`, r`$r$ – kera raadius`, "Planeedid, tilgad, Gaussi seadus. Pindala on ruumala tuletis raadiuse järgi.", {
      d: [["Kihi raadius kõrgusel $x$ on $\\sqrt{r^2-x^2}$.", r`V=\int_{-r}^{r}\pi(r^2-x^2)\,dx`], ["Arvuta integraal.", r`\pi\left(2r^3-\frac{2r^3}{3}\right)=\frac43\pi r^3`]],
      c: { q: "Kera raadius on {r} cm. Leia ruumala.", v: { r: [1, 10, 0.5] }, f: (v) => (4 / 3) * Math.PI * v.r ** 3, u: "cm³" },
    }),
    f("tyvi", 1, "Tüvipüramiid ja tüvikoonus", r`V=\frac h3\left(S_1+\sqrt{S_1S_2}+S_2\right)`, r`$S_1,S_2$ – põhjade pindalad, $h$ – kõrgus. Koonusel $V=\frac{\pi h}{3}(R^2+Rr+r^2)$`, "Ämber, lambivari, lõigatud püramiid."),
    f("eulerp", 2, "Euleri hulktahuka valem", r`V-E+F=2`, r`$V$ – tippude, $E$ – servade, $F$ – tahkude arv (kumer hulktahukas või tasandiline sidus graaf)`, "Hulktahukad, graafiteooria, olümpiaadi tõestusülesanded."),
    f("pappus", 3, "Pappuse–Guldini teoreemid", r`V=2\pi\bar y\,S,\qquad S_{\text{pind}}=2\pi\bar y\,L`, r`$\bar y$ – kujundi (joone) raskuskeskme kaugus pöörlemisteljest, $S$ – pindala, $L$ – joone pikkus`, "Pöördkehad ilma integraalita, nt toor: V = 2π²Rr². Saab ka vastupidi raskuskeskme leida."),
  ]),

  section("mat", "anal", "Koordinaadid ja vektorid", [
    f("kaugus", 1, "Kahe punkti kaugus", r`d=\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}`, r`$(x_1,y_1)$, $(x_2,y_2)$ – punktid; ruumis lisandub $(z_2-z_1)^2$`, "Lõigu pikkus, ringjoone võrrand.", {
      c: { q: "Leia punktide (1; {a}) ja ({b}; 2) vaheline kaugus.", v: { a: [4, 12, 1], b: [3, 12, 1] }, f: (v) => Math.hypot(v.b - 1, v.a - 2), u: "" },
    }),
    f("sirge", 1, "Sirge võrrand", r`y-y_1=k(x-x_1),\qquad k=\frac{y_2-y_1}{x_2-x_1}`, r`$k$ – tõus, $(x_1,y_1)$ – punkt sirgel`, "Puutuja võrrand, lineaarne sõltuvus. Ristuvatel sirgetel k₁k₂ = −1."),
    f("punktsirge", 1, "Punkti kaugus sirgest", r`d=\frac{|Ax_0+By_0+C|}{\sqrt{A^2+B^2}}`, r`Sirge $Ax+By+C=0$, punkt $(x_0,y_0)$. Tasandi jaoks lisandub $Cz_0$ analoogselt`, "Kõrguse leidmine, ringjoone ja sirge vastastikune asend.", {
      d: [["Sirge normaal on $\\vec n=(A,B)$. Võta sirgelt punkt $P_1(x_1,y_1)$ ja projitseeri vektor $\\overrightarrow{P_1P_0}$ normaalile.", r`d=\frac{|A(x_0-x_1)+B(y_0-y_1)|}{\sqrt{A^2+B^2}}`], ["Kuna $Ax_1+By_1=-C$, saad valemi.", r`d=\frac{|Ax_0+By_0+C|}{\sqrt{A^2+B^2}}`]],
      c: { q: "Leia punkti ({x}; {y}) kaugus sirgest 3x + 4y + {c} = 0.", v: { x: [1, 9, 1], y: [1, 9, 1], c: [1, 15, 1] }, f: (v) => (3 * v.x + 4 * v.y + v.c) / 5, u: "" },
    }),
    f("skalaar", 1, "Skalaarkorrutis", r`\vec a\cdot\vec b=|\vec a||\vec b|\cos\varphi=a_xb_x+a_yb_y+a_zb_z`, r`$\varphi$ – vektorite vaheline nurk`, "Nurk vektorite vahel, ristseisu kontroll (korrutis 0), töö füüsikas.", {
      c: { q: "Leia vektorite (1; {a}) ja ({b}; 2) skalaarkorrutis.", v: { a: [2, 9, 1], b: [2, 9, 1] }, f: (v) => v.b + 2 * v.a, u: "" },
    }),
    f("vektor", 2, "Vektorkorrutis", r`\vec a\times\vec b=\begin{vmatrix}\vec i&\vec j&\vec k\\ a_x&a_y&a_z\\ b_x&b_y&b_z\end{vmatrix},\qquad|\vec a\times\vec b|=|\vec a||\vec b|\sin\varphi`, r`Tulemus on risti mõlema vektoriga (parema käe reegel)`, "Rööpküliku pindala, tasandi normaal, jõumoment ja Lorentzi jõud."),
    f("sega", 2, "Segakorrutis", r`V=|\vec a\cdot(\vec b\times\vec c)|=\left|\det(\vec a,\vec b,\vec c)\right|`, r`$V$ – vektoritele ehitatud rööptahuka ruumala`, "Tetraeedri ruumala (kuuendik sellest), kontroll, kas vektorid on ühes tasandis."),
    f("bac", 3, "Kahekordne vektorkorrutis", r`\vec a\times(\vec b\times\vec c)=\vec b(\vec a\cdot\vec c)-\vec c(\vec a\cdot\vec b)`, r`Meeldejätmiseks: „bac miinus cab"`, "Elektrodünaamika ja jäiga keha mehaanika teisendused."),
    f("shoelace", 2, "Hulknurga pindala koordinaatidest", r`S=\frac12\left|\sum_{i=1}^{n}(x_iy_{i+1}-x_{i+1}y_i)\right|`, r`Tipud on järjekorras ümber hulknurga; $(x_{n+1},y_{n+1})=(x_1,y_1)$`, "Pindala koordinaatide järgi, programmeerimine, kaardid.", {
      c: { q: "Kolmnurga tipud on (0; 0), ({a}; 1) ja (2; {b}). Leia pindala.", v: { a: [3, 12, 1], b: [3, 12, 1] }, f: (v) => (v.a * v.b - 2) / 2, u: "" },
    }),
    f("ringjoon", 1, "Ringjoone võrrand", r`(x-a)^2+(y-b)^2=r^2`, r`$(a,b)$ – keskpunkt, $r$ – raadius`, "Ringjoone ja sirge lõikepunktid. Üldkujust saad keskpunkti täisruudu eraldamisega."),
    f("ellips", 2, "Ellips", r`\frac{x^2}{a^2}+\frac{y^2}{b^2}=1,\quad c^2=a^2-b^2,\quad e=\frac ca,\quad S=\pi ab`, r`$a\ge b$ – poolteljed, $c$ – fookuse kaugus keskpunktist, $e$ – ekstsentrilisus`, "Planeetide orbiidid. Kaugused fookustest annavad alati kokku 2a."),
    f("hyperbool", 2, "Hüperbool ja parabool", r`\frac{x^2}{a^2}-\frac{y^2}{b^2}=1,\quad c^2=a^2+b^2;\qquad y^2=2px`, r`Asümptoodid $y=\pm\frac bax$; parabooli fookus on $\left(\frac p2,0\right)$`, "Möödalennu trajektoorid, peeglid ja antennid."),
    f("polaar", 2, "Koonuselõige polaarkoordinaatides", r`r=\frac{p}{1+e\cos\varphi}`, r`$p=a(1-e^2)$ ellipsil; $e$ – ekstsentrilisus. $e<1$ ellips, $e=1$ parabool, $e>1$ hüperbool`, "Taevamehaanika: orbiidi võrrand, kus fookuses on täht."),
    f("tasand", 2, "Tasandi võrrand", r`A(x-x_0)+B(y-y_0)+C(z-z_0)=0`, r`$\vec n=(A,B,C)$ – normaalvektor, $(x_0,y_0,z_0)$ – punkt tasandil`, "Ruumigeomeetria arvutuslikult, puutujatasand."),
  ]),

  section("mat", "komb", "Kombinatoorika ja tõenäosus", [
    f("valik", 1, "Permutatsioonid, variatsioonid, kombinatsioonid", r`P_n=n!,\qquad V_n^k=\frac{n!}{(n-k)!},\qquad C_n^k=\binom nk=\frac{n!}{k!(n-k)!}`, r`$n$ – elementide arv, $k$ – valitavate arv. Variatsioonis loeb järjekord, kombinatsioonis mitte`, "Loendamine: mitu järjestust, mitu valikut.", {
      d: [["Esimese koha jaoks on $n$ valikut, teise jaoks $n-1$ jne.", r`V_n^k=n(n-1)\cdots(n-k+1)=\frac{n!}{(n-k)!}`], ["Kui järjekord ei loe, loendasime iga valikut $k!$ korda.", r`C_n^k=\frac{V_n^k}{k!}`]],
      c: { q: "Mitmel viisil saab {n} õpilase hulgast valida {k}-liikmelise võistkonna?", v: { n: [6, 14, 1], k: [2, 5, 1] }, f: (v) => { let c = 1; for (let i = 1; i <= v.k; i++) c = (c * (v.n - v.k + i)) / i; return Math.round(c); }, u: "" },
    }),
    f("binoom", 1, "Newtoni binoomvalem", r`(a+b)^n=\sum_{k=0}^{n}\binom nk a^{n-k}b^k`, r`$\binom nk$ – binoomkordaja (Pascali kolmnurk)`, "Kõrgete astmete avamine. Kui a = b = 1, saad Σ C(n,k) = 2ⁿ.", {
      d: [["Korrutises $(a+b)(a+b)\\cdots(a+b)$ valid igast sulust kas $a$ või $b$."], ["Liige $a^{n-k}b^k$ tekib, kui $k$ sulust valid $b$. Selliseid valikuid on $\\binom nk$."]],
    }),
    f("pascal", 2, "Pascali samasus", r`\binom nk=\binom{n-1}{k-1}+\binom{n-1}{k}`, r`$1\le k\le n-1$`, "Pascali kolmnurk, induktsioon. Tõestus: vaata, kas kindel element on valikus või mitte."),
    f("kordustega", 2, "Pallid ja vaheseinad", r`\binom{n+k-1}{k-1}`, r`Mitmel viisil saab $n$ ühesugust eset jagada $k$ erineva kasti vahel`, "Võrrandi $x_1+\\dots+x_k=n$ mittenegatiivsete täisarvuliste lahendite arv.", {
      d: [["Pane ritta $n$ palli ja $k-1$ vaheseina, mis eraldavad kaste."], ["Järjestus on määratud vaheseinte kohtadega $n+k-1$ koha hulgas.", r`\binom{n+k-1}{k-1}`]],
      c: { q: "Mitmel viisil saab {n} ühesugust kommi jagada 3 lapse vahel (mõni võib ka ilma jääda)?", v: { n: [4, 20, 1] }, f: (v) => ((v.n + 2) * (v.n + 1)) / 2, u: "" },
    }),
    f("sisse", 2, "Sisse- ja väljaarvamine", r`|A\cup B\cup C|=|A|+|B|+|C|-|A\cap B|-|B\cap C|-|C\cap A|+|A\cap B\cap C|`, r`$|A|$ – hulga elementide arv`, "Loendamine, kui omadused kattuvad, nt arvud, mis jaguvad 2, 3 või 5-ga."),
    f("derange", 2, "Korratused", r`D_n=n!\sum_{k=0}^{n}\frac{(-1)^k}{k!}\approx\frac{n!}{e}`, r`$D_n$ – järjestuste arv, kus ükski element pole omal kohal`, "Kirjad valedes ümbrikes, jõuluvana loosimine."),
    f("tnkorrutis", 1, "Tõenäosuste liitmine ja korrutamine", r`P(A\cup B)=P(A)+P(B)-P(A\cap B),\qquad P(A\cap B)=P(A)\,P(B|A)`, r`$P(B|A)$ – $B$ tõenäosus, kui $A$ toimus. Sõltumatutel $P(A\cap B)=P(A)P(B)$`, "Kõik tõenäosusülesanded. „Vähemalt üks\" = 1 − P(mitte ühtegi)."),
    f("bayes", 2, "Täistõenäosus ja Bayesi valem", r`P(H_i|A)=\frac{P(A|H_i)P(H_i)}{\sum_jP(A|H_j)P(H_j)}`, r`$H_i$ – hüpoteesid (üksteist välistavad, katavad kõik juhud), $A$ – vaatlus`, "Meditsiinitestid, spämmifilter, uuendatud teadmine pärast vaatlust.", {
      d: [["Kirjuta ühine tõenäosus kahel moel.", r`P(H_i\cap A)=P(H_i|A)P(A)=P(A|H_i)P(H_i)`], ["Leia $P(A)$ kõigi hüpoteeside kaudu.", r`P(A)=\sum_jP(A|H_j)P(H_j)`]],
      c: { q: "Haigust on {p}% inimestest. Test leiab 95% haigetest, aga annab vale positiivse {q}% tervetest. Mitu protsenti positiivse testiga inimestest on päriselt haiged?", v: { p: [1, 10, 1], q: [2, 10, 1] }, f: (v) => (100 * 0.95 * v.p) / (0.95 * v.p + (v.q / 100) * (100 - v.p)), u: "%" },
    }),
    f("binjaotus", 1, "Binoomjaotus (Bernoulli valem)", r`P(X=k)=\binom nkp^k(1-p)^{n-k},\qquad EX=np,\quad DX=np(1-p)`, r`$n$ – katsete arv, $p$ – ühe katse õnnestumise tõenäosus`, "Mitu korda juhtub sündmus n sõltumatus katses.", {
      c: { q: "Täringut visatakse {n} korda. Leia tõenäosus (kümnendmurruna), et kuus tuleb täpselt 2 korda.", v: { n: [3, 12, 1] }, f: (v) => ((v.n * (v.n - 1)) / 2) * (1 / 36) * (5 / 6) ** (v.n - 2), u: "" },
    }),
    f("ootus", 1, "Keskväärtus ja dispersioon", r`EX=\sum x_ip_i,\qquad DX=E(X-EX)^2=E(X^2)-(EX)^2`, r`$p_i$ – väärtuse $x_i$ tõenäosus; standardhälve $\sigma=\sqrt{DX}$. Pideval jaotusel on summa asemel integraal`, "Mängu kasulikkus, risk, mõõtmistulemuste hajuvus.", {
      d: [["Ava sulud, tähistades $\\mu=EX$.", r`E(X^2-2\mu X+\mu^2)`], ["Keskväärtus on lineaarne.", r`E(X^2)-2\mu^2+\mu^2=E(X^2)-\mu^2`]],
    }),
    f("lineaarne", 2, "Keskväärtuse lineaarsus", r`E(aX+bY)=a\,EX+b\,EY,\qquad D(aX)=a^2DX`, r`Esimene kehtib ka sõltuvatel suurustel; $D(X+Y)=DX+DY$ ainult mittekorreleeruvatel`, "Võimas olümpiaadivõte: jaga suurus indikaatorite summaks ja liida keskväärtused."),
    f("geomjaotus", 2, "Geomeetriline jaotus", r`P(X=k)=(1-p)^{k-1}p,\qquad EX=\frac1p`, r`$X$ – mitmes katse on esimene õnnestunu`, "Mitu katset kulub keskmiselt esimese õnnestumiseni: kuue saamiseks 6 viset."),
    f("poisson", 3, "Poissoni jaotus", r`P(X=k)=\frac{\lambda^k}{k!}e^{-\lambda},\qquad EX=DX=\lambda`, r`$\lambda$ – sündmuste keskmine arv ajavahemikus`, "Haruldased sündmused: radioaktiivsed lagunemised, kõned kõnekeskusesse.", {
      d: [["Võta binoomjaotus, kus $p=\\lambda/n$ ja $n\\to\\infty$.", r`\binom nk\frac{\lambda^k}{n^k}\left(1-\frac\lambda n\right)^{n-k}`], ["Esimene tegur läheneb $\\frac{1}{k!}$-le ja viimane $e^{-\\lambda}$-le.", r`\frac{\lambda^k}{k!}e^{-\lambda}`]],
      c: { q: "Loendur registreerib keskmiselt {l} osakest minutis. Leia tõenäosus (kümnendmurruna), et ühe minuti jooksul ei tule ühtegi osakest.", v: { l: [0.5, 4, 0.1] }, f: (v) => Math.exp(-v.l), u: "" },
    }),
    f("normaal", 1, "Normaaljaotus", r`f(x)=\frac{1}{\sigma\sqrt{2\pi}}\,e^{-\frac{(x-\mu)^2}{2\sigma^2}},\qquad z=\frac{x-\mu}{\sigma}`, r`$\mu$ – keskväärtus, $\sigma$ – standardhälve, $z$ – standardiseeritud väärtus`, "Mõõtmisvead, pikkused, testitulemused. Vahemikku μ ± σ jääb ~68%, μ ± 2σ ~95%, μ ± 3σ ~99,7%.", {
      c: { q: "Pikkuste keskväärtus on {m} cm ja standardhälve {s} cm. Leia {x} cm pikkuse inimese z-skoor.", v: { m: [165, 180, 1], s: [5, 9, 0.5], x: [182, 200, 1] }, f: (v) => (v.x - v.m) / v.s, u: "" },
    }),
    f("cht", 3, "Tsebõšovi võrratus", r`P(|X-\mu|\ge k\sigma)\le\frac1{k^2}`, r`$k>0$; kehtib igal lõpliku dispersiooniga jaotusel`, "Hinnang ka siis, kui jaotust ei teata. Suurte arvude seaduse tõestus."),
    f("cltt", 3, "Tsentraalne piirteoreem", r`\frac{\bar X-\mu}{\sigma/\sqrt n}\;\xrightarrow{\;d\;}\;N(0,1)`, r`$\bar X$ – $n$ sõltumatu sama jaotusega suuruse keskmine`, "Miks keskmised jaotuvad normaaljaotuse järgi; usaldusvahemikud."),
    f("usaldus", 3, "Keskmise usaldusvahemik", r`\bar x\pm t_{n-1}\,\frac{s}{\sqrt n},\qquad s^2=\frac{1}{n-1}\sum(x_i-\bar x)^2`, r`$s$ – valimi standardhälve, $t_{n-1}$ – Studenti kvantiil (suure $n$ korral 95% jaoks ≈ 1,96)`, "Laboritöö tulemuse määramatus, küsitlused.", {
      c: { q: "{n} mõõtmise standardhälve on {s}. Leia keskmise standardviga s/√n.", v: { n: [9, 100, 1], s: [1, 10, 0.5] }, f: (v) => v.s / Math.sqrt(v.n), u: "" },
    }),
    f("korr", 3, "Kovariatsioon ja korrelatsioon", r`\operatorname{cov}(X,Y)=E(XY)-EX\,EY,\qquad\rho=\frac{\operatorname{cov}(X,Y)}{\sigma_X\sigma_Y}`, r`$-1\le\rho\le1$`, "Kui tugev on lineaarne seos. Korrelatsioon ei tähenda põhjuslikkust."),
    f("vahimruut", 3, "Vähimruutude sirge", r`y=a+bx,\qquad b=\frac{\sum(x_i-\bar x)(y_i-\bar y)}{\sum(x_i-\bar x)^2},\qquad a=\bar y-b\bar x`, r`$(x_i,y_i)$ – mõõtmised, $\bar x,\bar y$ – keskmised`, "Katseandmetele sirge sobitamine, nt laboritöös tõusu leidmine.", {
      d: [["Minimeeri vigade ruutude summa.", r`Q(a,b)=\sum(y_i-a-bx_i)^2`], ["Osatuletis $a$ järgi nulliks: sirge läbib keskmist punkti.", r`a=\bar y-b\bar x`], ["Asenda ja võta osatuletis $b$ järgi.", r`\sum(x_i-\bar x)\left[(y_i-\bar y)-b(x_i-\bar x)\right]=0`]],
    }),
    f("stirling", 3, "Stirlingi valem", r`n!\approx\sqrt{2\pi n}\left(\frac ne\right)^n`, r`$n$ – suur naturaalarv`, "Suurte faktoriaalide hindamine, statistiline füüsika: ln N! ≈ N ln N − N."),
  ]),

  section("mat", "arv", "Arvuteooria", [
    f("sytvyk", 1, "SÜT ja VÜK seos", r`\gcd(a,b)\cdot\operatorname{lcm}(a,b)=a\,b`, r`$\gcd$ – suurim ühistegur (SÜT), $\operatorname{lcm}$ – vähim ühiskordne (VÜK)`, "VÜK leidmine Eukleidese algoritmi abil."),
    f("eukalg", 2, "Eukleidese algoritm", r`\gcd(a,b)=\gcd(b,\;a\bmod b)`, r`$a\bmod b$ – jääk $a$ jagamisel $b$-ga; korda, kuni jääk on 0`, "SÜT leidmine kiiresti, taandumatu murru tõestus.", {
      d: [["Kirjuta $a=qb+r$. Kui $d$ jagab arve $a$ ja $b$, siis jagab ta ka $r=a-qb$."], ["Vastupidi, $b$ ja $r$ ühistegur jagab ka arvu $a$. Ühistegurid on samad."]],
      c: { q: "Leia SÜT(12 · {a}; 12 · {b}).", v: { a: [5, 40, 1], b: [5, 40, 1] }, f: (v) => { let a = v.a * 12, b = v.b * 12; while (b) [a, b] = [b, a % b]; return a; }, u: "" },
    }),
    f("bezout", 2, "Bézout' samasus", r`ax+by=\gcd(a,b)`, r`Täisarvud $x,y$ leiduvad alati`, "Lineaarsed Diofantose võrrandid: ax + by = c lahendub parajasti siis, kui SÜT(a,b) jagab c."),
    f("jagajad", 2, "Jagajate arv ja summa", r`\tau(n)=\prod(\alpha_i+1),\qquad\sigma(n)=\prod\frac{p_i^{\alpha_i+1}-1}{p_i-1}`, r`$n=p_1^{\alpha_1}\cdots p_k^{\alpha_k}$ – algteguriteks lahutus`, "Jagajate loendamine. Jagajate arv on paaritu ainult täisruutudel.", {
      d: [["Iga jagaja on $p_1^{\\beta_1}\\cdots p_k^{\\beta_k}$, kus $0\\le\\beta_i\\le\\alpha_i$."], ["Iga astendaja jaoks on $\\alpha_i+1$ valikut, korruta valikud."]],
      c: { q: "Mitu jagajat on arvul 2^{a} · 3^{b} · 5?", v: { a: [2, 8, 1], b: [1, 6, 1] }, f: (v) => (v.a + 1) * (v.b + 1) * 2, u: "" },
    }),
    f("fermat", 2, "Fermat' väike teoreem", r`a^{p-1}\equiv1\pmod p`, r`$p$ – algarv, $a$ ei jagu $p$-ga`, "Suurte astmete jäägid, algarvulisuse testid.", {
      d: [["Arvud $a,2a,\\dots,(p-1)a$ annavad jagamisel $p$-ga kõik nullist erinevad jäägid, igaühe üks kord."], ["Korruta need kokku.", r`a^{p-1}(p-1)!\equiv(p-1)!\pmod p`], ["Taanda $(p-1)!$, mis ei jagu $p$-ga.", r`a^{p-1}\equiv1\pmod p`]],
      c: { q: "Leia arvu 2^{n} jääk jagamisel arvuga 7.", v: { n: [20, 200, 1] }, f: (v) => 2 ** (v.n % 3) % 7, u: "" },
    }),
    f("eulert", 2, "Euleri teoreem", r`a^{\varphi(n)}\equiv1\pmod n,\qquad\varphi(n)=n\prod_{p|n}\left(1-\frac1p\right)`, r`$\gcd(a,n)=1$; $\varphi(n)$ – arvuga $n$ ühistegurita arvude hulk 1…$n$`, "Viimased numbrid suurtel astmetel, RSA krüptograafia.", {
      c: { q: "Leia Euleri funktsiooni väärtus φ(4 · {p}).", v: { p: [5, 45, 5] }, f: (v) => { const n = 4 * v.p; let c = 0; const g = (a: number, b: number): number => (b ? g(b, a % b) : a); for (let i = 1; i <= n; i++) if (g(i, n) === 1) c++; return c; }, u: "" },
    }),
    f("wilson", 2, "Wilsoni teoreem", r`(p-1)!\equiv-1\pmod p`, r`Kehtib parajasti siis, kui $p$ on algarv`, "Faktoriaalide jäägid. Tõestus: igal jäägil peale 1 ja p − 1 on paariline pöördelement."),
    f("hiina", 2, "Hiina jäägiteoreem", r`\begin{cases}x\equiv a_1\pmod{m_1}\\ x\equiv a_2\pmod{m_2}\end{cases}\;\Rightarrow\;x\equiv a_1M_2m_2+a_2M_1m_1\pmod{m_1m_2}`, r`$\gcd(m_1,m_2)=1$; $M_2$ – arvu $m_2$ pöördarv mooduli $m_1$ järgi, $M_1$ – arvu $m_1$ pöördarv mooduli $m_2$ järgi. Lahend on mooduli $m_1m_2$ järgi ainus`, "Mitu jäägitingimust korraga; kellaaja ja tsüklite ülesanded."),
    f("legendre", 2, "Legendre'i valem", r`v_p(n!)=\left\lfloor\frac np\right\rfloor+\left\lfloor\frac n{p^2}\right\rfloor+\left\lfloor\frac n{p^3}\right\rfloor+\dots`, r`$v_p$ – algarvu $p$ astendaja arvu $n!$ lahutuses`, "Mitme nulliga lõpeb n! (loe viitesid).", {
      c: { q: "Mitme nulliga lõpeb arv {n}! ?", v: { n: [20, 200, 5] }, f: (v) => Math.floor(v.n / 5) + Math.floor(v.n / 25) + Math.floor(v.n / 125), u: "" },
    }),
    f("pytkolmik", 2, "Pythagorase kolmikud", r`a=m^2-n^2,\quad b=2mn,\quad c=m^2+n^2`, r`$m>n$ naturaalarvud; kõik ühistegurita kolmikud saab, kui $m,n$ on ühistegurita ja eri paarsusega`, "Täisarvulised täisnurksed kolmnurgad, Diofantose võrrandid."),
  ]),
];
