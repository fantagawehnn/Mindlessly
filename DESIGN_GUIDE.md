# Mindlessly — Design Guide

**Version:** 3.0  
**Status:** Verbindliche Gestaltungsgrundlage  
**Geltungsbereich:** Gesamte App einschließlich Start, Entdecken, Lernen, Bibliothek, Profil und gemeinsamer Navigation

## 1. Gestalterische Leitidee

Mindlessly verbindet die Dynamik einer persönlichen Social-App mit der visuellen Wissensvermittlung von Imprint. Die App soll sich leicht und selbstverständlich durchscrollen lassen, dabei aber Wissen anschaulich, hochwertig und verständlich vermitteln.

- Social-Feed ist die strukturelle Grundlage; visuelle Wissensvermittlung prägt die Inhalte.
- Keine Magazin-Website und kein klassisches Lernkarten-Dashboard.
- Beiträge dürfen sich wie kleine Wissens-Erlebnisse anfühlen: klare Gedanken, starke Visualisierungen, kurze Texteinheiten und gelegentliche Interaktionen.
- Die Gestaltung ist lebendig und abwechslungsreich, aber nicht buntflächig, verspielt oder überladen.
- Alle fünf Hauptbereiche folgen einer gemeinsamen Designsprache.
- Bestehende Funktionen, Inhalte, Lernstände, lokale Daten und Navigation bleiben erhalten.

## 2. Farben und Oberflächen

### Markenpalette

- Cream: `#F2EEE6` — primärer heller Hintergrund.
- Warm Sand: `#E5DDD2` — sekundäre Flächen und dezente Trennung.
- Espresso: `#382F2C` — Haupttext und dunkle Flächen.
- Violet: `#8264AD` — primärer Markenakzent.
- Crimson: `#BE5264` — sekundärer Akzent.
- Blue: `#5888B0` — ergänzender Akzent.

### Einsatz

- Neutrale Oberflächen dominieren. Akzentfarben werden gezielt eingesetzt, nicht als wechselnde Vollflächen für jede Karte.
- Lila ist der primäre Markenakzent; Rot und Blau ergänzen ihn.
- Farbe darf in aussagekräftigen Bildern, Infografiken und Illustrationen großzügiger vorkommen.
- Karten und Lernmodule bleiben überwiegend neutral. Kleine Akzentlinien, Labels, Diagramme und interaktive Zustände dürfen Markenfarben nutzen.
- Kein zufälliger Wechsel von bunten Kartenhintergründen nach Position.
- Der Dark Mode nutzt dunkle, warme Oberflächen und angepasste, gut lesbare Akzentfarben.
- Schatten, Konturen und Tiefenwirkung bleiben zurückhaltend.

## 3. Typografie

- Manrope für Headlines, Navigation und UI in den übrigen App-Bereichen.
- DM Sans für Fließtexte und längere Inhalte in den übrigen App-Bereichen.
- Der Start-Feed verwendet verbindlich Young Serif für Überschriften und Instrument Sans für Texte und UI.
- Die lokal vorhandenen Schriftdateien in `lib/` werden genutzt; System-Fallbacks sichern die Offline-Darstellung.
- Überschriften sind klar, prägnant und auf Smartphones gut lesbar.
- Lesetexte bleiben kompakt, gut gegliedert und angenehm lesbar.

## 4. Visuelle Wissensvermittlung

- Komplexe Inhalte werden nach Möglichkeit durch Infografiken, Diagramme, Vergleiche, Abläufe, Karten und aussagekräftige Illustrationen erklärt. Bei importierten Kursen werden relevante Modelle und Schaubilder aus den Originalunterlagen direkt im passenden Erklärungsabschnitt eingebunden. Wenn die Quelldatei nicht als Webgrafik nutzbar ist, wird das Modell fachlich korrekt und barrierearm als SVG nachgezeichnet; Bildunterschrift und Herkunft bleiben sichtbar.
- Ein Beitrag vermittelt pro Abschnitt einen klaren Gedanken.
- Längere Themen können in aufeinander aufbauende Abschnitte zerlegt werden.
- Kurze Quiz- und Verständnisfragen können direkt in den Lernfluss eingebettet sein.
- Visualisierungen müssen einen konkreten inhaltlichen Mehrwert haben; keine leeren Bildflächen oder beliebigen Platzhalter.
- Fotos und Videos bleiben wichtig, besonders bei Geschichten, Kultur, Sport und realen Ereignissen.
- Nicht jeder Beitrag benötigt eine Illustration.

