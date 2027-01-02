# Mindlessly – Wissensdatenbank v1

## Zweck

Die Wissensdatenbank ist der gemeinsame, offline verfügbare Index für redaktionelle Wissenskarten. Sie trennt künftig drei Ebenen:

1. **Primäre Inhaltskategorie** – eine der sieben ursprünglichen Kategorien.
2. **Themengebiet** – eine der 21 fachlichen Themenwelten.
3. **Kartenformat** – etwa Studie, Lehrbuch, Grundlagenkarte oder Quiz.

Die Einordnung folgt dem Inhalt. Medien- und Feed-Familien sind keine primären Inhaltskategorien.

## Datensatz

Jeder vorhandene Feed-Datensatz behält seine bisherigen Felder und erhält zusätzlich:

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
