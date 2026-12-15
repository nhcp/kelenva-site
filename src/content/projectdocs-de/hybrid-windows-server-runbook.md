---
project: "hybrid-windows-server"
title: "Runbook"
summary: "Verfahrensanweisung: neuer synchronisierter Benutzer, Synchronisierungsprüfung, Kennwort."
order: 1
updated: 2026-12-15
---
### Zweck

So wird ein synchronisierter Benutzer angelegt und die Synchronisierung geprüft.

### Neuer Benutzer

Konto in einer synchronisierten Organisationseinheit anlegen, verifiziertes UPN-Suffix setzen und zur Abteilungsgruppe hinzufügen. Auf dem Entra-Connect-Server mit Start-ADSyncSyncCycle -PolicyType Delta synchronisieren. In Entra ID prüfen, dass der Benutzer als synchronisiert erscheint.

### Synchronisierung prüfen

Get-ADSyncScheduler zeigt den Zeitplan. Get-Service ADSync zeigt, ob der Dienst läuft.

### Kennwort zurücksetzen

Der Benutzer nutzt die Self-Service-Zurücksetzung. Bei Fehlern das Überwachungsprotokoll prüfen.
