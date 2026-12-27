---
title: "Backup und Wiederherstellung"
summary: "Geplante Veeam-Sicherungen von Windows-Dateifreigaben, mit getesteter Dateiwiederherstellung und Rettung eines gelöschten Active-Directory-Benutzers."
category: "microsoft"
status: "complete"
draft: false
tags: ["Backup"]
stack: ["Veeam Agent for Windows", "Windows Server", "Active Directory", "PowerShell", "Hyper-V"]
environment: "Hyper-V lab"
result: "Datei und Benutzer wiederhergestellt · 2 Störfälle behoben"
date: 2026-12-27
featured: false
brief: {"problem": "Eine Sicherung, die nie zurückgespielt wurde, ist nur eine Annahme.", "solution": "Tägliche Sicherung der Freigaben auf eine separate Festplatte und echte Wiederherstellungstests.", "why": "Gelöschte Dateien und Konten sind häufige Supportanfragen."}
lessons: "Ein erfolgreicher Auftrag ist noch kein Beweis. Der Beweis ist eine wiederhergestellte Datei mit demselben Hashwert wie das Original."
security: "Die Sicherungsfestplatte ist eine zweite virtuelle Festplatte auf demselben PC, es gibt also keine externe oder getrennte Kopie. Eine vollständige Serverwiederherstellung wurde nicht getestet. Dies ist ein Lab, daher keine Compliance-Aussagen."
facts: [{"value": "3 Tage", "label": "Aufbewahrung"}, {"value": "Täglich 22:00", "label": "Zeitplan"}, {"value": "2", "label": "Behobene Störfälle"}]
highlights: [{"label": "Aufgebaut", "text": "Ein Veeam-Agent-Auftrag auf Dateiebene für C:\\Shares mit eigener Sicherungsfestplatte."}, {"label": "Getestet", "text": "Wiederherstellung einer gelöschten Datei mit Hashvergleich und eines Benutzers über den AD-Papierkorb."}, {"label": "Festgestellt", "text": "Eine fehlende Festplatte und ein beendeter Dienst verhinderten die Sicherung bis zur Behebung."}]
incidents: [{"id": "BF-01", "title": "Sicherungsziel nicht erreichbar", "status": "done", "test": "Die Sicherungsfestplatte wurde offline gesetzt.", "rootCause": "Der Sicherungsordner auf R: war nicht erreichbar.", "foundWith": "Fehlermeldung der Veeam-Sitzung: lokales Repository nicht gefunden.", "fix": "Festplatte online gesetzt und erfolgreiche inkrementelle Sicherung.", "images": [{"src": "/images/projects/backup-recovery/P4-BF01-fail.png", "caption": "Der Fehler"}, {"src": "/images/projects/backup-recovery/P4-BF01-fix.png", "caption": "Behoben und geprüft"}]}, {"id": "BF-02", "title": "Sicherungsdienst beendet", "status": "done", "test": "Der Veeam-Agent-Dienst wurde beendet.", "rootCause": "Der Dienst, der die Sicherung ausführt, lief nicht.", "foundWith": "Fehlermeldung von Veeam und Dienststatus.", "fix": "Dienst gestartet und erfolgreiche inkrementelle Sicherung.", "images": [{"src": "/images/projects/backup-recovery/P4-BF02-fail.png", "caption": "Der Fehler"}, {"src": "/images/projects/backup-recovery/P4-BF02-fix.png", "caption": "Behoben und geprüft"}]}]
---
## Architektur

<div class="cs-arch">
  <div class="cs-node">Dateiserver<span>C:\Shares auf Windows Server</span></div>
  <div class="cs-node key">Veeam Agent<span>tägliche Dateisicherung</span></div>
  <div class="cs-node">Sicherungsziel<span>R:\VeeamBackup</span></div>
  <div class="cs-node">Wiederherstellung<span>Datei, per Hash geprüft</span></div>
</div>

Einfach erklärt: Auf dem Server liegen Firmendateien. Jeden Abend entsteht eine Kopie auf einer separaten Festplatte, damit sich gelöschte Dateien zurückholen lassen. Gelöschte Benutzerkonten werden getrennt über den Active-Directory-Papierkorb wiederhergestellt, weil der Auftrag nur Dateien sichert.

## Nachweise

Fünf Phasen in der Reihenfolge der Arbeit. Ein Klick auf eine Phase zeigt die Screenshots, ein Klick auf ein Bild öffnet es in voller Größe.

<details class="cs-ph">
<summary><strong>1. Vorbereitung</strong><span>Ich habe eine separate Festplatte ergänzt und Testdateien angelegt. Ein Hashwert, der Fingerabdruck des Dateiinhalts, hält den Stand vor der Sicherung fest.</span><em>Abb. 1–2</em></summary>
<div class="cs-shots">
<figure><a href="/images/projects/backup-recovery/P4-01-backup-disk.png"><img src="/images/projects/backup-recovery/P4-01-backup-disk.png" alt="Sicherungsfestplatte" loading="lazy"></a><figcaption>Abb. 1: Sicherungsfestplatte.</figcaption></figure>
<figure><a href="/images/projects/backup-recovery/P4-02-test-data-hash.png"><img src="/images/projects/backup-recovery/P4-02-test-data-hash.png" alt="Testdateien mit Hashwerten" loading="lazy"></a><figcaption>Abb. 2: Testdateien mit Hashwerten.</figcaption></figure>
</div>
</details>