## 5. Feed, Karten und Informationsdichte

- Entdecken und die übrigen Bereiche folgen weiterhin ihrem Social-Feed-Rhythmus.
- Der Start folgt dem eigenständigen, verbindlichen Start-Feed-System in Abschnitt 10.
- Nicht jeder Beitrag erhält dieselbe Kartenstruktur.
- Große Inhalte können die verfügbare Breite nutzen; kleinere Module dürfen nebeneinanderstehen.
- Der Blick wird zuerst zu Titel oder zentraler Visualisierung geführt, anschließend zur Erklärung und Interaktion.
- Keine überflüssigen Abschnittsüberschriften, Buttons oder verschachtelten Karten.
- Ausgewogene Informationsdichte: keine großen ungenutzten Leerflächen, aber auch keine Überladung.
- Große Flächen bleiben eher rechteckig; kleinere Elemente dürfen abgerundet sein.

## 6. Interaktion und Bewegung

- Scrollen, Wischen und direkte Interaktion prägen die Feeds.
- Speichern und Liken sind direkt am Inhalt erreichbar; keine Kommentare, öffentlichen Profile oder Follower.
- Quizfragen und Lerninteraktionen sind Bestandteil des Inhaltsflusses, keine losgelösten Pop-up-Aktionen.
- Animationen geben gezieltes Feedback und unterstützen Fortschritt; keine Dekoration ohne Zweck.
- Inhalte erscheinen schnell. Ladeanimationen nur bei tatsächlichem Laden.
- Fehlermeldungen erscheinen unaufdringlich am betroffenen Element.

## 7. Hauptbereiche

### Start
- Öffnet direkt den persönlichen Start-Feed als zentrale Alltagsoberfläche.
- Verbindet Beiträge aus Wissen, Studium, Tschechisch, Bibliothek und passenden Entdeckungsinhalten.
- Fällige Lerninhalte werden abwechslungsreich und unaufdringlich zwischen andere Beiträge eingestreut.
- Karten folgen ihrer tatsächlichen Inhaltshöhe; kein Vollbild-Snap und keine starre Einfügefrequenz.
- Lernen soll sich wie neugieriges Scrollen anfühlen, nicht wie das Abarbeiten eines Lernplans.
- Keine klassische Kennzahlen-Dashboard-Startseite.

### Entdecken
- Immersiver, vertikaler Social-Feed.
- Visuelle Wissensbeiträge, kurze Erklärsequenzen, Quizfragen, Videos, Artikelvorschauen und Bücher.
- Inhalte können in mehrteilige Wissens-Erlebnisse übergehen.
- Suche bleibt direkt erreichbar.

### Lernen
- Die Lernübersicht ist die zentrale Gesamtübersicht des Studiums. Studium ist der klare visuelle und funktionale Schwerpunkt; Tschechisch ist ein kleiner ergänzender Sprachkurs für zwischendurch.
- Die Seite bleibt eine einzelne vertikale Spalte mit maximal 640 px Breite, natürlicher Inhaltshöhe und dem Feed-Rhythmus von Start. Keine Dashboard-Kachelmatrix.
- Reihenfolge: prominenter Studienbereich mit nächster Klausur/Abgabe, kompakter nächster Lernschritt mit fälligen Studienwiederholungen, Lernprojekte, weitere Abgaben und ein dezenter Tschechisch-Einstieg.
- Studienübersicht, Klausurplanung, Lernprojekte und Abgaben sind Bestandteile derselben Studienübersicht. Keine separate, doppelte Studienplanungskarte.
- Lernprojekte öffnen jeweils ihre eigene Projektseite. Auf der Übersicht erscheinen nur kompakte Vorschauen und tatsächlich vorhandene Lern-/Fortschrittsdaten.
- Tschechisch bleibt ein eigener Sprachkurs mit eigener Unterseite, wird auf der Lernübersicht aber bewusst nachgeordnet und kleiner dargestellt.
- Prüfungsvorbereitung und nachhaltiger Wissensaufbau haben Vorrang: aktive Wiederholung, vorhandene Lernkarten, Wissenslücken und nächste Klausuren sollen die nächsten Lernschritte bestimmen.
- Keine erfundenen Lernkennzahlen oder Fortschrittswerte. Aggregierte Fortschritte nur anzeigen, wenn sie fachlich aus vorhandenen Daten ableitbar sind.
- Lernlogik, Projekte, Spaced Repetition, Importe, Abgaben, Lernstände und Navigation bleiben erhalten.

