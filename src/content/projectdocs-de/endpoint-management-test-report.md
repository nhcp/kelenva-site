---
project: "endpoint-management"
title: "Test- und Fehlerbericht"
summary: "Testergebnisse und ein Störfall."
order: 2
updated: 2026-12-17
---
### Registrierungsbereich und Lizenzen

Ergebnis: BESTANDEN (Abb. 1–2).

### Gerätebeitritt und Registrierung

Ergebnis: BESTANDEN (Abb. 3–4).

### Compliance-Richtlinie

Ergebnis: BESTANDEN (Abb. 5–6).

### BitLocker-Konfiguration

Ergebnis: BESTANDEN (Abb. 7–8).

### Windows-Sicherheitsbaseline

Ergebnis: BESTANDEN (Abb. 9–10).

### App-Bereitstellung

Ergebnis: BESTANDEN (Abb. 11–12).

### Updates und Conditional Access

Ergebnis: BESTANDEN (Abb. 13–15).

<h3 id="troubleshooting">Störfall</h3>

#### BF-01: Anmeldung auf nicht konformem Gerät blockiert

Änderung: BitLocker wurde auf dem verwalteten Gerät deaktiviert.

Ursache: Das Gerät erfüllte die BitLocker-Regel nicht mehr, daher verweigerte Conditional Access die Anmeldung.

Untersuchung: Die Meldung bei der Anmeldung und die Compliance-Spalte in Intune.

Lösung und Prüfung: Verschlüsselung wiederhergestellt; das Gerät war wieder konform und die Anmeldung funktionierte.

