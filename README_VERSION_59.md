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


## Version 59 – lokale Zwischenspeicherung und verzögerter Cloud-Abgleich

- Speichervorgänge sichern den aktuellen Datenstand zuerst lokal in IndexedDB.
- Der Cloud-Abgleich beginnt automatisch nach etwa 3,5 Sekunden.
- Bei Verbindungsfehlern bleibt der Auftrag lokal erhalten und wird später erneut versucht.
- Nach erfolgreicher Übertragung wird die erledigte lokale Zwischenablage gelöscht.
- Bei einer weiteren Änderung während eines Uploads wird danach der neueste Stand übertragen.
- Die Notfalllöschung entfernt auch lokale Arbeitskopie und Synchronisierungswarteschlange.

Die bestehende Anmeldung, Supabase-Struktur, Datenablage und Notfallsperre bleiben erhalten.
Eine Offline-Anmeldung bzw. ein App-Neustart ohne Internet wird nicht eingeführt, da die
Notfallsperre vor dem Laden der Fahrzeugdaten weiterhin online geprüft werden muss.
