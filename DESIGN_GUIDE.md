# Mindlessly — Design Guide

**Version:** 1.1  
**Status:** Verbindliche Gestaltungsgrundlage für neue und bestehende UI-Arbeiten  
**Referenz:** `design idea/mindlessly_discovery_lernen.html`, `lib/design-evolution-v2.js` und `lib/experience-design-v3.js`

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

## 5. Start — Tagesübersicht

Start ist eine kompakte persönliche Übersicht, kein Content-Feed und kein klassisches Dashboard mit vielen gleichartigen Kennzahlen.

- Begrüßung und Datum ruhig und knapp halten.
- „Anstehend“ besteht aus kleinen Karten nebeneinander: Klausuren, Abgaben und fällige Wiederholungen. Jede Karte zeigt Zahl und nächsten relevanten Eintrag.
- Aufgaben sollen schnell scannbar sein; auf kleinen Displays drei kompakte Karten nebeneinander, ohne abgeschnittene Texte.
- „Neue Inspirationen“ zeigt wenige visuelle Vorschauen aus dem Discovery-Bestand und führt direkt zur passenden Feed-Karte.
- Kurze Weiterlernen-Einstiege führen in Studium & Organisation sowie Tschechisch.
- Keine großen Tagesziel-Kacheln, langen Timeline-Listen oder künstlichen Gamification-Blöcke auf Start.

## 6. Entdecken — immersiver Wissensfeed

Entdecken ist der zweite Haupttab und der zentrale vertikale Scroll-Feed. Er soll sich wie ein hochwertiger Reels-/Editorial-Feed anfühlen: Inhalte zuerst, App-Chrome zurückhaltend.

### Feed-Prinzip
- Der Inhalt nutzt nahezu die gesamte verfügbare Bildschirmfläche; keine schmale Kartenliste in einem Dashboard.
- Der Blick wird zuerst im oberen und anschließend im mittleren Bildschirmbereich geführt. Titel, zentrale Frage und Kernaussage stehen deshalb oben bis mittig, niemals ausschließlich am unteren Rand.
- Bilder und wissenschaftlich anmutende Visualisierungen sind wichtige Bestandteile. Wenn kein Bild verfügbar ist, wird eine hochwertige typografische oder grafische Fläche verwendet.
- Unterschiedliche Kartenformate wechseln sich ab: Wissensimpulse, Buch- und Kapitelzusammenfassungen, Magazin-/Forschungsartikel, Infografiken, Quizfragen, aktive Abfragen, Lernkarten und Sprachübungen.
- Inhalte aus Studium, Tschechisch, Allgemeinwissen und persönlichen Interessengebieten werden organisch gemischt.
- Quizze und Abfragen sind direkt im Feed bedienbar; Feedback erscheint nach der Antwort.
- Buchkarten bieten eine sichtbare Aktion zum Öffnen vorhandener Kapitel und Zusammenfassungen. Kapitelinhalte dürfen nicht nur als nicht anklickbare Metadaten erscheinen.
- Visuelles und auditives Lernen unterstützen: passende Bilder/Diagramme sowie Vorleseaktionen für Textinhalte.
- Feed-Scrollen bleibt flüssig und vertikal; Snap-Verhalten nur so einsetzen, dass es nicht das Lesen oder Interagieren behindert.
- Suche und Filter bleiben erreichbar, dürfen aber den Inhalt nicht verdrängen.

## 7. Lernen / Lernstudio

Lernen ist ein eigener Arbeitsbereich und kein zweiter Entertainment-Feed. Die bestehende Anordnung des Lernstudios bleibt die Grundlage.

- Erste Ansicht: Übersicht mit anstehenden Klausuren, Abgaben und Wiederholungen. Diese drei Dinge müssen unmittelbar erkennbar sein.
- Danach folgen getrennte Einstiege in „Studium & Organisation“ und „Tschechisch“.
- Studium & Organisation enthält Lernprojekte, Semesterplanung, Abgaben, Klausurvorbereitung und die vorhandenen Lernwerkzeuge.
- Tschechisch ist ein vollständiges Sprachlernkonzept mit progressivem Lernpfad, Lektionen, Wortschatz, Grammatik, Hör-/Sprechpraxis, Wiederholungen und Fortschritt.
- Nutzerinnen und Nutzer können eine Lernmethode auswählen und jederzeit wechseln. Methoden sollen unterschiedliche Lernzugänge abbilden (geführter Lernpfad, Dialog/Alltag, aktiver Wortschatzabruf, freies Training).
- Die Lernoberfläche soll professionell und motivierend wirken: klare Progression und hochwertige Typografie statt kindlicher Spielmechaniken oder unnötiger XP-Dashboards.
- Karteikarten, Quizze und Spaced Repetition behalten ihre bestehende Logik. Antworten erst nach aktivem Aufdecken anzeigen und anschließend über die vorhandene Selbsteinschätzung terminieren.
- Keine neue Lernlogik oder neue Datenquelle allein aus Designgründen implementieren.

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
