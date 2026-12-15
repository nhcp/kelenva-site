---
title: "Hybrid Identity and Windows Server"
summary: "A Windows Server domain with DNS, DHCP and Group Policy, synchronised to Microsoft Entra ID with Entra Connect."
category: "microsoft"
status: "complete"
draft: false
tags: ["Project 02", "Hybrid Identity"]
stack: ["Windows Server", "Active Directory", "DNS", "DHCP", "Group Policy", "Entra Connect", "Hyper-V"]
environment: "Hyper-V lab plus Microsoft 365 trial tenant"
result: "Hybrid sync · 3 incidents fixed"
date: 2026-12-15
featured: false
facts:
  - value: "6"
    label: "Build phases"
  - value: "16"
    label: "Evidence screenshots"
  - value: "3"
    label: "Break/fix incidents solved"
highlights:
  - label: "What I built"
    text: "DNS and DHCP, an OU structure, password hash sync with OU filtering, self-service password reset with writeback, Group Policy and group-based file access."
  - label: "What I tested"
    text: "IdFix before the first sync, a delta sync, password reset, applied policies on a client and share permissions."
  - label: "What I found"
    text: "Three failures were introduced on purpose. Each was traced to its root cause, then fixed and verified."
incidents:
  - id: "BF-01"
    title: "User synced with the wrong sign-in name"
    status: "done"
    test: "A test user was given a UPN suffix that Entra ID does not have as a verified domain."
    rootCause: "The suffix did not match a verified domain, so Entra ID used the onmicrosoft.com address."
    foundWith: "The user list in Entra ID and the UPN in Active Directory."
    fix: "Suffix corrected, delta sync run and the sign-in name checked in Entra ID."
    images:
      - src: "/images/projects/hybrid-windows-server/BF-01-wrong-upn.png"
        caption: "The failure"
      - src: "/images/projects/hybrid-windows-server/BF-01b-fixed.png"
        caption: "Fixed and verified"
  - id: "BF-02"
    title: "Changes no longer reached the cloud"
    status: "done"
    test: "The ADSync service was stopped."
    rootCause: "The service that runs the synchronisation was not running."
    foundWith: "The service state and the last sync time."
    fix: "Service started, delta sync run and the change confirmed in Entra ID."
    images:
      - src: "/images/projects/hybrid-windows-server/BF-02-sync-stopped.png"
        caption: "The failure"
      - src: "/images/projects/hybrid-windows-server/BF-02b-fixed.png"
        caption: "Fixed and verified"
  - id: "BF-03"
    title: "User disappeared from Entra ID"
    status: "done"
    test: "A user was moved out of the synced organisational unit."
    rootCause: "An object outside the sync scope is treated as deleted in the cloud."
    foundWith: "Deleted users in Entra ID and the object location in Active Directory."
    fix: "User moved back, delta sync run and the account confirmed as active."
    images:
      - src: "/images/projects/hybrid-windows-server/BF-03-user-deleted.png"
        caption: "The failure"
      - src: "/images/projects/hybrid-windows-server/BF-03b-restored.png"
        caption: "Fixed and verified"
security: "Password reset is logged and written back to Active Directory. Only selected organisational units are synced, and file access is assigned through groups. This is a lab, so no compliance claims are made."
---
## Architecture

<div class="cs-arch">
  <div class="cs-node">Domain controller<span>Active Directory, DNS, DHCP</span></div>
  <div class="cs-node">Client<span>Group Policy and file shares</span></div>
  <div class="cs-node key">Entra Connect<span>password hash sync, OU filter</span></div>
  <div class="cs-node">Microsoft Entra ID<span>synced users, SSPR</span></div>
</div>

On-premises Active Directory is the source of the synced accounts. Changes made there are copied to Entra ID.

## Evidence

Six phases, in the order the work was done. Click a phase to see its screenshots, and click a screenshot to open it full size.

<details class="cs-ph">
<summary><strong>1. DNS and DHCP</strong><span>DNS lets machines find the domain, and DHCP hands out IP addresses automatically. Active Directory depends on working DNS.</span><em>Fig. 1–2</em></summary>
<div class="cs-shots">
<figure><a href="/images/projects/hybrid-windows-server/01-dns-zone.png"><img src="/images/projects/hybrid-windows-server/01-dns-zone.png" alt="DNS zone of the domain" loading="lazy"></a><figcaption>Fig. 1: DNS zone of the domain.</figcaption></figure>
<figure><a href="/images/projects/hybrid-windows-server/02-dhcp-scope.jpg"><img src="/images/projects/hybrid-windows-server/02-dhcp-scope.jpg" alt="DHCP scope and a client lease" loading="lazy"></a><figcaption>Fig. 2: DHCP scope and a client lease.</figcaption></figure>
</div>
</details>

<details class="cs-ph">
<summary><strong>2. Organisational units and UPN suffix</strong><span>Organisational units (folders in Active Directory) separate the accounts to be synced. The UPN suffix is the part after @ in the sign-in name and has to match a domain Entra ID accepts.</span><em>Fig. 3–4</em></summary>
<div class="cs-shots">
<figure><a href="/images/projects/hybrid-windows-server/03-ou-structure.png"><img src="/images/projects/hybrid-windows-server/03-ou-structure.png" alt="Organisational unit structure" loading="lazy"></a><figcaption>Fig. 3: Organisational unit structure.</figcaption></figure>
<figure><a href="/images/projects/hybrid-windows-server/04-upn-suffix.png"><img src="/images/projects/hybrid-windows-server/04-upn-suffix.png" alt="UPN suffix for sign-in names" loading="lazy"></a><figcaption>Fig. 4: UPN suffix for sign-in names.</figcaption></figure>
</div>
</details>

