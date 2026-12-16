---
title: "Endpoint-Management mit Intune"
summary: "Ein Windows-11-Gerät in Intune: verschlüsselt, aktualisiert und nur im konformen Zustand zur Anmeldung zugelassen."
category: "microsoft"
status: "complete"
draft: false
tags: ["Projekt 03", "Endpoint Management"]
stack: ["Intune", "Microsoft Entra ID", "Windows 11", "BitLocker", "Conditional Access"]
environment: "Windows-11-VM und Microsoft-365-Business-Premium-Testversion"
result: "Konformer Zugriff · 1 Störfall behoben"
date: 2026-12-17
featured: false
facts:
  - value: "7"
    label: "Aufbauphasen"
  - value: "15"
    label: "Screenshots als Belege"
  - value: "1"
    label: "Störfall behoben"
highlights:
  - label: "Was ich gebaut habe"
    text: "Begrenzte Registrierung, Compliance-Richtlinie, BitLocker, Sicherheitsbaseline, App-Bereitstellung, Updatering und Conditional Access."
  - label: "Was ich getestet habe"
    text: "Beitrittsstatus, Compliance, Verschlüsselung, Baseline, App-Status und Anmeldung."
  - label: "Was ich gefunden habe"
    text: "Ein nicht konformes Gerät wird blockiert und erhält nach der Behebung wieder Zugriff."
incidents:
  - id: "BF-01"
    status: "done"
    title: "Anmeldung auf nicht konformem Gerät blockiert"
    test: "BitLocker wurde auf dem verwalteten Gerät deaktiviert."
    rootCause: "Das Gerät erfüllte die BitLocker-Regel nicht mehr, daher verweigerte Conditional Access die Anmeldung."
    foundWith: "Die Meldung bei der Anmeldung und die Compliance-Spalte in Intune."
    fix: "Verschlüsselung wiederhergestellt; das Gerät war wieder konform und die Anmeldung funktionierte."
    images:
      - src: "/images/projects/endpoint-management/BF01-1-before.png"
        caption: "Vorher: konform"
      - src: "/images/projects/endpoint-management/BF01-2-noncompliant.png"
        caption: "Fehler: nicht konform"
      - src: "/images/projects/endpoint-management/BF01-3-blocked.png"
        caption: "Auswirkung: Anmeldung blockiert"
      - src: "/images/projects/endpoint-management/BF01-4-fixed.png"
        caption: "Behoben: wieder konform"
      - src: "/images/projects/endpoint-management/BF01-5-access-restored.png"
        caption: "Geprüft: Zugriff wiederhergestellt"
security: "Nur konforme Geräte dürfen sich anmelden, das Systemlaufwerk ist verschlüsselt und die Registrierung auf eine Pilotgruppe begrenzt. Dies ist ein Lab ohne Konformitätsaussagen."
---
## Architektur

<div class="cs-arch">
  <div class="cs-node">Windows 11<span>virtuelle Maschine</span></div>
  <div class="cs-node">Microsoft Entra ID<span>Gerätebeitritt</span></div>
  <div class="cs-node key">Intune<span>Compliance, Einstellungen, Apps</span></div>
  <div class="cs-node">Conditional Access<span>nur konforme Geräte</span></div>
</div>

Einfach gesagt: Das Unternehmen verwaltet den Arbeitsrechner aus der Cloud. Nur wenn er sicher ist, erhält der Benutzer Zugriff.

## Belege

Sieben Phasen in der Reihenfolge der Arbeit. Ein Klick öffnet die Phase, ein weiterer den Screenshot in voller Größe.

<details class="cs-ph">
<summary><strong>1. Registrierungsbereich und Lizenzen</strong><span>Ich habe festgelegt, wer Geräte registrieren darf: nur die Pilotgruppe, nicht das ganze Unternehmen. Die beiden Mitglieder benötigen eine Lizenz mit Intune. Ein kleiner Start begrenzt die Auswirkungen falscher Einstellungen. Der Bereich legt fest, wessen Geräte Intune übernehmen darf. Zusätzlich ist eine Lizenz nötig: Ohne sie schlägt die Registrierung trotz korrektem Bereich fehl.</span><em>Abb. 1–2</em></summary>
<div class="cs-shots">
<figure><a href="/images/projects/endpoint-management/01-mdm-user-scope.png"><img src="/images/projects/endpoint-management/01-mdm-user-scope.png" alt="MDM-Benutzerbereich auf die Gruppe Intune-Pilot begrenzt" loading="lazy"></a><figcaption>Abb. 1: MDM-Benutzerbereich auf die Gruppe Intune-Pilot begrenzt.</figcaption></figure>
<figure><a href="/images/projects/endpoint-management/02-pilot-group-license.png"><img src="/images/projects/endpoint-management/02-pilot-group-license.png" alt="Mitglieder der Pilotgruppe und ihre Business-Premium-Lizenzen" loading="lazy"></a><figcaption>Abb. 2: Mitglieder der Pilotgruppe und ihre Business-Premium-Lizenzen.</figcaption></figure>
</div>
</details>

