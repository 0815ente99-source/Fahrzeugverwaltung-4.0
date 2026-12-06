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


## Version 53 – Cloud Only

- Fuhrpark records, photos and documents are loaded from and saved to Supabase only.
- No local IndexedDB copy or app-owned localStorage copy is used.
- After a successful cloud load, the previous `fuhrpark_datenbank_v1` IndexedDB database and app-owned localStorage values are removed.
- The Supabase authentication token remains in browser localStorage so the Google sign-in session can persist, as requested.
- The app service worker is unregistered and its caches are cleared; offline app use and background appointment checks are disabled.
- A selected backup folder handle is held only in memory for the current page session.
- The browser necessarily holds active app data in memory while the app is open. Browser/OS temporary caches are outside the app's full control.
- If the cloud record is missing or cannot be read, the app fails closed and does not migrate or overwrite from local data.
