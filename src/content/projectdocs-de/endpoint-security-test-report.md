---
project: "endpoint-security"
title: "Test- und Fehlerbericht"
summary: "Testergebnisse und aufgetretene Probleme."
order: 2
updated: 2026-12-26
---
### Tests
Fehlanmeldung: Ereignis 4625 kam an. Neues lokales Konto in einer Gruppe: 4720 und 4732 kamen an. EICAR-Datei: Defender hat sie blockiert, 1116 und 1117 kamen an. Sysmon: Ereignisse kamen an.

### BF-01: Ereignisprotokolldienst abgestürzt
Die Ereignisse 7034 und 1000 zeigten den Absturz in wevtsvc.dll. Das alte Protokoll wurde beiseitegelegt, danach wurden Dienste und neue Ereignisse geprüft. Die Absturzursache wurde nicht ermittelt.

### Weitere Probleme
WinRM war nach einem Neustart auf dem Client gestoppt. Die Richtlinie verwies zuerst auf einen Namen, den es im DNS nicht gab, weil Computername und VM-Name verschieden sind.