### Bibliothek
- Visuelle, durchsuchbare Sammlung gespeicherter Inhalte.
- Pinterest-artige variable Anordnung, aber mit neutralen Oberflächen und inhaltlich aussagekräftigen Medien.
- Automatische Sortierung nach Themen und Inhaltstypen sowie eigene Sammlungen.

### Profil
- Ruhige, klare Übersicht über persönlichen Lernfortschritt, Interessen und Einstellungen.
- Keine öffentlichen Profile, Follower oder sozialen Vergleichsmetriken.
- Die Profilansicht ist eine kompakte, einspaltige Oberfläche mit einer maximalen Inhaltsbreite von 900 px. Ihre inneren Bereiche verwenden natürliche Inhaltshöhen und dürfen nicht die globalen Vollbild-Regeln für Feed-Abschnitte übernehmen.
- Auf Smartphones passen Kennzahlen, Wochenübersicht, Einstellungen und Backup-Aktionen vollständig in die verfügbare Breite. Grid-Spalten verwenden `minmax(0,1fr)`, verschachtelte Elemente `min-width:0`; lange Beschriftungen umbrechen statt den Viewport zu verbreitern.
- Auf schmalen Displays werden Aktivitätswerte und Einstellungsfelder untereinander angeordnet. Die Profilansicht erzeugt keinen horizontalen Scrollbereich.

## 8. Responsive Design und Barrierefreiheit

- Mobile-first; Smartphone ist das primäre Zielgerät.
- Desktop nutzt den zusätzlichen Platz sinnvoll, ohne die mobile Darstellung einfach zu vergrößern.
- Hauptnavigation bleibt dauerhaft sichtbar und platzsparend.
- Ausreichende Kontraste, sichtbare Tastaturfokusse und Touch-Ziele.
- Reduced-Motion-Einstellungen werden respektiert.
- Light und Dark Mode verwenden dieselbe Designsprache.

## 9. Technische Leitplanken

- Änderungen sind primär visuell und dürfen keine Datenmodelle, Lernlogik, Import-/Exportfunktionen, Offline-Fähigkeiten oder Navigationsziele entfernen.
- Keine künstlichen Inhalte oder Platzhalter, um Flächen zu füllen.
- Neue Styles müssen zentral und bereichsübergreifend konsistent sein.
- Service-Worker-Cache und Offline-Verfügbarkeit werden bei neuen Assets berücksichtigt. Eingebundene Kursgrafiken müssen lokal im Repository liegen, im Service Worker vorgeladen werden und auch ohne Netzwerk innerhalb der Lerneinheit sichtbar bleiben.


## 10. Start-Feed — „Heute entdeckt“ (verbindlich, 30.12.2026)

### Aufbau
- Start öffnet direkt einen einzigen vertikalen Feed; die bisherige Übersicht „Dein Überblick“ entfällt.
- Im Feed steht oben ausschließlich „Heute entdeckt“. Keine Filter, Umschalter, Einleitung oder Story-Leiste.
- Karten stehen grundsätzlich in einer Spalte. Zwei kurze Karten dürfen sich eine Zeile teilen, wenn das inhaltlich sinnvoll ist.
- Karten haben natürliche Inhaltshöhe. Keine festen oder Mindesthöhen und keine bildschirmfüllenden Panels.
- Die bestehende Hauptnavigation bleibt erhalten.
- Auf Desktop ist der Feed zentriert und maximal 640 px breit.

