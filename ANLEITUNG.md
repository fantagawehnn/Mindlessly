# Mindlessly – Anleitung für die aktuelle Entwicklungsfassung

## Lokal starten

Voraussetzungen: Python 3 und ein aktueller Browser.

1. Das Repository herunterladen oder klonen.
2. Im **Repository-Hauptordner** das Startprogramm ausführen:
   - Windows: `py start.py`
   - macOS/Linux: `python3 start.py`
3. Im Browser `http://localhost:8765` öffnen.

Die App speichert Lernstände und persönliche Inhalte im Browser. Vor dem Löschen von Browserdaten unter „Ich“ eine Sicherung herunterladen.

## Handy / PWA

Die App ist eine Web-App, kein natives Android-APK. Für die Installation auf dem Handy muss sie über HTTPS bereitgestellt werden. Danach in Chrome das Menü öffnen und „App installieren“ oder „Zum Startbildschirm hinzufügen“ wählen.

## Dokumente und Texterkennung

Im Bereich „Studium“ können PDF-, DOCX-, PPTX-, TXT- und Markdown-Dateien importiert werden. Bei bildbasierten PDFs und Fotos ist Texterkennung nötig.

- **Am Computer:** `start.py` stellt eine lokale OCR-Schnittstelle bereit, wenn Tesseract installiert und verfügbar ist.
- **Am Handy oder ohne lokalen Server:** Unter „Ich“ kann die browserbasierte Texterkennung einmalig geladen werden. Dafür ist zunächst eine Internetverbindung erforderlich. Die Erkennung selbst läuft anschließend im Browser.

Die Texterkennung kann Fehler machen. Prüfe erkannte Inhalte und daraus erzeugte Lernkarten immer anhand der Originalunterlagen.

## Sicherung und Wiederherstellung

Unter „Ich“ lässt sich eine Sicherung herunterladen und später wieder einlesen. Sie enthält Lernstände, Projekte, persönliche Wörter, die Wissenssammlung und – sofern vorhanden – eingebettete Dokumentdateien.

Bewahre Sicherungen privat auf. Sie können Vorlesungsunterlagen, Notizen und persönliche Lerninformationen enthalten.

## Aktueller Entwicklungs- und Teststatus

Die Entwicklungsfassung enthält Feed, Entdecken, gespeicherte Inhalte, Tschechisch, Studium, Wissenssammlung, lokale Speicherung und PWA-Grundlagen. Ein statischer Smoke-Test prüft JavaScript-Syntax, Service Worker, Manifest, lokale Bibliotheksdateien und zentrale App-Einstiegspunkte.

**Noch nicht durch diese statischen Tests abgedeckt:**
- reale Bedienung auf Android und iOS
- vollständiger Import- und Wiederherstellungstest mit echten Dateien
- OCR-Qualität bei Fotos und eingescannten PDFs
- Verhalten im Flugmodus auf unterschiedlichen Geräten
- Installation und Aktualisierung über GitHub Pages

Die Entwicklungsfassung darf deshalb nicht als vollständig auf allen Geräten validiert gelten.

## KI-Funktionen

Automatische Texterkennung und lokale Dokumentverarbeitung sind von KI-gestützter Inhaltserstellung zu unterscheiden. Eine verlässlich angebundene lokale KI-Pipeline ist in dieser Repository-Fassung noch nicht als produktiv getestet zu betrachten. Erfinde keine Inhalte aus fehlenden Quellen und prüfe automatisch erzeugte Lernmaterialien immer nach.
