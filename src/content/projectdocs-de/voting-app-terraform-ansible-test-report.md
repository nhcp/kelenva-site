---
project: "voting-app-terraform-ansible"
title: "Test- und Fehlerbericht"
summary: "Testergebnisse und aufgetretene Probleme."
order: 2
updated: 2026-12-27
---
### Tests
Ansible-Ping auf drei Servern erfolgreich. Playbooks mit failed=0 beendet. Alle Container laufen. Eine Stimme erschien auf der Ergebnisseite.

### Aufgetretenes Problem
Die privaten Server konnten keine Software laden. Behoben mit einem NAT Gateway und einer privaten Routing-Tabelle.
