---
title: "Identitäts- und Zugriffsverwaltung"
summary: "Ein simuliertes Unternehmen mit 20 Mitarbeitenden in Microsoft Entra ID: Konten, Gruppen, MFA, Rollen nach dem Prinzip der minimalen Rechte, Lizenzierung und Offboarding, automatisiert und getestet mit PowerShell."
category: "microsoft"
status: "complete"
tags: ["Microsoft Entra ID"]
stack: ["Microsoft Entra ID", "Microsoft 365", "Microsoft Graph PowerShell", "Conditional Access", "MFA"]
environment: "Microsoft-365-Business-Premium-Testtenant"
result: "Audit 20 PASS · 3 Störfälle behoben"
date: 2026-12-08
featured: false
brief:
  problem: "Neue und ausscheidende Mitarbeitende behalten oder erhalten leicht falsche Zugriffe."
  solution: "Gruppen, MFA, begrenzte Rollen und ein fester Offboarding-Ablauf."
  why: "Nur die richtigen Personen erreichen die Firmendaten."
lessons: "Der Report-only-Modus zeigte mir die Wirkung einer Richtlinie, bevor sie jemanden blockieren konnte. Eine Anmeldesperre beendet keine offenen Sitzungen, deshalb gehört der Sitzungswiderruf zum Offboarding."
facts:
  - value: "20"
    label: "Mitarbeiterkonten"
  - value: "10"
    label: "Sicherheitsgruppen"
  - value: "5"
    label: "Conditional-Access-Richtlinien (1 eigene)"
  - value: "3"
    label: "Störfälle behoben"
highlights:
  - label: "Was ich gebaut habe"
    text: "Konten und Gruppen, zwei Notfall-Administratorkonten, MFA mit Conditional Access, eine Helpdesk-Rolle, gruppenbasierte Lizenzierung und ein Offboarding-Ablauf."
  - label: "Was ich getestet habe"
    text: "Ein Audit-Skript, MFA zuerst im Nur-Bericht-Modus, bevor sie erzwungen wurde, Rollengrenzen, Anmeldeprotokolle und Offboarding."
  - label: "Was ich herausgefunden habe"
    text: "Ich habe drei Fehler absichtlich herbeigeführt. Jeder wurde mit Protokollen und PowerShell bis zur Ursache verfolgt, behoben und überprüft."
incidents:
  - id: "BF-01"
    title: "MFA-Richtlinie wurde bei einem Benutzer nicht angewendet"
    status: "done"
    test: "Ein Testbenutzer wurde aus der Gruppe entfernt, auf die die MFA-Richtlinie zielt."
    rootCause: "Der Benutzer war nicht mehr in der Zielgruppe der Richtlinie."
    foundWith: "Entra-Anmeldeprotokoll, Registerkarte Conditional Access: Richtlinie nicht angewendet."
    fix: "Gruppenmitgliedschaft wiederhergestellt. Bei der nächsten Anmeldung wurde die Richtlinie angewendet und die MFA war erfolgreich."
    images:
      - src: "/images/projects/identity-access/BF01-01-mfa-group-membership-removed.png"
        caption: "Benutzer aus der Gruppe entfernt"
      - src: "/images/projects/identity-access/BF01-02-signin-log-policy-not-applied.png"
        caption: "Anmeldeprotokoll: nicht angewendet"
      - src: "/images/projects/identity-access/BF01-03-mfa-policy-restored-success.png"
        caption: "Wiederhergestellt: Richtlinie angewendet"
  - id: "BF-02"
    title: "Gruppenlizenzzuweisung fehlgeschlagen"
    status: "done"
    test: "Eine lizenzierte Gruppe konnte einem Mitglied keine Lizenz zuweisen."
    rootCause: "Es waren nicht genügend Lizenzen verfügbar."
    foundWith: "Seite „Lizenzen“ der Gruppe, Bereich „Fehler und Probleme“."
    fix: "Eine Lizenz wurde wieder verfügbar gemacht. Der Lizenzstatus wechselte zu „Aktiv“."
    images:
      - src: "/images/projects/identity-access/BF-02a-group-license-error.png"
        caption: "Der Lizenzfehler"
      - src: "/images/projects/identity-access/BF-02b-group-license-active.png"
        caption: "Behoben: Lizenz aktiv"
  - id: "BF-03"
    title: "Sitzungen nach dem Offboarding"
    status: "done"
    test: "Die Anmeldung eines ausgeschiedenen Mitarbeiters wurde gesperrt und der Widerruf seiner Sitzungen per PowerShell angefordert."
    rootCause: "Das Sperren der Anmeldung beendet bereits geöffnete Sitzungen nicht."
    foundWith: "Microsoft Graph PowerShell: Revoke-MgUserSignInSession."
    fix: "Widerruf angefordert, der Befehl gab True zurück. Apps, die bereits ein Token besitzen, können bis zu dessen Ablauf weiterarbeiten. Deshalb werden Sperren und Widerrufen zusammen durchgeführt."
    images:
      - src: "/images/projects/identity-access/BF-01-03-session-revocation-success.png"
        caption: "Widerruf angefordert"
