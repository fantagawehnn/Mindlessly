# Mindlessly – Reader für Feed-Kategorien und Kartenformate

**Zweck:** Zentrale Referenz für alle Inhaltstypen im gemischten Start-Feed. Neue Kartenformate werden hier zuerst eingeordnet und anschließend an den passenden technischen Stellen ergänzt.

Diese Datei unterscheidet bewusst zwischen **Kategorie** (Worum geht es?) und **Kartenformat** (Wie wird der Inhalt dargestellt?). Ein Inhalt gehört genau einer primären Kategorie an, kann aber je nach vorhandenen Medien oder Interaktion in unterschiedlichen Kartenformaten erscheinen.

## 1. Verbindliche Kategorien

Die Reihenfolge ist keine feste Feed-Reihenfolge. Der Feed mischt die Kategorien adaptiv.

| ID | Kategorie | Inhalt / Beispiele | Bestehende Quellen |
|---|---|---|---|
| 0 | **Wissen & Bildung** | Fakten, Erklärungen, wissenschaftliche Zusammenhänge, Zahlen, Vergleiche und Infografiken | Wissensbestand `C`, Wissenskarten |
| 1 | **Bücher & Literatur** | Bücher, Leseempfehlungen, Buchgedanken, Zitate, Zusammenfassungen und Leselisten | Bibliothekseinträge vom Typ `book`, Wissensinhalte zum Thema Lesen |
| 2 | **Audio & Podcasts** | Podcast-Episoden und -Reihen, Interviews, Audio-Erklärungen und Hörimpulse | Bibliothekstypen `podcast` und `audio`, Inhalte mit echter Audioquelle |
| 3 | **Video & visuelle Medien** | Videos, Dokumentationen, Fotostorys, visuelle Vergleiche und bildbasierte Beiträge | Bibliothekstyp `video`, Wissensinhalte mit echter Bild-/Videoquelle |
| 4 | **Lernen & Wiederholung** | Studienkarten, Tschechisch, Grammatik, Wissensquiz, Lückentext und Zuordnungen | Lernbestand `Y`, Tschechisch `W/S`, vorhandene Quizfragen |
| 5 | **Denken, Alltag & Inspiration** | Denkfragen, Perspektivwechsel, Dilemmata, Mythoschecks und praktische Impulse | Bibliothekstyp `impulse`, entsprechend klassifizierte Wissensinhalte |
| 6 | **Eigene Inhalte & Bibliothek** | Persönliche Notizen und gespeicherte Inhalte, die keiner spezielleren Medienkategorie zugeordnet sind | Bibliothekseinträge, insbesondere `note`, `article` und sonstige Typen |

**Wichtig:** Ein gespeicherter Artikel mit echtem Cover/Bild kann als visuelle Medienkarte erscheinen, bleibt inhaltlich aber der Kategorie „Eigene Inhalte & Bibliothek“ zugeordnet, sofern er nicht gezielt als Wissensbeitrag klassifiziert wird. Kategorie und visuelle Darstellung sind unabhängig.

## 2. Kartenformate

### A. Wissens- und Informationskarten
- **Faktkarte:** kurzer Fakt oder erklärender Text; Standardformat, wenn keine passende Visualisierung oder echte Medienquelle existiert.
- **Erklärbeitrag:** etwas längere Erklärung mit mehreren Textabschnitten.
- **Zahlenkarte:** eine zentrale Kennzahl oder Zahl steht im Mittelpunkt.
- **Grafik / Infografik:** vorhandene Visualisierung, z. B. Zahl, Balken oder Vergleich.
- **Vergleichskarte:** zwei oder mehr Ansätze, Begriffe oder Sachverhalte werden gegenübergestellt.
- **Mythoscheck:** verbreitete Aussage wird geprüft und eingeordnet.

