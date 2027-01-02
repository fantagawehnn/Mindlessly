# Mindlessly – Anleitung

Mindlessly ist eine mobile, offline-orientierte Lern-Web-App (PWA). Die App läuft im Browser und kann auf unterstützten Geräten zum Startbildschirm hinzugefügt werden. Sie ist kein natives Android- oder iOS-Programm.

## Lokal starten

Voraussetzungen: Python 3 und ein aktueller Browser.

1. Repository herunterladen oder klonen.
2. Im **Repository-Hauptordner** das Startprogramm ausführen:
   - Windows: `py start.py`
   - macOS/Linux: `python3 start.py`
3. Im Browser [http://localhost:8765](http://localhost:8765) öffnen.

Der lokale Server bindet ausschließlich an `127.0.0.1`. Er ist für die Entwicklung auf dem eigenen Rechner gedacht und darf nicht öffentlich oder im lokalen Netzwerk freigegeben werden.

## Bereiche

- **Start:** persönlicher, gemischter Feed mit Wissens- und Lerninhalten.
- **Entdecken:** neue Wissensimpulse, Themen und externe Kataloginhalte.
- **Lernen:** Studienprojekte, Wiederholungen, Prüfungsvorbereitung und Tschechisch.
- **Bibliothek:** gespeicherte Bücher, Artikel, Wissensimpulse, Notizen und Sammlungen.
- **Profil:** Lernfortschritt, Einstellungen, Sicherung und App-Optionen.

## Handy / PWA

Die App wird über HTTPS bereitgestellt und kann anschließend über die Browserfunktion installiert werden. In Chrome: Menü öffnen und „App installieren“ oder „Zum Startbildschirm hinzufügen“ wählen.

Die lokale Python-Entwicklungsadresse ist nicht für die Installation auf anderen Geräten gedacht. Für eine Installation auf dem Handy muss die App über eine HTTPS-Adresse erreichbar sein.

## Dokumente importieren und Texterkennung

Im Bereich **Studium** lassen sich unterstützte PDF-, DOCX-, PPTX-, TXT- und Markdown-Dateien verarbeiten. Du kannst weiterhin viele Dateien in einer Auswahl markieren und gemeinsam importieren. Die App verarbeitet sie anschließend nacheinander über eine Warteschlange; es gibt kein niedriges Limit für die Anzahl je Auswahl. Bei bildbasierten PDFs und Fotos wird Texterkennung benötigt.

- **Am Computer:** `start.py` stellt eine lokale OCR-Schnittstelle bereit, wenn Tesseract installiert und gefunden wird.
- **Am Handy oder ohne lokalen Server:** Unter „Profil“ kann die browserbasierte Texterkennung geladen werden. Der erstmalige Download benötigt Internet; die Erkennung läuft danach im Browser.

Texterkennung und automatische Extraktion können Fehler machen. Prüfe erkannte Inhalte, Seitenzuordnungen, Grafiken und daraus erzeugte Lernkarten immer anhand der Originalunterlagen. Die lokale OCR-Schnittstelle akzeptiert Bilddateien bis 20 MiB und verarbeitet höchstens zwei OCR-Aufträge gleichzeitig; ein OCR-Auftrag ist auf 90 Sekunden begrenzt.

## Lokale KI

Die optionale KI-Unterstützung für Studieninhalte ist für eine lokale Ollama-Installation auf dem Computer vorgesehen. Ollama muss lokal laufen und ein passendes Modell bereitstellen. Die automatische Bewertung von Freitextantworten ist nicht als Cloud-KI-Funktion ausgelegt.

Die lokale KI ist nicht mit Texterkennung gleichzusetzen: OCR extrahiert Text aus Bildern und Scans; Ollama unterstützt optionale Lern- und Bewertungsabläufe.

## Speicherung, Sicherung und Wiederherstellung

Lernstände, persönliche Wörter, Notizen, Projekte und Bibliotheksinhalte werden im Browser gespeichert (IndexedDB und localStorage). Originaldokumente und extrahierte Dateien können ebenfalls lokal abgelegt werden.

Unter **Profil** kann eine Sicherung exportiert und später wieder importiert werden. Sicherungen können persönliche Notizen, Lernstände und Originaldokumente enthalten. Beim Import gelten folgende Schutzgrenzen: maximal 140 MiB für die Backup-JSON-Datei, 1.000 eingebettete Originaldateien, 40 MiB je Originaldatei und 100 MiB Gesamtgröße der dekodierten Originaldateien. Die Dateien werden nacheinander vorbereitet.

- Speichere sie nur an einem privaten, geschützten Ort.
- Teile sie nicht öffentlich und committe sie nicht ins Repository.
- Exportiere regelmäßig eine aktuelle Sicherung.
- Lösche Browserdaten oder die Website-Speicherung erst, wenn eine aktuelle Sicherung vorhanden ist.

Die App hat im Standalone-Betrieb keine verpflichtende Cloud-Synchronisierung. Browserdaten sind an das jeweilige Browserprofil und Gerät gebunden.

## Offline-Verhalten

Der Service Worker speichert die App-Shell und ausgewählte lokale Module. Bereits gespeicherte Inhalte bleiben offline verfügbar. Neue externe Suchtreffer, Metadaten und der erstmalige Download der OCR-Bibliothek benötigen Internet.

Offline-Verfügbarkeit hängt außerdem davon ab, ob der Browser den lokalen Speicher nicht gelöscht oder wegen Speichermangels verworfen hat.

## Sicherheit und bekannte Grenzen

- Den lokalen Entwicklungsserver nicht im Netzwerk oder Internet freigeben.
- Die lokale OCR-Schnittstelle begrenzt Bilddaten auf 20 MiB pro Anfrage, die parallele Verarbeitung auf zwei Prozesse und die Tesseract-Laufzeit auf 90 Sekunden. Der Body-Read hat noch keinen separaten Timeout gegen sehr langsame lokale Clients.
- Der Backup-Import begrenzt die JSON-Datei auf 140 MiB, die Anzahl eingebetteter Originaldateien auf 1.000, jede Datei auf 40 MiB und die dekodierte Gesamtgröße auf 100 MiB.
- Die Mehrfachauswahl im Studienimport bleibt erhalten; viele Dokumente können gemeinsam ausgewählt werden und werden sequenziell verarbeitet.
- Eine Content Security Policy ist noch nicht eingerichtet. Die App verwendet derzeit Inline-JavaScript und Inline-CSS.
- Externe Quellen, Bilder und Medien können beim Öffnen eine Verbindung zu Drittanbietern herstellen.
- Die App ist nicht als Mehrbenutzersystem mit getrennten Konten und Berechtigungen ausgelegt.

Weitere Details und Prioritäten stehen in [APP_AUDIT.md](APP_AUDIT.md) und [SECURITY.md](SECURITY.md).

## Entwicklungs- und Teststatus

Die GitHub-Actions-Qualitätsprüfung führt statische Tests und Playwright-Browser-Tests aus. Lokal:

```bash
npm test
npm run test:e2e
npm run test:all
```

Für die E2E-Tests muss Playwright installiert sein. CI verwendet Node.js 22, Playwright 1.58.2 und Chromium.

Die automatisierten Tests decken wichtige App-Einstiege und ausgewählte Abläufe ab. Sie ersetzen keine vollständige Prüfung auf echten Android-/iOS-Geräten. Noch separat zu validieren sind insbesondere OCR-Qualität, sehr große Importe, reale Wiederherstellungen mit umfangreichen Backups und das Verhalten bei knappem Gerätespeicher.
