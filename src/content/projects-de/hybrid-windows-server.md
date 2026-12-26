---
title: "Hybride Identität und Windows Server"
summary: "Eine Windows-Server-Domäne mit DNS, DHCP und Gruppenrichtlinien, mit Entra Connect nach Microsoft Entra ID synchronisiert."
category: "microsoft"
status: "complete"
draft: false
tags: ["Hybrid Identity"]
stack: ["Windows Server", "Active Directory", "DNS", "DHCP", "Group Policy", "Entra Connect", "Hyper-V"]
environment: "Hyper-V-Lab und Microsoft-365-Testtenant"
result: "Hybride Synchronisierung · 3 Störfälle behoben"
date: 2026-12-15
featured: false
brief:
  problem: "Getrennte lokale und Cloud-Konten bedeuten doppelte Arbeit und mehr Kennwort-Tickets."
  solution: "Ein Konto, vom lokalen Server mit Microsoft Entra ID synchronisiert, mit Self-Service-Kennwortzurücksetzung."
  why: "Weniger Verwaltungsaufwand und weniger Anfragen wegen vergessener Kennwörter."
lessons: "Ein abgeschlossener Assistent beweist nicht, dass die Synchronisation funktioniert, deshalb prüfe ich das Ergebnis in der Cloud. Das Suffix des Anmeldenamens muss vor der Synchronisation feststehen."
facts:
  - value: "6"
    label: "Aufbauphasen"
  - value: "2"
    label: "Verbundene Verzeichnisse"
  - value: "3"
    label: "Störfälle behoben"
highlights:
  - label: "Was ich gebaut habe"
    text: "DNS und DHCP, eine OU-Struktur, Kennwort-Hashsynchronisierung mit OU-Filter, Self-Service-Kennwortzurücksetzung mit Rückschreiben, Gruppenrichtlinien und gruppenbasierten Dateizugriff."
  - label: "Was ich getestet habe"
    text: "IdFix vor der ersten Synchronisierung, eine Delta-Synchronisierung, die Kennwortzurücksetzung, angewendete Richtlinien am Client und Freigabeberechtigungen."
  - label: "Was ich herausgefunden habe"
    text: "Ich habe drei Fehler absichtlich herbeigeführt. Jeder wurde bis zur Ursache verfolgt, behoben und überprüft."
incidents:
  - id: "BF-01"
    title: "Benutzer mit falschem Anmeldenamen synchronisiert"
    status: "done"
    test: "Ein Testbenutzer erhielt ein UPN-Suffix, das in Entra ID keine verifizierte Domäne ist."
    rootCause: "Das Suffix passte zu keiner verifizierten Domäne, daher verwendete Entra ID die onmicrosoft.com-Adresse."
    foundWith: "Benutzerliste in Entra ID und UPN im Active Directory."
    fix: "Suffix korrigiert, Delta-Synchronisierung ausgeführt und Anmeldenamen in Entra ID geprüft."
    images:
      - src: "/images/projects/hybrid-windows-server/BF-01-wrong-upn.png"
        caption: "Der Fehler"
      - src: "/images/projects/hybrid-windows-server/BF-01b-fixed.png"
        caption: "Behoben und geprüft"
  - id: "BF-02"
    title: "Änderungen kamen nicht mehr in der Cloud an"
    status: "done"
    test: "Der Dienst ADSync wurde angehalten."
    rootCause: "Der Dienst, der die Synchronisierung ausführt, lief nicht."
    foundWith: "Dienststatus und Zeitpunkt der letzten Synchronisierung."
    fix: "Dienst gestartet, Delta-Synchronisierung ausgeführt und Änderung in Entra ID bestätigt."
    images:
      - src: "/images/projects/hybrid-windows-server/BF-02-sync-stopped.png"
        caption: "Der Fehler"
      - src: "/images/projects/hybrid-windows-server/BF-02b-fixed.png"
        caption: "Behoben und geprüft"
  - id: "BF-03"
    title: "Benutzer aus Entra ID verschwunden"
    status: "done"
    test: "Ein Benutzer wurde aus der synchronisierten Organisationseinheit verschoben."
    rootCause: "Ein Objekt außerhalb des Synchronisierungsbereichs gilt in der Cloud als gelöscht."
    foundWith: "Gelöschte Benutzer in Entra ID und Speicherort im Active Directory."
    fix: "Benutzer zurückverschoben, Delta-Synchronisierung ausgeführt und Konto als aktiv bestätigt."
    images:
      - src: "/images/projects/hybrid-windows-server/BF-03-user-deleted.png"
        caption: "Der Fehler"
      - src: "/images/projects/hybrid-windows-server/BF-03b-restored.png"
        caption: "Behoben und geprüft"
security: "Die Kennwortzurücksetzung wird protokolliert und ins Active Directory zurückgeschrieben. Nur ausgewählte Organisationseinheiten werden synchronisiert, und Dateizugriff wird über Gruppen vergeben. Dies ist ein Lab, daher werden keine Compliance-Aussagen gemacht."
---
## Architektur

