# Mindlessly — Design Guide

**Version:** 1.0  
**Status:** Verbindliche Gestaltungsgrundlage für neue und bestehende UI-Arbeiten  
**Referenz:** `design idea/mindlessly_design_evolution_2_0_25_feed_karten_lernstudio_studio_profil (2).html` und `lib/design-evolution-v2.js`

## 1. Gestaltungsziel

Mindlessly ist eine moderne, visuell lebendige Lern- und Wissens-App. Die Oberfläche soll sich wie ein hochwertiges, persönliches Content-Produkt anfühlen: klar, abwechslungsreich, motivierend und erwachsen — nicht wie ein klassisches Dashboard und nicht kindlich.

**Leitprinzipien**
- Inhalte stehen vor der Oberfläche. Jede Ansicht macht sofort deutlich, worum es geht und warum es relevant ist.
- Große, prägnante Typografie und klare visuelle Hierarchie statt vieler kleiner Textblöcke.
- Farbige Flächen, Bildwelten, typografische Kontraste und unterschiedliche Inhaltsformate schaffen Abwechslung.
- Transparenz und Glassmorphism gezielt für Navigation, Overlays und Aktionsleisten einsetzen, nicht als Effekt auf jedem Element.
- Mobile-first gestalten; Desktop nutzt den zusätzlichen Raum sinnvoll, ohne die mobile Informationshierarchie zu verändern.
- Bestehende Funktionen, Inhalte, Lernstände und Nutzerdaten bleiben bei Designänderungen vollständig erhalten.

## 2. Designvarianten

Die App unterstützt vier globale Varianten. Eine Ansicht darf nicht eigenständig eine weitere Farb- oder Typowelt erfinden. Die gewählte Variante gilt appweit.

| Variante | Charakter | Einsatz |
|---|---|---|
| Social (Standard) | Dunkles Navy, Coral-Akzent, moderne Sans-Serif, weiche Flächen | Ausgewogene Standardoberfläche |
| Playful | Dunkles Violett, warmer Amber-Akzent, größere Rundungen | Lebendig, freundlich, etwas mutiger |
| Editorial | Warme dunkle/helle Papierfarben, Serif-Display, reduzierte Rundungen | Magazin- und Lesestimmung |
| Minimal | Monochrom, Inter, wenig Schatten, klare Linien | Reduziert und sachlich |

Die Varianten sind alternative Skins desselben Systems. Layout, Navigation, Komponentenverhalten und Informationsarchitektur bleiben gleich.

### Farbrollen

Farben immer über semantische Tokens verwenden, nicht als verstreute Einzelwerte.

- `--bg`: Seitenhintergrund
- `--surface`: primäre Karten- und Paneloberfläche
- `--surface-2`: sekundäre Fläche, Eingabefeld oder hervorgehobene Unterfläche
- `--ink` / `--fg`: primärer Text
- `--ink-muted` / `--mute`: sekundärer Text
- `--border` / `--line`: dezente Konturen
- `--accent` / `--buoy`: primärer Aktionsakzent
- `--accent-soft`: zurückhaltende Akzentfläche
- unterstützende Flächen: Lavender, Lime und Sky für Lernstatus, Kategorien und modulare Highlights

Social-Referenzfarben: Background #0B0D13, Surface #141824, Surface 2 #1D2334, Ink #F8FAFC, Muted #9AA6BD, Accent #FF5A5F. Im Light Mode: Background #F3F5F9, Surface #FFFFFF, Surface 2 #EDF0F6, Ink #0F172A, Muted #5A657A. Die anderen Varianten orientieren sich an den Tokens der HTML-Referenz.

Farbige Statusflächen müssen weiterhin ausreichenden Textkontrast besitzen. Farbe darf nie die einzige Information für Status oder Richtigkeit sein.

## 3. Typografie und Form

- Display-Schrift: Plus Jakarta Sans; Editorial darf Fraunces als Display-Schrift einsetzen.
- Fließtext: Plus Jakarta Sans oder Inter entsprechend der Variante.
- Zahlen, Zeiten und technische Kennzahlen: JetBrains Mono oder tabellarische Ziffern.
- Headlines kurz, groß und mit enger Laufweite; Zeilenumbrüche bewusst setzen.
- Fließtext gut lesbar, nicht zu schmal und mit großzügigem Zeilenabstand.
- Kartenradien folgen der Variante: Social ca. 22 px, Playful ca. 28 px, Editorial ca. 10 px, Minimal ca. 14 px.
- Interaktionen erhalten kurze, subtile Zustandsübergänge; keine übertriebenen Animationen.

## 4. App-Shell und Navigation

