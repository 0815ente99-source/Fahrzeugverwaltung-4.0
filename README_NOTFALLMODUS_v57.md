> **Historische Dokumentation:** Diese Datei beschreibt einen früheren Entwicklungs-/Teststand. Für den aktuellen Veröffentlichungsstand gilt `README.md` und `README_VERSION_58.md`.

# Fuhrpark-App v57 – Notfallmodus integriert

## Was geändert wurde
- Die App fragt bei jedem Online-Start nach erfolgreicher Google-Anmeldung zuerst den Status der Supabase-Edge-Function ab.
- Wenn `locked: true` zurückkommt, werden die Fahrzeugdaten nicht geladen und die App zeigt eine dauerhafte Sperrseite.
- Im Bereich **Info/Settings** gibt es den Eintrag **Notfall-Sperre / Cloud-Löschung**.
- Nach Eingabe des 32-stelligen Notfall-Passworts ruft die App die Edge Function mit `action: activate` auf.
- Nach bestätigter Sperre versucht die App, lokale Fuhrpark-Altbestände auf dem gerade verwendeten Gerät zu entfernen.
- Service-Worker-Cache wurde auf v57 angehoben.

## Wichtiger Funktionsname
Deine bereits veröffentlichte Supabase-Funktion heißt laut Dashboard tatsächlich:
`fuhrpark-emergeny`

Das ist die Schreibweise mit fehlendem „c“. Die App verwendet bewusst exakt diesen Namen, damit sie die bereits veröffentlichte Funktion erreicht. Bitte die Funktion nicht umbenennen, ohne auch `EMERGENCY_FUNCTION_NAME` in `index.html` anzupassen.

## Einspielen
1. ZIP entpacken.
2. Den Inhalt des Ordners `fuhrpark_cloud_v49/Fuhrpark_GitHub/` in das GitHub-Repository **Fahrzeugverwaltung-4.0** hochladen und vorhandene Dateien ersetzen.
3. Repository **3.0** unverändert lassen.
4. Warten, bis GitHub Pages die neue Version veröffentlicht hat.
5. Die App auf einem Gerät neu laden. Falls sie als PWA installiert ist, einmal vollständig schließen und erneut öffnen.

## Sicherheitsgrenzen
- Die Notfallfunktion wurde nicht ausgelöst und die App führt beim Start ausschließlich `action: status` aus.
- Die Löschaktion ist unwiderruflich. Vor einer echten Aktivierung muss sichergestellt sein, dass das Backend korrekt deployed ist und die Supabase-Policies greifen.
- Die zentrale Cloud-Sperre kann Geräte ohne Internet nicht sofort physisch löschen. Lokale Fuhrparkdaten auf einem Offline-Gerät können erst beim nächsten Online-Start und nach erfolgreicher Statusprüfung entfernt werden.
- Die App löscht gezielt die in dieser Version bekannten lokalen Fuhrpark-Datensätze (`localStorage`-Altkeys und IndexedDB-Eintrag `fuhrpark`), nicht sämtliche Browserdaten, Passwörter oder sonstige Website-Einstellungen.
- Die Funktion löscht im Storage den Ordner mit der Supabase-User-ID. Laut deiner Prüfung liegt die Sicherungsdatei dort.
- Ein Fehler bei einem Löschschritt muss in Supabase überprüft werden. Ein aktiver Sperrstatus bedeutet nicht automatisch, dass jeder Löschschritt erfolgreich war.

## Vor dem echten Notfall
Die Integration sollte zuerst mit Status `locked: false` auf einem Testgerät geprüft werden. **Nicht** die Aktion `activate` zum Testen auslösen.


## v55 – Info & Einstellungen
- Kostenübersicht aus der Oberfläche und dem zugehörigen Dialog entfernt.
- Info & Einstellungen neu gruppiert: Darstellung, App-Verhalten, Datensicherung/Wiederherstellung und Notfall.
- Statushinweis zum noch nicht festgelegten Sicherungsordner entfernt.
- Service-Worker-Cache auf v55 erhöht.
