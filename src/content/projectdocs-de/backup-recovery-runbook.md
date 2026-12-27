---
project: "backup-recovery"
title: "Runbook (Verfahrensanweisung)"
summary: "Ablauf: Sicherung prüfen, Datei und Benutzer wiederherstellen."
order: 1
updated: 2026-12-27
---
### Zweck

Die tägliche Sicherung prüfen und gelöschte Dateien oder Benutzer wiederherstellen.

### Sicherung prüfen

Veeam Agent öffnen und prüfen, ob der letzte Lauf von P4-Shares erfolgreich war. Falls nicht: Laufwerk R: und den Dienst VeeamEndpointBackupSvc prüfen.

### Datei wiederherstellen

Veeam File Level Restore öffnen, einen Wiederherstellungspunkt vor der Löschung wählen und die Datei zurückspielen. Wenn bekannt, den Hashwert mit Get-FileHash vergleichen.

### Gelöschten Benutzer wiederherstellen

Bei aktiviertem AD-Papierkorb das Objekt mit Get-ADObject -IncludeDeletedObjects suchen und mit Restore-ADObject wiederherstellen.
