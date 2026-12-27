# Fuhrpark 2.0 – Version 59

## Neu: lokale Zwischenspeicherung und verzögerte Cloud-Synchronisierung

Diese Version basiert auf der TÜV-Automatik-Version 58. Die TÜV-Datumsberechnung bleibt erhalten.

- Jede Änderung wird zuerst dauerhaft in IndexedDB auf dem Gerät gespeichert.
- Ein Synchronisierungsauftrag mit dem neuesten vollständigen Datenstand wird lokal vorgemerkt.
- Nach 3,5 Sekunden ohne weitere Änderung startet die Übertragung zu Supabase im Hintergrund.
- Weitere Änderungen während eines Uploads werden als neuerer Stand erkannt und danach übertragen.
- Bei fehlender Verbindung oder Uploadfehler bleibt der Auftrag lokal erhalten.
- Beim nächsten App-Start nach erfolgreicher Anmeldung wird ein vorhandener Auftrag wieder aufgenommen.
- Nach erfolgreicher Übertragung wird nur der erledigte Synchronisierungsauftrag gelöscht. Der lokale Cache bleibt erhalten.
- Die zentrale Notfallsperre löscht den lokalen Fuhrpark-Cache und ausstehende Synchronisierungsaufträge.

## Wichtige Hinweise

- Die Google-Anmeldung und die Prüfung der zentralen Notfallsperre benötigen weiterhin eine Internetverbindung.
- Die Synchronisierung überträgt weiterhin den vollständigen Fuhrpark-Datenstand als JSON-Datei in den privaten Supabase-Storage. Die Änderung reduziert die Wartezeit beim Speichern in der App, nicht die Datenmenge des Uploads.
- Die App bestätigt eine Änderung nach erfolgreicher lokaler Speicherung. Der Info-Bereich zeigt an, ob die Cloud-Übertragung noch aussteht oder abgeschlossen ist.
- Die lokale Zwischenablage ist kein Ersatz für die verschlüsselte externe JSON-Sicherung.
- Es wird kein Supabase-Schema und keine Edge Function geändert.

## Installation

Alle Dateien aus dem ZIP direkt in das Hauptverzeichnis des GitHub-Repositorys `Fahrzeugverwaltung-4.0` hochladen und vorhandene Dateien ersetzen. Anschließend die GitHub-Pages-Seite neu laden bzw. die installierte PWA aktualisieren.
