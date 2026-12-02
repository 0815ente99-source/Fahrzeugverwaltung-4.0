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


## Sicherheitsausbau v45 – Datenbankverschlüsselung
Der Fuhrpark-Datensatz in IndexedDB wird mit AES-256-GCM verschlüsselt. Der zufällige Datenschlüssel wird durch ein Masterpasswort und einen separat angezeigten Papier-Wiederherstellungscode geschützt (PBKDF2-SHA-256, 600.000 Iterationen). Der Code wird nicht als Klartext gespeichert. Bestehende localStorage-Kopien werden erst nach erfolgreicher verschlüsselter Lese-/Vergleichsprüfung entfernt.

Einschränkung dieser Ausbaustufe: Biometrische WebAuthn-/Windows-Hello-Schlüsselbindung ist noch nicht implementiert. Auch der Service Worker wurde noch nicht so umgebaut, dass Hintergrund-Erinnerungen ohne Zugriff auf entschlüsselte Fahrzeugdaten funktionieren. Diese Version daher zunächst nur als Teststand verwenden und vor produktiver Nutzung auf beiden Geräten prüfen.


## v46 – Wiederherstellung mit Papiercode
Neue Sicherungen verwenden das Format `fuhrpark-recovery-backup` v2. Der gesamte Fuhrpark-JSON-Inhalt wird mit dem vorhandenen AES-256-GCM-Datenschlüssel verschlüsselt. Die Datei enthält ausschließlich die verschlüsselten Nutzdaten und die bereits verschlüsselten Schlüsselhüllen (`cryptoMeta`), niemals den Klartext-Wiederherstellungscode oder den Roh-Datenschlüssel. Zum Import wird der Papier-Wiederherstellungscode abgefragt, damit der ursprüngliche Datenschlüssel wiederhergestellt und die ursprünglichen Masterpasswort-/Recovery-Hüllen übernommen werden können. Dadurch bleiben nach Browserdatenverlust das ursprüngliche Masterpasswort und der ursprüngliche Papiercode gültig.

Ältere verschlüsselte Sicherungen v1 (separates Sicherungspasswort) und unverschlüsselte JSON-Backups bleiben aus Kompatibilitätsgründen importierbar. Neue Exporte verlangen kein separates Sicherungspasswort mehr.