<div class="cs-arch">
  <div class="cs-node">Domänencontroller<span>Active Directory, DNS, DHCP</span></div>
  <div class="cs-node">Client<span>Gruppenrichtlinien und Freigaben</span></div>
  <div class="cs-node key">Entra Connect<span>Kennwort-Hashsync, OU-Filter</span></div>
  <div class="cs-node">Microsoft Entra ID<span>synchronisierte Benutzer, SSPR</span></div>
</div>

Einfach erklärt: Ein Unternehmen verwaltet seine Benutzerkonten auf einem eigenen Windows-Server, und die Mitarbeitenden brauchen diese Konten auch für die Cloud-Dienste von Microsoft. Dieses Lab verbindet beides, sodass ein Konto einmal angelegt und an beiden Orten genutzt wird. Die Quelle ist das lokale Active Directory, Änderungen dort werden nach Entra ID übertragen.

## Belege

Sechs Phasen, in der Reihenfolge der Arbeit. Klicken Sie auf eine Phase, um die Screenshots zu sehen, und auf einen Screenshot, um ihn in voller Größe zu öffnen.

<details class="cs-ph">
<summary><strong>1. DNS und DHCP</strong><span>Ich habe DNS und DHCP in der Windows-Server-Domäne eingerichtet. DNS funktioniert wie ein Telefonbuch, über das Rechner den Server per Namen finden, und DHCP gibt jedem Rechner automatisch seine Netzwerkadresse. Ohne funktionierendes DNS können sich Benutzer nicht zuverlässig an der Domäne anmelden.</span><em>Abb. 1–2</em></summary>
<div class="cs-shots">
<figure><a href="/images/projects/hybrid-windows-server/01-dns-zone.png"><img src="/images/projects/hybrid-windows-server/01-dns-zone.png" alt="DNS-Zone der Domäne" loading="lazy"></a><figcaption>Abb. 1: DNS-Zone der Domäne.</figcaption></figure>
<figure><a href="/images/projects/hybrid-windows-server/02-dhcp-scope.jpg"><img src="/images/projects/hybrid-windows-server/02-dhcp-scope.jpg" alt="DHCP-Bereich und eine Client-Lease" loading="lazy"></a><figcaption>Abb. 2: DHCP-Bereich und eine Client-Lease.</figcaption></figure>
</div>
</details>

<details class="cs-ph">
<summary><strong>2. Organisationseinheiten und UPN-Suffix</strong><span>Ich habe die Konten in Organisationseinheiten geordnet, also Ordnern im Active Directory, um genau festzulegen, welche Konten in die Cloud gehen. Außerdem habe ich ein UPN-Suffix ergänzt, den Teil nach dem @ im Anmeldenamen. Es muss zu einer von Microsoft akzeptierten Domäne passen, sonst erhalten Benutzer in der Cloud einen anderen Anmeldenamen.</span><em>Abb. 3–4</em></summary>
<div class="cs-shots">
<figure><a href="/images/projects/hybrid-windows-server/03-ou-structure.png"><img src="/images/projects/hybrid-windows-server/03-ou-structure.png" alt="Struktur der Organisationseinheiten" loading="lazy"></a><figcaption>Abb. 3: Struktur der Organisationseinheiten.</figcaption></figure>
<figure><a href="/images/projects/hybrid-windows-server/04-upn-suffix.png"><img src="/images/projects/hybrid-windows-server/04-upn-suffix.png" alt="UPN-Suffix für Anmeldenamen" loading="lazy"></a><figcaption>Abb. 4: UPN-Suffix für Anmeldenamen.</figcaption></figure>
</div>
</details>

<details class="cs-ph">
<summary><strong>3. Vorprüfung und Entra Connect</strong><span>Vor der Übertragung habe ich die Konten mit IdFix geprüft, einem Microsoft-Werkzeug, das Fehler wie doppelte oder ungültige Werte findet. Danach habe ich Entra Connect installiert, den Dienst, der die Konten in die Cloud kopiert. Ich habe die Kennwort-Hashsynchronisierung gewählt, bei der ein geschützter Fingerabdruck statt des Kennworts übertragen wird, und die Synchronisierung auf ausgewählte Ordner begrenzt.</span><em>Abb. 5–8</em></summary>
<div class="cs-shots">
<figure><a href="/images/projects/hybrid-windows-server/05-idfix-check.png"><img src="/images/projects/hybrid-windows-server/05-idfix-check.png" alt="IdFix-Prüfung vor der ersten Synchronisierung" loading="lazy"></a><figcaption>Abb. 5: IdFix-Prüfung vor der ersten Synchronisierung.</figcaption></figure>
<figure><a href="/images/projects/hybrid-windows-server/06-connect-signin.png"><img src="/images/projects/hybrid-windows-server/06-connect-signin.png" alt="Kennwort-Hashsynchronisierung gewählt" loading="lazy"></a><figcaption>Abb. 6: Kennwort-Hashsynchronisierung gewählt.</figcaption></figure>
<figure><a href="/images/projects/hybrid-windows-server/07-connect-ou-filter.png"><img src="/images/projects/hybrid-windows-server/07-connect-ou-filter.png" alt="Nur die gewählten OUs werden synchronisiert" loading="lazy"></a><figcaption>Abb. 7: Nur die gewählten OUs werden synchronisiert.</figcaption></figure>
<figure><a href="/images/projects/hybrid-windows-server/08-connect-complete.png"><img src="/images/projects/hybrid-windows-server/08-connect-complete.png" alt="Entra-Connect-Einrichtung abgeschlossen" loading="lazy"></a><figcaption>Abb. 8: Entra-Connect-Einrichtung abgeschlossen.</figcaption></figure>
</div>
</details>

