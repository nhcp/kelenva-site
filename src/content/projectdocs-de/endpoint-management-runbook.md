---
project: "endpoint-management"
title: "Verfahrensanweisung"
summary: "Ablauf: neues Gerät registrieren und nicht konforme Geräte behandeln."
order: 1
updated: 2026-12-17
---
### Zweck

So wird ein neues Windows-11-Gerät in die Verwaltung aufgenommen.

### Neues Gerät

Benutzer zu Intune-Pilot hinzufügen und Lizenz prüfen. Gerät mit dem Arbeitskonto in Entra ID aufnehmen. dsregcmd /status ausführen und AzureAdJoined: YES prüfen. In Intune muss das Gerät konform sein.

### Nicht konformes Gerät

Gerät in Intune öffnen und die Compliance prüfen. Für die Verschlüsselung auf dem Gerät manage-bde -status C: ausführen. BitLocker wieder aktivieren, Gerät synchronisieren und die Anmeldung testen.