### Maße und Typografie
- Seitenabstand: 20 px oben, 16 px seitlich.
- Kartenabstand: 12 px; innerhalb einer geteilten Zeile 10 px.
- Kartenradius 22 px, Innenabstand 18 px, Elementabstand 8 px.
- Feed-Überschrift: Young Serif 26 px; Kartentitel 21 px, bei Medien 19 px; große Zahl 36 px.
- Fließtext: Instrument Sans 15 px bei 1,4 Zeilenhöhe.

### Farb-Tokens
| Token/Rolle | Wert | Verwendung |
| --- | --- | --- |
| Start-Hintergrund | `#eef2ee` | Seitenfläche |
| Start-Tinte | `#172b3a` | Text und dunkle Abfragekarte |
| Start-Weiß | `#ffffff` | Bild- und Medienkarten |
| Start-Lavendel | `#b8a7f5` | Grafiken |
| Start-Braun | `#b99a82` | Aufdeckkarten |
| Start-Himmel | `#8dc9ed` | Fakten mit Zahl bzw. Faktkarten |
| Start-Koralle | `#ff735f` | Tschechisch-Wortquiz |
| Start-Butter | `#f4d77c` | Audio |

- Die Farbe wird ausschließlich anhand des tatsächlichen Kartentyps gewählt, nie zufällig oder anhand der Kartenposition.
- Farbige Karten verwenden immer Start-Tinte; die dunkle Abfragekarte verwendet Weiß.
- Keine Schatten, Verläufe oder sichtbaren Rahmen.
- Dark Mode: Hintergrund `#0f1c27`, Medienkarten `#1b2d3b` mit hellem Text; die typgebundenen Farbkarten behalten ihre Farben und die dunkle Karte bleibt dunkel.

### Inhalt und Interaktion
- Grafik: vorhandene Wissenskarten mit Zahl, Balken oder Vergleich aus den bestehenden Visualisierungen.
- Bild/Medien: Bücher und Artikel nur mit tatsächlich gespeicherten Covern/Bildern; Antippen öffnet Zusammenfassung und Quelle.
- Fakt: vorhandene Wissenskarten; Antippen öffnet den vollständigen Text.
- Aufdecken: fällige Studien-Lernkarte auf warmer, einfarbiger Braunfläche (`#b99a82`) mit dunkler Espresso-Schrift; Antwort wird in der Karte aufgedeckt, danach nur „Nochmal“ oder „Gewusst“.
- Sprachquiz: vorhandener Tschechisch-Wortschatz, Antwort direkt in der Karte.
- Wissensquiz: vorhandene `quiz()`-Fragen zu gelesenen Wissenskarten auf dunkler Fläche.
- Audio: nur vorhandenes Vorlesen oder echte Audiodateien; Start/Stopp in der großen Ansicht.
- Video: nur bei tatsächlich vorhandener Videodatei; Player in der großen Ansicht.
- Fehlt Bild, Video oder Grafik, wird der Inhalt als Faktkarte dargestellt. Es gibt keine Platzhalter.
- Texte, Zahlen und Zeichnungen aus Designvorlagen werden nicht als Inhalte übernommen. Es werden ausschließlich vorhandene App-Inhalte verwendet.
- Nach zwei bis drei Inhaltskarten folgt eine Abfrage, sofern eine passende vorhandene Frage verfügbar ist. Keine zwei Abfragen und keine zwei gleichen Kartentypen direkt hintereinander, soweit genug unterschiedliche Inhalte vorhanden sind.
- Die erste fällige Wiederholung erscheint direkt am Feed-Anfang. Weitere fällige Wiederholungen werden einzeln nach jeweils etwa zwei Inhaltskarten eingestreut, statt als geschlossener Block aufzutreten. Mit „Nochmal“ bewertete Karten können nach Fälligkeit erneut erscheinen.
- Die gesamte Karte ist antippbar; im Feed gibt es keine Aktionsbuttons außer Antworten und Aufdecken/Bewerten. Speichern, Teilen, Gefällt mir und Vorlesen bleiben in der großen Ansicht.
- Die große Ansicht bietet „Zurück“, erhält die Feed-Scrollposition und unterstützt die Browser-Zurück-Geste.
- Tschechische Wörter bleiben separat antippbar und öffnen ausschließlich ihre Worterklärung.
- Interaktive Flächen sind mindestens 44 px hoch und per Tastatur erreichbar.

