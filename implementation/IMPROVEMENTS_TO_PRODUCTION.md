# Plan unapređenja za produkciju — Montaža Klima Zenica
**Dokument:** `IMPROVEMENTS_TO_PRODUCTION.md`  
**Datum revizije:** Decembar 2026.  
**Status:** Plan i arhitektonske smjernice (bez izmjena u kodu)  
**Cilj:** Sveobuhvatna analiza postojećeg stanja web stranice, izbacivanje HiSense i TCL uređaja, uvođenje novih brendova (Vivax, Midea, Berger, Samsung), specifikacije modela i asseta, unapređenje administratorskog panela, te strateška preporuka oko registracije korisnika naspram brze rezervacije.

---

## Sadržaj
1. [Pregled trenutnog stanja web stranice](#1-pregled-trenutnog-stanja-web-stranice)
2. [Ažuriranje kataloga i brendova](#2-ažuriranje-kataloga-i-brendova)
   - [2.1. Uklanjanje brendova HiSense i TCL](#21-uklanjanje-brendova-hisense-i-tcl)
   - [2.2. Dodavanje novih brendova (Vivax, Midea, Berger, Samsung)](#22-dodavanje-novih-brendova-vivax-midea-berger-samsung)
   - [2.3. Novi modeli i tekstovi za `product-details.txt`](#23-novi-modeli-i-tekstovi-za-product-detailstxt)
   - [2.4. Specifikacija potrebnih grafičkih asseta (Slike)](#24-specifikacija-potrebnih-grafičkih-asseta-slike)
3. [Dilema: Registracija korisnika vs. Brza rezervacija (Guest Booking)](#3-dilema-registracija-korisnika-vs-brza-rezervacija-guest-booking)
   - [3.1. Zašto je obavezna registracija prepreka konverziji](#31-zašto-je-obavezna-registracija-prepreka-konverziji)
   - [3.2. Preporučeni hibridni model (Zero-Friction Booking + Pametno praćenje)](#32-preporučeni-hibridni-model-zero-friction-booking--pametno-praćenje)
   - [3.3. Kako riješiti servisnu historiju i godišnje podsjetnike](#33-kako-riješiti-servisnu-historiju-i-godišnje-podsjetnike)
4. [Unapređenje Administratorske stranice i Dashboarda (`/admin`)](#4-unapređenje-administratorske-stranice-i-dashboarda-admin)
   - [4.1. Proširenje radnog toka narudžbi (Statusi i Termini)](#41-proširenje-radnog-toka-narudžbi-statusi-i-termini)
   - [4.2. Brze akcije za administratore (Poziv, WhatsApp, Lokacija)](#42-brze-akcije-za-administratore-poziv-whatsapp-lokacija)
   - [4.3. Pretraga, filtriranje i izvoz podataka (CSV/Excel)](#43-pretraga-filtriranje-i-izvoz-podataka-csvexcel)
   - [4.4. Interni tehnički zapisi i napomene (Tehničar na terenu)](#44-interni-tehnički-zapisi-i-napomene-tehničar-na-terenu)
   - [4.5. Upravljanje recenzijama (Moderacija, brisanje i odobravanje)](#45-upravljanje-recenzijama-moderacija-brisanje-i-odobravanje)
   - [4.6. Notifikacije o novim narudžbama u realnom vremenu](#46-notifikacije-o-novim-narudžbama-u-realnom-vremenu)
5. [Prijedlozi za unapređenje Frontend dijela (UI/UX)](#5-prijedlozi-za-unapređenje-frontend-dijela-uiux)
   - [5.1. Hero sekcija i brzi kontakt](#51-hero-sekcija-i-brzi-kontakt)
   - [5.2. Katalog proizvoda i mobilni filteri](#52-katalog-proizvoda-i-mobilni-filteri)
   - [5.3. Modal za narudžbu i direktni WhatsApp Booking](#53-modal-za-narudžbu-i-direktni-whatsapp-booking)
   - [5.4. Galerija radova (Interaktivnost i novi materijali)](#54-galerija-radova-interaktivnost-i-novi-materijali)
   - [5.5. Društveni dokaz i transparentnost usluge](#55-društveni-dokaz-i-transparentnost-usluge)
6. [Tehnički i SEO zahtjevi za produkciju](#6-tehnički-i-seo-zahtjevi-za-produkciju)
7. [Faze implementacije (Roadmap)](#7-faze-implementacije-roadmap)

---

## 1. Pregled trenutnog stanja web stranice

Web stranica **Montaža Klima Zenica** je single-page aplikacija (SPA) izgrađena na modernom tehnološkom steku:
- **Frontend:** React 18, Vite, TypeScript, Tailwind CSS, Lucide React ikone.
- **Backend / Baza:** Supabase (PostgreSQL, Row Level Security, Auth za administratora).
- **Rute:** Glavna stranica (`/`) sa skrol sekcijama i Administratorski panel (`/admin`).

### Trenutni tok konverzije:
1. Posjetilac dolazi na Hero sekciju, pregleda brendove i cijene (koje uključuju montažu).
2. Klikom na dugme **"Naruči uz montažu"** otvara se modal `ContactPage.tsx` sa unaprijed selektovanim brendom, modelom i cijenom.
3. Posjetilac unosi: Ime i prezime, Broj telefona, Adresu, Grad i Poruku.
4. Podaci se upisuju u Supabase tabelu `orders` pod statusom `"Na čekanju"`.
5. Administrator na `/admin` ruti vidi narudžbu i može promijeniti status u `"Kontaktirano"` ili `"Završeno"`.

Web stranica u ovom trenutku ima dobar temelj, ali su joj potrebne izmjene asortimana, znatno efikasniji administrativni alati i poliranje korisničkog iskustva na mobilnim uređajima.

---

## 2. Ažuriranje kataloga i brendova

### 2.1. Uklanjanje brendova HiSense i TCL
U skladu sa zahtjevom, **HiSense** i **TCL** klima uređaji se u potpunosti uklanjaju sa stranice.

#### Stavke koje se brišu:
1. **HiSense modeli (5 modela):**
   - Inverter Expert Smart 9 kW (`CF25YR1FG`) — ID 5
   - Inverter Expert Smart 12 kW (`CF35YR1FG/W`) — ID 6
   - Inverter Wings Pro 12 kW (`KB35YR3EG`) — ID 7
   - Inverter Expert Smart 18 kW (`CF50XS1FG/W`) — ID 8
   - Inverter Wings Pro 18 kW (`KB70BT1EG/W`) — ID 9
2. **TCL modeli (3 modela):**
   - Inverter TAC-12CHSD/XA73IF (12ka) — ID 10
   - Inverter TAC-12CHSD/XA73IFS (12ka) — ID 11
   - Inverter TAC-18CHSD/XA73IS (18ka) — ID 12
3. **Povezani fajlovi i reference:**
   - Slike iz foldera `public/products/`:
     - `hisense-expert-smart-9kw.jpg`, `hisense-expert-smart-12kw.jpg`, `hisense-expert-smart-18kw.jpg`
     - `hisense-wings-pro-12kw.jpg`, `hisense-wings-pro-18kw.jpg`
     - `tcl-inverter-15c-12kw.jpg`, `tcl-inverter-20c-12kw.jpg`, `tcl-inverter-20c-18kw.jpg`
   - Slike iz foldera `public/gallery/`:
     - `HiSense-indoor-unit.jpg`
     - `TCL-outdoor-unit.jpg`
   - Tekstualni unosi u `src/data/productDetails.ts` i `public/product-details.txt`.
   - Konstantne liste brendova u `src/data/products.ts` (`BRANDS`, `MOBILE_BRANDS`).

---

### 2.2. Dodavanje novih brendova (Vivax, Midea, Berger, Samsung)

Novi sastav brendova u ponudi bit će:
1. **GREE** (ostaje u ponudi — premium/stabilna ponuda)
2. **AZURI** (ostaje u ponudi — Gree grupacija, odličan omjer cijene i kvaliteta)
3. **TESLA** (ostaje u ponudi — pristupačan budžet brend)
4. **VIVAX** *(NOVO)* — izuzetno popularan brend na tržištu BiH, odlična servisna mreža i dostupnost dijelova.
5. **MIDEA** *(NOVO)* — globalni lider u klimatizaciji, visok kvalitet izrade, napredna tehnologija filtracije i grijanja na niskim temperaturama.
6. **BERGER** *(NOVO)* — pouzdan i energetski efikasan brend idealan za cjenovno osjetljive kupce koji traže garanciju i ekonomično grijanje.
7. **SAMSUNG** *(NOVO)* — premium brend sa prepoznatljivom *WindFree™* tehnologijom hlađenja bez direktnog puhanja i vrhunskim dizajnom.

---

### 2.3. Novi modeli i tekstovi za `product-details.txt`

Slijede detaljni opisi i specifikacije za nove modele pripremljeni po uzoru na postojeći format u `public/product-details.txt`:

```text
** VIVAX Klime **

1. Klima Vivax Cool Inverter Q-Design 
ACP-12CH35AEQI  |  –15°C, 12ka (do 35 m²), WiFi Ready

Grijanje do –15°C, hlađenje do +43°C, energetska klasa A++ (hlađenje) / A+ (grijanje).
Provjerena i pouzdana inverterska tehnologija omogućava nisku potrošnju električne energije uz stabilan rad tokom cijele godine.
Mogućnost nadogradnje Wi-Fi modulom za upravljanje putem pametnog telefona. Opremljena je funkcijom samočišćenja, detekcijom curenja plina, te perivim filterom za prašinu.

Skriveni digitalni displej, tihi rad, turbo način rada, sleep mod, odvlaživanje i automatski restart u slučaju nestanka struje.
Optimalan izbor za stanove i manje poslovne prostore koji traže maksimalnu pouzdanost uz pristupačnu cijenu.

2. Klima Vivax Cool Inverter R-Design 
ACP-12CH35AERI+  |  –25°C, 12ka (do 35 m²), Ugrađen WiFi, Vanjski grijač

Grijanje do –25°C, hlađenje do +50°C, energetska klasa A+++ (hlađenje) / A++ (grijanje).
Vrhunski model dizajniran za primarno grijanje u zimskim uslovima. Fabrički opremljen grijačem kompresora i grijačem tavice vanjske jedinice, što sprječava zamrzavanje kondenzata pri ekstremnim minusima.
Upravljanje putem ugrađenog Wi-Fi modula i mobilne aplikacije. Ionizator zraka eliminiše neugodne mirise, viruse i bakterije.

3D strujanje zraka, funkcija I-Feel, 12 brzina ventilatora, izuzetno tih noćni rad i prepoznatljiv moderan dizajn unutrašnje jedinice.
Izvanredan izbor za prostore do 35 m² gdje je klima primarni izvor grijanja.

3. Klima Vivax Cool Inverter R-Design 
ACP-18CH50AERI+  |  –25°C, 18ka (do 55 m²), Ugrađen WiFi, Vanjski grijač

Grijanje do –25°C, hlađenje do +50°C, energetska klasa A++ (hlađenje) / A+ (grijanje).
Snažan inverterski kapacitet od 18.000 BTU projektovan za veće stambene površine i otvorene prostore. Opremljena grijačima u vanjskoj jedinici za besprijekoran zimski rad.
Ugrađen Wi-Fi, pametna kontrola protoka zraka, ionizator i napredni BIO filteri osiguravaju čist i zdrav zrak.

Automatsko horizontalno i vertikalno pomicanje lamela, turbo mod, zaštita od smrzavanja na 8°C i samodijagnostika.
Savršeno rješenje za veće dnevne boravke, salone i poslovne prostore.


** MIDEA Klime **

1. Klima Midea Inverter Xtreme Save Pro 
MSAGBU-12HRFN8  |  –20°C, 12ka (do 35 m²), WiFi, Vanjski grijač

Grijanje do –20°C, hlađenje do +43°C, energetska klasa A+++ (hlađenje) / A++ (grijanje).
Inverter Quattro tehnologija pruža izvanredne uštede energije zahvaljujući GearShift i iEco režimima rada koji smanjuju potrošnju i do 60%.
Upravljanje putem MSmarthome mobilne aplikacije i integrisanog Wi-Fi modula. Opremljena Air Magic tehnologijom dvostruke ionizacije i UV sterilizacijom zraka.

Skriveni LED displej, trostruki sistem filtracije (High Density, Cold Catalyst i Silver Ion filter), tihi rad od svega 20 dB, te grijač u vanjskoj jedinici.
Jedan od najpouzdanijih uređaja u klasi za cjelogodišnju klimatizaciju.

2. Klima Midea Inverter All Easy Pro Nordic 
MSMEBU-12HRFN8  |  –25°C, 12ka (do 40 m²), WiFi, Nordic vanjski grijač

Grijanje do –25°C, hlađenje do +50°C, energetska klasa A+++ (hlađenje) / A++ (grijanje).
Nordic serija stvorena za najteže zimske uslove u planinskim i hladnim krajevima. Posjeduje pojačane grijače kućišta i kompresora vanjske jedinice koji garantuju puni toplotni kapacitet pri dubokim minusima.
Inovativan dizajn omogućava brzo rastavljanje i detaljno čišćenje unutrašnje jedinice za maksimalnu higijenu.

Pametni senzor prisutnosti (Intelligent Eye) automatski prilagođava rad kada niste u prostoriji, smanjujući troškove električne energije.
Vrhunski izbor za korisnike koji žele maksimalan komfor bez kompromisa.

3. Klima Midea Inverter Xtreme Save Pro 
MSAGCU-18HRFN8  |  –20°C, 18ka (do 55 m²), WiFi, Vanjski grijač

Grijanje do –20°C, hlađenje do +43°C, energetska klasa A++ (hlađenje) / A+ (grijanje).
Klima uređaj visoke snage i izdržljivosti sa pametnim algoritmom upravljanja temperaturom. Opremljen vanjskim grijačem za pouzdano odmrzavanje i dug vijek trajanja kompresora.
Wi-Fi povezivanje, perivi antibakterijski filteri, funkcija samočišćenja na visokim temperaturama i brzo hlađenje/grijanje u samo 30 sekundi.
Idealan model za prostrane stanove, potkrovlja i kancelarije.


** BERGER Klime **

1. Klima Berger Inverter Eco Comfort 12 
BG-12ECO  |  –15°C, 12ka (do 35 m²), WiFi Ready

Grijanje do –15°C, hlađenje do +43°C, energetska klasa A++ (hlađenje) / A+ (grijanje).
Pouzdan, ekonomičan i dugotrajan klima uređaj idealan za svakodnevnu upotrebu. Koristi ekološki plin R32 i naprednu invertersku kontrolu motora koja smanjuje oscilacije temperature.
Mogućnost daljinskog upravljanja i povezivanja na Wi-Fi kontrolu.

Uređaj posjeduje LED displej, funkciju brzog odmrzavanja vanjske jedinice, noćni tihi režim rada, funkciju odvlaživanja i automatski restart.
Ekonomski najisplativiji izbor za grijanje u prelaznim periodima i efikasno ljetno hlađenje.

2. Klima Berger Inverter Nordic Pro 12 
BG-12NORDIC  |  –22°C, 12ka (do 35 m²), Ugrađen WiFi, Vanjski grijač

Grijanje do –22°C, hlađenje do +46°C, energetska klasa A++ (hlađenje) / A+ (grijanje).
Unaprijeđena verzija opremljena integrisanim grijačem kartera i grijačem posude za odvod kondenzata na vanjskoj jedinici. Pruža stabilno grijanje bez blokiranja ledom tokom zimskih mjeseci.
Upravljanje putem Wi-Fi aplikacije, uz visokoefikasne filtere za prašinu i pelud.

3D protok zraka, I-Feel pametni senzor u daljinskom upravljaču, funkcija samočišćenja isparivača zamrzavanjem i sterilizacijom.
Odličan omjer uloženo-dobiveno za stanove u Zenici i kontinentalnom dijelu BiH.

3. Klima Berger Inverter Nordic Pro 18 
BG-18NORDIC  |  –22°C, 18ka (do 55 m²), Ugrađen WiFi, Vanjski grijač

Grijanje do –22°C, hlađenje do +46°C, energetska klasa A++ (hlađenje) / A+ (grijanje).
Kapacitet 18.000 BTU prilagođen većim stambenim cjelinama. Vanjski grijač osigurava miran i stabilan rad u hladnim danima uz minimalne nivoe buke.
Wi-Fi povezivost, brzo postizanje zadane temperature, tihi rad ventilatora i jednostavno održavanje.


** SAMSUNG Klime **

1. Klima Samsung Inverter WindFree™ Comfort 
AR12TXFCAWKNEU  |  –15°C, 12ka (do 35 m²), Ugrađen WiFi, AI Auto Comfort

Grijanje do –15°C, hlađenje do +46°C, energetska klasa A++ (hlađenje) / A+ (grijanje).
Revolucionarna WindFree™ tehnologija omogućava ugodno i tiho hlađenje kroz 23.000 mikrootvora, bez neugodnog osjećaja direktnog hladnog puhanja na tijelo.
Digital Inverter Boost kompresor štedi do 73% energije i radi izuzetno tiho.
Potpuna integracija u Samsung SmartThings ekosistem sa glasovnim upravljanjem (Bixby, Google Assistant). AI Auto Comfort analizira uslove u prostoriji i navike korisnika, automatski prebacujući na optimalan režim rada.

Easy Filter Plus filter smješten na vrhu uređaja jednostavno se skida i pere, a posjeduje antibakterijski premaz protiv zagađivača u zraku.
Vrhunski izbor za spavaće sobe, dječije sobe i korisnike osjetljive na direktan propuh.

2. Klima Samsung Inverter WindFree™ Elite 
AR12TXCAAWKNEU  |  –22°C, 12ka (do 35 m²), WiFi, Tri-Care Filter, Vanjski grijač

Grijanje do –22°C, hlađenje do +48°C, energetska klasa A+++ (hlađenje) / A+++ (grijanje).
Najviši rang Samsung tehnologije. Opremljen Tri-Care filterom sa zeolitnim premazom koji uklanja do 99.9% virusa, bakterija i alergena iz zraka.
WindFree™ hlađenje, brzo grijanje do –22°C uz grijač vanjske jedinice, senzor detekcije pokreta (MDS) koji usmjerava zrak tamo gdje želite ili štedi energiju kada je soba prazna.

Izuzetno tih rad od samo 16 dB u WindFree modu čini je nečujnom tokom noći.
Prestižan uređaj za korisnike koji žele najčistiji zrak i najnapredniju energetsku efikasnost.

3. Klima Samsung Inverter WindFree™ Comfort 
AR18TXFCAWKNEU  |  –15°C, 18ka (do 55 m²), Ugrađen WiFi, AI Auto Comfort

Grijanje do –15°C, hlađenje do +46°C, energetska klasa A++ (hlađenje) / A+ (grijanje).
Snažan model od 5.0 kW (18ka) sa WindFree™ tehnologijom raspodjele zraka za veće prostore. Hladi velike prostorije od zida do zida bez stvaranja ledenih zona ili neugodnog puhanja.
SmartThings kontrola, pametna samodijagnostika, dugotrajna DuraFin™ zaštita protiv korozije na vanjskoj jedinici.
Idealan spoj prestižnog izgleda, inovacije i snage za veće stanove i kuće.
```

---

### 2.4. Specifikacija potrebnih grafičkih asseta (Slike)

Da bi katalog i galerija izgledali profesionalno, potrebni su sljedeći vizuelni materijali:

#### A. Slike proizvoda za katalog (`public/products/`)
- **Format:** `.webp` (preporučeno zbog brzine učitavanja) ili visoko optimizovani `.jpg`.
- **Dimenzije:** `800 × 600 px` (omjer 4:3), sa čistom bijelom ili prozirnom pozadinom.
- **Prikaz:** Unutrašnja jedinica pod blagim uglom od 15-20 stepeni ili sprijeda (opciono pored nje i vanjska jedinica).

| Naziv datoteke | Brend i Model | Karakteristika |
|---|---|---|
| `vivax-q-design-12kw.jpg` | Vivax Cool Q-Design 12ka | Osnovni model |
| `vivax-r-design-12kw.jpg` | Vivax Cool R-Design 12ka | Siva/tamna ili bijela sa grijačem |
| `vivax-r-design-18kw.jpg` | Vivax Cool R-Design 18ka | 18ka veće kućište |
| `midea-xtreme-save-pro-12kw.jpg` | Midea Xtreme Save Pro 12ka | Bijeli panel, zlatna oznaka |
| `midea-all-easy-pro-12kw.jpg` | Midea All Easy Pro Nordic 12ka | Nordic oznaka |
| `midea-xtreme-save-pro-18kw.jpg` | Midea Xtreme Save Pro 18ka | 18ka kućište |
| `berger-eco-comfort-12kw.jpg` | Berger Eco Comfort 12ka | Standardni bijeli panel |
| `berger-nordic-pro-12kw.jpg` | Berger Nordic Pro 12ka | Nordic izvedba |
| `berger-nordic-pro-18kw.jpg` | Berger Nordic Pro 18ka | 18ka izvedba |
| `samsung-windfree-comfort-12kw.jpg` | Samsung WindFree Comfort 12ka | Karakteristični mikro-otvori |
| `samsung-windfree-elite-12kw.jpg` | Samsung WindFree Elite 12ka | Premium zakrivljeni dizajn |
| `samsung-windfree-comfort-18kw.jpg` | Samsung WindFree Comfort 18ka | 18ka veća širina |

#### B. Slike za galeriju ugradnji (`public/gallery/`)
Uklanjaju se `HiSense-indoor-unit.jpg` i `TCL-outdoor-unit.jpg`.  
Preporučuje se zamjena sa stvarnim fotografijama sa terena:
1. `gallery/Vivax-indoor-unit.jpg` — Montirana Vivax unutrašnja jedinica u modernom dnevnom boravku.
2. `gallery/Midea-outdoor-unit.jpg` — Vanjska jedinica Midea na antivibracionim nosačima sa uredno postavljenim kanalicama.
3. `gallery/Samsung-windfree-indoor.jpg` — Samsung WindFree montiran u spavaćoj sobi.
4. `gallery/Berger-outdoor-unit.jpg` — Berger vanjska jedinica montirana na fasadi.

---

## 3. Dilema: Registracija korisnika vs. Brza rezervacija (Guest Booking)

Korisnik je postavio ključno poslovno pitanje:
> *"Nisam siguran da li trebamo implementirati opciju da se korisnici registruju, jer klijenti uglavnom žele rezervisati montažu što je brže moguće. Predloži mi poboljšanja ako možeš."*

### 3.1. Zašto je obavezna registracija prepreka konverziji

U industriji montaže i servisa klima uređaja, korisničko ponašanje ima specifične zakonitosti:
1. **Faktor hitnosti (Sezonski pikovi):** Klijenti zovu u junu/julu kada su temperature preko 35°C ili u novembru/decembru kada krene grijanje. U tim trenucima prag tolerancije za komplikovane forme je minimalan. Ako vide formu "Registrujte se, potvrdite email, unesite lozinku", više od **60% korisnika napušta stranicu** i odlazi na OLX ili zove drugog majstora.
2. **Mobilni korisnici:** Preko 75% posjeta lokalnim uslužnim djelatnostima dolazi sa pametnih telefona. Kucanje lozinki i verifikacija emaila na telefonu predstavlja nepotrebno trenje.
3. **Frekvencija kupovine:** Prosječan građanin klimu kupuje jednom u 7 do 10 godina, a servisira jednom godišnje. To nije e-commerce trgovina poput Amazona gdje se kupuje svake sedmice.
4. **Demografija:** Značajan dio naručilaca su starije osobe ili zaposleni ljudi koji žele naručiti u 30 sekundi između sastanaka.

### 3.2. Preporučeni hibridni model (Zero-Friction Booking + Pametno praćenje)

Najbolja praksa za konverziju u lokalnom uslužnom biznisu je: **Brza rezervacija bez registracije (Guest Booking First), sa opcionim ili automatskim povezivanjem profila.**

```
[ KLIJENT NA SAJTU ]
       │
       ▼
[ Brza forma: Ime + Telefon + Adresa + Grad + Odabrana klima ]  (Vrijeme: 20 sekundi)
       │
       ▼
[ Klik na "Potvrdi narudžbu" ] ──────────────► [ Upis u bazu pod brojem telefona ]
       │                                                     │
       ▼                                                     ▼
[ Ekran zahvale (Success Screen) ]              [ Automatska SMS/WhatsApp obavijest ]
   ├─ Prikaz broja narudžbe (#MKZ-1042)
   ├─ "Vaša narudžba je primljena!"
   └─ OPCIONO:
      "Želite li sačuvati profil za praćenje garancije?"
      [ Postavi lozinku (1 polje) ] ──► Kreira auth.users vezu sa orders.user_id
```

#### Prednosti ovog pristupa:
- **Maksimalna stopa konverzije:** Nema prepreke pri narudžbi.
- **Baza klijenata po broju telefona:** Telefon je u BiH najpouzdaniji jedinstveni identifikator (bolji od emaila).
- **Mogućnost naknadne registracije:** Ako klijent želi vidjeti PDF garanciju ili historiju servisa, lozinku postavlja tek **nakon** što je narudžba već spašena u bazi.

### 3.3. Kako riješiti servisnu historiju i godišnje podsjetnike

Čak i bez klasičnog logina klijenta, sistem može pružiti vrhunsko iskustvo:
1. **Provjera statusa preko broja telefona:**  
   Mala podstranica ili popup *"Provjeri status montaže/garancije"* gdje klijent unese svoj broj telefona, a sistem mu preko jednokratnog koda (SMS/WhatsApp OTP) ili direktnog prikaza pokaže model, datum montaže i do kada vrijedi garancija.
2. **Automatizovani godišnji podsjetnik za redovan servis:**  
   Garancija na klima uređaje (Gree 3 god, Hisense/TCL/Vivax 2–5 god) obično je uslovljena **obaveznim godišnjim servisom**.  
   - Baza bilježi `created_at` ili `completed_date`.  
   - Nakon 11 mjeseci, sistem automatski šalje WhatsApp/Viber poruku:  
     *"Poštovani [Ime], bliži se godina dana od montaže vaše klime [Model]. Za produženje garancije i dezinfekciju pred sezonu, kliknite ovdje da zakažete redovni servis po promotivnoj cijeni."*  
   - Ovo vlasniku donosi siguran i stalan pasivni prihod van glavne sezone.

---

## 4. Unapređenje Administratorske stranice i Dashboarda (`/admin`)

Trenutna administratorska stranica ima samo dva taba: jednostavan pregled narudžbi sa 3 statusa (*Na čekanju, Kontaktirano, Završeno*) i pregled recenzija sa opcijom "Istakni".

Za ozbiljan produkcijski rad i skaliranje posla, administratorski panel treba proširiti na sljedeći način:

### 4.1. Proširenje radnog toka narudžbi (Statusi i Termini)

Trenutna tri statusa nisu dovoljna za praćenje stvarnog stanja na terenu.  
Preporučeni novi životni ciklus narudžbe:

| Status | Boja bedža | Značenje i akcija |
|---|---|---|
| **Nova narudžba** | Crvena (treperi) | Klijent je poslao upit, još niko nije otvorio |
| **Kontaktirano / Pregovara se** | Narandžasta | Majstor je zvao, čeka se potvrda ili tačna adresa |
| **Zakazan termin** | Plava | Definisan tačan datum i satnica dolaska |
| **U toku (Na terenu)** | Ljubičasta | Ekipa je na lokaciji i montira uređaj |
| **Završeno i Naplaćeno** | Zelena | Montaža završena, garancija ovjerena |
| **Otkazano / Odbijeno** | Siva | Klijent odustao ili je van zone pokrivenosti |

#### Polja za zakazivanje termina:
- `scheduled_date` (Datum montaže, npr. `22.06.2026`)
- `scheduled_time_slot` (Termin, npr. `09:00 - 12:00` ili `14:00 - 17:00`)
- `assigned_technician` (Ime montera/ekipe ako radite u više timova)

---

### 4.2. Brze akcije za administratore (Poziv, WhatsApp, Lokacija)

Na svakoj kartici narudžbe u admin panelu dodati brza akcijska dugmad jednim klikom:
1. **Dugme za direktan poziv (`tel:+38762...`):**  
   Omogućava administratoru na mobitelu da odmah pozove klijenta bez prepisivanja broja.
2. **Dugme za WhatsApp poruku (`wa.me` link):**  
   Otvara WhatsApp sa već pripremljenim tekstom:  
   *"Poštovani [Ime], javljamo se iz Montaže Klima Zenica u vezi vaše narudžbe za uređaj [Model]..."*
3. **Dugme za Google Maps navigaciju:**  
   Klikom na adresu otvara se Google Maps navigacija (`https://www.google.com/maps/search/?api=1&query=[Adresa]+[Grad]`) što monteru omogućava trenutnu navigaciju do zgrade ili kuće.

---

### 4.3. Pretraga, filtriranje i izvoz podataka (CSV/Excel)

Kada baza narudžbi pređe 50–100 unosa, lista postaje nepregledna. Potrebno je implementirati:
- **Tekstualnu pretragu:** Pretraživanje u realnom vremenu po imenu, prezimenu, broju telefona ili adresi.
- **Filter po gradovima:** Brzi tabovi ili dropdown (*Svi gradovi, Zenica, Sarajevo, Kakanj, Travnik, Visoko, Busovača*).
- **Filter po statusu:** Pregled samo onih kojima treba zakazati termin.
- **Izvoz podataka (Export to CSV):** Dugme za preuzimanje tabele u Excel formatu (korisno za knjigovodstvo, evidenciju garantnih listova i fakture).

---

### 4.4. Interni tehnički zapisi i napomene (Tehničar na terenu)

Dodati kolonu `admin_notes` (tekstualno polje) na narudžbu.  
Ovdje administrator ili monter bilježi specifičnosti prije i poslije izlaska na teren:
- *"3. sprat bez lifta, ponijeti duže ljestve."*
- *"Potrebno proći kroz armirani beton, bušenje fi 65."*
- *"Dodatna instalacija 5 metara preko standarda (naplatiti 40 KM/m). Broj garancijskog lista: #GL-2026-88."*

---

### 4.5. Upravljanje recenzijama (Moderacija, brisanje i odobravanje)

Trenutni `ReviewsTab` omogućava samo isticanje recenzije na početnoj stranici (`is_featured`), ali ne nudi:
- **Mogućnost brisanja:** Ako neko pošalje spam ili neprikladnu poruku, trenutno je nemoguće obrisati iz admin interfejsa.
- **Status odobrenja (`is_approved`):** Javne recenzije ne bi trebale ići automatski na web bez prethodnog odobrenja administratora.
- **Označavanje verifikovanog kupca:** Bedž *"Verifikovani kupac"* uz recenziju za klijente koji su stvarno radili montažu.

---

### 4.6. Notifikacije o novim narudžbama u realnom vremenu

Kada klijent pošalje narudžbu na webu, administrator ne smije čekati da se sjeti otvoriti `/admin`.
Preporučena integracija:
1. **Telegram Bot ili WhatsApp Webhook (Preporučeno — besplatno i trenutno):**  
   Čim narudžba stigne u Supabase, putem jednostavnog Supabase Database Webhooka ili Edge funkcije šalje se poruka na telefon vlasnika:  
   *"🔔 NOVA NARUDŽBA!\nKlijent: Edin Begić (Zenica)\nTelefon: 061 123 456\nUređaj: Midea Xtreme Save Pro (1350 KM)\nUsluga: Kupovina i ugradnja"*
2. **Email notifikacija (Resend / SendGrid):**  
   Slanje kopije upita na `montazaklimazenica@gmail.com`.

---

## 5. Prijedlozi za unapređenje Frontend dijela (UI/UX)

Na osnovu detaljnog pregleda trenutnog izgleda i koda, predlažu se sljedeća vizuelna i funkcionalna poboljšanja:

### 5.1. Hero sekcija i brzi kontakt
- **Ispravka statistike u Hero sekciji:**  
  U `Hero.tsx` trenutno stoji `'8' Brendova u ponudi`. Sa novim asortimanom (Gree, Azuri, Tesla, Vivax, Midea, Berger, Samsung) imamo **7 vodećih brendova**. Ovaj podatak treba tačno uskladiti.
- **Dugme za direktan poziv u Navbaru:**  
  U zaglavlju na mobilnim uređajima dodati ikonicu slušalice za hitne pozive — stariji korisnici često odmah zovu umjesto da skrolaju do forme.
- **Plutajuće WhatsApp dugme (Floating Action Button):**  
  U donjem desnom uglu ekrana postaviti diskretnu zelenu ikonicu WhatsApp-a sa natpisom *"Brzi upit na WhatsApp"* koja posjetioce vodi direktno u razgovor.

### 5.2. Katalog proizvoda i mobilni filteri
- **Redizajn mobilnog prikaza brendova (`ProductCatalog.tsx`):**  
  Trenutno na mobilnim uređajima korisnik vidi vertikalnu kolonu dugmadi i katalog je prazan dok ne klikne na jedan brend.  
  *Poboljšanje:* Prikazati horizontalni skrolajući niz bedževa (pills) sa opcijom **"SVI BRENDOVI"** već selektovanom, tako da posjetilac odmah vidi ponudu bez suvišnog klika.
- **Filteri po kvadraturi i namjeni:**  
  Pored brendova, uvesti jednostavne filtere koji kupcima najviše znače:
  - *Kvadratura:* Do 25 m² (9ka), Do 35 m² (12ka), Do 55 m² (18ka).
  - *Grijanje zimi:* Uređaji sa vanjskim grijačem (do –25°C).
- **Jasno istaknuto "Šta uključuje montaža":**  
  Pored natpisa *"U cijenu je uključena i ugradnja"*, dodati malu informativnu kućicu ili ikone:  
  `✓ Do 3 metra bakarne instalacije` · `✓ Nosači i pribor` · `✓ Vakumiranje sistema` · `✓ Ovjera garancije`.  
  Ovo otklanja svaku sumnju kod kupaca o skrivenim troškovima.

### 5.3. Modal za narudžbu i direktni WhatsApp Booking
- **Izbor željenog termina u formi (`ContactPage.tsx`):**  
  Dodati radio-opcije:
  - *"Što je prije moguće (Hitno)"*
  - *"U narednih 3–5 dana"*
  - *"Samo informativni upit"*
- **Alternativa: "Pošalji narudžbu na WhatsApp":**  
  Ispod dugmeta *"Potvrdi narudžbu"*, dodati sekundarno dugme *"Naručite direktno preko WhatsApp-a"*, koje automatski popunjava WhatsApp poruku sa odabranim modelom i cijenom.

### 5.4. Galerija radova (Interaktivnost i novi materijali)
- **Lightbox / Zoom na klik:**  
  Trenutno klik na sliku u galeriji ne radi ništa. Potrebno je dodati otvaranje slike u punoj rezoluciji na klik (Lightbox modal).
- **Prije / Poslije (Before & After):**  
  Jedna interaktivna kartica koja prikazuje zamjenu stare dotrajale klime novim, uredno montiranim inverterskim uređajem stvara ogroman nivo povjerenja.

### 5.5. Društveni dokaz i transparentnost usluge
- **Google Recenzije bedž:**  
  Ukoliko postoji Google My Business profil firme, dodati poveznicu ili ocjenu *"4.9 ★ na Google profilu"*.
- **Prikaz broja montiranih klima:**  
  Brojač u Hero sekciji ili CTA sekciji: *"Preko 500+ uspješnih montaža u Zeničko-dobojskom kantonu"*.

---

## 6. Tehnički i SEO zahtjevi za produkciju

1. **Strukturirani podaci (Schema.org):**  
   Pored postojećeg `LocalBusiness` JSON-LD u `index.html`, pripremiti `Product` i `AggregateOffer` šemu za katalog uređaja kako bi Google u rezultatima pretrage prikazivao cijene i dostupnost.
2. **Optimizacija slika i brzina:**  
   Sve nove slike modela kompresovati u `.webp` format sa maksimalnom veličinom fajla ispod 100 KB.
3. **Database RLS politike u Supabase-u:**  
   Potrebno je osigurati da tabela `orders` omogućava administratoru puni pristup (SELECT, UPDATE, DELETE), dok anonimni posjetioci imaju isključivo INSERT pravo bez mogućnosti čitanja tuđih narudžbi.

---

## 7. Faze implementacije (Roadmap)

Kada donesete odluku o početku kodiranja, preporučeni redoslijed implementacije je:

### Faza 1: Čišćenje kataloga i uvođenje novih brendova
- [ ] Izbaciti HiSense i TCL modele iz `src/data/products.ts` i `src/data/productDetails.ts`.
- [ ] Obrisati zastarjele slike iz `public/products/` i reference u `Gallery.tsx`.
- [ ] Pripremiti i ubaciti 12 novih slika za Vivax, Midea, Berger i Samsung.
- [ ] Unijeti nove modele, tehničke specifikacije, cijene i bedževe u `src/data/products.ts`.
- [ ] Ažurirati `public/product-details.txt`.

### Faza 2: Unapređenje forme za narudžbu (UX)
- [ ] Dodati selekciju željenog vremenskog okvira montaže u `ContactPage.tsx`.
- [ ] Dodati dugme za brzo naručivanje preko WhatsApp aplikacije.
- [ ] Ažurirati poruku zahvale sa brojem narudžbe i okvirnim vremenom javljanja (npr. "Javljamo se unutar 30 minuta").

### Faza 3: Skok u funkcionalnosti Administrator panela (`/admin`)
- [ ] Proširiti listu statusa (`Nova`, `Kontaktirano`, `Zakazan termin`, `Na terenu`, `Završeno`, `Otkazano`).
- [ ] Dodati polja za datum i vrijeme montaže, te administratorske bilješke (`admin_notes`).
- [ ] Implementirati brza dugmad: Pozovi klijenta, WhatsApp poruka, Google Maps adresa.
- [ ] Dodati pretragu narudžbi po imenu, gradu i broju telefona.
- [ ] Dodati brisanje neželjenih recenzija i status odobrenja.
- [ ] Dodati izvoz narudžbi u CSV format.

### Faza 4: Mobilno iskustvo i UI/UX finese
- [ ] Promijeniti prikaz mobilnih brendova u horizontalne skrolajuće bedževe.
- [ ] Dodati filtere po kvadraturi / snazi (9ka, 12ka, 18ka).
- [ ] Dodati Lightbox modal za pregled slika u galeriji.
- [ ] Ažurirati broj brendova u Hero sekciji (sa 8 na 7).

---
*Dokument pripremio Grok Build agent za projekat Montaža Klima Zenica.*