<details class="cs-ph">
<summary><strong>2. Sicherungsauftrag</strong><span>Ich habe den kostenlosen Veeam Agent installiert und festgelegt, was wohin gesichert wird, wie lange und wann.</span><em>Abb. 3–6</em></summary>
<div class="cs-shots">
<figure><a href="/images/projects/backup-recovery/P4-03-veeam-installed.png"><img src="/images/projects/backup-recovery/P4-03-veeam-installed.png" alt="Assistent für den ersten Auftrag" loading="lazy"></a><figcaption>Abb. 3: Assistent für den ersten Auftrag.</figcaption></figure>
<figure><a href="/images/projects/backup-recovery/P4-04-job-scope.png"><img src="/images/projects/backup-recovery/P4-04-job-scope.png" alt="Nur die Freigaben ausgewählt" loading="lazy"></a><figcaption>Abb. 4: Nur die Freigaben ausgewählt.</figcaption></figure>
<figure><a href="/images/projects/backup-recovery/P4-05-job-destination.png"><img src="/images/projects/backup-recovery/P4-05-job-destination.png" alt="Sicherungsordner und 3 Tage Aufbewahrung" loading="lazy"></a><figcaption>Abb. 5: Sicherungsordner und 3 Tage Aufbewahrung.</figcaption></figure>
<figure><a href="/images/projects/backup-recovery/P4-06-job-schedule.png"><img src="/images/projects/backup-recovery/P4-06-job-schedule.png" alt="Täglicher Zeitplan um 22:00" loading="lazy"></a><figcaption>Abb. 6: Täglicher Zeitplan um 22:00.</figcaption></figure>
</div>
</details>

<details class="cs-ph">
<summary><strong>3. Sicherungsläufe</strong><span>Ich habe den Auftrag manuell gestartet, eine Datei geändert und erneut gesichert. So entstehen zwei Wiederherstellungspunkte.</span><em>Abb. 7–8</em></summary>
<div class="cs-shots">
<figure><a href="/images/projects/backup-recovery/P4-07-backup-success.png"><img src="/images/projects/backup-recovery/P4-07-backup-success.png" alt="Erste Vollsicherung" loading="lazy"></a><figcaption>Abb. 7: Erste Vollsicherung.</figcaption></figure>
<figure><a href="/images/projects/backup-recovery/P4-08-restore-points.png"><img src="/images/projects/backup-recovery/P4-08-restore-points.png" alt="Zwei Wiederherstellungspunkte" loading="lazy"></a><figcaption>Abb. 8: Zwei Wiederherstellungspunkte.</figcaption></figure>
</div>
</details>

<details class="cs-ph">
<summary><strong>4. Dateiwiederherstellung</strong><span>Ich habe eine Datei gelöscht, aus der Sicherung zurückgeholt und den Hashwert mit dem Original verglichen.</span><em>Abb. 9–11</em></summary>
<div class="cs-shots">
<figure><a href="/images/projects/backup-recovery/P4-09-file-deleted.png"><img src="/images/projects/backup-recovery/P4-09-file-deleted.png" alt="Datei gelöscht" loading="lazy"></a><figcaption>Abb. 9: Datei gelöscht.</figcaption></figure>
<figure><a href="/images/projects/backup-recovery/P4-10-file-restore.png"><img src="/images/projects/backup-recovery/P4-10-file-restore.png" alt="Datei aus der Sicherung wiederhergestellt" loading="lazy"></a><figcaption>Abb. 10: Datei aus der Sicherung wiederhergestellt.</figcaption></figure>
<figure><a href="/images/projects/backup-recovery/P4-11-hash-verified.png"><img src="/images/projects/backup-recovery/P4-11-hash-verified.png" alt="Hashwert stimmt überein" loading="lazy"></a><figcaption>Abb. 11: Hashwert stimmt überein.</figcaption></figure>
</div>
</details>

<details class="cs-ph">
<summary><strong>5. Active-Directory-Benutzer</strong><span>Ich habe einen Testbenutzer gelöscht und über den AD-Papierkorb wiederhergestellt.</span><em>Abb. 12–12</em></summary>
<div class="cs-shots">
<figure><a href="/images/projects/backup-recovery/P4-12-ad-user-restored.png"><img src="/images/projects/backup-recovery/P4-12-ad-user-restored.png" alt="Gelöschter Benutzer wiederhergestellt" loading="lazy"></a><figcaption>Abb. 12: Gelöschter Benutzer wiederhergestellt.</figcaption></figure>
</div>
</details>

