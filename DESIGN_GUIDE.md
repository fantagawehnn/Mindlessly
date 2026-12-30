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
- Die Lernübersicht ist ein kompakter, vertikaler Feed mit natürlicher Inhaltshöhe und maximal 640 px Breite.
- Oben steht „Lernen“ mit einer knappen Orientierung; darunter folgen Lernstatus, nächste Klausuren und Abgaben, fällige Wiederholungen, Lernprojekte und der Sprachkurs.
- Studium ist in Lernen integriert. Lernprojekte, Klausurtermine, Vorbereitungsschritte und Abgaben werden in der Lernübersicht sichtbar und lassen sich dort schnell anlegen.
- Tschechisch bleibt ein gleichwertiger, klar sichtbarer Lernbereich mit eigener Sprachkurs-Unterseite.
- Planung und Wiederholungen werden aus den bestehenden Datensätzen angezeigt; keine doppelten Datenquellen oder künstlichen Kennzahlen.
- Neutrale Oberflächen dominieren. Violet, Crimson und Blue kennzeichnen gezielt Status und Interaktionen; keine zufällig wechselnden Vollflächen.
- Bestehende Lernlogik, Projekte, Spaced Repetition, Importe und Lernstände bleiben unverändert.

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
