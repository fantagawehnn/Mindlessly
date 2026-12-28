# Mindlessly v8

## Lokale KI am Computer einrichten (Windows)
1. Ollama von https://ollama.com/download installieren.
2. Eingabeaufforderung: `ollama pull gemma4:12b` (Download rund 8 GB). Aktualisieren: denselben Befehl erneut ausführen. Ollama selbst über seine Updatefunktion.
3. Speicherbedarf beim Rechnen schätzungsweise 10–12 GB; 32 GB reichen. Ohne passende Grafikkarte dauert eine Vorlesung lange, eher Stunde als Minuten sind möglich.
4. In `app`: `py start.py`, http://localhost:8765 in Chrome. Tesseract bleibt für die Grundverarbeitung nützlich.

## Vorlesung aufbereiten
„Studium“, Projekt, Dateien hochladen. Dann „Ollama suchen“, „1. KI-Karten erstellen“, „2. Study Guide erstellen“, „3. Deutsch und Tschechisch“. App und Rechner angeschaltet lassen. Nach einem Abbruch denselben Knopf erneut drücken. Karten danach stichprobenweise mit den Folien vergleichen. Zuletzt „Projekt exportieren“.

## Handy
Installation wie bei v6/v7 (Inhalt von `app` in das GitHub-Pages-Repository; vorher am Handy sichern). Exportdatei aufs Handy kopieren, „Ich“, „Sicherung einlesen“, „Importieren“ ohne Häkchen. Die Datei nicht öffentlich hochladen: Sie enthält deine Vorlesung.
Neue Karten und Übersetzungen werden ergänzt, vorhandene Karten und Lernstände bleiben. Geänderte Texte vorhandener Karten kommen nur mit Häkchen an; das ersetzt dann auch Einstellungen. Es gibt keinen Rückweg-Abgleich außer per Sicherung.

## Testbericht
Echt getestet (Linux, Chromium): Import PDF und PPTX, Projekt-Export, Import in leeres Profil, zweiter Import ohne Dubletten mit erhaltenem Fortschritt, Offline-Neustart ohne Server, Sprachwechsel, Lernmodi-Start (außer „Schwächen“ ohne Fehler), Sicherung.
Simuliert: Ollama und das Modell (Platzhalter-Server). Damit sind KI-Karten, Study Guide und Übersetzung nur technisch geprüft, nicht inhaltlich.
Nicht getestet: echtes gemma4:12b, Qualität, Dauer, Windows, echtes Android, Flugmodus, Installation.

## Grenzen
Vollständigkeit und Richtigkeit sind nicht garantiert; die Prüfung macht dasselbe Modell. Richtig/Falsch und Multiple Choice nutzen KI-erzeugte falsche Antworten, die nicht eigens belegt werden. Feed-Karten bleiben deutsch.