### B. Bücher- und Literaturkarten
- **Buchempfehlung:** Titel, Autor, kurze Begründung; Cover nur bei echter Cover-URL.
- **Buchgedanke:** einzelner Gedanke aus einem Buch oder einer Lektüre.
- **Zitatkarte:** kurzes Zitat mit Quellen-/Autorenangabe, sofern vorhanden.
- **Zusammenfassung:** komprimierte Wiedergabe eines Buchs oder Textes.
- **Leseliste:** kuratierte Liste mehrerer Titel.

### C. Audio- und Podcastkarten
- **Podcast-Episode:** Episodentitel, Podcastname und vorhandene Metadaten.
- **Podcast-Reihe:** Vorstellung einer Serie oder eines Podcasts.
- **Interview:** Gespräch als Audio- oder redaktioneller Inhalt.
- **Audio-Erklärung:** gesprochene Wissensvermittlung.
- **Hörimpuls:** kurzer Audioinhalt.
- **Player-Regel:** Ein echter Player erscheint nur, wenn eine gültige Audiodatei/-quelle vorhanden ist. Ohne Audioquelle bleibt es eine Informations-/Faktkarte; keinen Player simulieren.

### D. Video- und visuelle Medienkarten
- **Video:** echter Videoinhalt mit Player in der Detailansicht.
- **Dokumentation:** längerer Film-/Dokumentationsinhalt.
- **Video-Erklärung:** visuelle Erklärung oder Animation.
- **Fotostory:** zusammenhängende Bildstrecke mit echten Bildern.
- **Visueller Vergleich:** grafische Gegenüberstellung.
- **Medienregel:** Keine Platzhalterbilder oder simulierten Player. Ohne echte Bild-/Videoquelle auf Faktkarte zurückfallen.

### E. Lern- und Interaktionskarten
- **Studien-Lernkarte:** Frage aufdecken, Antwort lesen, mit „Nochmal“ oder „Gewusst“ bewerten.
- **Tschechisch-Wortschatz:** Wort-/Übersetzungsfrage; Wort bleibt separat antippbar und öffnet seine Erklärung.
- **Grammatik-Karte:** bestehende Grammatikfrage oder -übung.
- **Wissensquiz:** Multiple-Choice-Frage zu bereits gelesenen Wissensinhalten.
- **Lückentext:** fehlenden Begriff ergänzen.
- **Zuordnung:** Begriffe und Definitionen/Paarungen verbinden.
- **Denkfrage:** offene Reflexionsfrage ohne künstliche Bewertung.

**Lernregel:** Bestehende Lernstände, Fälligkeiten, Bewertungslogik und Spaced Repetition bleiben maßgeblich. Feed-Karten dürfen diese Logik nicht duplizieren oder ersetzen.

### F. Denken, Alltag und Inspiration
- **Denkfrage:** offene Frage zum Reflektieren.
- **Perspektivwechsel:** Thema aus einer anderen Sicht betrachten.
- **Dilemma:** Entscheidung zwischen Optionen mit Zielkonflikt.
- **Mythoscheck:** Annahme prüfen.
- **Praxiswissen:** konkreter, anwendbarer Tipp oder Impuls.

### G. Eigene Inhalte und Bibliothek
- **Gespeicherter Artikel:** Titel, Zusammenfassung und Originalquelle.
- **Gespeichertes Buch:** Bibliothekseintrag mit Autor, Cover und Notizen, soweit vorhanden.
- **Gespeicherter Podcast / Audio:** Bibliothekseintrag mit echten Audiofunktionen, soweit vorhanden.
- **Gespeichertes Video:** Bibliothekseintrag mit echter Videoquelle, soweit vorhanden.
- **Eigene Notiz:** persönlicher Gedanke, Notiz oder Erkenntnis.
- **Sonstiger Bibliothekseintrag:** Auffangformat für neue oder nicht eindeutig zuordenbare Eintragstypen.

## 3. Zuordnung bestehender Inhalte

Die vorhandenen Daten werden beim Rendern klassifiziert. Bestehende Datensätze sollen für die Feed-Zuordnung nicht umgeschrieben oder dupliziert werden.

