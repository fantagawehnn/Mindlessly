# Entdecken: Architektur und Datenfluss

## Produktentscheidung

Entdecken hat einen gemeinsamen, einspaltigen Feed aus redaktionellen Wissensimpulsen und externen Fundstellen. Themenfilter, Suche und Sortierung steuern denselben Strom; getrennte Magazin- und Impulsbereiche entfallen. Bücher und Merkliste bleiben als fokussierte Nebenbereiche erreichbar. Der separate Entdecken-Feed der App führt außerdem Wissen, Quiz und Tschechisch-Übungen zusammen.

## Datenquellen

- **Feed:** kurze, eigenständig formulierte Lernimpulse sowie Wikimedia/Wikipedia-Fundstellen und Crossref-Metadaten. Externe Beiträge werden mit Quelle und Original-Link angezeigt; geschützte Volltexte werden nicht kopiert.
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
