# Kuidas rakendust proovida

## Kõige lihtsam: veebilehel

Ava **https://lokotarkristjan0-hue.github.io/opi-rakendus/** arvutis või telefonis.
Iga kord, kui main harusse tuleb uus kood, uueneb leht paari minutiga ise.

Telefonis saad selle lisada avaekraanile nagu äpi: Chrome'i menüü → „Lisa avaekraanile".

> Andmed (ained, kaardid, tööd) on praegu salvestatud ainult selles brauseris.
> Kui avad lehe teises seadmes, on see tühi. Sisselogimise ja pilve lisame järgmises etapis.

## Arendamiseks oma arvutis (Windows)

### 1. Paigalda kolm tööriista

| Tööriist | Milleks | Kust |
|---|---|---|
| **Node.js** (vali „LTS") | Käivitab rakenduse arenduse ajal | https://nodejs.org |
| **Git** | Toob koodi GitHubist ja saadab muudatused tagasi | https://git-scm.com/download/win |
| **VS Code** | Programm koodi vaatamiseks ja muutmiseks | https://code.visualstudio.com |

Paigaldamisel võid kõikjal vajutada „Next", vaikimisi valikud sobivad.

### 2. Too kood oma arvutisse

1. Ava **Command Prompt** (Start-menüüs kirjuta `cmd`).
2. Kirjuta ükshaaval need käsud ja vajuta iga järel Enter:

```
git clone https://github.com/lokotarkristjan0-hue/opi-rakendus
cd opi-rakendus
npm install
```

`npm install` laadib alla kõik vajalikud lisapaketid. See võtab paar minutit.

### 3. Käivita rakendus

```
npx expo start
```

- **Brauseris:** vajuta klaviatuuril `w`. Avaneb leht, kus on kiri „Tere!".
- **Telefonis:** paigalda poest äpp **Expo Go** (Android või iPhone). Telefon ja arvuti peavad olema samas WiFi-võrgus. Androidis skanni ekraanil olev QR-kood Expo Go äpiga, iPhone'is tavalise kaameraga.

Peatamiseks vajuta terminalis `Ctrl + C`.

### Kui midagi ei tööta

- **„npm ei ole tuntud käsk"**: sulge Command Prompt ja ava uuesti (pärast Node.js paigaldamist).
- **PowerShell ütleb „running scripts is disabled"**: kasuta PowerShelli asemel Command Prompti (`cmd`).
- **Telefon ei leia rakendust**: kontrolli, et oled samas WiFi-s. Kui ei aita, käivita `npx expo start --tunnel`.
- Kopeeri veateade ja saada see mulle, ma aitan.
