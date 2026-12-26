---
title: "Endpoint-Sicherheit und zentrale Protokollierung"
summary: "Ein Windows-11-Client, der seine Sicherheitsereignisse an einen zentralen Server meldet, geprüft mit harmlosen Angriffen."
category: "microsoft"
status: "complete"
draft: false
tags: ["Endpoint Security"]
stack: ["Windows Server", "Group Policy", "Event Forwarding", "Sysmon", "Defender", "LAPS"]
environment: "Hyper-V-Labor: Windows Server 2025 und Windows 11"
result: "Zentrale Protokollierung · 1 Störfall behoben"
date: 2026-12-26
featured: false
brief:
  problem: "Warnzeichen bleiben auf einzelnen PCs verborgen."
  solution: "Der PC sendet seine Sicherheitsereignisse an einen Server."
  why: "Ein Administrator kann sie prüfen, ohne sich an diesem PC anzumelden."
lessons: "Namen sind wichtig: Der Computername des Servers wich vom VM-Namen ab, daher verwies die erste Richtlinie auf einen Namen, den es nicht gab. Beim Absturz würde ich als Nächstes ausstehende Updates und eine beschädigte Protokolldatei prüfen."
facts:
  - value: "5"
    label: "Aufbauphasen"
  - value: "3"
    label: "Erkennungstests"
  - value: "1"
    label: "Störfall behoben"
highlights:
  - label: "Was ich gebaut habe"
    text: "Windows-Ereignisweiterleitung, Sysmon, eine Überwachungsrichtlinie und Windows LAPS in einer lokalen Domäne."
  - label: "Was ich getestet habe"
    text: "Fehlgeschlagene Anmeldungen, ein neues Administratorkonto und die harmlose EICAR-Testdatei."
  - label: "Was ich gefunden habe"
    text: "Die Testereignisse kamen auf dem Server an und lassen sich ohne Anmeldung am Client prüfen."
incidents:
  - id: "BF-01"
    status: "done"
    title: "Ereignisprotokolldienst auf dem Sammelserver abgestürzt"
    test: "Kein geplanter Test: Der Fehler trat während des Aufbaus auf."
    rootCause: "Der Prozess des Windows-Ereignisprotokolldienstes stürzte in wevtsvc.dll ab. Warum das Modul abstürzte, wurde nicht ermittelt."
    foundWith: "Ereignis 7034 im Systemprotokoll und 1000 im Anwendungsprotokoll."
    fix: "Das alte Protokoll ForwardedEvents wurde beiseitegelegt, ein neues ist in Betrieb. Beide Dienste laufen, neue Ereignisse kommen an."
    images:
      - src: "/images/projects/endpoint-security/p6-bf3a-eventlog-crash.png"
        caption: "Fehler: Dienst beendet, fehlerhaftes Modul wevtsvc.dll"
      - src: "/images/projects/endpoint-security/p6-bf3b-old-log.png"
        caption: "Altes Protokoll neben dem neuen aufbewahrt"
      - src: "/images/projects/endpoint-security/p6-bf3-after.png"
        caption: "Geprüft: Dienste laufen, Fehlanmeldungen kommen an"
security: "Protokolle liegen auf einem zweiten Rechner, das lokale Administratorkennwort wird von LAPS verwaltet und verschlüsselt gespeichert, erfolgreiche und fehlgeschlagene Anmeldungen werden überwacht. Es ist ein Labor, daher keine Compliance-Aussagen. BitLocker und ASR-Regeln sind nicht Teil dieses Projekts."
---
## Architektur

<div class="cs-arch">
  <div class="cs-node">Windows 11<span>Client mit Sysmon</span></div>
  <div class="cs-node">Gruppenrichtlinie<span>Weiterleitung, Audit, LAPS</span></div>
  <div class="cs-node key">Windows Server<span>Ereignissammler</span></div>
  <div class="cs-node">Weitergeleitete Ereignisse<span>ein Ort zum Prüfen</span></div>
</div>

Einfach gesagt: Der Arbeitsrechner notiert, was auf ihm passiert, und schickt eine Kopie an einen Server. Dort kann ein Administrator nach Warnzeichen suchen.