### Technische Erhaltung und Abnahme
- Der Start verwendet `renderUnifiedHomeFeed()` aus `index.html`; `startOverview()` wird nicht mehr als Start-Umleitung verwendet.
- Lernlogik, Lernstände, Lesestatus, Speicherstruktur, Offline-Fähigkeit und bestehende Nutzerdaten bleiben unverändert.
- Kein neues Backend, keine Datenbank und keine API.
- `npm test` ist nach dem Umbau auszuführen. Visuelle Prüfung erfolgt auf Handy und Laptop in Hell- und Dunkelmodus; nicht durchgeführte Prüfungen werden ausdrücklich benannt.

## 11. Bibliothek — visuelle Wissenssammlung

- Die Bibliothek ist ein persönliches, visuelles Archiv und kein Datei-Manager oder Kennzahlen-Dashboard.
- Mobile-first Masonry-/Pinterest-Anordnung mit zwei Spalten auf Smartphones; auf breiteren Ansichten wächst die Spaltenzahl kontrolliert. Karten behalten ihre natürliche Inhaltshöhe.
- Die Bibliothek verwendet dieselbe globale Mindlessly-Oberfläche wie Start und Lernen: Canvas `#eef2ee`, Tinte `#172b3a`, weiße Karten und semantische Akzentfarben; Young Serif für redaktionelle Titel, Instrument Sans für UI und Lesetext.
- Kartenradius 22 px, 18 px Innenabstand, 12 px Abstand; keine Schatten und keine sichtbaren Rahmen. Bilder und Cover dürfen die Kartenfläche prägen, wenn sie zum gespeicherten Inhalt gehören.
- Kopfbereich: Titel „Bibliothek“, kurze erklärende Zeile und eine unmittelbar erreichbare Suche. Keine große Statistik- oder Hero-Kachel.
- Filter bleiben kompakt: Alle Inhalte, zuletzt gemerkt, eigene Sammlungen und Inhaltstypen. Sammlungen werden als leichte Chips bzw. kurze Karten angeboten.
- Eigene Sammlungen sind benannte Zuordnungen zu bestehenden gespeicherten Einträgen. Ein Eintrag kann mehreren Sammlungen zugeordnet werden, wird aber nur einmal gespeichert.
- Feed-Beiträge, Bücher, Artikel und Wissensimpulse bleiben in einer gemeinsamen Bibliothek. Der Inhaltstyp wird dezent markiert; Medienvorschauen werden nur gezeigt, wenn echte Cover-/Bilddaten vorhanden sind.
- Neue und bestehende Inhalte müssen durch Suche und Sammlungsfilter auffindbar sein. Leere Zustände erklären das Speichern, ohne Beispieldaten zu erzeugen.
- Bestehende Merken-, Bearbeiten-, Löschen-, Notiz-, Tag- und Quellenfunktionen bleiben erhalten. Sammlungen ergänzen diese Funktionen, ersetzen keine vorhandenen Tags.
- Historische Einträge ohne verlässlichen Speicherzeitpunkt erhalten kein erfundenes Datum; neue Speicheraktionen können einen Zeitstempel erfassen.

## 12. Intelligenter gemischter Feed — Inhaltskategorien und Auswahl

### Sieben gleichberechtigte Inhaltskategorien
1. **Wissen & Bildung:** Wissensbeiträge, Fakten, Studien, Erklärmodelle, Vergleiche, Infografiken und Wissensfragen.
2. **Bücher & Literatur:** Buchempfehlungen, Buchgedanken, Zitate, Zusammenfassungen und Leselisten.
3. **Audio & Podcasts:** Podcast-Episoden, Interviews, Audio-Erklärungen, Hörbeiträge und echte Audioausschnitte.
4. **Video & visuelle Medien:** Videos, Dokumentationen, Video-Erklärungen, Fotostories, Bilder und Infografiken.
5. **Lernen & Wiederholung:** Studien-Lernkarten, Tschechisch-Wortschatz, Grammatik, Quiz, Lückentexte, Zuordnung und Wiederholungsfragen.
6. **Denken, Alltag & Inspiration:** Denkfragen, Perspektivwechsel, Dilemmata, Mythenchecks, Praxiswissen, Reflexion und Kreativimpulse.
7. **Eigene Inhalte & Bibliothek:** gespeicherte Artikel, Bücher, Podcasts und Videos sowie eigene Notizen, Lernprojekte und persönliche Rückblicke.

