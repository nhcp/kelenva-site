---
title: "FlinkTrade"
summary: "Meine eigene Plattform zur Handelsforschung: Strategien in der Simulation und mit sehr kleinem echtem Konto getestet, überwacht auf Linux-Servern. Die meisten Ideen sind gescheitert, und die Seite zeigt warum."
repoUrl: "https://github.com/nhcp/FlinkTrade"
category: "devops"
status: "complete"
tags: ["Python", "Linux", "CI", "Überwachung"]
stack: ["Python", "Flask", "SQLite", "GitHub Actions", "systemd", "cron", "Caddy", "Cloudflare", "Hetzner"]
environment: "Linux-Server bei Hetzner"
result: "4 Fehler gefunden und behoben"
date: 2026-08-10
featured: true
brief:
  problem: "Eine Strategie, die in der Simulation gut aussieht, kann trotzdem Geld verlieren."
  solution: "Getrennter Simulationsmodus, kleine echte Tests, Überwachung und schriftliche Bewertungen."
  why: "Entscheidungen sollen auf Belegen beruhen."
incidents:
  - id: "BF-01"
    title: "Sicherheitsjob blockierte den Hauptjob"
    status: "done"
    test: "Der stündliche Job hat 21 Stunden lang jeden Durchlauf übersprungen."
    rootCause: "Ein neuer Überwachungsjob startete in derselben Minute und belegte zuerst die gemeinsame Sperre."
    foundWith: "Job-Protokolle."
    fix: "Zeitplan geändert; am nächsten Tag liefen alle 21 Durchläufe."
  - id: "BF-02"
    title: "Überwachungsjob war nie scharf geschaltet"
    status: "done"
    test: "Positionen wurden weiterhin nur vom stündlichen Job geschlossen."
    rootCause: "Er lief im Testmodus und wurde nie umgestellt."
    foundWith: "Jede Protokollzeile war als Testlauf markiert."
    fix: "Auf Echtbetrieb umgestellt und die erste echte Protokollzeile geprüft."
  - id: "BF-03"
    title: "Gültige API-Schlüssel abgelehnt"
    status: "done"
    test: "Mehrere neue Schlüssel der Börse wurden als ungültig abgelehnt."
    rootCause: "EU-Konten nutzen eine andere API-Adresse."
    foundWith: "Die EU-Dokumentation der Börse."
    fix: "Adresse geändert und mit reinen Leseabfragen bestätigt."
  - id: "BF-04"
    title: "Automatische Prüfung schlug fehl"
    status: "done"
    test: "Die CI-Prüfung eines Pull Requests schlug fehl."
    rootCause: "Eine leere Einstellung konnte nicht als Zahl gelesen werden."
    foundWith: "Das Protokoll in GitHub Actions."
    fix: "Leere Einstellungen erhalten jetzt einen Standardwert; die Korrektur wurde übernommen."
    images:
      - src: "/images/projects/flinktrade/bf04-check-failed.png"
        caption: "Fehlgeschlagene Prüfung im Pull Request"
      - src: "/images/projects/flinktrade/bf04-log.png"
        caption: "Protokoll mit dem genauen Fehler"
lessons: "Gute Simulationsergebnisse sind kein Beweis. Der simulierte Handel sah profitabel aus, das kleine echte Konto zeigte aber keinen Vorteil."
security: "Die Anwendung ist darauf ausgelegt, Börsenschlüssel verschlüsselt zu speichern, und bietet Zwei-Faktor-Anmeldung. Die gezeigte Verbindung hat nur Lese- und Spot-Handelsrechte."
---
## Nachweise

Ein Klick auf eine Phase zeigt die Screenshots. Dies ist ein privates Forschungsprojekt, kein bezahlter Dienst. Den Code habe ich mit einem KI-Programmierassistenten (Claude Code) geschrieben; Aufbau und Betrieb habe ich selbst entschieden.