| Vorhandener Inhalt / Quelle | Kategorie | Kartenformat / Darstellung |
|---|---|---|
| Wissensbeitrag ohne Medien | Wissen & Bildung | Faktkarte oder Erklärbeitrag |
| Wissensbeitrag mit bestehender Zahl-/Balken-/Vergleichsvisualisierung | Wissen & Bildung | Grafik / Infografik |
| Wissensbeitrag mit echter Bildquelle | abhängig vom Thema; standardmäßig Wissen & Bildung | Medienkarte |
| Wissensbeitrag mit echter Audioquelle | Audio & Podcasts | Audio-/Podcastkarte |
| Wissensbeitrag mit echter Videoquelle | Video & visuelle Medien | Videokarte |
| Bibliothek `book` | Bücher & Literatur | Buch-/Medienkarte, falls Cover vorhanden |
| Bibliothek `podcast` oder `audio` | Audio & Podcasts | Audiokarte; Player nur mit echter Quelle |
| Bibliothek `video` | Video & visuelle Medien | Videokarte; Player nur mit echter Quelle |
| Bibliothek `impulse` | Denken, Alltag & Inspiration | Impuls-/Faktkarte |
| Bibliothek `note`, `article` und sonstige Typen | Eigene Inhalte & Bibliothek | Notiz-/Artikel-/Faktkarte |
| Fällige Studienkarte aus `Y` | Lernen & Wiederholung | Aufdeckkarte |
| Tschechisch-Wort aus `W/S` | Lernen & Wiederholung | Sprachquiz |
| Grammatikfrage aus dem bestehenden Tschechisch-System | Lernen & Wiederholung | Grammatik-Karte |
| Quiz aus gelesenem Wissensbeitrag | Lernen & Wiederholung | Wissensquiz |

### Klassifizierungspriorität

1. **Bestehende Lerninteraktion erkennen:** Studienkarte, Tschechisch, Grammatik und Quiz gehören zu „Lernen & Wiederholung“.
2. **Bibliothekstyp erkennen:** `book`, `podcast`, `audio`, `video`, `impulse` gezielt zuordnen.
3. **Echte Medienquelle erkennen:** Audio-/Videoquelle bestimmt das Medienformat. Ein Bild/Cover bestimmt nur dann eine Medienkarte, wenn es tatsächlich vorhanden und gültig ist.
4. **Thema und Inhalt erkennen:** Buch-/Literaturthemen bzw. Denken/Alltag/Inspiration entsprechend einordnen.
5. **Fallback:** übrige Wissensbeiträge zu „Wissen & Bildung“, übrige Bibliothekseinträge zu „Eigene Inhalte & Bibliothek“.

Eine neue Medienquelle darf nicht allein aufgrund eines Textlabels einen Player oder eine Bildfläche erzeugen.

## 4. Wo neue Kartenformate im Code ergänzt werden

| Aufgabe | Datei / Stelle | Was ändern? |
|---|---|---|
| Kategorie oder Kartenformat dokumentieren | Diese Datei: `docs/FEED_CARD_TYPES.md` | Kategorie, Zweck, Datenquelle, Format und Regeln ergänzen |
| Kategorie-Liste und Testkarten | `lib/feed-intelligence-v1.js` – `categories` und `testContent` | Nur bei einer wirklich neuen Kategorie die Kategorie-Liste erweitern; mindestens fünf passende Testkarten pro Kategorie pflegen |
| Bestehende Wissensinhalte zuordnen | `lib/feed-intelligence-v1.js` – `categoryForKnowledge()` | Themen-/Medienzuordnung ergänzen |
| Bibliothekseinträge zuordnen | `lib/feed-intelligence-v1.js` – `categoryForLibrary()` | Neue Bibliothekstypen eindeutig zuordnen |
| Feed-Elemente erkennen | `lib/feed-intelligence-v1.js` – `classifyNode()` | Neue DOM-Merkmale und Interaktionsarten klassifizieren |
| Inhaltstyp und Medien erkennen | `lib/start-feed-redesign-v6.js` – `startContentType()` | Regeln für echte Medienquellen und visuelle Formate ergänzen |
| Karten-Markup erzeugen | `lib/start-feed-redesign-v6.js` – `startKnowledgeCard()`, `startLibraryCard()` oder neue dedizierte Renderfunktion | Semantisches, zugängliches Markup für das neue Format ergänzen |
| Bibliothekstypen und Eingabefelder | `index.html` – Bibliotheksformular/-filter | Nur wenn neue gespeicherte Datentypen oder Felder benötigt werden |
| Styling | zentrale Start-Feed-Styles / bestehende Start-Feed-Designmodule | Format an bestehende Tokens, Abstände und Dark Mode anpassen |
| Offline-Verfügbarkeit | `sw.js` | Neue JavaScript-/CSS-Datei in Cache aufnehmen und Cache-Version erhöhen |
| Tests | `tests/smoke.test.js` und Browser-Tests | Klassifizierung, Rendern, echte Medienquellen, Tastatur/Touch und Dark Mode testen |

