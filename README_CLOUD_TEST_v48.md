# Fuhrpark-App Cloud-Test v48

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
Bei sehr großen Datenbeständen (über ca. 4,5 MB) wird der Upload abgebrochen und eine verständliche Meldung angezeigt. Vor produktiver Nutzung muss die Medienmigration in den privaten Storage-Bucket umgesetzt und getestet werden.

IndexedDB bleibt in v48 als lokaler Wiederherstellungs-Zwischenspeicher erhalten; Supabase ist bei angemeldeter Nutzung die führende Datenquelle. Diese Version löscht keine lokalen Daten.

## Deployment-Test
1. Nicht über die bestehende GitHub-Pages-Version hochladen, bevor lokal getestet wurde.
2. Für den Magic-Link muss die Site URL und Redirect URL in Supabase auf die GitHub-Pages-Adresse zeigen.
3. Supabase Authentication Email Provider muss aktiv sein.
4. Der Benutzer muss bereits in Authentication > Users angelegt sein; öffentliche Registrierung bleibt deaktiviert.
5. Die SQL-Datei `Fuhrpark_Supabase_Grundstruktur.sql` muss zuvor erfolgreich ausgeführt worden sein.

## Sicherheit
Nur der Publishable Key ist im Frontend enthalten. Niemals einen `service_role`- oder `sb_secret`-Key in die App eintragen.
