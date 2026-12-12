---
project: "identity-access"
title: "Runbook"
summary: "Verfahrensanweisung: Onboarding, MFA-Registrierung, Offboarding."
order: 1
updated: 2026-12-12
---
### Zweck

Dieses Runbook beschreibt, wie Benutzerkonten im Tenant angelegt, abgesichert und entfernt werden. Es ist so geschrieben, dass ein anderer Administrator es ohne Rückfragen befolgen kann.

### Neuen Mitarbeiter aufnehmen

Das Konto mit dem Onboarding-Skript oder im Microsoft Entra Admin Center anlegen. Abteilung, Position und Nutzungsstandort DE setzen, denn ohne Nutzungsstandort lassen sich keine Lizenzen zuweisen. Den Benutzer zur Sicherheitsgruppe seiner Abteilung hinzufügen. Das Audit-Skript ausführen und prüfen, ob das neue Konto PASS zeigt.

### MFA-Registrierung

Den Benutzer zur Gruppe Pilot-MFA hinzufügen. Den Benutzer bitten, sich anzumelden und Microsoft Authenticator zu registrieren. In den Authentifizierungsmethoden des Benutzers prüfen, dass die Registrierung aufgeführt ist.

### Offboarding eines Mitarbeiters

Die Anmeldung des Kontos sperren. Alle Sitzungen mit Revoke-MgUserSignInSession widerrufen, weil das Sperren der Anmeldung bereits geöffnete Sitzungen nicht beendet. Den Benutzer aus allen Gruppen entfernen. Im Anmeldeprotokoll prüfen, dass der nächste Anmeldeversuch fehlschlägt.

### Notfallzugriff

Das Notfall-Administratorkonto wird nur verwendet, wenn sich kein anderer Administrator anmelden kann. Jede Verwendung wird im Änderungsprotokoll festgehalten.