<details class="cs-ph">
<summary><strong>2. Gerätebeitritt und Registrierung</strong><span>Eine virtuelle Windows-11-Maschine wurde in Entra ID aufgenommen, das Unternehmensverzeichnis in der Cloud. Danach erscheint sie in Intune und kann ohne physischen Zugriff verwaltet werden. Der Befehl dsregcmd /status zeigt auf dem Rechner selbst, ob der Beitritt geklappt hat. Ich habe beide Seiten geprüft, das Gerät und das Intune-Portal, weil eine Seite allein nichts beweist.</span><em>Abb. 3–4</em></summary>
<div class="cs-shots">
<figure><a href="/images/projects/endpoint-management/03-dsregcmd-joined.png"><img src="/images/projects/endpoint-management/03-dsregcmd-joined.png" alt="dsregcmd /status zeigt AzureAdJoined: YES" loading="lazy"></a><figcaption>Abb. 3: dsregcmd /status zeigt AzureAdJoined: YES.</figcaption></figure>
<figure><a href="/images/projects/endpoint-management/04-intune-device.png"><img src="/images/projects/endpoint-management/04-intune-device.png" alt="Gerät in Intune mit primärem Benutzer und Compliance-Status" loading="lazy"></a><figcaption>Abb. 4: Gerät in Intune mit primärem Benutzer und Compliance-Status.</figcaption></figure>
</div>
</details>

<details class="cs-ph">
<summary><strong>3. Compliance-Richtlinie</strong><span>Eine Compliance-Richtlinie legt fest, wann ein Gerät als sicher gilt. Hier ist BitLocker, die Laufwerksverschlüsselung von Windows, vorgeschrieben, damit Daten bei Verlust unlesbar bleiben. Die Richtlinie ändert nichts am Rechner. Sie meldet nur konform oder nicht konform, und Regeln wie Conditional Access können darauf reagieren.</span><em>Abb. 5–6</em></summary>
<div class="cs-shots">
<figure><a href="/images/projects/endpoint-management/05-compliance-settings.png"><img src="/images/projects/endpoint-management/05-compliance-settings.png" alt="BitLocker vorgeschrieben, Verstöße werden sofort markiert" loading="lazy"></a><figcaption>Abb. 5: BitLocker vorgeschrieben, Verstöße werden sofort markiert.</figcaption></figure>
<figure><a href="/images/projects/endpoint-management/06-compliant.png"><img src="/images/projects/endpoint-management/06-compliant.png" alt="Das Gerät wird als konform gemeldet" loading="lazy"></a><figcaption>Abb. 6: Das Gerät wird als konform gemeldet.</figcaption></figure>
</div>
</details>

<details class="cs-ph">
<summary><strong>4. BitLocker-Konfiguration</strong><span>Eine Compliance-Regel prüft nur, sie konfiguriert nicht. Ein eigenes Profil aktiviert die Verschlüsselung, und ein Befehl auf dem Gerät bestätigt sie. Die Verschlüsselung schützt die Dateien, wenn jemand das Laufwerk ausbaut oder den Laptop stiehlt. manage-bde ist das Windows-Werkzeug für den tatsächlichen Status, daher habe ich mich nicht nur auf das Portal verlassen.</span><em>Abb. 7–8</em></summary>
<div class="cs-shots">
<figure><a href="/images/projects/endpoint-management/07-config-profile.png"><img src="/images/projects/endpoint-management/07-config-profile.png" alt="Settings-Catalog-Profil mit erforderlicher Geräteverschlüsselung" loading="lazy"></a><figcaption>Abb. 7: Settings-Catalog-Profil mit erforderlicher Geräteverschlüsselung.</figcaption></figure>
<figure><a href="/images/projects/endpoint-management/08-bitlocker-on.png"><img src="/images/projects/endpoint-management/08-bitlocker-on.png" alt="manage-bde: Laufwerk C: vollständig verschlüsselt, Schutz aktiv" loading="lazy"></a><figcaption>Abb. 8: manage-bde: Laufwerk C: vollständig verschlüsselt, Schutz aktiv.</figcaption></figure>
</div>
</details>

