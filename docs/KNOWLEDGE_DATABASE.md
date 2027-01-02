# Mindlessly – Wissensdatenbank v1

## Zweck

Die Wissensdatenbank ist der gemeinsame, offline verfügbare Index für redaktionelle Wissenskarten. Sie trennt künftig drei Ebenen: Die Reihenfolge im Start-Feed ist eine Präsentationsreihenfolge und darf keine Lernreihenfolge oder inhaltliche Abhängigkeit voraussetzen.

1. **Primäre Inhaltskategorie** – eine der sieben ursprünglichen Kategorien.
2. **Themengebiet** – eine der 21 fachlichen Themenwelten.
3. **Kartenformat** – etwa Studie, Lehrbuch, Grundlagenkarte oder Quiz.

Die Einordnung folgt dem Inhalt. Medien- und Feed-Familien sind keine primären Inhaltskategorien.

## Datensatz

Jeder vorhandene Feed-Datensatz behält seine bisherigen Felder und erhält zusätzlich. Ein optionales zwölftes, pipe-getrenntes Feld speichert die direkte Quellen-URL und wird als `sourceUrl` in den strukturierten Datensatz übernommen:

| Feld | Bedeutung |
|---|---|
| recordId | stabile technische ID, unabhängig vom Titel |
| schemaVersion | Version des Datensatzschemas |
| primaryCategoryId | eine der sieben Hauptkategorien |
| topicAreaId | ein primäres Themengebiet |
| topicTags | ergänzende Such- und Themenbegriffe |
| difficulty | bisheriges Niveau, normalisiert auf 1–3 |
| source | Quellenlabel, optionale URL und Status |
| searchableText | normalisierter Suchtext |

Die bisherigen Feldnamen bleiben erhalten, damit Feed, Quiz und Lernfunktionen nicht umgebaut werden müssen.

## Quellenstatus

- `verified-link`: HTTPS-Link, der redaktionell ausdrücklich als geprüft markiert wurde.
- `unverified-link`: HTTPS-Link vorhanden, aber noch nicht redaktionell bestätigt.
- `citation-only`: bibliografische Quellenangabe vorhanden, aber kein Direktlink.
- `missing`: keine Quellenangabe vorhanden.

Ein bibliografischer Eintrag gilt nicht automatisch als verifizierte Quelle. Die Datenbank erfindet keine Links und kennzeichnet fehlende Direktnachweise sichtbar in ihren Metadaten.

## Schnittstelle

`window.MindlesslyKnowledgeBase` stellt bereit:

- `getAll(filters)` – gefilterte Datensätze
- `search(query, filters)` – Volltextsuche mit einfacher Relevanzsortierung
- `getById(recordId)` und `getByLegacyId(id)`
- `stats()` – Verteilung nach Kategorie, Themengebiet, Quelle und Niveau
- `validate()` – Datenqualitätsprüfung

Mögliche Filter: `primaryCategoryId`, `topicAreaId`, `difficulty`, `format`, `sourceStatus`, `tag`.

## Taxonomie

Die sieben primären Kategorien bleiben unverändert: Wissensfakten, Bücher, Magazine und Artikel, Sportwissen, Tschechisch, Quizfragen und Lernimpulse.

Die 21 Themengebiete entsprechen der redaktionellen Taxonomie in `docs/FEED_CARD_TYPES.md`. Automatische Zuordnungen sind Startwerte und können durch explizite Metadaten im Datensatz überschrieben werden.

## Redaktionsregeln für neue Einträge

1. Jede Karte braucht einen klaren Titel, eine verständliche Erklärung und einen konkreten Lernwert.
2. Eine Karte erhält genau eine primäre Kategorie und ein primäres Themengebiet.
3. Weitere sinnvolle Schlagwörter ergänzen die Suche, ersetzen aber nicht die Hauptzuordnung.
4. Studienangaben müssen Autor, Jahr und Publikation möglichst vollständig nennen.
5. Direktlinks werden nur ergänzt, wenn sie auf die tatsächlich genannte Quelle zeigen.
6. Unsicherheiten, Grenzen und Übertragbarkeit werden im Inhalt genannt; Quellenstatus und Evidenzart dürfen nicht verwechselt werden.
7. Neue Inhalte verändern keine bestehenden Nutzerstände oder Spaced-Repetition-Daten.


## Qualitätsstandard: unabhängig lesbare Karten

Der Start-Feed darf Karten in beliebiger Reihenfolge mischen. Deshalb darf kein Eintrag Vorwissen aus einer vorherigen Karte voraussetzen.

- Titel und Erklärung nennen das konkrete Thema und funktionieren ohne vorherige Feed-Karte.
- Abkürzungen und Fachbegriffe werden bei der ersten Verwendung ausgeschrieben oder kurz erklärt.
- Pronomen wie „dabei“, „danach“, „dieser Effekt“ oder „das Modell“ dürfen nicht auf eine andere Karte verweisen. Der Bezug wird innerhalb derselben Karte ausdrücklich benannt.
- Praxisbeispiele enthalten genug Kontext, um ohne vorherige Karte verständlich zu sein.
- Einschränkungen und Übertragungsgrenzen stehen auf derselben Karte wie die Aussage.

## Qualitätsstandard: eigenständige Verständnisfragen

Jede Frage wird unabhängig von Feed-Reihenfolge und vorher gelesenen Karten beantwortbar formuliert.