## Belege

Fünf Phasen. Ein Klick auf eine Phase zeigt die Screenshots, ein Klick auf ein Bild öffnet es groß.

<details class="cs-ph">
<summary><strong>1. Domäne und Laboraufbau</strong><span>Zwei virtuelle Maschinen laufen unter Hyper-V. Der Client ist der Domäne lab.local beigetreten und liegt in einer eigenen Organisationseinheit, damit Richtlinien nur Arbeitsplätze treffen.</span><em>Abb. 1–3</em></summary>
<div class="cs-shots">
<figure><a href="/images/projects/endpoint-security/p6-01-lab-overview.png"><img src="/images/projects/endpoint-security/p6-01-lab-overview.png" alt="Die zwei virtuellen Maschinen" loading="lazy"></a><figcaption>Abb. 1: Die zwei virtuellen Maschinen.</figcaption></figure>
<figure><a href="/images/projects/endpoint-security/p6-02-domain-join.png"><img src="/images/projects/endpoint-security/p6-02-domain-join.png" alt="Der Client ist Mitglied von lab.local" loading="lazy"></a><figcaption>Abb. 2: Der Client ist Mitglied von lab.local.</figcaption></figure>
<figure><a href="/images/projects/endpoint-security/p6-03-ou.png"><img src="/images/projects/endpoint-security/p6-03-ou.png" alt="Der Client in der OU Workstations" loading="lazy"></a><figcaption>Abb. 3: Der Client in der OU Workstations.</figcaption></figure>
</div>
</details>

<details class="cs-ph">
<summary><strong>2. Zentrale Ereignisweiterleitung</strong><span>Der Server sammelt Ereignisse, die Gruppenrichtlinie sagt dem Client, wohin er sie sendet. Das geht mit Windows-Bordmitteln ohne Zusatzlizenzen.</span><em>Abb. 4–7</em></summary>
<div class="cs-shots">
<figure><a href="/images/projects/endpoint-security/p6-04-collector.png"><img src="/images/projects/endpoint-security/p6-04-collector.png" alt="Dienste und Abonnement des Sammlers" loading="lazy"></a><figcaption>Abb. 4: Dienste und Abonnement des Sammlers.</figcaption></figure>
<figure><a href="/images/projects/endpoint-security/p6-05-gpo.png"><img src="/images/projects/endpoint-security/p6-05-gpo.png" alt="Gruppenrichtlinie verweist auf den Sammler" loading="lazy"></a><figcaption>Abb. 5: Gruppenrichtlinie verweist auf den Sammler.</figcaption></figure>
<figure><a href="/images/projects/endpoint-security/p6-07-source-active.png"><img src="/images/projects/endpoint-security/p6-07-source-active.png" alt="Der Client ist eine aktive Ereignisquelle" loading="lazy"></a><figcaption>Abb. 6: Der Client ist eine aktive Ereignisquelle.</figcaption></figure>
<figure><a href="/images/projects/endpoint-security/p6-08-forwarded-events.png"><img src="/images/projects/endpoint-security/p6-08-forwarded-events.png" alt="Ereignisse des Clients auf dem Server" loading="lazy"></a><figcaption>Abb. 7: Ereignisse des Clients auf dem Server.</figcaption></figure>
</div>
</details>

<details class="cs-ph">
<summary><strong>3. Sysmon</strong><span>Sysmon ist ein kostenloses Microsoft-Werkzeug, das Details wie gestartete Programme, Netzwerkverbindungen und DNS-Abfragen protokolliert.</span><em>Abb. 8–9</em></summary>
<div class="cs-shots">
<figure><a href="/images/projects/endpoint-security/p6-10-sysmon.png"><img src="/images/projects/endpoint-security/p6-10-sysmon.png" alt="Sysmon läuft auf dem Client" loading="lazy"></a><figcaption>Abb. 8: Sysmon läuft auf dem Client.</figcaption></figure>
<figure><a href="/images/projects/endpoint-security/p6-11-sysmon-forwarded.png"><img src="/images/projects/endpoint-security/p6-11-sysmon-forwarded.png" alt="Sysmon-Ereignisse kommen auf dem Server an" loading="lazy"></a><figcaption>Abb. 9: Sysmon-Ereignisse kommen auf dem Server an.</figcaption></figure>
</div>
</details>