<details class="cs-ph">
<summary><strong>4. Prüfung der Synchronisierung</strong><span>Ein abgeschlossener Assistent beweist noch nicht, dass die Synchronisierung funktioniert, deshalb habe ich das Ergebnis geprüft. In Entra ID erscheinen die Benutzer als vom lokalen Server synchronisiert. Danach habe ich eine Delta-Synchronisierung gestartet, die nur die letzten Änderungen sendet, und den automatischen Zeitplan kontrolliert.</span><em>Abb. 9–11</em></summary>
<div class="cs-shots">
<figure><a href="/images/projects/hybrid-windows-server/09-entra-synced-users.png"><img src="/images/projects/hybrid-windows-server/09-entra-synced-users.png" alt="Synchronisierte Benutzer in Entra ID" loading="lazy"></a><figcaption>Abb. 9: Synchronisierte Benutzer in Entra ID.</figcaption></figure>
<figure><a href="/images/projects/hybrid-windows-server/10-synced-user-detail.png"><img src="/images/projects/hybrid-windows-server/10-synced-user-detail.png" alt="Details eines synchronisierten Benutzers" loading="lazy"></a><figcaption>Abb. 10: Details eines synchronisierten Benutzers.</figcaption></figure>
<figure><a href="/images/projects/hybrid-windows-server/11-delta-sync.png"><img src="/images/projects/hybrid-windows-server/11-delta-sync.png" alt="Delta-Synchronisierung und Zeitplan" loading="lazy"></a><figcaption>Abb. 11: Delta-Synchronisierung und Zeitplan.</figcaption></figure>
</div>
</details>

<details class="cs-ph">
<summary><strong>5. Self-Service-Kennwortzurücksetzung</strong><span>Vergessene Kennwörter sind ein häufiges Support-Ticket. Mit der Self-Service-Kennwortzurücksetzung können Benutzer ihr Kennwort selbst online zurücksetzen. Das Rückschreiben überträgt das neue Kennwort auf den lokalen Server, und das Überwachungsprotokoll hält fest, wer es wann zurückgesetzt hat.</span><em>Abb. 12–13</em></summary>
<div class="cs-shots">
<figure><a href="/images/projects/hybrid-windows-server/12-writeback-enabled.jpg"><img src="/images/projects/hybrid-windows-server/12-writeback-enabled.jpg" alt="Kennwortrückschreiben aktiviert" loading="lazy"></a><figcaption>Abb. 12: Kennwortrückschreiben aktiviert.</figcaption></figure>
<figure><a href="/images/projects/hybrid-windows-server/13-sspr-audit.png"><img src="/images/projects/hybrid-windows-server/13-sspr-audit.png" alt="Zurücksetzung im Überwachungsprotokoll" loading="lazy"></a><figcaption>Abb. 13: Zurücksetzung im Überwachungsprotokoll.</figcaption></figure>
</div>
</details>

<details class="cs-ph">
<summary><strong>6. Gruppenrichtlinien und Dateizugriff</strong><span>Gruppenrichtlinien wenden Einstellungen von einer zentralen Stelle auf viele Rechner an, und der Befehl gpresult zeigt, welche Einstellungen wirklich angekommen sind. Zugriff auf Freigaben wird an Gruppen statt an einzelne Personen vergeben. Neue Mitarbeitende erhalten so den richtigen Zugriff, indem sie in die richtige Gruppe aufgenommen werden.</span><em>Abb. 14–16</em></summary>
<div class="cs-shots">
<figure><a href="/images/projects/hybrid-windows-server/14-gpo-settings.png"><img src="/images/projects/hybrid-windows-server/14-gpo-settings.png" alt="Einstellungen der Gruppenrichtlinie" loading="lazy"></a><figcaption>Abb. 14: Einstellungen der Gruppenrichtlinie.</figcaption></figure>
<figure><a href="/images/projects/hybrid-windows-server/15-gpresult-client.png"><img src="/images/projects/hybrid-windows-server/15-gpresult-client.png" alt="gpresult am Client" loading="lazy"></a><figcaption>Abb. 15: gpresult am Client.</figcaption></figure>
<figure><a href="/images/projects/hybrid-windows-server/16-share-permissions.png"><img src="/images/projects/hybrid-windows-server/16-share-permissions.png" alt="Freigabe- und NTFS-Berechtigungen nach Gruppen" loading="lazy"></a><figcaption>Abb. 16: Freigabe- und NTFS-Berechtigungen nach Gruppen.</figcaption></figure>
</div>
</details>
