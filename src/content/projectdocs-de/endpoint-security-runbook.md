---
project: "endpoint-security"
title: "Verfahrensanweisung"
summary: "Ablauf: Client an die zentrale Protokollierung anbinden und Ereignisse prüfen."
order: 1
updated: 2026-12-26
---
### Client hinzufügen
Rechner in die Domäne lab.local aufnehmen und in die OU Workstations verschieben. Die verknüpften Richtlinien setzen Weiterleitung, Überwachung und LAPS. gpupdate /force ausführen und Sysmon auf dem Client installieren.

### Weiterleitung prüfen
Auf dem Server wecutil gr LabEndpointEvents ausführen. Der Client soll Active mit LastError 0 sein. Die Ereignisse stehen in der Ereignisanzeige unter Weitergeleitete Ereignisse.

### Nichts kommt an
WinRM auf dem Client prüfen, Wecsvc und EventLog auf dem Server. Die Richtlinie muss den Computernamen des Servers verwenden (Company.lab.local), nicht den Namen der virtuellen Maschine.