<details class="cs-ph">
<summary><strong>1. Die Anwendung</strong><span>Ein Web-Dashboard mit klar markiertem Simulationsmodus (Paper), also ohne echtes Geld.</span><em>Abb. 1</em></summary>
<div class="cs-shots">
<figure><a href="/images/projects/flinktrade/dashboard.png"><img src="/images/projects/flinktrade/dashboard.png" alt="Dashboard im Simulationsmodus" loading="lazy"></a><figcaption>Abb. 1: Dashboard im Simulationsmodus</figcaption></figure>
</div>
</details>

<details class="cs-ph">
<summary><strong>2. Strategien testen</strong><span>Zehn Strategien liefen nebeneinander, mit Handelskosten. Auch die Verlierer werden gezeigt.</span><em>Abb. 2–3</em></summary>
<div class="cs-shots">
<figure><a href="/images/projects/flinktrade/strategy-lab.png"><img src="/images/projects/flinktrade/strategy-lab.png" alt="Strategievergleich" loading="lazy"></a><figcaption>Abb. 2: Strategievergleich</figcaption></figure>
<figure><a href="/images/projects/flinktrade/dca-rejected.png"><img src="/images/projects/flinktrade/dca-rejected.png" alt="Eine Strategie mit Verlust in der Simulation" loading="lazy"></a><figcaption>Abb. 3: Eine Strategie mit Verlust in der Simulation</figcaption></figure>
</div>
</details>

<details class="cs-ph">
<summary><strong>3. Simulierte Ergebnisse</strong><span>Diese Ausführungen waren simuliert und sahen gut aus. Das hat nicht gereicht.</span><em>Abb. 4–5</em></summary>
<div class="cs-shots">
<figure><a href="/images/projects/flinktrade/paper-pairs.png"><img src="/images/projects/flinktrade/paper-pairs.png" alt="Simulierte Ergebnisse je Handelspaar" loading="lazy"></a><figcaption>Abb. 4: Simulierte Ergebnisse je Handelspaar</figcaption></figure>
<figure><a href="/images/projects/flinktrade/paper-cohort.png"><img src="/images/projects/flinktrade/paper-cohort.png" alt="Gesamte simulierte Ergebnisse" loading="lazy"></a><figcaption>Abb. 5: Gesamte simulierte Ergebnisse</figcaption></figure>
</div>
</details>

<details class="cs-ph">
<summary><strong>4. Kleiner echter Test</strong><span>Ein sehr kleines echtes Konto zeigte Gewinne und Verluste, ohne nachgewiesenen Vorteil.</span><em>Abb. 6–7</em></summary>
<div class="cs-shots">
<figure><a href="/images/projects/flinktrade/broker-keys.png"><img src="/images/projects/flinktrade/broker-keys.png" alt="Börsenverbindung mit begrenzten Rechten" loading="lazy"></a><figcaption>Abb. 6: Börsenverbindung mit begrenzten Rechten</figcaption></figure>
<figure><a href="/images/projects/flinktrade/live-trades.png"><img src="/images/projects/flinktrade/live-trades.png" alt="Abgeschlossene echte Trades" loading="lazy"></a><figcaption>Abb. 7: Abgeschlossene echte Trades</figcaption></figure>
</div>
</details>

<details class="cs-ph">
<summary><strong>5. Überwachung</strong><span>Ein eigenes Dashboard liest die Bot-Daten vom Forschungsserver. Shadow-Modus bedeutet: keine echten Aufträge.</span><em>Abb. 8</em></summary>
<div class="cs-shots">
<figure><a href="/images/projects/flinktrade/lab-monitor.png"><img src="/images/projects/flinktrade/lab-monitor.png" alt="Meldende Bots im Shadow-Modus" loading="lazy"></a><figcaption>Abb. 8: Meldende Bots im Shadow-Modus</figcaption></figure>
</div>
</details>
