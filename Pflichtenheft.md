# Pflichtenheft – Bäckerei-Website

**Projekt:** Bäckerei-Website (Semesterprojekt)
**Auftraggeber:** Manuel Richardt
**Auftragnehmer:** Philip Nolte, Attila Bartha, Ahmedou
**Stand:** 2026-05-10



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

### 3.2 Suche & Filter

Die Produktübersicht bietet folgende Filter- und Suchmöglichkeiten:

- Suche nach Name
- Filterung nach Kategorie (z. B. Brot, Brötchen, Torten)
- Filterung nach Allergenen
- Sortierung nach relevanten Kriterien

### 3.3 Bestellvorgang

Der Bestellprozess läuft in folgenden Schritten ab:

1. Sortiment ansehen
2. Produkt auswählen und in den Warenkorb legen
3. Abholfiliale und Menge auswählen
4. Abholzeitpunkt wählen
5. Vorbestellung abschließen und bezahlen

**Lieferung:** Es wird ausschließlich Abholung unterstützt, keine Lieferung.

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
| **Admin** 			| Zusätzlich: Inhalte der Website bearbeiten (Produkte, Preise, Texte) 				|

> Nur angemeldete Kunden können bestellen.



## 5. Technische Anforderungen

### 5.1 Backend & Datenhaltung

- **Keine Datenbank** erforderlich
- Produktdaten und Inhalte werden über **JSON-Dateien** verwaltet
- Der Admin kann Inhalte über die API bearbeiten (nicht direkt über die JSON-Dateien)

### 5.2 API-Architektur

Der gesamte Datenzugriff läuft ausschließlich über eine **REST API**. Das Frontend kommuniziert nie direkt mit den JSON-Dateien – alle Lese- und Schreiboperationen gehen über die API.

**Architektur:**
```
Browser (Frontend)
      ↓  HTTP-Anfragen (JSON)
   REST API  (Backend)
      ↓  liest / schreibt
  JSON-Dateien
```

**Beispiel-Endpunkte:**

| Methode | Endpunkt | Beschreibung |
|---|---|---|
| `GET` | `/api/products` | Alle Produkte abrufen |
| `GET` | `/api/products/:id` | Einzelnes Produkt abrufen |
| `POST` | `/api/orders` | Neue Vorbestellung aufgeben |
| `POST` | `/api/auth/login` | Kunde einloggen |
| `PUT` | `/api/products/:id` | Produkt bearbeiten (Admin) |
| `GET` | `/api/locations` | Alle Standorte abrufen |

### 5.3 Kompatibilität

- Die Website muss **crosskompatibel** auf allen gängigen Geräten und Browsern funktionieren
- **Responsive Design** ist Pflicht (Desktop, Tablet, Smartphone)



## 6. Design-Vorgaben

### 6.1 Farben

| Name 		| Hex-Code 	| Verwendung 				|
|---		|---		|---					|
| Weizen	| `#e7c98a` 	| Akzentfarbe, Hintergründe 		|
| Kruste	| `#8c5a2b` 	| Primärfarbe, Überschriften, Logo 	|
| Hell 		| `#fbf6ed` 	| Seitenhintergrund			|

### 6.2 Typografie

| Verwendung | Schriftart 					|
|---			|---					|
| Logo & Überschriften 	| **Bree Serif** (Farbe: `#8c5a2b`) 	|
| Fließtext & UI 	| **Nunito Sans** 			|

### 6.3 Allgemein

- Logo wird als Schriftzug gesetzt (kein separates Grafiklogo)
- Viele großformatige Produktbilder als zentrales Gestaltungselement
- Farbiger Hintergrund passend zum Corporate Design



## 7. Rechtliche Anforderungen

Folgende Seiten / Inhalte sind verpflichtend:

- Impressum
- Datenschutzerklärung
- AGB
- Allergenkennzeichnung bei Produkten