<details class="cs-ph">
<summary><strong>3. Pre-sync check and Entra Connect</strong><span>IdFix looks for attribute errors before anything is copied. Entra Connect was then set up with password hash sync and limited to the chosen organisational units.</span><em>Fig. 5–8</em></summary>
<div class="cs-shots">
<figure><a href="/images/projects/hybrid-windows-server/05-idfix-check.png"><img src="/images/projects/hybrid-windows-server/05-idfix-check.png" alt="IdFix check before the first sync" loading="lazy"></a><figcaption>Fig. 5: IdFix check before the first sync.</figcaption></figure>
<figure><a href="/images/projects/hybrid-windows-server/06-connect-signin.png"><img src="/images/projects/hybrid-windows-server/06-connect-signin.png" alt="Password hash sync selected" loading="lazy"></a><figcaption>Fig. 6: Password hash sync selected.</figcaption></figure>
<figure><a href="/images/projects/hybrid-windows-server/07-connect-ou-filter.png"><img src="/images/projects/hybrid-windows-server/07-connect-ou-filter.png" alt="Only the chosen OUs are synced" loading="lazy"></a><figcaption>Fig. 7: Only the chosen OUs are synced.</figcaption></figure>
<figure><a href="/images/projects/hybrid-windows-server/08-connect-complete.png"><img src="/images/projects/hybrid-windows-server/08-connect-complete.png" alt="Entra Connect setup completed" loading="lazy"></a><figcaption>Fig. 8: Entra Connect setup completed.</figcaption></figure>
</div>
</details>

<details class="cs-ph">
<summary><strong>4. Sync verification</strong><span>I checked in Entra ID that the users arrived as synced accounts, then started a delta sync, which transfers only the changes.</span><em>Fig. 9–11</em></summary>
<div class="cs-shots">
<figure><a href="/images/projects/hybrid-windows-server/09-entra-synced-users.png"><img src="/images/projects/hybrid-windows-server/09-entra-synced-users.png" alt="Synced users in Entra ID" loading="lazy"></a><figcaption>Fig. 9: Synced users in Entra ID.</figcaption></figure>
<figure><a href="/images/projects/hybrid-windows-server/10-synced-user-detail.png"><img src="/images/projects/hybrid-windows-server/10-synced-user-detail.png" alt="Details of one synced user" loading="lazy"></a><figcaption>Fig. 10: Details of one synced user.</figcaption></figure>
<figure><a href="/images/projects/hybrid-windows-server/11-delta-sync.png"><img src="/images/projects/hybrid-windows-server/11-delta-sync.png" alt="Delta sync and scheduler settings" loading="lazy"></a><figcaption>Fig. 11: Delta sync and scheduler settings.</figcaption></figure>
</div>
</details>

<details class="cs-ph">
<summary><strong>5. Self-service password reset</strong><span>Users reset their own password in the cloud, and password writeback returns it to Active Directory. The audit log records the reset.</span><em>Fig. 12–13</em></summary>
<div class="cs-shots">
<figure><a href="/images/projects/hybrid-windows-server/12-writeback-enabled.jpg"><img src="/images/projects/hybrid-windows-server/12-writeback-enabled.jpg" alt="Password writeback enabled" loading="lazy"></a><figcaption>Fig. 12: Password writeback enabled.</figcaption></figure>
<figure><a href="/images/projects/hybrid-windows-server/13-sspr-audit.png"><img src="/images/projects/hybrid-windows-server/13-sspr-audit.png" alt="Password reset in the audit log" loading="lazy"></a><figcaption>Fig. 13: Password reset in the audit log.</figcaption></figure>
</div>
</details>

<details class="cs-ph">
<summary><strong>6. Group Policy and file access</strong><span>Group Policy applies settings centrally and gpresult shows what reached the client. File access is granted to groups, not single users.</span><em>Fig. 14–16</em></summary>
<div class="cs-shots">
<figure><a href="/images/projects/hybrid-windows-server/14-gpo-settings.png"><img src="/images/projects/hybrid-windows-server/14-gpo-settings.png" alt="Group Policy settings" loading="lazy"></a><figcaption>Fig. 14: Group Policy settings.</figcaption></figure>
<figure><a href="/images/projects/hybrid-windows-server/15-gpresult-client.png"><img src="/images/projects/hybrid-windows-server/15-gpresult-client.png" alt="gpresult on the client" loading="lazy"></a><figcaption>Fig. 15: gpresult on the client.</figcaption></figure>
<figure><a href="/images/projects/hybrid-windows-server/16-share-permissions.png"><img src="/images/projects/hybrid-windows-server/16-share-permissions.png" alt="Share and NTFS permissions by group" loading="lazy"></a><figcaption>Fig. 16: Share and NTFS permissions by group.</figcaption></figure>
</div>
</details>