security: "Zwei Notfall-Administratorkonten wurden vor allen Richtlinien angelegt und sind von allen ausgenommen. Die MFA wurde zuerst im Nur-Bericht-Modus mit einer Pilotgruppe getestet, bevor sie eingeschaltet wurde. Der Helpdesk kann Passwörter von Mitarbeitenden zurücksetzen, aber keine Conditional-Access-Einstellungen ändern. Beim Offboarding wird die Anmeldung gesperrt und der Widerruf der Sitzungen angefordert. Dies ist ein Lab, daher werden keine Compliance-Aussagen gemacht."
---
## Architektur

<div class="cs-arch">
  <div class="cs-node">20 Benutzer<span>Abteilung, Position, Nutzungsstandort DE</span></div>
  <div class="cs-node">10 Sicherheitsgruppen<span>eine pro Abteilung</span></div>
  <div class="cs-node key">Conditional Access<span>MFA zuerst für die Pilotgruppe</span></div>
  <div class="cs-node">Microsoft-365-Apps<span>Outlook, Teams, SharePoint</span></div>
</div>

Einfach erklärt: Dieses Lab zeigt, wie ein Unternehmen steuert, wer sich anmelden darf und was jede Person tun darf, vom ersten bis zum letzten Arbeitstag. Die Notfall-Administratorkonten stehen außerhalb jeder Richtlinie. Konten und Gruppen werden mit Graph-PowerShell-Skripten angelegt und geprüft.

## Belege

Sieben Phasen, in der Reihenfolge der Arbeit. Klicken Sie auf eine Phase, um die Screenshots zu sehen, und auf einen Screenshot, um ihn in voller Größe zu öffnen.

<details class="cs-ph">
<summary><strong>1. Benutzer, Gruppen und Audit</strong><span>Ich habe 20 simulierte Mitarbeitende und 10 Abteilungsgruppen mit Graph PowerShell angelegt, statt sie einzeln im Portal zu klicken. Ein Audit-Skript hat danach jedes Konto und jede Mitgliedschaft geprüft: 20 PASS, 0 FAIL. Alle späteren Richtlinien bauen auf dieser korrekten Basis auf. PowerShell ist ein Skriptwerkzeug, das wiederkehrende Admin-Arbeit jedes Mal gleich ausführt.</span><em>Abb. 1–5</em></summary>
<div class="cs-shots">
<figure><a href="/images/projects/identity-access/01-users-list.png"><img src="/images/projects/identity-access/01-users-list.png" alt="Liste der simulierten Mitarbeiterkonten" loading="lazy"></a><figcaption>Abb. 1: Die Mitarbeiterkonten in Entra ID.</figcaption></figure>
<figure><a href="/images/projects/identity-access/02-user-profile.png"><img src="/images/projects/identity-access/02-user-profile.png" alt="Benutzerprofil mit Abteilung, Position und Nutzungsstandort" loading="lazy"></a><figcaption>Abb. 2: Ein Profil mit seinen Attributen.</figcaption></figure>
<figure><a href="/images/projects/identity-access/03-groups-list.png"><img src="/images/projects/identity-access/03-groups-list.png" alt="Sicherheitsgruppen der Abteilungen" loading="lazy"></a><figcaption>Abb. 3: Die Abteilungsgruppen.</figcaption></figure>
<figure><a href="/images/projects/identity-access/04-group-members.png"><img src="/images/projects/identity-access/04-group-members.png" alt="Mitglieder einer Gruppe" loading="lazy"></a><figcaption>Abb. 4: Mitglieder einer Gruppe.</figcaption></figure>
<figure><a href="/images/projects/identity-access/05-identity-audit.png"><img src="/images/projects/identity-access/05-identity-audit.png" alt="Ausgabe des Identitäts-Audit-Skripts" loading="lazy"></a><figcaption>Abb. 5: Ergebnis des Audit-Skripts: 20 PASS, 0 FAIL.</figcaption></figure>
</div>
</details>

