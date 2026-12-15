# Atiye Beauty Studio: Demo-Neuaufbau

Portfolio-Demo von [Ugur Özdamar](https://uguroezdamar.com). **Kein offizieller Auftritt des Studios.**
Die Seite ist für Suchmaschinen gesperrt, versendet nichts und nennt weder Inhaberin, Telefon, E-Mail noch Adresse.

2025 habe ich für ein Studio für Laser-Haarentfernung eine Website mit Next.js gebaut. Dieser Stand liegt unter
[`legacy/`](legacy/), ohne die Fotos. 2026 habe ich sie auf dem Branch `dev` neu aufgebaut: gleiche Preisliste,
neues Konzept, neue Technik.

## Konzept

| Frage | Antwort |
| --- | --- |
| Wer sucht? | Frauen und Männer, die einzelne Körperstellen behandeln lassen möchten |
| Mit welchem Anliegen? | Was kosten genau meine Stellen, und lohnt sich ein Paket |
| Was soll in zehn Sekunden passieren? | Stellen antippen und den Preis sehen |
| Was ist schwierig? | 23 Stellen, vier Komplettpreise und sechs Pakete: Von Hand vergleicht das niemand |
| Ton | Sachlich und direkt, per Sie |

Daraus folgt die Gestaltung: Die Figur ist die Preisliste. Eine Gliederpuppe aus einfachen Formen zeigt jede Stelle als
eigenes Teil, ohne Geschlecht, ohne Hautfarbe und ohne Foto. Orange steht für das Gewählte und den nächsten Schritt,
helles Orange für das, was ein Paket zusätzlich enthält. Violett statt Beige und Rosé hält die Seite fern vom Üblichen
der Branche. Die Tokens stehen mit Begründung in [`app/globals.css`](app/globals.css).

## Was sich gegenüber 2025 geändert hat

| Bereich | 2025 (`legacy/`) | 2026 |
| --- | --- | --- |
| Aufbau | Zehn Seiten | Eine Seite: Figur, Preise, Anfrage, Ablauf |
| Preise | An zwei Stellen, mit verschiedenen Paketen | Eine Quelle, ein Rechner |
| Paket oder einzeln? | Selbst vergleichen | Die Seite rechnet den günstigsten Weg aus |
| Körperbild | Vier Bilddateien, je Geschlecht und Farbschema | Eine Figur aus SVG, bedienbar |
| Hauptaktion | Termin über Calendly | Beratung anfragen, mit der Auswahl |
| Bilder | Fotos von Personen, 48 MB | Keine Fotos |
| Aussagen | Zertifikat, Kundenzahlen, dauerhafter Erfolg, ohne Beleg | Nur Preise und Ablauf |
| Abhängigkeiten | 22 Pakete zur Laufzeit | Next.js, React, zwei selbst gehostete Schriften |
| Tests | Keine | Preisrechner und Inhalte (`pnpm test`), Typprüfung |

## Aufbau

```
app/                     Startseite, Impressum, Datenschutz, 404, robots
src/content/studio.ts    Stellen, Preise, Pakete, Ablauf: die einzige Quelle
src/lib/price.ts         Der günstigste Weg, eine Auswahl zu bezahlen
src/components/          BodyMap (Figur), Planner (Auswahl, Preis, Anfrage), Frame
tests/price.test.ts      Pakete, Komplettpreise, "ab"-Preise, Inhalte
legacy/                  Der Stand von 2025, ohne Fotos
```

Die Figur ist ein zweiter Weg für Maus und Finger. Tastatur und Screenreader nutzen die Liste mit echten Kästchen
darunter; beide zeigen dieselbe Auswahl.

## Was bewusst fehlt

- Inhaberin, Adresse, Telefon, E-Mail und Öffnungszeiten.
- Aussagen zu Zertifikaten, Kundenzahlen und Behandlungserfolg: Dafür gibt es keinen Beleg.
- Die Pakete 4 und 5 für Frauen: Sie enthielten dieselben Stellen wie Paket 3 zu einem höheren Preis.
- Welche Stellen „Gesicht komplett“ umfasst, war 2025 nicht festgehalten. Die Demo nimmt fünf an.
- Versand und Kalender. Preise und Ablauf sind von 2025 und vom Studio nicht bestätigt.

## Befehle

```bash
pnpm install
pnpm dev        # http://localhost:3220
pnpm check      # Typprüfung und Tests
pnpm build      # statischer Export nach ./out
```

Ein Push auf `dev` liefert über [`deploy.yml`](.github/workflows/deploy.yml) auf den Dev-Worker aus.
