# Mindlessly – technischer Bestandscheck

Stand: 28.12.2026  
Geprüfter Stand: `main` sowie gezielte Korrekturen auf `mindlessly-app-audit`.

## Umfang und Architektur

Die App besteht im Kern aus einer großen `index.html` mit rund 1.000 Zeilen Anwendungscode und zusätzlichen lokal eingebundenen Bibliotheken. Die sieben Hauptbereiche sind Feed, Entdecken, Gemerkt, Čeština, Ich, Studium und Wissenswelt.

- **Feed / Entdecken / Gemerkt:** kuratierte Wissenskarten, Themengewichtung, Tagesziel, Wiederholungsfragen, Favoriten, Notizen und Tags.
- **Čeština:** Grundwortschatz, eigene Wörter, Aussprache über Browser-Sprachausgabe, Grammatik, Singular-/Pluralmuster und gemischte Übungsrunden.
- **Studium:** Projekte, Dokumentimport, automatische Extraktion, Freigabe und Bearbeitung von Karten, Lernmodi, Wiederholungsplanung, Study Guide, Transferaufgaben, Quellenabdeckung und optionaler Recherche.
- **Wissenswelt:** manuell gepflegte Buch- und Artikelnotizen mit Suche, Bearbeitung und Quellenlink.
- **Ich:** Fortschritt, Einstellungen, Sicherung/Wiederherstellung, PWA-Installation und OCR-Konfiguration.

Lernstand und Projektmetadaten werden lokal über IndexedDB und zusätzlich über localStorage gehalten. Originaldokumente und extrahierte Bilder liegen als Dateien im IndexedDB-Store. Die Sicherung bündelt den App-Zustand und eingebettete Dateien in einer JSON-Datei. Ein optionaler Cloud-Sync-Hook ist vorhanden; die in dieser Repository-Fassung enthaltene Standalone-Brücke stellt jedoch nur den Download-Dienst bereit. Im normalen lokalen bzw. statischen Betrieb ist daher von lokaler Speicherung auszugehen.

Die lokale KI ist optional und für den Computerbetrieb über Ollama vorgesehen. Die App auf dem Handy hat dadurch keine gleichwertige lokale KI-Funktion. Dokumentextraktion und OCR sind davon getrennte Funktionen.

## Auf diesem Prüfzweig behobene Punkte

1. **Offline-App-Shell:** Der Service Worker speichert jetzt zusätzlich die lokalen Schriftdateien, JSZip sowie PDF.js einschließlich passendem Worker. Vorher waren diese Abhängigkeiten nicht Teil des App-Shell-Caches.
2. **PDF-Abhängigkeiten:** Der ältere PDF-Ladepfad verwendet nun die bereits lokal eingebundene PDF.js-Version, statt zusätzlich eine abweichende CDN-Version samt Worker nachzuladen.
3. **Sicherungs-Vorschau:** Die Vorschau erkennt nun auch persönliche Wörter, Grammatik- und Mischübungsstände, Wissenssammlung sowie Sprach- und KI-Einstellungen als bekannte Sicherungsfelder.
4. **Ausgabe persönlicher Eingaben:** Eigene tschechische Wörter, Bedeutungen, Aussprachehilfen, Beispiele, Notizen und Tags werden beim Einsetzen in HTML maskiert.
5. **Projektlöschung:** Beim endgültigen Löschen eines Studienprojekts werden die dazugehörigen Originaldateien und extrahierten Bilder aus IndexedDB entfernt, statt als verwaiste Dateien zurückzubleiben.
6. **Lokale Speicherung:** IndexedDB-Fehler und abgebrochene Transaktionen werden abgefangen; zusätzliche Zustands-Sicherungen laufen serialisiert und verzögert, statt bei jeder Eingabe parallel geschrieben zu werden. Beim Verlassen der Seite wird ein letzter Schreibversuch ausgelöst.
7. **Start-Wiederherstellung:** Ein kurzer Startschirm verhindert Eingaben, solange die neueste lokale Sicherung eingelesen wird. Fehler beim Lesen einzelner Sicherungsdateien werden nicht mehr als hängender Export verschluckt.
8. **PDF-Initialisierung:** Dokumentimporte warten auf die dynamische Initialisierung der lokalen PDF.js-Version und verwenden einen zur App-URL aufgelösten Worker-Pfad.

