---
project: "voting-app-eks"
title: "Test- und Fehlerbericht"
summary: "Testergebnisse und aufgetretene Probleme."
order: 2
updated: 2026-12-26
---
### Tests
Beide Nodes Ready. Volume Claim gebunden. Alle fünf Pods laufen. Beide Routen erreichbar. Pipeline-Lauf erfolgreich, Pods neu erstellt. Ergebnisse aktualisieren sich über HTTPS.

### BF-01: Volume Claim auf Pending
Fehlender EBS-CSI-Treiber und alte StorageClass. Behoben mit dem Add-on und einer neuen StorageClass.

### BF-02: Absturzschleife bei Vote
Automatisch gesetzte Variable REDIS_PORT. Behoben durch den Wert im Deployment.

### BF-03: Fehler durch Unterpfade
Absolute Pfade, fehlende Flask-Routen und ein fest eingestellter Socket.IO-Pfad. Im Code behoben.

### BF-04: Kein Zertifikat
Zeilenumbruch im API-Token. Behoben durch ein neues Secret.

### Weitere Probleme
Der erste Pipeline-Lauf schlug fehl, weil die Quellordner nicht eingecheckt waren, der zweite, weil das Docker-Hub-Token nicht pushen durfte. Das Häkchen beim Abstimmen wurde blockiert, weil jQuery über http geladen wurde.
