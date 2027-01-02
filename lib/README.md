# Lokale Bibliotheken und Assets

Dieses Verzeichnis enthält die lokal eingebundenen Laufzeitmodule und statischen Assets der Mindlessly-App.

## Inhalt

- JavaScript-Featuremodule für Feed, Entdecken, Lernen, Tschechisch, Bibliothek und Prüfungsvorbereitung
- lokal eingebundene Schriftdateien samt Lizenzhinweisen
- PDF.js und den zugehörigen Worker
- JSZip für Dokument- und Backup-Verarbeitung

## Pflegehinweise

- Neue Module müssen in `index.html` eingebunden und – sofern offline benötigt – in `sw.js` in den passenden Cache aufgenommen werden.
- Versions- oder Dateinamenänderungen müssen mit den Service-Worker-Cacheeinträgen und den Smoke-/E2E-Tests abgestimmt werden.
- Bestehende Lernstände und Datenverträge sind bei Refactorings zu erhalten.
- Drittanbieterbibliotheken möglichst lokal und mit nachvollziehbarer Version/Lizenz führen.
- Keine persönlichen Dokumente, Backups, Zugangsdaten oder API-Schlüssel in diesem Verzeichnis ablegen.

## Verwandte Dokumentation

- [Projektübersicht](../README.md)
- [Technischer und Sicherheitscheck](../APP_AUDIT.md)
- [Sicherheitsreview](../SECURITY.md)
- [Designsystem](../DESIGN_SYSTEM.md)
