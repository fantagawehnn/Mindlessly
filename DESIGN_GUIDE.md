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

- Manrope für Headlines, Navigation und UI.
- DM Sans für Fließtexte und längere Inhalte.
- System-Fallbacks müssen auch offline gut lesbar bleiben.
- Keine dominante Serifenschrift als App-weite Überschriftenschrift.
- Überschriften sind klar, prägnant und bei Wissensinhalten gerne groß.
- Lesetexte bleiben kompakt, gut gegliedert und auf Smartphones angenehm lesbar.
- Wenige Schriftfamilien, klare Hierarchie, keine dekorative Typografie ohne Informationswert.

## 4. Visuelle Wissensvermittlung

- Komplexe Inhalte werden nach Möglichkeit durch Infografiken, Diagramme, Vergleiche, Abläufe, Karten und aussagekräftige Illustrationen erklärt.
- Ein Beitrag vermittelt pro Abschnitt einen klaren Gedanken.
- Längere Themen können in aufeinander aufbauende Abschnitte zerlegt werden.
- Kurze Quiz- und Verständnisfragen können direkt in den Lernfluss eingebettet sein.
- Visualisierungen müssen einen konkreten inhaltlichen Mehrwert haben; keine leeren Bildflächen oder beliebigen Platzhalter.
- Fotos und Videos bleiben wichtig, besonders bei Geschichten, Kultur, Sport und realen Ereignissen.
- Nicht jeder Beitrag benötigt eine Illustration.

## 5. Feed, Karten und Informationsdichte

- Inhalte folgen einem Social-Feed-Rhythmus mit abwechslungsreichen Größen, Medienanteilen und Layouts.
- Beiträge dürfen kompakt, bildstark, interaktiv oder erklärend sein.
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
- Die Lernübersicht nutzt denselben redaktionellen Feed-Aufbau und dieselben visuellen Regeln wie der freigegebene Startfeed.
- Eine einzelne, vertikale Spalte mit maximal 640 px Breite; keine Dashboard-Kachelübersicht und keine festen oder Mindesthöhen.
- Reihenfolge: nächste Klausuren und Abgaben, fällige Wiederholungen, Lernprojekte, Studienplanung und der Einstieg in den separaten Tschechisch-Sprachkurs.
- Studium bleibt innerhalb von Lernen erreichbar. Lernprojekte, Klausurtermine, Vorbereitungsschritte und Abgaben verwenden ausschließlich bestehende Datensätze.
- Tschechisch ist ein eigenständiger Sprachkurs mit eigener Unterseite.
- Lernprojekte zeigen nur tatsächlich vorhandene Lernkarten, Vorbereitungsschritte und Fortschrittsdaten. Keine künstlichen Kennzahlen oder Beispieldaten.
- Kartenhöhe richtet sich nach dem Inhalt. Nur zwei kurze Wiederholungskarten dürfen sich eine Zeile teilen.
- Lernlogik, Projekte, Spaced Repetition, Importe, Abgaben, Lernstände und Navigation bleiben erhalten.

### Bibliothek
- Visuelle, durchsuchbare Sammlung gespeicherter Inhalte.
- Pinterest-artige variable Anordnung, aber mit neutralen Oberflächen und inhaltlich aussagekräftigen Medien.
- Automatische Sortierung nach Themen und Inhaltstypen sowie eigene Sammlungen.

### Profil
- Ruhige, klare Übersicht über persönlichen Lernfortschritt, Interessen und Einstellungen.
- Keine öffentlichen Profile, Follower oder sozialen Vergleichsmetriken.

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
- Service-Worker-Cache und Offline-Verfügbarkeit werden bei neuen Assets berücksichtigt.


## 10. Verbindliche Feed-Oberfläche für Start und Lernen

Die freigegebene Startfeed-Vorlage „B mit Medien, antippbar“ ist die visuelle Referenz. Die Regeln gelten auch für die Lernübersicht, soweit dort funktionale Planungsinhalte dargestellt werden. Diese Feed-Palette und Typografie sind auf Start und Lernen begrenzt; andere App-Bereiche behalten ihre bestehende Designsprache, bis sie gesondert überarbeitet werden.

- Hintergrund `#eef2ee`, Tinte `#172b3a), Weiß `#ffffff`, Lavendel `#b8a7f5`, Limette `#c8e879`, Himmel `#8dc9ed`, Koralle `#ff735f), Butter `#f4d77c`.
- Young Serif für Überschriften, Instrument Sans für UI und Fließtext.
- Seitenüberschrift 26 px, Kartentitel 21 px, große Zahlen 36 px, Fließtext 15 px bei 1,4 Zeilenhöhe.
- Seitenabstand 20 px oben und 16 px seitlich. Kartenabstand 12 px; innerhalb einer Karte 18 px Padding und 8 px Elementabstand.
- Kartenradius 22 px. Keine Schatten, keine sichtbaren Rahmen, keine festen oder Mindesthöhen.
- Neutrale weiße Karten dominieren. Akzentfarben sind semantisch an den Inhaltstyp gebunden und werden nicht zufällig verteilt.
- Mobile-first; auf Desktop bleibt der Feed als zentrierte Spalte mit maximal 640 px Breite.
- Dark-Mode-Vorschlag für diese Feed-Oberfläche: Hintergrund `#0f1c27), Karten `#1b2d3b`, helle Schrift; Akzentfarben bleiben unverändert.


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
