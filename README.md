# Fuhrpark 2.0

Installierbare Web-App (PWA) zur Verwaltung eines persönlichen Fuhrparks. Die Anwendung wird über GitHub Pages bereitgestellt und verwendet Supabase für die angemeldete Cloud-Speicherung.

## Bereitstellung auf GitHub Pages

1. Im Repository den Branch `main` und den Ordner `/(root)` unter **Settings → Pages** auswählen.
2. Die Dateien dieses Pakets direkt in das Hauptverzeichnis des Repositorys hochladen (nicht den übergeordneten ZIP-Ordner als Unterordner ablegen).
3. Beim Hochladen vorhandene Dateien ersetzen und neue Dateien hinzufügen. Die App-Einstiegsdatei muss `index.html` direkt im Repository-Hauptverzeichnis sein.
4. Unter **Settings → Pages** prüfen, dass GitHub Pages veröffentlicht ist.
5. Die GitHub-Pages-Adresse in Safari/Chrome öffnen und die App bei Bedarf erneut zum Home-Bildschirm hinzufügen.

## Anmeldung und Cloud

- Die Anmeldung erfolgt über den in der App eingerichteten Supabase-/Google-Anmeldeablauf.
- Die Fahrzeugdaten und zugehörigen Medien werden über die bestehende Supabase-Cloud-Anbindung verwaltet.
- Die Zugriffsrechte werden serverseitig durch die vorhandenen Supabase-RLS- und Storage-Regeln begrenzt.
- Diese Dateien ändern weder Supabase-Tabellen noch Benutzer, Zugangsdaten, Edge Functions oder gespeicherte Cloud-Daten.

## Version 58

- Anzeigename: **Fuhrpark 2.0**
- Synchronisationsinformationen befinden sich im Bereich **Info & Einstellungen**, nicht auf dem Startbildschirm.
- Die Anzeige informiert über Anmeldestatus, laufende Synchronisierung, letzte erfolgreiche Synchronisierung sowie Offline-/Fehlerzustände.
- Für iPhone/iPad sind ein eigenes `apple-touch-icon-v58.png` und versionierte PWA-Icons eingebunden.
- Der Service-Worker verwendet einen neuen Cache-Namen, damit die aktualisierten App-Dateien geladen werden.

## Aktive Icon-Dateien

- `apple-touch-icon-v58.png` – iPhone/iPad Home-Bildschirm
- `favicon-v58.png` – Browser-Tab/Favorit
- `icon-192-v58-iosfix.png` – PWA-Icon 192 × 192
- `icon-512-v58-iosfix.png` – PWA-Icon 512 × 512
- `icon-192.png` – ältere/kompatible Icon-Datei; bleibt vorsorglich im Paket

Die veralteten Zwischenstände `icon-192-v58.png`, `icon-512-v58.png` und `icon-512.png` sind in diesem Paket nicht mehr enthalten. Die HTML-Datei und das Manifest verweisen auf die aktiven Version-58-Dateien.

## iPhone-/iPad-Icon aktualisieren

iOS kann ein bereits installiertes Home-Bildschirm-Icon zwischenspeichern. Nach Veröffentlichung des Updates:

1. Alte Fuhrpark-Verknüpfung vom Home-Bildschirm entfernen.
2. Die Website in Safari neu öffnen und vollständig neu laden.
3. Über **Teilen → Zum Home-Bildschirm** erneut hinzufügen.

Wenn weiterhin das alte Symbol erscheint, Safari schließen und erneut öffnen; gegebenenfalls etwas warten, bis GitHub Pages und iOS den neuen Stand übernommen haben.

## Datensicherung und Sicherheit

- Die verschlüsselte JSON-Sicherung weiterhin regelmäßig exportieren und außerhalb des Browsers aufbewahren.
- Vor dem Löschen von Website-Daten oder dem Entfernen lokaler App-Daten prüfen, dass eine aktuelle Sicherung vorhanden ist.
- Die Notfallsperre ist eine serverseitige Funktion der bestehenden Supabase-Konfiguration. Änderungen an dieser Funktion sind nicht Bestandteil dieses Datei-Updates.
- Erinnerungen/Benachrichtigungen hängen von Browserberechtigungen und den Einschränkungen des jeweiligen Betriebssystems ab. Eine zuverlässige Zustellung bei vollständig geschlossener App wird nicht zugesichert.

## Update-Hinweis

Dieses Paket aktualisiert ausschließlich die statischen GitHub-Pages-Dateien und Dokumentationen. Es führt keine Datenmigration durch und löscht keine Fahrzeugdaten in Supabase.
