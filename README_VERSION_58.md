# Fuhrpark 2.0 – Version 58.2

## Änderungen und Bestandteile

- Anzeigename der App: „Fuhrpark 2.0“.
- Synchronisationsinformationen im Bereich „Info & Einstellungen“.
- Anzeigezustände für angemeldet/abgemeldet, Synchronisierung, letzte erfolgreiche Synchronisierung, Offline-Status und Fehler.
- iPhone-/iPad-Home-Bildschirm-Symbol über `apple-touch-icon-v58.png`.
- Browser-Symbol über `favicon-v58.png`.
- PWA-Symbole in 192 × 192 und 512 × 512 Pixeln mit eindeutigen Dateinamen.
- HTML, Manifest und Service Worker verwenden die versionierten Icon-Dateien.
- Service-Worker-Cache wurde auf `fuhrpark-cloud-test-v58-iosiconfix` geändert.

## Aktive Icon-Zuordnung

| Datei | Verwendung |
|---|---|
| `apple-touch-icon-v58.png` | iOS Home-Bildschirm |
| `favicon-v58.png` | Browser-Tab/Favorit |
| `icon-192-v58-iosfix.png` | PWA 192 × 192 |
| `icon-512-v58-iosfix.png` | PWA 512 × 512 |
| `icon-192.png` | vorsorglich beibehaltene Kompatibilitätsdatei |

## Unverändert

- Supabase-/Google-Anmeldeablauf und bestehende 60-Minuten-Inaktivitätsabmeldung.
- Bestehende Notfallsperre und serverseitige Löschfunktion.
- Verschlüsseltes manuelles JSON-Backup und Import.
- Bestehende Fahrzeugdatenstruktur und Supabase-Konfiguration.

## Veröffentlichung

Die Dateien müssen direkt im Repository-Hauptverzeichnis liegen, wenn GitHub Pages auf `main / (root)` eingestellt ist. Danach die Website neu laden. Auf iPhone/iPad die alte Home-Bildschirm-Verknüpfung entfernen und die App erneut über Safari zum Home-Bildschirm hinzufügen.

Dieses Update ändert keine Supabase-Daten und führt keine Löschung oder Migration von Fahrzeugdaten durch.