<details class="cs-ph">
<summary><strong>5. Windows-Sicherheitsbaseline</strong><span>Eine Sicherheitsbaseline ist ein von Microsoft empfohlenes Einstellungspaket. Ich habe sie der Pilotgruppe zugewiesen und das Ergebnis am Gerät geprüft. Ohne Baseline muss jede Einstellung einzeln gewählt werden, und manche wird leicht vergessen. Der Statusbericht zeigt, ob die Einstellungen angekommen sind oder ob es Fehler oder Konflikte gab.</span><em>Abb. 9–10</em></summary>
<div class="cs-shots">
<figure><a href="/images/projects/endpoint-management/09-baseline-assigned.png"><img src="/images/projects/endpoint-management/09-baseline-assigned.png" alt="Windows-Sicherheitsbaseline der Pilotgruppe zugewiesen" loading="lazy"></a><figcaption>Abb. 9: Windows-Sicherheitsbaseline der Pilotgruppe zugewiesen.</figcaption></figure>
<figure><a href="/images/projects/endpoint-management/10-baseline-status.png"><img src="/images/projects/endpoint-management/10-baseline-status.png" alt="Ein Gerät erfolgreich, keine Fehler oder Konflikte" loading="lazy"></a><figcaption>Abb. 10: Ein Gerät erfolgreich, keine Fehler oder Konflikte.</figcaption></figure>
</div>
</details>

<details class="cs-ph">
<summary><strong>6. App-Bereitstellung</strong><span>Software wird automatisch installiert, ohne jeden Rechner einzeln zu betreuen. 7-Zip habe ich als erforderliche App mit Erkennungsregel bereitgestellt, mit der Intune die Installation prüft. Intune installiert die App im Hintergrund, ohne dass der Benutzer Administratorrechte braucht. Der Installationsstatus erspart den Besuch oder die Fernsitzung an jedem Rechner.</span><em>Abb. 11–12</em></summary>
<div class="cs-shots">
<figure><a href="/images/projects/endpoint-management/11-app-config.png"><img src="/images/projects/endpoint-management/11-app-config.png" alt="Erkennungsregel und erforderliche Zuweisung" loading="lazy"></a><figcaption>Abb. 11: Erkennungsregel und erforderliche Zuweisung.</figcaption></figure>
<figure><a href="/images/projects/endpoint-management/12-7zip-installed.png"><img src="/images/projects/endpoint-management/12-7zip-installed.png" alt="Installationsstatus von 7-Zip ohne Fehler" loading="lazy"></a><figcaption>Abb. 12: Installationsstatus von 7-Zip ohne Fehler.</figcaption></figure>
</div>
</details>

<details class="cs-ph">
<summary><strong>7. Updates und Conditional Access</strong><span>Ein Updatering steuert, wann Windows-Updates installiert werden. Conditional Access erlaubt die Anmeldung anschließend nur von konformen Geräten. Eine Verzögerung gibt Zeit, ein fehlerhaftes Update zu bemerken. Conditional Access wirkt wie ein Türsteher: Auch mit richtigem Passwort kommt ein nicht konformes Gerät nicht hinein.</span><em>Abb. 13–15</em></summary>
<div class="cs-shots">
<figure><a href="/images/projects/endpoint-management/13-update-ring.png"><img src="/images/projects/endpoint-management/13-update-ring.png" alt="Updatering-Einstellungen der Pilotgruppe" loading="lazy"></a><figcaption>Abb. 13: Updatering-Einstellungen der Pilotgruppe.</figcaption></figure>
<figure><a href="/images/projects/endpoint-management/14-ca-policy.png"><img src="/images/projects/endpoint-management/14-ca-policy.png" alt="Richtlinie aktiv: konformes Gerät erforderlich" loading="lazy"></a><figcaption>Abb. 14: Richtlinie aktiv: konformes Gerät erforderlich.</figcaption></figure>
<figure><a href="/images/projects/endpoint-management/15-signin-success.png"><img src="/images/projects/endpoint-management/15-signin-success.png" alt="Erfolgreiche Anmeldung vom verwalteten Gerät" loading="lazy"></a><figcaption>Abb. 15: Erfolgreiche Anmeldung vom verwalteten Gerät.</figcaption></figure>
</div>
</details>