<details class="cs-ph">
<summary><strong>2. Notfallzugriff</strong><span>Vor jeder Sicherheitsrichtlinie habe ich Notfall-Administratorkonten angelegt und sie von allen Richtlinien ausgenommen. Sperrt eine Richtlinie versehentlich alle aus, können diese Konten sich trotzdem anmelden und den Fehler beheben. Produktive Tenants machen es genauso.</span><em>Abb. 6</em></summary>
<div class="cs-shots">
<figure><a href="/images/projects/identity-access/06-emergency-admin-role-assignment.png"><img src="/images/projects/identity-access/06-emergency-admin-role-assignment.png" alt="Rollenzuweisung des Notfall-Administratorkontos" loading="lazy"></a><figcaption>Abb. 6: Rollenzuweisung des Notfall-Administratorkontos.</figcaption></figure>
</div>
</details>

<details class="cs-ph">
<summary><strong>3. MFA und Conditional Access</strong><span>Ich habe die Sicherheitsstandards deaktiviert, um eine eigene Richtlinie nutzen zu können, und dann eine MFA-Richtlinie für eine Pilotgruppe gebaut. Im Nur-Bericht-Modus hat sie protokolliert, was sie tun würde, ohne jemanden zu blockieren. Nach dem Einschalten wurden die Pilotbenutzer bei der Anmeldung nach der MFA gefragt. MFA bedeutet einen zweiten Nachweis zusätzlich zum Kennwort, zum Beispiel eine App auf dem Handy. Conditional Access sind die Regeln, die festlegen, wann er verlangt wird.</span><em>Abb. 7–13</em></summary>
<div class="cs-shots">
<figure><a href="/images/projects/identity-access/07-security-defaults-disabled.png"><img src="/images/projects/identity-access/07-security-defaults-disabled.png" alt="Deaktivierte Sicherheitsstandards" loading="lazy"></a><figcaption>Abb. 7: Sicherheitsstandards aus, damit eigene Richtlinien genutzt werden können.</figcaption></figure>
<figure><a href="/images/projects/identity-access/08-pilot-mfa-group.png"><img src="/images/projects/identity-access/08-pilot-mfa-group.png" alt="Pilotgruppe für MFA" loading="lazy"></a><figcaption>Abb. 8: Die Pilotgruppe für MFA.</figcaption></figure>
<figure><a href="/images/projects/identity-access/09-conditional-access-policy.png"><img src="/images/projects/identity-access/09-conditional-access-policy.png" alt="Conditional-Access-Richtlinie, die MFA verlangt" loading="lazy"></a><figcaption>Abb. 9: Die Richtlinie, die MFA verlangt.</figcaption></figure>
<figure><a href="/images/projects/identity-access/10-report-only-signin-evaluation.png"><img src="/images/projects/identity-access/10-report-only-signin-evaluation.png" alt="Auswertung einer Anmeldung im Nur-Bericht-Modus" loading="lazy"></a><figcaption>Abb. 10: Nur Bericht: was die Richtlinie getan hätte.</figcaption></figure>
<figure><a href="/images/projects/identity-access/11-conditional-access-policy-enabled.png"><img src="/images/projects/identity-access/11-conditional-access-policy-enabled.png" alt="Eingeschaltete Conditional-Access-Richtlinie" loading="lazy"></a><figcaption>Abb. 11: Die Richtlinie ist eingeschaltet.</figcaption></figure>
<figure><a href="/images/projects/identity-access/12-mfa-prompt-during-signin.png"><img src="/images/projects/identity-access/12-mfa-prompt-during-signin.png" alt="MFA-Abfrage bei der Anmeldung" loading="lazy"></a><figcaption>Abb. 12: MFA-Abfrage bei der Anmeldung.</figcaption></figure>
<figure><a href="/images/projects/identity-access/13-authenticator-registration.png"><img src="/images/projects/identity-access/13-authenticator-registration.png" alt="Registrierung der Authenticator-App" loading="lazy"></a><figcaption>Abb. 13: Registrierung der Authenticator-App.</figcaption></figure>
</div>
</details>