<details class="cs-ph">
<summary><strong>4. Härtung</strong><span>Eine Gruppenrichtlinie (zentrale Windows-Einstellung) protokolliert erfolgreiche und fehlgeschlagene Anmeldungen. Windows LAPS (Local Administrator Password Solution) verwaltet das Kennwort des lokalen Administrators und ändert es automatisch.</span><em>Abb. 10–12</em></summary>
<div class="cs-shots">
<figure><a href="/images/projects/endpoint-security/15-audit-gpo.png"><img src="/images/projects/endpoint-security/15-audit-gpo.png" alt="Anmeldeüberwachung für Erfolg und Fehler" loading="lazy"></a><figcaption>Abb. 10: Anmeldeüberwachung für Erfolg und Fehler.</figcaption></figure>
<figure><a href="/images/projects/endpoint-security/16-audit-proof.png"><img src="/images/projects/endpoint-security/16-audit-proof.png" alt="Die Richtlinie wirkt auf dem Client" loading="lazy"></a><figcaption>Abb. 11: Die Richtlinie wirkt auf dem Client.</figcaption></figure>
<figure><a href="/images/projects/endpoint-security/p6-17-laps.png"><img src="/images/projects/endpoint-security/p6-17-laps.png" alt="LAPS speichert das verschlüsselte Kennwort im Active Directory" loading="lazy"></a><figcaption>Abb. 12: LAPS speichert das verschlüsselte Kennwort im Active Directory.</figcaption></figure>
</div>
</details>

<details class="cs-ph">
<summary><strong>5. Erkennungstests</strong><span>Ich habe harmlose Sicherheitsereignisse ausgelöst und danach gesucht. EICAR ist eine Standard-Testdatei, die Virenscanner wie einen Virus behandeln.</span><em>Abb. 13–17</em></summary>
<div class="cs-shots">
<figure><a href="/images/projects/endpoint-security/p6-09-failed-logon.png"><img src="/images/projects/endpoint-security/p6-09-failed-logon.png" alt="Fehlanmeldungen auf dem Server (4625: Windows-Nummer für eine Fehlanmeldung)" loading="lazy"></a><figcaption>Abb. 13: Fehlanmeldungen auf dem Server (4625: Windows-Nummer für eine Fehlanmeldung).</figcaption></figure>
<figure><a href="/images/projects/endpoint-security/p6-12-eicar-client.png"><img src="/images/projects/endpoint-security/p6-12-eicar-client.png" alt="Defender-Fund auf dem Client" loading="lazy"></a><figcaption>Abb. 14: Defender-Fund auf dem Client.</figcaption></figure>
<figure><a href="/images/projects/endpoint-security/p6-12b-eicar-browser-block.png"><img src="/images/projects/endpoint-security/p6-12b-eicar-browser-block.png" alt="Defender verhindert das Öffnen der Testdatei" loading="lazy"></a><figcaption>Abb. 15: Defender verhindert das Öffnen der Testdatei.</figcaption></figure>
<figure><a href="/images/projects/endpoint-security/p6-13-eicar-collector.png"><img src="/images/projects/endpoint-security/p6-13-eicar-collector.png" alt="Defender-Ereignisse auf dem Server (1116 und 1117)" loading="lazy"></a><figcaption>Abb. 16: Defender-Ereignisse auf dem Server (1116 und 1117).</figcaption></figure>
<figure><a href="/images/projects/endpoint-security/p6-14-new-admin.png"><img src="/images/projects/endpoint-security/p6-14-new-admin.png" alt="Neues Konto und Gruppenänderung (4720 und 4732)" loading="lazy"></a><figcaption>Abb. 17: Neues Konto und Gruppenänderung (4720 und 4732).</figcaption></figure>
</div>
</details>