Alle Kategorien und Formate sind gleichberechtigte Feed-Beiträge. Bücher, Podcasts und Videos sind keine separaten Feed-Bereiche. Ein gespeichertes Medium öffnet seine vorhandenen Metadaten, Zusammenfassung, Quelle und — sofern eine echte Datei vorhanden ist — den passenden Player. Es werden keine Player, Cover oder Vorschaubilder simuliert.

### Metadaten vorhandener Inhalte
- Bestehende Wissensbeiträge werden anhand ihres Themas, Typs und vorhandener Medienmerkmale eingeordnet.
- Bibliothekseinträge werden anhand ihres vorhandenen Inhaltstyps eingeordnet.
- Studienkarten und tschechische Wiederholungen gehören zu „Lernen & Wiederholung“.
- Die Zuordnung wird beim Anzeigen abgeleitet; bestehende Nutzerdatensätze werden nicht umgeschrieben und nicht dupliziert.
- Ein Beitrag besitzt genau eine primäre Kategorie und einen konkreten Inhaltstyp. Format, Thema, Quelle, geschätzte Dauer und Interaktionsart können ergänzend angegeben werden.

### Adaptive Feed-Auswahl
Die Auswahl erfolgt aus verfügbaren Beiträgen statt über eine starre Reihenfolge oder einen festen Wiederholungsabstand. Berücksichtigt werden:
- Fälligkeit und Überfälligkeit einer Lernkarte sowie ihre bestehende Spaced-Repetition-Bewertung.
- Kategorie- und Formatvielfalt: gleiche Kategorie oder gleicher Typ werden bei vorhandenen Alternativen zurückgestellt.
- Wechsel zwischen passiven Formaten (Lesen, Audio, Video) und aktiven Formaten (Abruf, Quiz, Reflexion).
- Bereits gezeigte Inhalte, damit Beiträge innerhalb einer Feed-Sitzung nicht doppelt erscheinen.
- Tatsächlich vorhandene Medien und Quellen; fehlende Assets werden nicht durch Platzhalter ersetzt.

Fällige Wiederholungen erhalten hohe Priorität, werden aber — außer der ersten dringenden Wiederholung — nicht pauschal als Block am Feed-Anfang ausgegeben. Mehrere fällige Karten werden mit anderen Kategorien abgewechselt. Wenn keine passenden Alternativen verfügbar sind, darf die Vielfalt-Regel zurücktreten, damit wichtige Wiederholungen nicht verloren gehen.

### Testinhalte
- Für jede der sieben Kategorien existieren mindestens fünf redaktionell formulierte Testbeiträge mit unterschiedlichen Formaten.
- Testbeiträge sind im Feed als **Testinhalt** gekennzeichnet und dienen ausschließlich zur Prüfung von Layout, Interaktion und Sortierung.
- Testbeiträge werden nicht in Lernstände, Bibliothek, Lesestatus oder persönliche Datenspeicher geschrieben.
- Testbeiträge mit Buch-, Podcast- oder Videoformat sind redaktionelle Vorschauen. Ein Player oder Cover erscheint nur, wenn echte Medienressourcen hinterlegt sind.


## 13. Tschechisch — vollständiges Sprachlernzentrum

