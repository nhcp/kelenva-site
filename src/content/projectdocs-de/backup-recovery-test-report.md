---
project: "backup-recovery"
title: "Test- und Fehlerbericht"
summary: "Wiederherstellungstests und zwei Störfälle."
order: 2
updated: 2026-12-27
---
### Tests

| Test | Ergebnis |
| --- | --- |
| Erste Sicherung von C:\Shares | Vollsicherung erfolgreich |
| Zweite Sicherung nach Änderung | Zweiter Wiederherstellungspunkt |
| Gelöschte payroll.txt wiederherstellen | Erfolgreich, Hashwert stimmt |
| Gelöschten AD-Benutzer wiederherstellen | Benutzer wieder vorhanden |
| Vollständige Serverwiederherstellung | Nicht getestet |

### Störfälle

| Symptom | Ursache | Behebung |
| --- | --- | --- |
| Lokales Repository nicht gefunden | Sicherungsfestplatte offline | Festplatte online, Sicherung erfolgreich |
| Veeam-Dienst ausgefallen | Agent-Dienst beendet | Dienst gestartet, Sicherung erfolgreich |