- Eine gemeinsame Shell für alle Hauptbereiche.
- Mobile: feste, halbtransparente Bottom-Navigation mit Blur, fünf gleichwertigen Navigationszielen und klar erkennbarem Aktivzustand.
- Desktop: konsistente Seitenleiste statt einer künstlich vergrößerten Bottom-Navigation.
- Navigation bleibt während des Scrollens erreichbar und berücksichtigt Safe-Area-Abstände.
- Icons sind einfach, konsistent und visuell gleich gewichtet. Beschriftungen bleiben kurz.
- Suchfunktionen werden über ein klar erkennbares Lupen-Icon erreichbar; Suche soll möglichst inline oder als bewusst gestaltete Suchansicht erscheinen, nicht als unerwartetes Browser-Popup.

## 5. Start — Hauptfeed

Der Startbereich ist ein **vertikaler, inhaltszentrierter Scroll-Feed**. Er ist kein Dashboard aus vielen gleichartigen Kacheln.

### Primäre Feed-Karten
- Eine Hauptkarte nimmt auf Mobilgeräten grundsätzlich den verfügbaren Bildschirmraum ein (abzüglich Navigation und Safe Areas).
- Scrollen führt klar und ruhig zur nächsten Karte; für den immersiven Feed ist vertikales Scroll-Snapping vorgesehen.
- Bild oder grafische Fläche bildet den Hintergrund. Ein dunkler, ausreichend starker Verlauf stellt Lesbarkeit sicher.
- Titel steht im oberen bis mittleren Bereich der Karte — niemals ausschließlich am unteren Rand.
- Ein kurzer Lead und der wichtigste Inhalt folgen in einer klaren Textzone.
- Die rechte Aktionsleiste bündelt passende Aktionen wie Speichern, Reaktion oder Teilen. Sie darf den Text nicht überdecken.
- Kategorie/Format wird über ein kleines Tag kenntlich gemacht.
- Die Karte muss auch ohne Bild durch Farbfläche, Typografie und grafische Gestaltung hochwertig wirken.

### Unterschiedliche Feed-Formate
Knowledge-Impulse, Storytelling, Buch-/Artikelinhalte, Quiz, Lernkarten, Tschechisch, Mini-Lektionen, Challenges, Reflexionen, Vergleiche und Fortschrittsinhalte dürfen eigene visuelle Akzente haben. Sie teilen jedoch dieselben Grundregeln für Typografie, Abstände, Kontrast, Navigation und Aktionen.

- Quiz: Antwortoptionen als große, gut antippbare Flächen; Feedback erst nach Auswahl, korrekt/falsch nicht nur farblich kennzeichnen.
- Lernkarte: Vorder- und Rückseite klar unterscheiden; Antwort nicht vor dem aktiven Aufdecken zeigen.
- Tschechisch: Wörter im Kontext dezent hervorheben; Worterklärung nur nach aktivem Antippen öffnen.
- Fortschritt: Zahlen und Verläufe visuell darstellen, aber keine Kennzahl ohne nachvollziehbare Datenbasis anzeigen.
- Zitat/Reflexion: typografisch inszenieren, nicht wie eine gewöhnliche Textkarte behandeln.

### Feed-Inhalte und Priorität
Der Start-Feed soll Inhalte verschiedener Formate organisch mischen. Wiederholungen und fällige Lerninhalte können eingestreut werden, müssen aber als solche erkennbar sein. Keine künstlich erzeugten Inhalte oder Kennzahlen.

## 6. Entdecken

- Content-first-Aufbau mit einem vertikalen Feed aus Impulsen, Artikeln und Büchern.
- Inhaltstitel und Kernaussage sind früh sichtbar; Metadaten bleiben sekundär.
- Die Discovery-Referenz nutzt vollflächige Snap-Slides, Medienhintergrund, Scrim, Format-Tag und rechte Aktionsleiste.
- Themen und Kategorien folgen als eigener Abschnitt nach dem Content-Feed und dürfen den Feed nicht verdrängen.
- Suche über Lupen-Icon oben rechts; Suchfeld und Ergebnisse gehören zur Oberfläche und dürfen den Lesefluss nicht unnötig unterbrechen.
- Buchkarten können Zusammenfassung, Kerngedanken und vorhandene Kapitel anbieten. Kapitel nur anzeigen, wenn echte Kapitelinhalte vorhanden sind.

## 7. Lernen / Lernstudio

Die bestehende Informationsarchitektur und Lernlogik bleiben erhalten. Die Gestaltung übernimmt das globale Farbsystem.

- Lernfortschritt und fällige Aufgaben sind schnell erfassbar.
- „Anstehend“-Elemente kompakt und auf Mobilgeräten möglichst nebeneinander bzw. horizontal scrollbar darstellen, wenn Platz knapp ist.
- Studien- und Sprachlernen visuell unterscheidbar, aber klar als Teil desselben Lernbereichs.
- Lernprojekte als kompakte, eindeutig beschriftete Projektkarten.
- Karteikarten mit echter 3D-Flip-Interaktion; Vorder- und Rückseite müssen auch ohne Animation unterscheidbar bleiben.
- Spaced-Repetition-Antworten erst nach aktivem Aufdecken und anschließender Selbsteinschätzung.
- Tschechisch-Lernpfad mit klarer Progressionslinie und eindeutigen Zuständen (offen, aktuell, abgeschlossen).
- Keine neue Lernlogik allein aus Designgründen implementieren.