<details class="cs-ph">
<summary><strong>4. Minimale Rechte</strong><span>Für die tägliche Supportarbeit braucht man eine kleine Rolle, nicht Globaler Administrator. Der Helpdesk kann Passwörter von Mitarbeitenden zurücksetzen, aber keine Conditional-Access-Einstellungen ändern. Der Bildschirm mit der Zugriffsverweigerung zeigt, dass diese Grenze wie gewünscht funktioniert. Das nennt man das Prinzip der minimalen Rechte: Jede Person erhält nur die Rechte, die ihre Aufgabe braucht.</span><em>Abb. 14–16</em></summary>
<div class="cs-shots">
<figure><a href="/images/projects/identity-access/14-helpdesk-admin-role-assignment.png"><img src="/images/projects/identity-access/14-helpdesk-admin-role-assignment.png" alt="Zuweisung der Rolle Helpdesk-Administrator" loading="lazy"></a><figcaption>Abb. 14: Helpdesk-Administrator statt Globaler Administrator.</figcaption></figure>
<figure><a href="/images/projects/identity-access/15-helpdesk-password-reset-success.png"><img src="/images/projects/identity-access/15-helpdesk-password-reset-success.png" alt="Passwort-Zurücksetzung durch den Helpdesk" loading="lazy"></a><figcaption>Abb. 15: Passwort-Zurücksetzung durch den Helpdesk.</figcaption></figure>
<figure><a href="/images/projects/identity-access/16-helpdesk-conditional-access-access-denied.png"><img src="/images/projects/identity-access/16-helpdesk-conditional-access-access-denied.png" alt="Dem Helpdesk wird der Zugriff auf Conditional Access verweigert" loading="lazy"></a><figcaption>Abb. 16: Dem Helpdesk wird der Zugriff auf Conditional Access verweigert.</figcaption></figure>
</div>
</details>

<details class="cs-ph">
<summary><strong>5. Anmeldeprotokolle</strong><span>Das Anmeldeprotokoll zeigt, wer sich angemeldet hat, ob es geklappt hat und welche Richtlinie gegriffen hat. Ich habe eine fehlgeschlagene und eine erfolgreiche Anmeldung nachverfolgt und das Protokoll danach auf einen Benutzer gefiltert. Hier schaut man als Erstes nach, wenn jemand sagt, er könne sich nicht anmelden.</span><em>Abb. 17–19</em></summary>
<div class="cs-shots">
<figure><a href="/images/projects/identity-access/17-failed-sign-in-log.png"><img src="/images/projects/identity-access/17-failed-sign-in-log.png" alt="Fehlgeschlagene Anmeldung im Protokoll" loading="lazy"></a><figcaption>Abb. 17: Eine fehlgeschlagene Anmeldung.</figcaption></figure>
<figure><a href="/images/projects/identity-access/18-successful-sign-in-ca-result.png"><img src="/images/projects/identity-access/18-successful-sign-in-ca-result.png" alt="Erfolgreiche Anmeldung mit Conditional-Access-Ergebnis" loading="lazy"></a><figcaption>Abb. 18: Eine erfolgreiche Anmeldung mit dem Richtlinienergebnis.</figcaption></figure>
<figure><a href="/images/projects/identity-access/19-filtered-sign-in-logs.png"><img src="/images/projects/identity-access/19-filtered-sign-in-logs.png" alt="Gefilterte Anmeldeprotokolle" loading="lazy"></a><figcaption>Abb. 19: Protokoll auf einen Benutzer gefiltert.</figcaption></figure>
</div>
</details>

