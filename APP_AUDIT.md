# Mindlessly – technischer Bestands- und Sicherheitscheck

**Stand:** 02.01.2027  
**Geprüfter Branch:** `main`  
**Geprüfter Commit:** `ea5879ba3a7f74e51817f674b8b8f5fbcde50b7c` (Merge von PR #189)

## 1. Umfang der Prüfung

Geprüft wurden Repository-Struktur, zentrale Laufzeitdateien, lokaler Python-Server, Backup-Import, zentrale Rendering-Pfade, PWA-Service-Worker, GitHub-Actions-Workflows, vorhandene Tests und Projektdokumentation.

Die Prüfung ist ein statischer Code- und Architekturreview. Es wurde kein externer Penetrationstest durchgeführt und keine echte produktive Instanz angegriffen. Aussagen zu Schwachstellen unterscheiden zwischen direkt im Code erkennbaren Problemen und noch nicht vollständig validierten Härtungslücken.

## 2. Architektur und Datenfluss

- **App-Shell:** `index.html` enthält den initialen App-Code und bindet Feature-Module aus `lib/` ein.
- **Feature-Module:** unter anderem Start-Feed, Entdecken, Studium, Lernprozess, Wissensbibliothek, Tschechisch und Prüfungssimulation.
- **Persistenz:** IndexedDB und localStorage im Browser. Die Daten sind an Browserprofil und Gerät gebunden.
- **Offline:** `sw.js` cached App-Shell und ausgewählte lokale Module/Assets.
- **Dokumentverarbeitung:** lokale Browser-/Python-Funktionen; Tesseract OCR ist optional.
- **KI:** optionale Ollama-Anbindung an `http://localhost:11434`; die Freitextbewertung ist auf lokale Verarbeitung ausgelegt. Die im Dokumenten-/Downloadadapter vorhandene `window.claude`-Kompatibilität stellt keinen Cloud-KI-Endpunkt bereit.
- **Synchronisierung:** im Standalone-Betrieb ist lokale Speicherung der Normalfall; keine verpflichtende Cloud-Synchronisierung.

## 3. Positiv aufgefallene Schutzmaßnahmen

- Der Python-Entwicklungsserver bindet an `127.0.0.1`, nicht an alle Netzwerkschnittstellen.
- Der OCR-POST-Endpunkt prüft Host, Origin, Content-Type und Request-Größe (max. 20 MiB) und ruft Tesseract über eine Argumentliste statt über eine Shell auf.
- OCR ist auf zwei gleichzeitige Tesseract-Prozesse begrenzt; die Prozesslaufzeit ist auf 90 Sekunden begrenzt.
- Die OCR-Parameter für den Page-Segmentation-Modus sind auf ausgewählte Werte begrenzt.
- In mehreren dynamischen HTML-Renderern werden nutzerdefinierte Texte mit Escape-Funktionen maskiert.
- Quellen- und Medien-URLs werden an zentralen Stellen auf HTTP/HTTPS beschränkt; Video-Iframes werden auf YouTube/Vimeo begrenzt.
- Externe Links in der Bibliothek verwenden `rel="noopener noreferrer"`.
- Der Backup-Import validiert Grundstruktur, Dateiliste, Dateinamenlänge, doppelte Dateinamen und Base64-Daten-URL-Format. Harte Grenzen: 140 MiB Backup-JSON, 1.000 Originaldateien, 40 MiB je Original und 100 MiB dekodierte Gesamtgröße. Eingebettete Dateien werden sequenziell vorbereitet. Bei Fehlern ist ein Rollback-Pfad vorgesehen.
- Der Studienimport behält die Mehrfachauswahl vieler Dokumente; die vorhandene Upload-Warteschlange verarbeitet die Dateien nacheinander.
- Die E2E-Tests enthalten Szenarien für fehlerhafte Backup-Dateien und Offline-Laden.

Diese Maßnahmen reduzieren Risiken, ersetzen aber keine vollständige Sicherheitsprüfung sämtlicher HTML-Sinks, Browserkontexte und Importvarianten.

## 4. Festgestellte Risiken und Schwachstellen

### S1 – OCR-Endpunkt: Request-Body- und Prozessschutz

**Schweregrad: Mittel (lokale Verfügbarkeit)**  
**Status: Teilweise mitigiert – Schutzgrenzen umgesetzt, Slow-Client-Restpunkt offen**

`start.py` begrenzt den OCR-Request-Body auf 20 MiB, verlangt eine positive `Content-Length`, prüft den exakten `/ocr`-Pfad, Loopback-Host, erlaubten Origin und unterstützte Bildformate. Höchstens zwei Tesseract-Prozesse laufen gleichzeitig; die Prozesslaufzeit ist auf 90 Sekunden begrenzt. Überlast wird mit 503 und `Retry-After` beantwortet, ein OCR-Timeout mit 504. Tesseract wird ohne Shell über eine Argumentliste gestartet.

**Verbleibendes Risiko:** Das Einlesen des Request-Bodys hat noch keinen separaten Socket-Timeout. Ein lokaler Client, der den Body sehr langsam sendet, könnte einen Server-Thread länger als vorgesehen belegen. Der Server bindet weiterhin ausschließlich an Loopback; die Origin-Prüfung ist keine Authentifizierung gegen lokale HTTP-Clients.

**Nächster Schritt:** Einen begrenzten Socket-Timeout für das Lesen des Request-Bodys ergänzen und mit einem gezielten Regressionstest absichern.

### S2 – Backup-Import ohne Größen- und Mengenlimits

**Schweregrad: Mittel (lokale Verfügbarkeit)**  
**Status: Mitigiert – Grenzwerte und sequenzielle Vorbereitung umgesetzt**

Vor dem JSON-Parsing wird die Backup-Datei auf 140 MiB begrenzt. Eingebettete Originaldateien sind auf 1.000 Einträge, 40 MiB je Datei und 100 MiB aggregierte dekodierte Datenmenge begrenzt. Die Größen werden vor dem Dekodieren geprüft; die Dateien werden anschließend sequenziell vorbereitet statt mit `Promise.all` parallel geladen. Die vorhandene Fehler-/Rollback-Behandlung bleibt erhalten.

**Verbleibender Prüfbedarf:** Reale Wiederherstellungen mit umfangreichen Backups und knappen Gerätespeichern sollten zusätzlich manuell auf repräsentativen Geräten validiert werden.

### S3 – Keine explizite Content Security Policy und keine zentralen Security-Header

**Schweregrad: Mittel (Defense in Depth)**  
**Status: Offen**

Im geprüften Stand ist keine Content Security Policy erkennbar. Auch eine zentral konfigurierte Policy für `X-Content-Type-Options`, `Referrer-Policy` oder `Permissions-Policy` ist im lokalen Server nicht sichtbar. Die Anwendung verwendet Inline-Skripte und Inline-Styles, daher lässt sich eine strikte CSP nicht ohne vorbereitende Änderungen aktivieren.

**Auswirkung:** Falls eine Cross-Site-Scripting-Lücke in einem dynamischen Renderer entsteht, fehlt eine zusätzliche Browser-Schutzschicht, die die Ausführung fremder Skripte erschweren könnte.

**Empfohlene Abhilfe:** Zunächst Inline-Skripte/-Styles schrittweise auslagern oder mit Nonces/Hashes versehen. Danach CSP zuerst im Report-Only-Modus einführen, Verstöße auswerten und erst anschließend erzwingen. Ergänzend geeignete Security-Header konfigurieren. Keine scheinbar strikte CSP mit pauschalem `unsafe-inline` als Sicherheitslösung deklarieren.

### S4 – Externe Medien und Quellen können Drittanbieter-Verbindungen auslösen

**Schweregrad: Niedrig bis mittel (Datenschutz/Tracking)**  
**Status: Bewusstes Produktverhalten, Transparenz verbessern**

Persönliche Bibliothekseinträge können HTTP-/HTTPS-Quellen, Cover, Audio- und Video-URLs enthalten. Beim Rendern bzw. Abspielen können Browser Anfragen an diese Anbieter senden. Video-Iframes werden auf bestimmte Plattformen begrenzt; Bilder und direkte Medienquellen können jedoch von frei eingegebenen HTTP-/HTTPS-Adressen stammen.

**Auswirkung:** Drittanbieter können technische Verbindungsdaten erhalten; externe Inhalte können sich ändern oder ausfallen. Die App betreibt dabei keinen serverseitigen Proxy.

**Empfohlene Abhilfe:** Externe Medien als solche kennzeichnen, Laden von Drittanbieter-Inhalten möglichst erst nach Nutzeraktion starten und eine Vorschau-/Medien-Einstellung zum Deaktivieren externer Inhalte erwägen.

### S5 – GitHub-Actions-Abhängigkeiten sind nicht auf unveränderliche Commit-SHAs gepinnt

**Schweregrad: Niedrig bis mittel (Supply Chain)**  
**Status: Offen**

Die Workflows referenzieren GitHub-Actions über Major-Tags wie `actions/checkout@v4` und `actions/setup-node@v4`. Der Archiv-Workflow installiert außerdem 7-Zip und Python-Pakete zur Laufzeit. Eine feste Versions-/Hashbindung aller verwendeten Actions und Python-Pakete ist im geprüften Workflow nicht umgesetzt.

**Auswirkung:** Ein veränderter Action-Tag oder eine veränderte Paketversion kann die CI-Ausführung beeinflussen. Der Archiv-Workflow benötigt Schreibrechte, um extrahierte Dateien zurück ins Repository zu committen.

**Empfohlene Abhilfe:** Actions auf vollständige Commit-SHAs pinnen und Versionen kommentieren; Standardberechtigungen auf `contents: read` begrenzen; Schreibrechte nur für den tatsächlich commitenden Job vergeben; Python-Abhängigkeiten versionieren und nur vertrauenswürdige Archivänderungen verarbeiten.

### S6 – Dynamisches HTML bleibt ein Bereich mit erhöhtem Review-Bedarf

**Schweregrad: Beobachtung, keine bestätigte ausnutzbare XSS-Lücke**  
**Status: Laufende Prüfung**

Die App rendert viele Oberflächen über `innerHTML` und Template-Strings. In geprüften Modulen wie Bibliothek und Prüfungssimulation werden dynamische Texte an zentralen Stellen escaped; URL-Werte werden separat validiert. Aufgrund der Größe von `index.html` und der Vielzahl von Renderern ist die Prüfung aller Datenflüsse von Import/Backup und Nutzereingaben bis zu jedem HTML-Sink nicht vollständig abgeschlossen.

**Empfohlene Abhilfe:** Für jeden dynamischen Sink Herkunft und Kontext der Daten dokumentieren; bevorzugt DOM-APIs und `textContent` verwenden; bei HTML-Templates nur geprüfte Escape-Funktionen einsetzen; URL-, Attribut-, CSS- und HTML-Kontexte getrennt behandeln. Tests mit XSS-Teststrings für eigene Wörter, Notizen, Bibliothekseinträge, importierte Kursdaten und Backup-Wiederherstellung ergänzen.

## 5. Test- und CI-Status

Das Repository enthält:
- Node-Smoke- und Knowledge-Base-Tests (`npm test`)
- Playwright-Browser-Tests (`npm run test:e2e`)
- kombinierten Lauf (`npm run test:all`)

Der GitHub-Actions-Lauf #992 für PR #186 war auf dem PR-Head erfolgreich. Er umfasste die Qualitätsprüfung einschließlich Browser-Tests. Das ist kein Nachweis, dass alle oben genannten Sicherheitsrisiken behoben oder alle Geräte-/Importkombinationen getestet sind.

## 6. Priorisierte nächste Schritte

1. **S1 abschließen:** Socket-Timeout für das Lesen des OCR-Request-Bodys ergänzen.
2. **S6 absichern:** dynamische HTML-Sinks systematisch inventarisieren und Tests mit XSS-Testdaten ergänzen.
3. **S5 härten:** Actions pinnen, Workflow-Rechte minimieren und Python-Abhängigkeiten festlegen.
4. **S3 vorbereiten:** CSP Report-Only und Security-Header schrittweise einführen.
5. **S4 verbessern:** Drittanbieter-Medien standardmäßig erst nach Nutzeraktion laden.

## 7. Grenzen

Nicht durchgeführt wurden ein externer Penetrationstest, ein vollständiger Browser-/Geräte-Matrix-Test, ein Fuzzing der Backup- und Dokumentparser, eine Prüfung aller externen Bibliothekslizenzen sowie ein vollständiges Datenfluss-Audit jedes HTML-Sinks. Die obigen Punkte sind daher ein priorisierter Review-Befund und keine Sicherheitszertifizierung.
