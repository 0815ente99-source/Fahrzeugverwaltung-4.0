# Fuhrpark 2.0 – Version 58

Änderungen gegenüber Version 57:
- App-Name in PWA-Manifest und Browser-/iOS-Titel auf „Fuhrpark 2.0“ geändert.
- Neues schlichtes, textfreies App-Symbol mit rotem Auto und Satellitensignal.
- Synchronisationsinfo unter „Info & Einstellungen“ ergänzt.
- Anzeige unterscheidet Prüfung, Synchronisierung, erfolgreich gespeichert, offline, Fehler und abgemeldet.
- Zeitstempel des letzten erfolgreichen Cloud-Abgleichs wird lokal auf dem jeweiligen Gerät angezeigt/gespeichert.

Unverändert:
- Supabase-Anmeldung und bestehende 60-Minuten-Abmeldung.
- Notfallsperre und Cloud-Löschfunktion.
- Verschlüsseltes manuelles Backup und Import.
- Bestehende Fahrzeugdatenstruktur und Cloud-Speicherlogik.

## Ergänzung – automatische TÜV-Fälligkeit
- Beim Anlegen eines Serviceeintrags vom Typ „TÜV“ wird das nächste TÜV-Datum automatisch auf 24 Monate nach dem Prüftermin gesetzt.
- Das berechnete Datum wird vor dem Speichern im Formular angezeigt.
- Die Fahrzeug-Stammdaten (`TÜV bis`) werden beim Speichern und Bearbeiten eines TÜV-Eintrags aktualisiert.
- Wird ein älterer TÜV-Eintrag bearbeitet oder gelöscht, wird das Datum anhand des neuesten verbleibenden TÜV-Serviceeintrags neu bestimmt.
- Die AU bleibt Bestandteil der TÜV-Prüfung; es wird kein separates AU-Datum angelegt.
