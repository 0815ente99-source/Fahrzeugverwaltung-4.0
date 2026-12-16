> **Historische Dokumentation:** Diese Datei beschreibt einen früheren Entwicklungs-/Teststand. Für den aktuellen Veröffentlichungsstand gilt `README.md` und `README_VERSION_58.md`.

# Fuhrpark-App Cloud-Test v49

Diese Testversion basiert auf der unveränderten Originalversion v44.

## Enthalten
- Supabase Magic-Link-Anmeldung (nur bestehende Benutzer; `shouldCreateUser: false`)
- Laden des Fuhrpark-Datenbestands aus `public.fuhrpark_data`
- Einmalige, bestätigungspflichtige Übernahme lokaler IndexedDB-/localStorage-Daten, wenn noch kein Cloud-Datensatz existiert
- Speichern von Änderungen in Supabase
- RLS-geschützte Datenbankstruktur und privater Storage-Bucket (separat per SQL eingerichtet)

## Konfiguration
Die Project URL und der Publishable Key des bereitgestellten Supabase-Projekts sind in `index.html` hinterlegt.

## Wichtige Einschränkung dieser ersten Teststufe
Die komplette Datenstruktur wird zunächst als JSONB-Payload in `fuhrpark_data` synchronisiert. Fotos und Dokumente, die in v44 im Fahrzeugobjekt eingebettet sind, werden daher vorerst mit dem JSON-Payload übertragen und noch NICHT einzeln in Supabase Storage ausgelagert.
Bei sehr großen Datenbeständen (über ca. 45 MB) wird der Upload abgebrochen und eine verständliche Meldung angezeigt. Vor produktiver Nutzung muss die Medienmigration in den privaten Storage-Bucket umgesetzt und getestet werden.

IndexedDB bleibt in v49 als lokaler Wiederherstellungs-Zwischenspeicher erhalten; Supabase ist bei angemeldeter Nutzung die führende Datenquelle. Diese Version löscht keine lokalen Daten.

## Deployment-Test
1. Nicht über die bestehende GitHub-Pages-Version hochladen, bevor lokal getestet wurde.
2. Für den Magic-Link muss die Site URL und Redirect URL in Supabase auf die GitHub-Pages-Adresse zeigen.
3. Supabase Authentication Email Provider muss aktiv sein.
4. Der Benutzer muss bereits in Authentication > Users angelegt sein; öffentliche Registrierung bleibt deaktiviert.
5. Die SQL-Datei `Fuhrpark_Supabase_Grundstruktur.sql` muss zuvor erfolgreich ausgeführt worden sein.

## Sicherheit
Nur der Publishable Key ist im Frontend enthalten. Niemals einen `service_role`- oder `sb_secret`-Key in die App eintragen.


## Version 49 – Import und größere Cloud-Datenbestände
- Der komplette Datenbestand wird als private JSON-Datei im Supabase-Storage-Bucket `fuhrpark-private` abgelegt; `fuhrpark_data.payload` enthält nur einen Verweis.
- Bestehende direkte JSONB-Datensätze aus v48 werden weiterhin gelesen. Beim nächsten erfolgreichen Speichern werden sie in das neue Datei-Format überführt.
- Vorhandene Cloud-Dateien werden erst entfernt, nachdem der neue Upload und der Datenbank-Verweis erfolgreich gespeichert wurden.
- Die Cloud wird vor dem lokalen IndexedDB-Zwischenspeicher aktualisiert. Ein fehlgeschlagener Cloud-Upload überschreibt daher nicht zuerst den lokalen Wiederherstellungsstand.
- Die Upload-Grenze dieser App-Version liegt bei 45 MiB. Supabase Storage muss den Bucket `fuhrpark-private` mit den bereits eingerichteten benutzerbezogenen Ordner-RLS-Regeln bereitstellen.
- Die neue Version ist noch nicht mit dem konkreten Nutzer-Backup end-to-end getestet. Vor dem Vollimport zuerst mit einer Kopie bzw. einem Test-Backup prüfen.
