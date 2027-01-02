# Mindlessly – technischer Bestands- und Sicherheitscheck

**Stand:** 02.01.2027  
**Geprüfter Branch:** `main`  
**Geprüfter Commit:** `96d20c33d7543e8e3c9d3713d44e9aa174cd9bb7` (Merge von PR #186)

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
- Der OCR-POST-Endpunkt prüft einen erwarteten Origin und ruft Tesseract über eine Argumentliste statt über eine Shell auf.
- Die OCR-Parameter für den Page-Segmentation-Modus sind auf ausgewählte Werte begrenzt.
- In mehreren dynamischen HTML-Renderern werden nutzerdefinierte Texte mit Escape-Funktionen maskiert.
- Quellen- und Medien-URLs werden an zentralen Stellen auf HTTP/HTTPS beschränkt; Video-Iframes werden auf YouTube/Vimeo begrenzt.
- Externe Links in der Bibliothek verwenden `rel="noopener noreferrer"`.
- Der Backup-Import validiert Grundstruktur, Dateiliste, Dateinamenlänge, doppelte Dateinamen und Base64-Daten-URL-Format. Bei Fehlern ist ein Rollback-Pfad vorgesehen.
- Die E2E-Tests enthalten Szenarien für fehlerhafte Backup-Dateien und Offline-Laden.

Diese Maßnahmen reduzieren Risiken, ersetzen aber keine vollständige Sicherheitsprüfung sämtlicher HTML-Sinks, Browserkontexte und Importvarianten.

## 4. Festgestellte Risiken und Schwachstellen

### S1 – OCR-Endpunkt akzeptiert unbegrenzt große Request-Bodies

**Schweregrad: Mittel (lokale Verfügbarkeit)**  
**Status: Offen**

In `start.py` wird der Request-Body anhand des übermittelten `Content-Length` vollständig eingelesen und an Tesseract übergeben. Eine maximale Größe, ein Limit für gleichzeitige OCR-Prozesse und eine explizite Behandlung fehlender/ungültiger Längen sind nicht implementiert. Tesseract darf bis zu 90 Sekunden laufen; der Server nutzt `ThreadingHTTPServer`.

**Auswirkung:** Ein lokaler Client oder eine Webseite, die den lokalen Endpunkt erreicht, könnte über sehr große oder viele OCR-Anfragen Speicher, CPU und Threads binden. Der Server lauscht nur auf Loopback, wodurch das Risiko auf den lokalen Rechner bzw. Browserkontext begrenzt ist. Die Origin-Prüfung ist eine zusätzliche Browserbarriere, aber keine Authentifizierung gegen beliebige lokale HTTP-Clients.

**Empfohlene Abhilfe:** Request-Body auf eine begründete Maximalgröße begrenzen (z. B. 15–20 MiB), fehlende/ungültige `Content-Length` ablehnen, Content-Type prüfen, Timeout gezielt beantworten und gleichzeitige OCR-Prozesse begrenzen. Zusätzlich Host-Header strikt auf die beiden erlaubten Loopback-Hosts prüfen.

### S2 – Backup-Import hat keine strikten Größen- und Mengenlimits

**Schweregrad: Mittel (lokale Verfügbarkeit)**  
**Status: Offen**

Der Import liest die ausgewählte JSON-Datei vollständig ein, dekodiert eingebettete Dateien und lädt diese vor der Übernahme parallel. Die Struktur und einzelne Einträge werden geprüft, aber es gibt keine erkennbare harte Obergrenze für Gesamtdateigröße, Anzahl der eingebetteten Dateien, Größe einer einzelnen Datei oder aggregierte dekodierte Datenmenge.

**Auswirkung:** Sehr große oder absichtlich aufgeblähte Sicherungen können den Speicherbedarf und die CPU-/RAM-Last des Browsers stark erhöhen. Das kann zu einem Tab-Absturz oder einer unvollständigen Wiederherstellung führen.

**Empfohlene Abhilfe:** Vor dem JSON-Parsing die Backup-Größe begrenzen; Dateianzahl, einzelne Datei- und Gesamtgröße vor dem Dekodieren prüfen; Dateien sequenziell oder in kleinen Batches verarbeiten; bei Überschreitung vor jeder Zustandsänderung abbrechen. Die bisherige Rollback-Logik beibehalten und mit Grenzwerttests absichern.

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

1. **S1 beheben:** OCR-Body-Limit, Host-Prüfung und Begrenzung paralleler OCR-Prozesse ergänzen.
2. **S2 beheben:** Größen- und Mengenlimits für Backup-Import vor jeder Dekodierung/Änderung implementieren.
3. **S6 absichern:** dynamische HTML-Sinks systematisch inventarisieren und Tests mit XSS-Testdaten ergänzen.
4. **S5 härten:** Actions pinnen, Workflow-Rechte minimieren und Python-Abhängigkeiten festlegen.
5. **S3 vorbereiten:** CSP Report-Only und Security-Header schrittweise einführen.
6. **S4 verbessern:** Drittanbieter-Medien standardmäßig erst nach Nutzeraktion laden.

## 7. Grenzen

Nicht durchgeführt wurden ein externer Penetrationstest, ein vollständiger Browser-/Geräte-Matrix-Test, ein Fuzzing der Backup- und Dokumentparser, eine Prüfung aller externen Bibliothekslizenzen sowie ein vollständiges Datenfluss-Audit jedes HTML-Sinks. Die obigen Punkte sind daher ein priorisierter Review-Befund und keine Sicherheitszertifizierung.
