# Arbeitsregeln für atiye-beauty-studio.de

- Dies ist eine Portfolio-Demo, kein Auftritt des Studios: keine Kontaktdaten, keine Namen, keine Fotos von Personen, kein Versand, kein Tracking, `noindex` bleibt.
- `legacy/` ist der Stand von 2025 und wird nicht verändert.
- Fakten stehen nur in `src/content/studio.ts`; nichts erfinden und nichts versprechen (Wirkung, Dauer, Zertifikate, Bewertungen, Kundenzahlen).
- Gerechnet wird nur in `src/lib/price.ts`, mit Test.
- Jede Stelle der Preisliste gibt es zweimal: als Teil der Figur und als Kästchen in der Liste. Neue Stellen brauchen beides.
- Nur die Tokens aus `app/globals.css`.
- Gearbeitet wird auf `dev`; vor jedem Push `pnpm check` und `pnpm build`.
- Von Hand ausliefern nur mit Profil: `pnpm exec wrangler deploy --env dev --profile uguroezdamar`. Ohne Profil landet die Seite im Standardkonto des Rechners.
- Keine Zugangsdaten im Repository.
- Einbetten dürfen die Demo nur das Portfolio und seine Vorschauen (`frame-ancestors` in `public/_headers`).
