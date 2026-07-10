# Pflichtenheft – Bäckerei-Website

**Projekt:** Bäckerei-Website (Semesterprojekt)
**Auftraggeber:** Manuel Richardt
**Auftragnehmer:** Philip Nolte, Attila Bartha, Ahmedou
**Stand:** 2026-07-10



## 1. Projektziel

Die Website dient als digitaler Auftritt einer Bäckerei. Ziel ist es, sowohl Neu- als auch Bestandskunden anzusprechen. Besucher sollen die Standorte kennenlernen, das Personal und die Unternehmensgeschichte entdecken sowie das Sortiment einsehen und Produkte vorbestellen können.



## 2. Seitenstruktur

Die Website besteht aus folgenden Seiten:

| Seite 			| Beschreibung 							|
|---				|---								|
| **Startseite** 		| Einstiegsseite mit Überblick, Branding und Bildmaterial 	|
| **Produktübersicht** 		| Gesamtes Sortiment mit Filter- und Suchfunktion 		|
| **Produktdetailseite** 	| Detailansicht eines einzelnen Produkts 			|
| **Saisonale Produkte** 	| Eigene Seite für zeitlich begrenzte Angebote 			|
| **Vorstellung / Über uns** 	| Steckbrief der Bäckerei, Geschichte, Team 			|
| **Standorte** 		| Alle Filialen mit Adresse, Öffnungszeiten und Maps-Link 	|
| **Vorbestellung / Abholung** 	| Bestellvorgang: Produkt → Abholort → Zeitpunkt → Bezahlung 	|
| **Stellenangebote** 		| Freie Stellen der Bäckerei 					|
| **Kontakt** 			| Kontaktformular 						|
| **Impressum** 		| Rechtliche Pflichtangaben 					|
| **Datenschutz** 		| Datenschutzerklärung 						|
| **AGB** 			| Allgemeine Geschäftsbedingungen 				|



## 3. Funktionale Anforderungen

### 3.1 Sortiment & Produkte

Jedes Produkt wird mit folgenden Informationen dargestellt:

