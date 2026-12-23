// Olümpiaadivalemid on tavalistest valemilehtedest eraldi.
// Olümpiaadi valemilehel on kõik valemid, mille tase (level) on 2.
// Tavalisel lehel on neist need, mida õpitakse ka ülikoolis (sildiga „Ülikool").
// Siin on ainult olümpiaadi võtted: neid tavalisel valemilehel ega harjutamises ei ole.
const bySection: Record<string, string> = {
  "mat.alg": "kolmkuup astmevahe viete3",
  "mat.vorr": "amgm keskmised titu umber",
  "mat.jada": "teleskoop binet",
  "mat.trig": "kolmekordne",
  "mat.plan": "mediaan stewart ceva menelaos ptolemaios punktiaste brahma euler pick",
  "mat.anal": "shoelace",
  "mat.komb": "pascal derange",
  "mat.arv": "wilson legendre pytkolmik",
  "fys.kin": "traj",
  "fys.dyn": "atwood kapstan",
};

export const onlyOlympiad = new Set(
  Object.entries(bySection).flatMap(([section, ids]) => ids.split(" ").map((id) => `${section}.${id}`)),
);

// Vihje koolivalemi juures: üks mõttekäik ja valemid, kuhu sealt edasi minna.
// Õpilane näeb seda ainult siis, kui ta selle ise avab.
export type OlympiadHint = { text: string; to: string[] };