## Priorisierte nächste Entwicklungsschritte

### Priorität 1 – Daten schützen und Kernabläufe absichern

- Einen vollständigen Sicherungs-Test mit Projekten, Karten, Lernständen, persönlichen Wörtern, Wissenseinträgen und mehreren Originaldateien automatisieren.
- Wiederherstellung zunächst vollständig validieren und Dateien/Zustand kontrolliert übernehmen; bei Fehlern darf kein halbfertiger Import zurückbleiben.
- Konfliktfälle testen: doppelte IDs, gelöschte Projekte, alte Sicherungen, leere Sicherungen, beschädigte JSON-Dateien und große Dateien.
- Sichtbaren Speicherstatus ergänzen: letzter erfolgreicher lokaler Schreibvorgang, Speicherfehler, verfügbare Sicherung und Status des Service Workers.

### Priorität 2 – Dokumentimport zuverlässig machen

- Repräsentative PDF-, PPTX-, DOCX- und Bilddateien als Test-Fixtures nutzen – einschließlich mehrspaltiger Folien, Tabellen, Diagrammen, Scans und gemischter Text-/Bildseiten.
- Automatische Extraktion muss unbekannte Layouts als prüfbedürftig markieren, nicht scheinbar vollständige Karten erzeugen.
- Für jede Karte Quelle, Seite, Originalbeleg und Prüfstatus dauerhaft sichtbar halten.
- OCR- und PDF-Verarbeitung auf Android und Desktop separat testen; Browser-Support und Speicherbedarf dokumentieren.

### Priorität 3 – Architektur wartbar machen

- Die monolithische Datei schrittweise in klar abgegrenzte Module aufteilen: App-Shell/Navigation, State und Persistenz, Feed, Studium, Import/OCR, Wissenswelt, Tschechisch und Einstellungen.
- Zuerst Datenverträge und Ereignisnamen stabilisieren; danach Module verschieben. Keine große Komplettumschreibung in einem Schritt.
- Direkte globale Event-Handler und mehrfach umgebogene Funktionen schrittweise durch klar benannte Handler und Services ersetzen.
- Automatisierte Browser-Tests ergänzen, die nicht nur Syntax, sondern tatsächliche Klick- und Speicherabläufe prüfen.

### Priorität 4 – Lernqualität und Bedienung

- Im Feed klare Trennung zwischen redaktionell belegten Karten und ungeprüften KI-Karten.
- Im Studium Lernfortschritt, fällige Wiederholungen und Materialabdeckung konsistent aus denselben Daten berechnen.
- Wissenswelt später um Tags, Querverbindungen zu Studienprojekten und DOI-Metadaten erweitern; Inhalte dabei nicht automatisch als gelesen oder geprüft markieren.
- Mobile Navigation, lange Tabellen, Dialoge, Tastaturbedienung und Screenreader-Beschriftungen auf realen Geräten prüfen.
- Den Tschechisch-Bereich vorerst stabilisieren und nur Fehlerkorrekturen durchführen, statt ihn weiter auf Kosten der Gesamt-App auszubauen.

## Grenzen dieser Prüfung

Diese Prüfung basiert auf dem Repository-Code, der Dateistruktur und statischen Prüfungen. Sie ist kein vollständiger End-to-End-Test in Chrome/Android, Safari/iOS oder Desktop-Browsern. Insbesondere wurden hier keine echten Nutzerdateien importiert, keine Sicherung auf einem Gerät wiederhergestellt, kein Flugmodus-Test durchgeführt und keine reale Ollama-/OCR-Qualität gemessen. Solche Ergebnisse werden erst nach entsprechenden Gerätetests als bestanden ausgewiesen.