- Name
- Preis
- Verfügbarkeit (z. B. "ausverkauft")
- Gewicht
- Badges / Kategorien (z. B. Bio, Weizen, Glutenfrei)
- Inhaltsstoffe
- Allergene
- Haltbarkeit
- Lagerungshinweise
- Produktbild(er)
- **Perfekt für – Zeitpunkt** (z. B. „Morgens zum Frühstück")
- **Perfekt für – Anlass** (z. B. „Zum Geburtstag")

### 3.2 Suche & Filter

Die Produktübersicht bietet folgende Filter- und Suchmöglichkeiten:

- Suche nach Name
- Filterung nach Kategorie (z. B. Brot, Brötchen, Torten) — Mehrfachauswahl per Chip/Tag
- Filterung nach Allergenen (Ausschlussliste) — Mehrfachauswahl per Chip/Tag
- Sortierung nach relevanten Kriterien
- Aktive Filter werden als Tags mit × angezeigt und können einzeln entfernt werden
- Alle Filter werden **clientseitig** angewendet (kein Seitenneuladen)

### 3.3 Bestellvorgang

Der Bestellprozess läuft in folgenden Schritten ab:

1. Sortiment ansehen
2. Produkt auswählen und in den Warenkorb legen
3. Abholfiliale und Menge auswählen
4. Abholzeitpunkt wählen
5. Vorbestellung abschließen und bezahlen

Im Bestellformular wird die **MwSt. (7%)** separat ausgewiesen:
- Nettobetrag
- MwSt. 7% (inklusive, herausgerechnet)
- Gesamtbetrag (brutto)

Der Bezahlschritt (Schritt 3) erscheint als **volle Breite** ohne Sidebar und enthält eine vollständige Zusammenfassung (Artikel, Abholinfo, Preis).

**Lieferung:** Es wird ausschließlich Abholung unterstützt, keine Lieferung.

**Warenkorb:** Wird bei Logout automatisch geleert.

### 3.4 Bezahlung

- PayPal-Integration
- Statischer Rechnungsbutton (Abrechnung auf Rechnung)

### 3.5 Standorte

- Alle Filialen mit Adresse und Öffnungszeiten
- Verlinkung auf Google Maps (kein eingebettetes Maps-Widget, nur externer Link)

### 3.6 Kontakt

- Kontaktformular auf der Kontaktseite

### 3.7 Saisonale Produkte

- Eigene Seite für saisonale / zeitlich begrenzte Angebote



## 4. Nutzerrollen & Berechtigungen

| Rolle 			| Berechtigungen 										|
|---				|---												|
| **Gast** (nicht eingeloggt)	| Sortiment einsehen, Standorte ansehen, Kontaktformular nutzen, Stellenangebote ansehen 	|
| **Kunde** (eingeloggt)	| Zusätzlich: Vorbestellung aufgeben, Bestellhistorie einsehen, Rechnungen abrufen		|
| **Admin** 			| Zusätzlich: Produkte verwalten, Hero-Text der Startseite bearbeiten 				|

> Nur angemeldete Kunden können bestellen.



## 5. Technische Anforderungen

### 5.1 Backend & Datenhaltung

- **Keine Datenbank** erforderlich
- Produktdaten und Inhalte werden über **JSON-Dateien** verwaltet:
  - `data/products.json` – Produktkatalog
  - `data/orders.json` – Bestellungen
  - `data/config.json` – Seiteninhalte (z. B. Hero-Text der Startseite)
- Der Admin kann Inhalte über die API bearbeiten (nicht direkt über die JSON-Dateien)

### 5.2 Architektur (MVC)

Das Projekt folgt dem **MVC-Muster** mit Express.js und EJS:

```
Browser (EJS-Templates / HTML)
      ↓  HTTP-Anfragen
   Routes  →  Controllers  →  Models
                                ↓
                          JSON-Dateien
```

- **Models** (`models/`) lesen und schreiben JSON-Dateien
- **Controllers** (`controllers/`) enthalten die Geschäftslogik
- **Routes** (`routes/`) definieren URL-Pfade und HTTP-Methoden
- **Views** (`views/`) sind EJS-Templates (Server-Side Rendering)

### 5.3 API-Endpunkte

| Methode | Endpunkt | Beschreibung | Zugriff |
|---|---|---|---|
| `GET` | `/api/products` | Alle Produkte abrufen | Öffentlich |
| `GET` | `/api/products/:id` | Einzelnes Produkt abrufen | Öffentlich |
| `POST` | `/api/products` | Neues Produkt anlegen | Admin |
| `PUT` | `/api/products/:id` | Produkt bearbeiten | Admin |
| `DELETE` | `/api/products/:id` | Produkt löschen | Admin |
| `POST` | `/api/orders` | Neue Vorbestellung aufgeben | Eingeloggt |
| `POST` | `/api/auth/login` | Einloggen | Öffentlich |
| `POST` | `/api/auth/logout` | Ausloggen | Eingeloggt |
| `GET` | `/api/locations` | Alle Standorte abrufen | Öffentlich |
| `PUT` | `/api/config` | Hero-Text der Startseite aktualisieren | Admin |

### 5.4 Kompatibilität

- Die Website muss **crosskompatibel** auf allen gängigen Geräten und Browsern funktionieren
- **Responsive Design** ist Pflicht (Desktop, Tablet, Smartphone)
- **Favicon** ist eingebunden (Brot-Emoji als SVG-Data-URI)



## 6. Design-Vorgaben

### 6.1 Farben

| Name 		| Hex-Code 	| Verwendung 				|
|---		|---		|---					|
| Weizen	| `#e7c98a` 	| Akzentfarbe, Hintergründe 		|
| Kruste	| `#8c5a2b` 	| Primärfarbe, Überschriften, Logo, alle Buttons |
| Hell (Creme)	| `#fbf6ed` 	| Navbar-Hintergrund, Sektionen (abwechselnd) |
| Weizen-Hell (Dunkles Creme) | `#f3e4c3` | Sektionen (abwechselnd), Kaufbox Produktdetail |

### 6.2 Typografie

| Verwendung | Schriftart 					|
|---			|---					|
| Logo & Überschriften 	| **Bree Serif** (Farbe: `#8c5a2b`) 	|
| Fließtext & UI 	| **Nunito Sans** 			|

### 6.3 Layout & Seitenstruktur

**Navbar:** Hintergrund in Creme (`#fbf6ed`), kontrastiert mit der ersten Sektion jeder Seite.

**Abwechselnde Sektionsfarben:** Alle Seiten verwenden ein Wechselmuster aus Creme und Dunklem Creme, beginnend mit Dunklem Creme direkt unter der Navbar:

| Sektion | Farbe |
|---|---|
| 1. Sektion (Hero / Seiteneinleitung) | Dunkles Creme |
| 2. Sektion | Creme |
| 3. Sektion | Dunkles Creme |
| … | alternierend |

**Startseite – Hero:** Zwei-Spalten-Layout: Text links, Bild rechts. Der Hero-Text (Überschrift + Beschreibung) ist vom Admin über das Admin-Panel bearbeitbar.

**Bestseller-Sektion:** Überschrift oben links, Pfeil-Link („Alle Produkte →") oben rechts — kein Button.

### 6.4 Produktübersicht

- **Sidebar-Filter** links, Produktgrid rechts
- Filtermöglichkeiten als klickbare **Chips/Tags** (Mehrfachauswahl)
- Aktive Filter erscheinen als Tags mit × zum Einzelentfernen
- Suche und Sortierung im Sidebar-Bereich

### 6.5 Produktdetailseite

- Produktname als Seitenüberschrift
- Zwei-Spalten-Layout: **Kaufbox** (Preis, Menge, Warenkorb-Button) links, **Produktbild** rechts
- Kaufbox in Dunklem Creme
- Warenkorb-Button und Mengenauswahl nebeneinander (Flexbox)
- Darunter: **„Perfekt für"**-Boxen (Zeitpunkt & Anlass) als Grid
- Inhaltsstoffe als Fließtext
- Allergene in einer rötlich hinterlegten Box
- Kein „Zurück"-Button

### 6.6 Bestellseite (Checkout)

- Schritt 1 & 2: Zweispaltiges Layout mit Sidebar (Bestellzusammenfassung rechts)
- Schritt 3 (Bezahlung): Volle Breite, Sidebar ausgeblendet
- Bestellzusammenfassung zeigt: Artikelliste, Nettobetrag, MwSt. 7%, Gesamtbetrag



## 7. Rechtliche Anforderungen

Folgende Seiten / Inhalte sind verpflichtend:

- Impressum
- Datenschutzerklärung
- AGB
- Allergenkennzeichnung bei Produkten
