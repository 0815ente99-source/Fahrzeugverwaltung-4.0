# Fuhrpark-App v46 – Wiederherstellung

- Neue verschlüsselte Sicherungen werden mit dem aktuellen Datenbankschlüssel erstellt.
- Die Sicherungsdatei enthält verschlüsselte Fahrzeugdaten und verschlüsselte Schlüsselhüllen, keinen Klartext-Wiederherstellungscode.
- Wiederherstellung nach Browserdatenverlust: App öffnen, eine lokale Datenbank einrichten falls dazu aufgefordert, anschließend „Sicherung importieren“ wählen und den **ursprünglichen Papier-Wiederherstellungscode** eingeben.
- Nach erfolgreicher Wiederherstellung gelten wieder das ursprüngliche Masterpasswort und der ursprüngliche Papiercode.
- Die neue Sicherung benötigt kein separates Sicherungspasswort.
- Alte Backupformate bleiben importierbar.

**Wichtig:** Die Sicherungsdatei muss außerhalb des Browserprofils liegen (z. B. USB-Stick, PC-Ordner oder ein anderer sicherer Speicherort). Der Papiercode allein enthält nicht die Fahrzeugdaten.
