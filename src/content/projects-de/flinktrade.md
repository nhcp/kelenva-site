---
title: "FlinkTrade"
summary: "Eine eigene Plattform für algorithmischen Handel mit getrennter Staging-Umgebung für simulierten Handel und dokumentierter Fehlersuche"
status: in-progress
tags: ["Trading", "Python", "Linux", "CI/CD", "Automatisierung"]
stack: ["Python", "Flask", "SQLite", "systemd", "cron", "Nginx", "Caddy", "Cloudflare", "Hetzner VPS"]
incidents:
  - id: "BF-01"
    title: "Sicherheitsjob blockierte den Hauptjob"
    status: done
    test: "Der stündliche Handelsjob hat 21 Stunden lang jeden Durchlauf übersprungen."
    rootCause: "Ein neuer Überwachungsjob startete in derselben Minute, belegte zuerst die gemeinsame Sperre und lief noch im Testmodus."
    foundWith: "Job-Protokolle, in denen der Durchlauf wegen der Sperre übersprungen wurde."
    fix: "Den Überwachungsjob auf einen anderen Zeitplan gelegt. Am nächsten Tag liefen alle 21 Durchläufe."
  - id: "BF-02"
    title: "Überwachungsjob war nie scharf geschaltet"
    status: done
    test: "Positionen wurden weiterhin nur vom stündlichen Job geschlossen."
    rootCause: "Der Job wurde im Testmodus (Dry Run) eingerichtet und nie umgestellt."
    foundWith: "Jede Protokollzeile war als Testlauf markiert."
    fix: "Auf Echtbetrieb umgestellt, die Zeitplandatei verglichen und die erste echte Protokollzeile geprüft."
  - id: "BF-03"
    title: "Gültige API-Schlüssel abgelehnt"
    status: done
    test: "Mehrere neu erstellte API-Schlüssel der Börse meldeten alle einen ungültigen Schlüssel."
    rootCause: "EU-Konten nutzen eine andere API-Adresse als die globale."
    foundWith: "Die EU-Dokumentation der Börse."
    fix: "Den Client auf die EU-Adresse umgestellt und mit reinen Leseabfragen bestätigt."
date: 2026-08-10
featured: true
---

FlinkTrade ist meine eigene Plattform für algorithmischen Handel, mit der ich Strategien auf Linux-Servern untersuche, teste und betreibe. Den Code habe ich mit einem KI-Programmierassistenten (Claude Code) geschrieben. Die Entscheidungen zu Aufbau, Deployment und Fehlersuche habe ich selbst getroffen.

Tests sind vom echten Geld getrennt: Eine Staging-Umgebung lief im Simulationsmodus mit eigener Datenbank und eigenen Schlüsseln. Ein Dashboard mit Zwei-Faktor-Anmeldung zeigt die Ergebnisse der Bots, die nur lesend vom Forschungsserver übertragen werden.

Strategien werden mit realistischen Handelskosten geprüft, bevor ich ihnen vertraue. Die meisten werden verworfen, und die Gründe werden festgehalten.