- Tschechisch ist ein eigenständiges Sprachlernzentrum innerhalb des Lernbereichs und bleibt klar vom Studium getrennt.
- Die Startansicht bündelt den persönlichen Sprachstand, den nächsten konkreten Lernschritt, fällige Wiederholungen, Wortschatz, Grammatik, freies Training, den strukturierten A1–C1-Lernpfad und Kompetenzfortschritt.
- Der nächste Schritt wird aus dem bestehenden Einstufungsergebnis und den tatsächlich abgeschlossenen Lektionen abgeleitet. Ohne Einstufung wird der Einstufungstest als Einstieg angeboten.
- Wiederholungen verwenden ausschließlich die vorhandene Spaced-Repetition-Logik. Es werden keine Lernserien, Tagesziele, XP oder Statistiken ohne gespeicherte Datengrundlage erfunden.
- Unterseiten für Lernpfad, Wortschatz, Grammatik, freies Training, Wiederholung und Fortschritt verwenden dieselben neutralen Oberflächen, Manrope/DM Sans, zurückhaltende violette Akzente und mobile-first Abstände.
- Alle vorhandenen Inhalte, Einstufungsergebnisse, Wörter, Antworten, Lektionen, Wiederholungszeitpunkte, Lernstände, Offline-Daten und Navigationsziele bleiben erhalten.


## 14. Einzelne Lernprojektansicht — kompakt und lernorientiert

Die fachlichen und didaktischen Anforderungen an Lernprojekte sind verbindlich in [docs/LEARNING_PROJECT_SPEC.md](docs/LEARNING_PROJECT_SPEC.md) festgelegt. Dieser Abschnitt regelt ausschließlich die visuelle und strukturelle Darstellung.

- Die Projektseite zeigt zuerst nur Orientierung und den nächsten sinnvollen Lernschritt: Projekttitel, optionalen Klausurtermin, einen fachlich ableitbaren Lernfortschritt und die Zahl fälliger Wiederholungen.
- Direkt darunter steht eine einzelne primäre Aktion zum Weiterlernen. Die drei zentralen Lernwege Quiz, Schwächen und Prüfungssimulation erscheinen als kompakte Aktionsleiste.
- Weitere Lernmethoden bleiben verfügbar, werden aber eingeklappt dargestellt.
- Die Themenübersicht ist der zentrale Inhalt der Projektseite. Jedes Thema ist eine kompakte, aufklappbare Zeile; beim Öffnen erscheinen nur die zugehörigen Lerneinheiten und der vorhandene Lernstand.
- Lerneinheiten werden über die Themenzuordnung des Lernsets gruppiert. Abschnittsüberschriften innerhalb einer Lektion werden nicht fälschlich als eigenständige Themen dargestellt.
- Detaillierte Klausuranalyse, Stoffabdeckung, Zusammenfassungen, Prüfungssimulationen, Material-Upload, Lernkartenverwaltung und Entwürfe bleiben erhalten, liegen aber in klar benannten, zunächst geschlossenen Bereichen.
- Keine XP-, Level-, Tagesziel- oder Streak-Darstellung. Keine doppelten Themen-/Lektionslisten und keine mehrfachen Fortschrittsanzeigen.
- Mobile-first, eine Spalte, natürliche Inhaltshöhe, neutrale Oberflächen und gezielte violette Akzente. Dark Mode, Tastaturbedienung und Reduced Motion bleiben unterstützt.


## 15. Adaptive Successive Relearning

- Wiederholungen starten mit fälligen Karten und wiederkehrenden Fehlern. Neue Karten folgen der hinterlegten Themenreihenfolge; explizite Voraussetzungen werden respektiert, nicht erfunden.
- Neue Themen werden zunächst mit aktivem Abruf aufgebaut. Erst nach einem ersten erfolgreichen Abruf der Karten eines Themas werden neue Themen freigegeben; danach werden Themen gemischt.
- Eine falsche Antwort kommt nach vier anderen Karten erneut. Wird sie erneut falsch beantwortet, wird sie für den nächsten Tag terminiert.
- Richtige, aber schwierige Antworten werden nach einem Tag wiederholt; gute Abrufe nach drei Tagen; sehr sichere Abrufe nach 7, 14, 30 und anschließend 45 Tagen.
- Eine Themenstufe „Gesichert“ setzt erfolgreiche aktive Abrufe an mindestens zwei unterschiedlichen Tagen und mindestens einen erfolgreichen gemischten Abruf voraus.
- Der Start-Feed und die Lernprojekt-Sitzung verwenden dieselbe Reihenfolge. Bestehende Karten-IDs, Lernverläufe und `Y.st`-Datensätze bleiben erhalten; die Methodik ergänzt nur Metadaten.
