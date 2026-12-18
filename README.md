# Familie – Aufgaben & Termine für die Familie

PWA unter **https://family.kilic.one**: Jeder in der Familie kann jedem Aufgaben/Termine geben, alles ist für alle sichtbar und wird live aktualisiert. Push-Erinnerungen (neue Aufgabe, am Vortag 18 Uhr, am Tag 8 Uhr, 1 Stunde vor Uhrzeit), Deutsch/Türkisch, Spracheingabe.

## Technik
Ein Cloudflare Worker (`src/index.js`) mit
- Static Assets (`public/`) – die App (Vanilla JS, kein Build-Schritt)
- D1 (`DB`) – Tabellen werden beim ersten Aufruf automatisch angelegt
- Durable Object `LiveHub` – WebSocket für Live-Updates
- Cron alle 5 Min. – Erinnerungen
- Web Push mit selbst erzeugten VAPID-Schlüsseln (in D1 gespeichert)
- Workers AI Whisper – Spracheingabe, falls der Browser keine eigene Spracherkennung hat
- Email Service (`EMAIL`) – Login-Code per Mail

## Einrichtung
1. D1-Datenbank `familie` anlegen, ID in `wrangler.toml` eintragen.
2. Email Service für `kilic.one` aktivieren (Absender `familie@family.kilic.one`).
3. Secret `ADMIN_EMAIL` setzen (deine E-Mail). Damit meldest du dich als Admin an.
4. Deploy: Workers Builds (verbunden mit diesem Repo) oder `npx wrangler deploy`.
5. In der App unter Einstellungen → Familie die Eltern hinzufügen. Per „Login-Link“ können sie sich auch ohne E-Mail-Code anmelden.

Sitzungen laufen nicht ab (Cookie 10 Jahre).
