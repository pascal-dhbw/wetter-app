# ⛅ Wetter-App (Deutscher Wetterdienst)

Eine interaktive Full-Stack-Wetterapplikation auf Basis von **TanStack Start**, **React 19**, **SQLite / Drizzle ORM** und **Leaflet**, die Live-Vorhersagedaten und Kartenebenen des Deutschen Wetterdienstes (DWD) visualisiert.

## Features

- **Startseite mit Slideshow & dynamischem Hintergrund:** Automatisch wechselnde Intro-Folien und tageszeit- sowie wetterabhängige Vektor-Hintergründe (`day-clear`, `day-rain`, `day-snow`, `night-clear`, `night-rain`, `night-snow`).
- **Ortssuche mit Autocomplete & Validierung:** Tastatur- und mausbedienbare Vorschlagsliste über alle deutschen DWD-Wetterstationen inklusive client- und serverseitiger Eingabeprüfung.
- **Aktuelle Wetterwerte (2×3-Grid):** Anzeige von Stadt, Temperatur, Luftfeuchte, Windgeschwindigkeit, Niederschlag und Luftdruck über die DWD-Warnwetter-API.
- **Interaktive Wetterkarte (Leaflet + DWD WMS):** OpenStreetMap-Deutschlandkarte mit umschaltbaren DWD-Layern (**Regenradar** und **Unwetterwarnungen**) sowie automatischer Standort-Markierung (Nadel & Zoom) auf die gesuchte Stadt.

---

## Getting Started

Die lokale SQLite-Datenbank (`dev.db`) ist bereits vollständig eingerichtet und befüllt. Zum Starten der Applikation genügen diese beiden Befehle:

```bash
npm install
npm run dev
```

Die Applikation ist anschließend im Browser unter `http://localhost:3000` erreichbar.

---

## Building For Production

Um einen Produktions-Build zu erstellen:

```bash
npm run build
```

---

## Datenbank-Setup & Backup (SQLite & Drizzle)

Die Anwendung nutzt die mitgelieferte SQLite-Datenbank (`dev.db`) über Drizzle ORM, um die DWD-Wetterstationen (`id`, `city`, `stationId`, `icao`, `latitude`, `longitude`) für die Ortssuche und Kartenpositionierung bereitzustellen.

Die folgenden Schritte dienen als **Backup / Wiederherstellung**, falls `dev.db` beschädigt wurde, versehentlich gelöscht wurde oder das Schema in `src/db/schema.ts` angepasst wird:

### 1. Umgebungsvariablen hinterlegen

Im Projekt-Hauptverzeichnis muss eine Datei `.env.local` mit dem Datenbankpfad existieren:

```env
DATABASE_URL="file:./dev.db"
```

### 2. Datenbankschema neu anlegen / aktualisieren

Falls `dev.db` neu erzeugt werden muss oder das Schema in `src/db/schema.ts` geändert wurde:

```bash
npx drizzle-kit push
```

### 3. Wetterstationen neu importieren (`seed.js`)

Das Skript `src/db/seed.js` liest die bereinigte Stationsliste aus `data/stations1.csv` ein und importiert alle 5.649 Wetterstationen (inklusive geografischer Koordinaten) in die Tabelle `stations` (bereits vorhandene Einträge werden übersprungen):

```bash
npx tsx --env-file=.env.local src/db/seed.js
```

### 4. Datenbankinhalte im Browser anzeigen

Um die Tabellen und gespeicherten Stationen in `dev.db` grafisch anzusehen oder zu durchsuchen, lässt sich Drizzle Studio starten:

```bash
npx drizzle-kit studio
```

Die Datenbank-Oberfläche ist anschließend im Browser unter `[https://local.drizzle.studio](https://local.drizzle.studio)` erreichbar.

---

## Projektstruktur (MVC & Full-Stack)

```text
src/
├── db/             # Drizzle-Schema (schema.ts), DB-Verbindung & CSV-Seeder (seed.js)
├── model/          # Datenzugriff (weatherService.js), DWD-API (dwd_api.js), Mapper & Model
├── server/         # TanStack Server Functions (weather.ts) als Schnittstelle zum Client
├── controller/     # Anwendungslogik & Event-Steuerung (app.js)
├── view/           # UI-Schnittstelle (weatherView.js), Komponenten & SVG-Assets
└── routes/         # TanStack-Router-Seiten (__root.tsx, index.tsx)
```