<details class="cs-ph">
<summary><strong>6. Offboarding</strong><span>Wenn jemand das Unternehmen verlässt, sperre ich die Anmeldung des Kontos und fordere per PowerShell den Widerruf seiner Sitzungen an. Der nächste Anmeldeversuch wird dann abgelehnt. Apps, die bereits ein Token besitzen, können bis zu dessen Ablauf weiterarbeiten. Deshalb werden beide Schritte zusammen durchgeführt.</span><em>Abb. 20–22</em></summary>
<div class="cs-shots">
<figure><a href="/images/projects/identity-access/20-offboarding-account-disabled.png"><img src="/images/projects/identity-access/20-offboarding-account-disabled.png" alt="Deaktiviertes Konto eines ausgeschiedenen Mitarbeiters" loading="lazy"></a><figcaption>Abb. 20: Das Konto des ausgeschiedenen Mitarbeiters mit gesperrter Anmeldung.</figcaption></figure>
<figure><a href="/images/projects/identity-access/21-offboarding-sessions-revoked.png"><img src="/images/projects/identity-access/21-offboarding-sessions-revoked.png" alt="Widerruf der Sitzungen angefordert" loading="lazy"></a><figcaption>Abb. 21: Widerruf der Sitzungen per Graph PowerShell angefordert.</figcaption></figure>
<figure><a href="/images/projects/identity-access/22-offboarding-sign-in-blocked.png"><img src="/images/projects/identity-access/22-offboarding-sign-in-blocked.png" alt="Anmeldung blockiert" loading="lazy"></a><figcaption>Abb. 22: Der nächste Anmeldeversuch wird blockiert.</figcaption></figure>
</div>
</details>

<details class="cs-ph">
<summary><strong>7. Richtlinienübersicht und Exporte</strong><span>Ich habe alle fünf Conditional-Access-Richtlinien aufgelistet: vier von Microsoft verwaltete und eine eigene, KEL-CA-001-Require-MFA. Die Richtlinienkonfiguration und die Mitglieder der Rolle Globaler Administrator habe ich mit PowerShell exportiert. Die Exporte dienen als Dokumentation und helfen mir zu prüfen, wer den mächtigsten Zugriff hat.</span><em>Abb. 23–25</em></summary>
<div class="cs-shots">
<figure><a href="/images/projects/identity-access/23-conditional-access-policy-list.png"><img src="/images/projects/identity-access/23-conditional-access-policy-list.png" alt="Liste aller Conditional-Access-Richtlinien" loading="lazy"></a><figcaption>Abb. 23: Fünf Richtlinien: vier von Microsoft verwaltete und eine eigene.</figcaption></figure>
<figure><a href="/images/projects/identity-access/24-conditional-access-json-export.png"><img src="/images/projects/identity-access/24-conditional-access-json-export.png" alt="JSON-Export der Conditional-Access-Richtlinien" loading="lazy"></a><figcaption>Abb. 24: Richtlinienkonfiguration als JSON exportiert.</figcaption></figure>
<figure><a href="/images/projects/identity-access/25-global-admin-membership-export.png"><img src="/images/projects/identity-access/25-global-admin-membership-export.png" alt="Export der Mitglieder der Rolle Globaler Administrator" loading="lazy"></a><figcaption>Abb. 25: Export der Mitglieder der Rolle Globaler Administrator.</figcaption></figure>
</div>
</details>
