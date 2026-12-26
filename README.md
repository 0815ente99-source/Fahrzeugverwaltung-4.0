# Fahrzeugverwaltung

Mobile PWA zur lokalen Verwaltung von Autos und Motorrädern. Fahrzeugdaten und Medien werden auf dem Gerät im Browser gespeichert (IndexedDB); es gibt keinen automatischen Cloud-Server.

## Funktionen
- Fahrzeugtyp: Auto oder Motorrad
- KBA-Nummer (HSN / TSN), Kennzeichen, Marke/Modell, Baujahr, FIN/VIN
- Sortierung: zuletzt geänderte Fahrzeuge zuerst
- Wartungsampel anhand von TÜV, offenen Erinnerungen und erfasster Reifentiefe
- Service und Reparaturen mit Kosten
- Kilometerstand-Verlauf und Fahrzeughistorie
- Tankbuch mit Liter, Kosten, Preis je Liter und Volltank-Markierung
- Reifenverwaltung mit Saison, Größe, DOT, Profiltiefe, Status und Kosten
- Dokumentenverwaltung mit Kategorie, Notiz und optionalem Ablaufdatum
- Fotos per Kamera/Galerie und Fotovergrößerung
- Termine bearbeiten, nach offen/demnächst/überfällig/erledigt filtern, mit Vorlauf-Erinnerung und Kalenderexport (.ics)
- Systembenachrichtigungen mit Service Worker, sofern Browserberechtigung erteilt und App aktiv/geöffnet ist
- CSV-Bericht pro Fahrzeug und für den gesamten Fuhrpark
- Druckbericht pro Fahrzeug, im Druckdialog als PDF speicherbar
- JSON-Sicherung und Import
- Offline-Nutzung nach dem ersten Laden

Hinweis: Ohne zusätzlichen Push-Dienst sind Erinnerungen bei vollständig geschlossener App nicht zuverlässig garantiert.

## Datensicherheit
- Beim ersten Laden werden vorhandene lokale Daten aus dem alten Speicher in IndexedDB übernommen, bevor der alte Eintrag entfernt wird.
- Keine App kann Datenverlust absolut ausschließen: regelmäßig JSON-Sicherungen außerhalb des Browsers speichern.
- Browser-/Website-Daten nicht löschen, solange keine aktuelle Sicherung vorliegt.
- Historieneinträge werden für neue Aktionen erstellt; alte Aktionen können nicht rückwirkend rekonstruiert werden.

## GitHub Pages
Repository auf GitHub hochladen und unter **Settings → Pages** den Branch `main` und `/ (root)` aktivieren. Danach die erzeugte Pages-Adresse auf Android/Chrome öffnen und über **⋮ → App installieren** zum Startbildschirm hinzufügen.


## Update v41 – TÜV-Termine und Fahrzeugdaten

- TÜV-Daten werden beim Laden und Speichern als automatisch synchronisierter Termin in der bestehenden Erinnerungs-/Terminliste geführt.
- Überfällige TÜV-Daten erscheinen damit in derselben Terminübersicht wie andere Erinnerungen; ein erledigter TÜV-Termin bleibt erledigt, bis sich das TÜV-Datum ändert.
- Fahrzeugdetails zeigen jetzt auch Baujahr, Erstzulassung, Marke/Modell, Leistung, Hubraum, Kraftstoffart, Kennzeichen, KBA, FIN, TÜV, Monatsfahrleistung und einen klar als Schätzung markierten hochgerechneten Kilometerstand.
- Erstzulassung kann in den Fahrzeug-Stammdaten bearbeitet werden.
- App-Sperre und Hintergrundbenachrichtigungslogik wurden nicht verändert. Der Service-Worker-Cache wurde lediglich versioniert, damit die aktualisierte App-Datei geladen wird.


## Testversion v52 – Google-Anmeldung

