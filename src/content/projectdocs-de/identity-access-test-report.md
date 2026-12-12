---
project: "identity-access"
title: "Test- und Fehlerbehebungsbericht"
summary: "Testergebnisse je Phase und die drei Störfälle."
order: 2
updated: 2026-12-12
---
### Audit-Test

Das Audit-Skript prüft bei jedem Konto Abteilung, Position, Nutzungsstandort und Gruppenmitgliedschaft. Ergebnis: 20 PASS, 0 FAIL (Abb. 5).

### Conditional-Access-Test

Die eigene Richtlinie KEL-CA-001-Require-MFA lief zuerst im Nur-Bericht-Modus, und das Anmeldeprotokoll zeigte das erwartete Ergebnis, ohne jemanden zu blockieren (Abb. 10). Nach dem Einschalten wurde ein Pilotbenutzer bei der Anmeldung nach der MFA gefragt (Abb. 12). Ergebnis: PASS.

### Test der minimalen Rechte

Das Helpdesk-Konto hat das Passwort eines Benutzers zurückgesetzt (Abb. 15) und wurde beim Zugriff auf die Conditional-Access-Einstellungen abgelehnt (Abb. 16). Ergebnis: PASS.

### Test der Anmeldeprotokolle

Fehlgeschlagene und erfolgreiche Anmeldungen wurden in den Protokollen nachverfolgt, einschließlich des Conditional-Access-Ergebnisses (Abb. 17 bis 19). Ergebnis: PASS.

### Offboarding-Test

Die Anmeldung wurde gesperrt, der Widerruf der Sitzungen wurde mit Microsoft Graph PowerShell angefordert, und der nächste Anmeldeversuch schlug fehl (Abb. 20 bis 22). Ergebnis: PASS. Einschränkung: Apps, die bereits ein Token besitzen, können bis zu dessen Ablauf weiterarbeiten. Deshalb werden Sperren und Widerrufen zusammen durchgeführt.

### Export-Test

Alle fünf Conditional-Access-Richtlinien wurden aufgelistet (Abb. 23), die Richtlinienkonfiguration wurde als JSON exportiert (Abb. 24), und die Mitglieder der Rolle Globaler Administrator wurden zur Prüfung exportiert (Abb. 25). Ergebnis: PASS.

<h3 id="troubleshooting">Störfälle mit Fehlersuche und Behebung</h3>

Jeder Störfall wurde nach dem Aufbau absichtlich herbeigeführt.

#### BF-01: MFA-Richtlinie wurde bei einem Benutzer nicht angewendet

Änderung: Ein Testbenutzer wurde aus der Gruppe entfernt, auf die die MFA-Richtlinie zielt. Symptom: Der Benutzer meldete sich ohne MFA-Abfrage an. Untersuchung: Das Anmeldeprotokoll, Registerkarte Conditional Access, zeigte die Richtlinie als nicht angewendet. Ursache: Der Benutzer war nicht mehr in der Zielgruppe der Richtlinie. Lösung: Gruppenmitgliedschaft wiederhergestellt. Überprüfung: Bei der nächsten Anmeldung wurde die Richtlinie angewendet und die MFA war erfolgreich.

#### BF-02: Gruppenlizenzzuweisung fehlgeschlagen

Symptom: Eine lizenzierte Gruppe konnte einem Mitglied keine Lizenz zuweisen. Untersuchung: Die Seite „Lizenzen“ der Gruppe, Bereich „Fehler und Probleme“, zeigte den Fehler. Ursache: Es waren nicht genügend Lizenzen verfügbar. Lösung: Eine Lizenz wurde wieder verfügbar gemacht. Überprüfung: Der Lizenzstatus wechselte zu „Aktiv“.

#### BF-03: Sitzungen nach dem Offboarding

Das Sperren der Anmeldung beendet bereits geöffnete Sitzungen nicht. Für das gesperrte Konto wurde der Widerruf der Sitzungen mit Revoke-MgUserSignInSession aus Microsoft Graph PowerShell angefordert. Überprüfung: Der Befehl gab True zurück, die Anfrage wurde also angenommen, und der nächste Anmeldeversuch wurde blockiert. Apps, die bereits ein Token besitzen, können bis zu dessen Ablauf weiterarbeiten.