**Keine neue Kategorie nur für ein neues Layout anlegen.** Ein neues Kartenformat wird einer vorhandenen Kategorie zugeordnet, wenn es inhaltlich dort hineinpasst. Eine neue Kategorie ist nur gerechtfertigt, wenn eine eigenständige Inhaltsfamilie mit eigener Quelle und dauerhaftem Zweck entsteht.

## 5. Checkliste für jedes neue Kartenformat

Vor der Implementierung:

- [ ] Zweck und primäre Kategorie festgelegt.
- [ ] Vorhandene Datenquelle und Pflichtfelder benannt.
- [ ] Verhalten bei fehlenden optionalen Daten definiert.
- [ ] Festgelegt, ob die Karte passiv, antippbar oder interaktiv ist.
- [ ] Detailansicht und Zurück-Navigation berücksichtigt.
- [ ] Keine erfundenen Inhalte, Medien oder Kennzahlen.
- [ ] Bestehende Lern- und Speicherdaten bleiben unverändert.

Bei der Implementierung:

- [ ] Klassifizierung in `feed-intelligence-v1.js` ergänzt.
- [ ] Rendering in `start-feed-redesign-v6.js` ergänzt oder bestehendes Format wiederverwendet.
- [ ] Styling für Hell- und Dunkelmodus ergänzt.
- [ ] Touch-Ziele mindestens 44 px und Tastaturbedienung geprüft.
- [ ] Mindestens fünf Testkarten pro Kategorie bleiben vorhanden; Fixtures werden nicht in Nutzerdaten gespeichert.
- [ ] Tests für vorhandene Inhalte und neues Format ergänzt.
- [ ] Service-Worker-Version/Precache bei neuen Assets aktualisiert.

## 6. Grundregeln für den gesamten Feed

- Alle Kategorien und Formate erscheinen in **einem gemeinsamen, vertikalen Start-Feed**.
- Die Kategorie bestimmt die inhaltliche Einordnung; das Kartenformat bestimmt die Darstellung.
- Der Feed mischt Inhalte adaptiv. Keine Kategorie erhält einen separaten Feed-Bereich.
- Wiederholungen und fällige Lernkarten berücksichtigen bestehende Prioritäten.
- Keine zwei gleichen Kartentypen direkt hintereinander, soweit ausreichend Alternativen vorhanden sind.
- Nach etwa zwei bis drei Inhaltskarten kann eine passende Frage eingestreut werden; keine künstlichen Fragen erzeugen.
- Medien werden nur dargestellt, wenn echte Quellen vorhanden sind.
- Testkarten bleiben reine Entwicklungs-Fixtures und werden niemals in Bibliothek, Lernstand oder Nutzerspeicher geschrieben.
- Bestehende Daten, Offline-Fähigkeit, Navigation und Lernlogik haben Vorrang vor neuen Formaten.

---
**Pflegehinweis:** Bei jeder Erweiterung zuerst diese Reader-Datei aktualisieren. Danach die beschriebenen Klassifizierungs-, Render- und Teststellen anpassen, damit Dokumentation und Implementierung zusammenpassen.