- Ergänzt die Schaltfläche „Mit Google anmelden“ über Supabase OAuth.
- Magic-Link-Anmeldung bleibt vorerst als Rückfallmöglichkeit erhalten.
- OAuth-Weiterleitung führt zurück auf die aktuelle GitHub-Pages-App-URL.
- Supabase-Cloud-Datenmodell, RLS und Speicherroutinen wurden nicht geändert.
- Nach dem Google-Login muss in Supabase geprüft werden, dass die Anmeldung dem bestehenden Benutzer zugeordnet wurde. Bei unerwarteter neuer Benutzer-ID nicht fortfahren und keine Daten löschen.


## Version 53 – Cloud-only Fuhrparkdaten

Ab v53 werden Fahrzeugdaten, Fotos, Dokumente, Wartungen und weitere persönliche Fuhrpark-Inhalte nicht mehr dauerhaft in IndexedDB oder localStorage geschrieben. Änderungen werden direkt über die authentifizierte Supabase-Verbindung in den privaten Storage hochgeladen; die Datenbanktabelle enthält den Verweis auf die jeweils aktuelle JSON-Datei.

Lokale Altbestände aus v44/v52 werden nur gelesen, wenn in der Cloud noch kein Bestand existiert. Nach erfolgreicher Übernahme wird der alte Fuhrpark-Datensatz aus IndexedDB und die bisherigen Fuhrpark-JSON-Schlüssel aus localStorage entfernt. App-Dateien, Service-Worker-Cache, Google-Anmeldesitzung und technische Einstellungen bleiben lokal.

Die Hintergrundprüfung von Terminen wurde deaktiviert, da sie eine dauerhafte lokale Kopie der Fahrzeugdaten voraussetzen würde. Termine werden geprüft, solange die App geöffnet ist.

Wichtig: Die JavaScript-Syntax wurde geprüft. Ein vollständiger Live-Test mit dem Supabase-Projekt und allen Import-/Exportfällen ist vor dem Einsatz noch erforderlich. Vor dem Austausch bitte die vorhandene verschlüsselte JSON-Sicherung behalten.


## Version 56 – automatische Cloud-Abmeldung

- Nach 60 Minuten ohne Benutzeraktivität wird die Supabase-Sitzung dieses Browsers lokal abgemeldet.
- Die lokale App-Sperre bleibt bei 30 Minuten bestehen.
- Bei erneutem Aufruf wird eine abgelaufene Inaktivität vor dem Laden der Cloud-Fahrzeugdaten geprüft.
- Aktivität in anderen geöffneten App-Tabs wird über den gemeinsamen Browser-Speicher berücksichtigt.
- Die automatische Abmeldung widerruft nicht die Sitzungen anderer Geräte; sie meldet nur diesen Browser lokal ab.


## Version 59 – schnellere lokale Speicherung

Änderungen an Fahrzeugen, Services und weiteren Fuhrparkdaten werden zunächst lokal in
IndexedDB zwischengespeichert. Die App wartet dadurch bei normalen Speichervorgängen
nicht mehr auf den vollständigen Upload des Fuhrparkbestands.

- Automatischer Cloud-Abgleich nach kurzer Verzögerung (ca. 3,5 Sekunden).
- Bei Offline-Phasen bleiben ausstehende Änderungen lokal erhalten.
- Nach Wiederherstellung der Verbindung sowie beim erneuten Öffnen der App wird
  die Übertragung erneut versucht.
- Nach bestätigter Cloud-Übertragung wird der erledigte lokale Zwischenauftrag entfernt.
- Die lokale Zwischenablage und Warteschlange werden durch die vorhandene Notfalllöschung
  mit entfernt.

**Hinweis:** Anmeldung und Prüfung der zentralen Notfallsperre benötigen weiterhin
eine Internetverbindung. Version 59 bietet daher keine vollständige Offline-Anmeldung
oder Offline-Neustartfunktion. Die lokale Zwischenspeicherung dient dazu, Änderungen
während einer aktiven Sitzung schnell und ausfallsicher vorzumerken.
