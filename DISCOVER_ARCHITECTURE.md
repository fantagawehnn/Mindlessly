# Entdecken: Architektur und Datenfluss

## Produktentscheidung

Der Bereich Entdecken kombiniert drei Formate: ein redaktionelles Magazin mit externen Fundstellen, kurze Wissensimpulse und einen durchsuchbaren Buchkatalog. Interessen steuern die Auswahl. Nutzerinnen und Nutzer müssen keine Magazintexte selbst anlegen.

## Datenquellen

- **Magazin:** Wikimedia/Wikipedia-Suche und verlinkte Originalseiten. Suchtreffer werden mit Titel, Snippet, Themenzuordnung, Seiten-ID und kanonischem Link gespeichert. Die App zeigt die Quelle und öffnet den Originalbeitrag.
- **Impulse:** kurze, eigenständig formulierte Lern- und Denkimpulse; externe Artikel können als Einstieg und Quelle verknüpft werden. Ein Impuls ist keine wörtliche Kopie eines geschützten Artikels.
- **Bücher:** Open Library Search API für den externen Katalog. Ein kleiner, integrierter Startbestand macht bekannte Werke auch offline sichtbar. Katalogmetadaten und Cover-IDs werden lokal zwischengespeichert. Inhaltszusammenfassungen sind nur dann vorhanden, wenn sie separat erstellt und als solche gekennzeichnet wurden.

## Offline-first

1. App-Shell und Discover-Modul liegen im Service-Worker-Core-Cache.
2. Interessen, Merkliste, Suchtreffer und Katalogmetadaten werden lokal in einem versionierten Speicher gehalten.
3. Bereits gespeicherte Treffer und der integrierte Buchbestand bleiben ohne Verbindung durchsuchbar.
4. Neue externe Inhalte können nur online gefunden werden. Ein nicht zuvor geladener Originalartikel ist offline nicht verfügbar.
5. Bei Speicherfehlern wird ein sichtbarer Status ausgegeben; persönliche App-Daten außerhalb des Discover-Moduls werden nicht verändert.

## Grenzen und nächste Ausbaustufen

- Externe Anbieter können Verfügbarkeit, API-Limits und CORS-Verhalten ändern.
- Die erste Implementierung nutzt Wikimedia und Open Library ohne API-Key. Sie ist bewusst kein allgemeiner Webcrawler und importiert keine Volltexte fremder Verlagsseiten.
- Für echtes Magazin-Monitoring können in einer späteren Stufe zusätzliche RSS-/Publisher-Adapter ergänzt werden. Jeder Adapter braucht Quellenangabe, Abrufzeit, Rechte-/Nutzungsprüfung und Offline-Speicherregeln.
- Automatisch generierte Langzusammenfassungen benötigen eine separate, nachvollziehbare Zusammenfassungs-Pipeline. Katalogmetadaten allein sind keine Buchzusammenfassung.