## 8. Bibliothek

- Pinterest-inspirierte Masonry-Anordnung mit zwei Spalten auf kleinen Displays und mehr Spalten auf größeren Displays.
- Karten dürfen unterschiedliche Höhen haben, sollen aber visuell zusammengehören.
- Mediencover, wenn vorhanden; bei text-only Einträgen eine bewusst gestaltete farbige Coverfläche mit sofort erkennbarer Inhaltsart.
- Titel und Inhaltstyp müssen ohne Öffnen erkennbar sein.
- Metadaten als kompakte sekundäre Zeile; Notizen und Details über klar erkennbare, zugängliche Aufklappbereiche.
- Keine leeren Bildplatzhalter und keine erfundenen Cover.

## 9. Profil

- Profilkopf mit klarer Identität und Lernlevel.
- Kennzahlen wie XP, Lernserie, Tagesziel und gespeicherte Inhalte in kompakten Metrik-Karten.
- Koru kann als optionaler persönlicher Begleiter erscheinen; er darf den eigentlichen Lernfortschritt nicht überlagern.
- Designvarianten direkt im Profil auswählbar.
- Aktivitäten, Meilensteine und Einstellungen bleiben unterhalb des neuen Profilkopfs erhalten.

## 10. Komponentenregeln

- Karten: konsistente Kontur, Radius, Oberfläche und Schatten gemäß aktiver Variante.
- Buttons: eindeutige Primäraktion; sekundäre Aktionen als Ghost-/Surface-Variante.
- Chips: kompakt, pillenförmig, mit klarer aktiver Auswahl.
- Glassmorphism: nur dort, wo Elemente über Medien oder Scroll-Inhalten schweben (Navigation, Suchsteuerung, Aktionsrail).
- Overlays/Popover: nur bei echtem Bedarf; keine Popups für gewöhnliche Navigation oder Informationsdarstellung.
- Touch-Ziele: mindestens ca. 44 × 44 px.
- Leere Zustände: freundlich, konkret und mit einer passenden nächsten Aktion; keine generischen Fehlermeldungen.

## 11. Responsive Verhalten und Barrierearmut

- Mobile-first, inklusive Safe Areas und dynamischer Viewport-Höhe.
- Auf kleinen Displays keine horizontal abgeschnittenen Titel, Buttons oder Metriken.
- Desktop-Inhalte sinnvoll begrenzen (maximale Lesebreite) statt Text über die gesamte Bildschirmbreite zu strecken.
- Textkontrast, Tastaturfokus und semantische Buttons/Controls erhalten.
- Bewegung respektiert `prefers-reduced-motion`.
- Scrollbereiche dürfen sich nicht gegenseitig blockieren; verschachteltes Scrollen nur bewusst einsetzen.

## 12. Technische Leitplanken

- Design ist eine Präsentationsschicht. Keine bestehende Datenstruktur, IndexedDB-Speicherung, Lernplanung, Spaced Repetition, Navigation oder Aktion entfernen bzw. verändern, um eine Optik zu erreichen.
- Bestehende Klassen und Komponenten möglichst erweitern statt parallele Duplikate einzuführen.
- Neue Styles nutzen semantische Tokens und klare, bereichsbezogene Selektoren.
- Keine globalen Regeln, die Eingaben, Buttons oder Scrollverhalten anderer Bereiche unbeabsichtigt verändern.
- Keine neuen externen Abhängigkeiten ohne begründeten Bedarf.
- Nach Änderungen mindestens `npm test`; zusätzlich Start, Feed-Scroll, Navigation, Lernen, Bibliothek, Profil, Light/Dark und alle vier Varianten in Mobile und Desktop visuell prüfen.
- Vorhandene Inhalte und Daten dürfen bei Design-Tests nicht zurückgesetzt werden.

## 13. Fertig-Kriterien für Designänderungen

Eine Änderung ist erst abgeschlossen, wenn:
1. sie zur aktiven globalen Variante passt;
2. Start-Feed und alle betroffenen Hauptbereiche konsistent bleiben;
3. Mobile und Desktop funktionieren;
4. Kontrast, Lesbarkeit und Touch-Bedienung stimmen;
5. alle vorherigen Funktionen und Daten weiterhin verfügbar sind;
6. automatisierte Checks erfolgreich sind und die betroffenen Ansichten visuell geprüft wurden.

**Verbindlich:** Bei jeder künftigen UI-Arbeit zuerst diesen Guide und die HTML-Referenz lesen. Bei Konflikten gilt der Guide für systemweite Regeln; die HTML-Datei dient als visuelle Referenz für konkrete Komponenten und Layoutideen.