export const olympiadHints: Record<string, OlympiadHint> = {
  "mat.alg.ruut": { text: "Ruut ei ole kunagi negatiivne. Kirjuta avaldis ruutude summana ja saad võrratuse peaaegu tasuta.", to: ["mat.vorr.amgm", "mat.vorr.cs"] },
  "mat.alg.ruutvahe": { text: "Kui võrrandis on täisarvud, siis teguriteks lahutamine jätab alles vaid lõpliku arvu juhte: vaata läbi arvu tegurid.", to: ["mat.alg.astmevahe", "mat.arv.pytkolmik"] },
  "mat.alg.kuupsumma": { text: "Kolme kuubi summa jaoks on samuti ilus samasus. Vaata, mis juhtub siis, kui arvude summa on null.", to: ["mat.alg.kolmkuup"] },
  "mat.alg.viete": { text: "Sageli pole lahendeid endid vaja leida. Avalda küsitu lahendite summa ja korrutise kaudu.", to: ["mat.alg.viete3"] },
  "mat.alg.astmed": { text: "Suure astme jäägi leidmiseks otsi, millal astmete jäägid korduma hakkavad.", to: ["mat.arv.fermat", "mat.arv.eulert"] },
  "mat.jada.aritm": { text: "Kui jada pole aritmeetiline ega geomeetriline, proovi kirjutada iga liige kahe avaldise vahena. Siis taandub enamik liikmeid.", to: ["mat.jada.teleskoop", "mat.jada.ruutudesumma"] },
  "mat.jada.geom": { text: "Kui iga liige sõltub kahest eelmisest, otsi lahendit geomeetriliste jadade summana.", to: ["mat.jada.rekursioon", "mat.jada.binet"] },
  "mat.trig.sinsumma": { text: "Liida kaks summavalemit kokku. Nii saab korrutisest summa ja vastupidi.", to: ["mat.trig.summakorrutis", "mat.trig.korrutissumma"] },
  "mat.trig.kahekordne": { text: "Kirjuta 3α kujul 2α + α. Saadud seos aitab lahendada ka kuupvõrrandeid.", to: ["mat.trig.kolmekordne"] },
  "mat.plan.pyth": { text: "Millised täisnurksed kolmnurgad on täisarvuliste külgedega? Neile kõigile on olemas üldine valem.", to: ["mat.arv.pytkolmik"] },
  "mat.plan.koosinus": { text: "Kui lõik läbib kolmnurga tippu, kirjuta koosinusteoreem välja mõlemale tekkinud kolmnurgale. Kõrvunurkade koosinused taanduvad.", to: ["mat.plan.stewart", "mat.plan.mediaan"] },
  "mat.plan.siinus": { text: "Ringjoonel olevate punktide korral asenda kõik lõigud ümberringjoone raadiuse ja nurkade siinustega.", to: ["mat.plan.ptolemaios"] },
  "mat.plan.pindala": { text: "Ühesuguse kõrgusega kolmnurkade pindalad suhtuvad nagu alused. Nii saad lõikude suhted pindalade kaudu.", to: ["mat.plan.ceva", "mat.plan.menelaos"] },
  "mat.plan.heron": { text: "Samalaadne valem kehtib ka nelinurgale, mille tipud asuvad ühel ringjoonel.", to: ["mat.plan.brahma"] },
  "mat.plan.poolitaja": { text: "Nurgapoolitajad lõikuvad ühes punktis. Üldise tingimuse, millal kolm sirget lõikuvad ühes punktis, annab Ceva teoreem.", to: ["mat.plan.ceva"] },
  "mat.plan.piirdenurk": { text: "Otsi võrdseid piirdenurki: need annavad sarnased kolmnurgad ja lõikude korrutised.", to: ["mat.plan.punktiaste", "mat.plan.ptolemaios"] },
  "mat.anal.kaugus": { text: "Kui tippude koordinaadid on teada, saab hulknurga pindala otse arvutada, külgi leidmata.", to: ["mat.anal.shoelace", "mat.plan.pick"] },
  "mat.komb.valik": { text: "Kui otse loendada on raske, loenda kõik ja lahuta halvad juhud. Kattuvad juhud tuleb tagasi liita.", to: ["mat.komb.sisse", "mat.komb.kordustega"] },
  "mat.komb.binoom": { text: "Loenda sama hulka kahel viisil. Nii tõestatakse palju binoomkordajate samasusi ilma arvutamata.", to: ["mat.komb.pascal"] },
  "mat.komb.ootus": { text: "Jaga juhuslik suurus nullide ja ühtede summaks. Keskväärtused võib liita ka siis, kui osad sõltuvad üksteisest.", to: ["mat.komb.lineaarne"] },
  "mat.tul.ekstreemum": { text: "Sageli leiab väikseima väärtuse ka tuletiseta: vaata, millal kehtib keskmiste võrratuses võrdus.", to: ["mat.vorr.amgm", "mat.vorr.jensen"] },
  "mat.tul.puutuja": { text: "Väikese muutuse korral asenda funktsioon puutujaga. See lihtsustab väga paljusid füüsikaülesandeid.", to: ["mat.read.binrida"] },

  "fys.kin.vise": { text: "Avalda aeg horisontaalsest liikumisest ja pane kõrguse valemisse. Nii näed, millistesse punktidesse üldse visata saab.", to: ["fys.kin.traj"] },
  "fys.kin.ring": { text: "Kui muutub ka kiiruse suurus, jaga kiirendus kaheks: üks osa piki liikumist, teine keskpunkti poole.", to: ["fys.kin.kogukiir"] },
  "fys.kin.suhteline": { text: "Vali taustsüsteem, milles üks keha seisab paigal. Kohtumise ülesanne muutub siis sageli üherealiseks.", to: ["fys.dyn.inertsj"] },
  "fys.dyn.newton2": { text: "Kirjuta seadus igale kehale eraldi ja lisa seos, et venimatu nööriga ühendatud kehade kiirendused on võrdsed.", to: ["fys.dyn.atwood"] },
  "fys.dyn.hoore": { text: "Ümber posti keeratud köie jaoks vaata väga lühikest köiejuppi ja liida kõikide juppide mõju.", to: ["fys.dyn.kapstan"] },
  "fys.ene.jaavus": { text: "Veereva keha energiast läheb osa pöörlemisele. Seetõttu jõuab silinder kaldpinnalt alla hiljem kui hõõrdeta libisev keha.", to: ["fys.rot.veer", "fys.rot.inerts"] },
  "fys.ene.impulss": { text: "Mine üle massikeskme süsteemi. Seal on koguimpulss null ja elastsel põrkel muutuvad ainult kiiruste suunad.", to: ["fys.ene.elast", "fys.ene.massik"] },
  "fys.rot.moment": { text: "Tasakaalu korral võid momendid arvutada mis tahes punkti suhtes. Vali punkt, mida läbib tundmatu jõud.", to: ["fys.rot.poordn"] },
  "fys.gra.kosmk": { text: "Liida kineetiline ja potentsiaalne energia. Summa märgist näed, kas keha jääb orbiidile või lendab minema.", to: ["fys.gra.epot", "fys.gra.visviva"] },
  "fys.gra.kepler3": { text: "Ellipsi mööda liikudes säilivad nii energia kui ka impulsimoment. Kahest võrrandist saad kiiruse igas punktis.", to: ["fys.gra.kepler2", "fys.gra.visviva"] },
  "fys.von.perioodid": { text: "Kui keha nihutada tasakaalust väga vähe, käitub peaaegu iga süsteem nagu vedru. Leia tagasi viiv jõud.", to: ["fys.von.vaike", "fys.von.fpendel"] },
  "fys.von.lainek": { text: "Kahe peaaegu võrdse sagedusega laine liitumisel hakkab tugevus aeglaselt kõikuma.", to: ["fys.von.tuiklem", "fys.von.seisev"] },
  "fys.ved.rohk": { text: "Voolava vedeliku jaoks kirjuta energia jäävus ruumalaühiku kohta.", to: ["fys.ved.bernoulli", "fys.ved.torr"] },
  "fys.soo.ideaal": { text: "Kiirel protsessil ei jõua soojus üle minna. Siis muutub ka temperatuur ja kehtib teistsugune seos.", to: ["fys.soo.adiabaat", "fys.soo.isoterm"] },
  "fys.ele.vali": { text: "Kui laengud paiknevad sümmeetriliselt, saab välja leida ilma ühegi liitmiseta.", to: ["fys.ele.gausss"] },
  "fys.ele.mahtuvus": { text: "Energia asub väljas endas. Plaatide nihutamisel tehtud töö saad energia muutusest.", to: ["fys.ele.energiat", "fys.vool.rc"] },
  "fys.vool.jada": { text: "Keerulises skeemis otsi sümmeetriat: võrdse potentsiaaliga punktid võib kokku ühendada, ilma et vool muutuks.", to: ["fys.vool.kirch"] },
  "fys.mag.lorentz": { text: "Magnetjõud on kiirusega alati risti, seega see tööd ei tee ja kiiruse suurus ei muutu. Millise joone laeng siis joonistab?", to: ["fys.mag.tsyklo"] },
  "fys.mag.faraday": { text: "Muutuv vool tekitab pinge ka juhtmes endas. Seetõttu ei saa vool poolis hüppeliselt muutuda.", to: ["fys.mag.indukt", "fys.mag.rl"] },
  "fys.opt.laats": { text: "Kaks õhukest läätse kõrvuti toimivad ühe läätsena, mille optiline tugevus on nende summa.", to: ["fys.opt.slaats"] },
  "fys.opt.young": { text: "Iga interferentsiülesande tuum on käiguvahe. Tihedamalt keskkonnalt peegeldumisel lisandub veel pool lainepikkust.", to: ["fys.opt.kile", "fys.opt.ypilu"] },
  "fys.rel.energia": { text: "Suurus E² − (pc)² on kõigis taustsüsteemides sama. Selle abil saab põrkeid arvutada ilma kiirusteta.", to: ["fys.rel.lorentzt", "fys.kva.compton"] },
  "fys.tuum.lagun": { text: "Sama matemaatika kirjeldab ka kiirguse nõrgenemist aines: igas kihis kaob sama osa.", to: ["fys.tuum.neeld"] },

  "kem.mool.stoh": { text: "Kirjuta reaktsiooni asemel üles elementide jäävus: iga elemendi moolide arv on enne ja pärast sama.", to: ["kem.mool.tihed", "kem.mool.dou"] },
  "kem.lah.molk": { text: "Lahuses on positiivne ja negatiivne laeng alati tasakaalus. See annab lisavõrrandi, kui ioone on palju.", to: ["kem.hap.ph", "kem.hap.norkh"] },
  "kem.lah.olek": { text: "Gaasisegus käitub iga gaas nii, nagu oleks ta anumas üksi.", to: ["kem.lah.dalton", "kem.lah.graham"] },
  "kem.term.sidemed": { text: "Reaktsiooni soojusefekt ei sõltu teest. Kombineeri tuntud reaktsioone nii, et kokku jääb vajalik.", to: ["kem.term.hess"] },
  "kem.tas.lechat": { text: "Kirjuta tasakaalu jaoks tabel: algus, muutus, lõpp. Muutus on ühe tundmatu kaudu.", to: ["kem.tas.k", "kem.tas.ks"] },
  "kem.kin.q10": { text: "Täpsem seos sisaldab aktivatsioonienergiat. Selle saad leida kahe temperatuuri mõõtmisest.", to: ["kem.kin.arrhenius"] },
  "kem.kin.kiirus": { text: "Vaata, kas poolestusaeg sõltub algkontsentratsioonist. Nii tunned ära reaktsiooni järgu.", to: ["kem.kin.jark1", "kem.kin.jark2"] },
};
