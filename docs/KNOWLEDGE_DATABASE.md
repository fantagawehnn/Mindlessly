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
| 80 | Maughan et al. (2018), IOC Dietary Supplements Consensus Statement | [10.1136/bjsports-2018-099027](https://doi.org/10.1136/bjsports-2018-099027) |

Die Jahresangabe der Quelle von Karte 72 wurde von 2018 auf 2017 korrigiert. Der Abgleich ist bibliografisch und abstractbasiert; eine vollständige Prüfung aller Kartenaussagen anhand der Volltexte ist nicht erfolgt. Die Statuswerte bleiben daher `unverified-link`.


## Weitere direkte Quellenlinks und Metadatenkorrektur

Für elf weitere Wissenskarten wurden DOI-Links ergänzt. Die bibliografischen Datensätze wurden über Bibliora anhand von Titel, Autorenschaft und Publikationsjahr abgeglichen:

| Karte | Quelle | DOI |
|---|---|---|
| 12 | Gwinner (1997), Image Creation and Image Transfer in Event Sponsorship | [10.1108/02651339710170221](https://doi.org/10.1108/02651339710170221) |
| 39 | Rottenberg (1956), The Baseball Players’ Labor Market | [10.1086/257790](https://doi.org/10.1086/257790) |
| 85 | Wood & Rünger, Psychology of Habit | [10.1146/annurev-psych-122414-033417](https://doi.org/10.1146/annurev-psych-122414-033417) |
| 88 | Monsell (2003), Task Switching | [10.1016/S1364-6613(03)00028-7](https://doi.org/10.1016/S1364-6613(03)00028-7) |
| 103 | Issurin (2010), New Horizons for the Methodology and Physiology of Training Periodization | [10.2165/11319770-000000000-00000](https://doi.org/10.2165/11319770-000000000-00000) |
| 104 | Bosquet et al. (2007), Effects of Tapering on Performance | [10.1249/mss.0b013e31806010e0](https://doi.org/10.1249/mss.0b013e31806010e0) |
| 105 | Foster (1998), Monitoring Training in Athletes | [10.1097/00005768-199807000-00023](https://doi.org/10.1097/00005768-199807000-00023) |
| 107 und 108 | Faude, Kindermann & Meyer (2009), Lactate Threshold Concepts | [10.2165/00007256-200939060-00003](https://doi.org/10.2165/00007256-200939060-00003) |
| 113 | Wilson et al., Concurrent Training Meta-Analysis | [10.1519/jsc.0b013e31823a3e2d](https://doi.org/10.1519/jsc.0b013e31823a3e2d) |
| 115 | Wulf, Attentional Focus and Motor Learning | [10.1080/1750984x.2012.723728](https://doi.org/10.1080/1750984x.2012.723728) |

Die Jahresangabe bei Karte 38 wurde auf 2021 korrigiert, passend zum bibliografischen Datensatz von Güllich, Macnamara & Hambrick. Die DOI-Links wurden bibliografisch abgeglichen; die Volltexte und die vollständige inhaltliche Passung aller Karten wurden nicht durchgehend geprüft. Daher bleiben die Quellenstatuswerte `unverified-link`.