- Die Frage nennt den Gegenstand ausdrücklich, statt nur „Was bleibt?“, „Wie heißt der Effekt?“ oder „Was passiert danach?“ zu fragen.
- Die Frage enthält alle nötigen Bedingungen, Bezugsgrößen und Einheiten.
- Antwortoptionen sind grammatikalisch parallel, eindeutig unterscheidbar und beziehen sich auf genau die Frage.
- Es gibt eine klar begründbare richtige Antwort; Distraktoren sind plausibel, aber nicht mehrdeutig.
- Keine Frage setzt voraus, dass die Person die Erklärung einer anderen Karte gesehen hat.
- Bei Modellen oder Studien wird deren Name oder Untersuchungsgegenstand in der Frage genannt.

Die automatisierte Prüfung kontrolliert Mindestlänge und Fragezeichen, bekannte kontextabhängige Frageanfänge, mindestens drei Antwortoptionen, doppelte Optionen, vorhandene Kontextnotizen und ausreichend eigenständige Praxisnotizen. Diese Prüfungen erkennen formale Mängel; die inhaltliche Eindeutigkeit, fachliche Richtigkeit und Qualität plausibler Distraktoren bleiben zusätzlich redaktionell zu prüfen.


## Quellenkorrekturen (2027-01-02)

Bei der bibliografischen Stichprobenprüfung werden Link und Quellenangabe getrennt abgeglichen. In dieser Korrekturrunde wurden drei Angaben bereinigt:
- Karte 74: Die Quellenangabe nennt nur noch Thomas, Erdman & Burke (2016), da der hinterlegte PMID-Link auf *Nutrition and Athletic Performance* verweist und nicht zusätzlich auf ein REDs-Konsensuspapier.
- Karte 81: Das Publikationsjahr der Fullagar-Übersichtsarbeit wurde anhand des indexierten Datensatzes auf 2014 korrigiert.
- Karte 117: PMID 29944513 verweist auf Kirschen, Jones & Hale (2018), *The Impact of Sleep Duration on Performance Among Competitive Athletes*. Die zuvor eingetragene Fullagar-Referenz wurde ersetzt.

Diese Korrekturen bestätigen die bibliografische Zuordnung, nicht automatisch jede inhaltliche Aussage der Karten. Die Links bleiben deshalb im Status `unverified-link`, bis die vollständige Aussage und ihr Kontext redaktionell geprüft wurden.


## Ergänzte Direktlinks für Sportwissenschaft

Für 16 bestehende Karten wurden direkte DOI-Links ergänzt. Die bibliografische Identität und – soweit verfügbar – die thematische Passung der Abstracts wurden abgeglichen:

| Karten | Quelle | DOI |
|---|---|---|
| 60 und 63 | Meeusen et al. (2013), Overtraining Syndrome Consensus Statement | [10.1249/mss.0b013e318279a10a](https://doi.org/10.1249/mss.0b013e318279a10a) |
| 61 und 64 | Halson (2014), Monitoring Training Load to Understand Fatigue in Athletes | [10.1007/s40279-014-0253-z](https://doi.org/10.1007/s40279-014-0253-z) |
| 62 | Foster et al. (2001), A New Approach to Monitoring Exercise Training | [10.1519/00124278-200102000-00019](https://doi.org/10.1519/00124278-200102000-00019) |
| 69 | Brooks (2018), The Science and Translation of Lactate Shuttle Theory | [10.1016/j.cmet.2018.03.008](https://doi.org/10.1016/j.cmet.2018.03.008) |
| 70 | Joyner & Coyle (2008), Endurance Exercise Performance | [10.1113/jphysiol.2007.143834](https://doi.org/10.1113/jphysiol.2007.143834) |
| 72 | Blagrove et al. (2017), Strength Training and Running Performance | [10.1007/s40279-017-0835-7](https://doi.org/10.1007/s40279-017-0835-7) |
| 73 und 82 | Kellmann et al. (2018), Recovery and Performance in Sport | [10.1123/ijspp.2017-0759](https://doi.org/10.1123/ijspp.2017-0759) |
| 75 | Jäger et al. (2017), Protein and Exercise | [10.1186/s12970-017-0177-8](https://doi.org/10.1186/s12970-017-0177-8) |
| 76 | Mountjoy et al. (2023), IOC REDs Consensus Statement | [10.1136/bjsports-2023-106994](https://doi.org/10.1136/bjsports-2023-106994) |
| 77 und 78 | Thomas, Erdman & Burke (2016), Nutrition and Athletic Performance | [10.1016/j.jand.2015.12.006](https://doi.org/10.1016/j.jand.2015.12.006) |
| 79 | Sawka et al. (2007), Exercise and Fluid Replacement | [10.1249/mss.0b013e31802ca597](https://doi.org/10.1249/mss.0b013e31802ca597) |
| 80 | McNulty et al. (2019), Effects of the Menstrual Cycle on Exercise Performance | [10.1136/bjsports-2018-099027](https://doi.org/10.1136/bjsports-2018-099027) |

Die Jahresangabe der Quelle von Karte 72 wurde von 2018 auf 2017 korrigiert. Der Abgleich ist bibliografisch und abstractbasiert; eine vollständige Prüfung aller Kartenaussagen anhand der Volltexte ist nicht erfolgt. Die Statuswerte bleiben daher `unverified-link`.

## Ergänzung: breitere Themenabdeckung

Die vier ergänzten Karten behandeln Datenschutzrecht und Datenminimierung, geografische Kartenprojektionen, städtische Wärmeinseln sowie immaterielles Kulturerbe. Sie nutzen direkte Primärquellen von EUR-Lex, U.S. Geological Survey, U.S. Environmental Protection Agency und UNESCO. Die Links sind als `unverified-link` gekennzeichnet, bis die redaktionelle Einzelprüfung im Produkt abgeschlossen ist. Jede Karte enthält eine eigenständige Erklärung, einen Praxisbezug, eine Einschränkung und eine ohne andere Karten beantwortbare Verständnisfrage.
