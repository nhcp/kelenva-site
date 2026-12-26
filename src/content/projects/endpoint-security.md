---
title: "Endpoint Security and Central Logging"
summary: "A Windows 11 client that reports its security events to a central server, tested with harmless attacks."
category: "microsoft"
status: "complete"
draft: false
tags: ["Endpoint Security"]
stack: ["Windows Server", "Group Policy", "Event Forwarding", "Sysmon", "Defender", "LAPS"]
environment: "Hyper-V lab: Windows Server 2025 and Windows 11"
result: "Central logging · 1 incident fixed"
date: 2026-12-26
featured: false
brief:
  problem: "Warning signs stay hidden on individual PCs."
  solution: "The PC sends its security events to one server."
  why: "An administrator can check them without signing in to that PC."
lessons: "Names matter: the server's computer name differed from its virtual machine name, so the first policy pointed to a name that did not exist. For the crash, I would next check pending updates and whether the log file was damaged."
facts:
  - value: "5"
    label: "Build phases"
  - value: "3"
    label: "Detection tests"
  - value: "1"
    label: "Break/fix incident solved"
highlights:
  - label: "What I built"
    text: "Windows Event Forwarding, Sysmon, an audit policy and Windows LAPS, set up in a local domain."
  - label: "What I tested"
    text: "Failed logons, a new administrator account and the harmless EICAR antivirus test file."
  - label: "What I found"
    text: "The test events reached the server, so they can be checked without signing in to the client."
incidents:
  - id: "BF-01"
    status: "done"
    title: "Event Log service crashed on the collector"
    test: "Not a planned test: it happened during the build."
    rootCause: "The Windows Event Log service process crashed in wevtsvc.dll. Why the module crashed was not determined."
    foundWith: "System log event 7034 and Application log event 1000."
    fix: "The old ForwardedEvents log was set aside and a new one is in use. Both services run and new events arrive."
    images:
      - src: "/images/projects/endpoint-security/p6-bf3a-eventlog-crash.png"
        caption: "Failure: service terminated, faulting module wevtsvc.dll"
      - src: "/images/projects/endpoint-security/p6-bf3b-old-log.png"
        caption: "Old log kept next to the new one"
      - src: "/images/projects/endpoint-security/p6-bf3-after.png"
        caption: "Verified: services running, failed logons arriving"
security: "Logs are kept on a second machine, the local administrator password is managed by LAPS and stored encrypted, and logon success and failure are audited. This is a lab, so no compliance claims are made. BitLocker and attack surface reduction rules are not part of this project."
---
## Architecture

<div class="cs-arch">
  <div class="cs-node">Windows 11<span>client with Sysmon</span></div>
  <div class="cs-node">Group Policy<span>forwarding, audit, LAPS</span></div>
  <div class="cs-node key">Windows Server<span>event collector</span></div>
  <div class="cs-node">Forwarded Events<span>one place to check</span></div>
</div>

In simple words: the work computer writes down what happens on it and sends a copy to a server. An administrator can then look there for warning signs.

## Evidence

Five phases. Click a phase to see its screenshots, and click a screenshot to open it full size.

<details class="cs-ph">
<summary><strong>1. Domain and lab setup</strong><span>Two virtual machines run on Hyper-V. The client joined the domain lab.local and sits in its own organisational unit, so policies reach only workstations.</span><em>Fig. 1–3</em></summary>
<div class="cs-shots">
<figure><a href="/images/projects/endpoint-security/p6-01-lab-overview.png"><img src="/images/projects/endpoint-security/p6-01-lab-overview.png" alt="The two lab virtual machines" loading="lazy"></a><figcaption>Fig. 1: The two lab virtual machines.</figcaption></figure>
<figure><a href="/images/projects/endpoint-security/p6-02-domain-join.png"><img src="/images/projects/endpoint-security/p6-02-domain-join.png" alt="The client is a member of lab.local" loading="lazy"></a><figcaption>Fig. 2: The client is a member of lab.local.</figcaption></figure>
<figure><a href="/images/projects/endpoint-security/p6-03-ou.png"><img src="/images/projects/endpoint-security/p6-03-ou.png" alt="The client in the Workstations OU" loading="lazy"></a><figcaption>Fig. 3: The client in the Workstations OU.</figcaption></figure>
</div>
</details>

<details class="cs-ph">
<summary><strong>2. Central event forwarding</strong><span>The server collects events and Group Policy tells the client where to send them. This uses tools built into Windows, without extra licences.</span><em>Fig. 4–7</em></summary>
<div class="cs-shots">
<figure><a href="/images/projects/endpoint-security/p6-04-collector.png"><img src="/images/projects/endpoint-security/p6-04-collector.png" alt="Collector services and subscription" loading="lazy"></a><figcaption>Fig. 4: Collector services and subscription.</figcaption></figure>
<figure><a href="/images/projects/endpoint-security/p6-05-gpo.png"><img src="/images/projects/endpoint-security/p6-05-gpo.png" alt="Group Policy pointing the client to the collector" loading="lazy"></a><figcaption>Fig. 5: Group Policy pointing the client to the collector.</figcaption></figure>
<figure><a href="/images/projects/endpoint-security/p6-07-source-active.png"><img src="/images/projects/endpoint-security/p6-07-source-active.png" alt="The client is an active event source" loading="lazy"></a><figcaption>Fig. 6: The client is an active event source.</figcaption></figure>
<figure><a href="/images/projects/endpoint-security/p6-08-forwarded-events.png"><img src="/images/projects/endpoint-security/p6-08-forwarded-events.png" alt="Events from the client on the server" loading="lazy"></a><figcaption>Fig. 7: Events from the client on the server.</figcaption></figure>
</div>
</details>

<details class="cs-ph">
<summary><strong>3. Sysmon</strong><span>Sysmon is a free Microsoft tool that records details such as started programs, network connections and DNS lookups.</span><em>Fig. 8–9</em></summary>
<div class="cs-shots">
<figure><a href="/images/projects/endpoint-security/p6-10-sysmon.png"><img src="/images/projects/endpoint-security/p6-10-sysmon.png" alt="Sysmon running on the client" loading="lazy"></a><figcaption>Fig. 8: Sysmon running on the client.</figcaption></figure>
<figure><a href="/images/projects/endpoint-security/p6-11-sysmon-forwarded.png"><img src="/images/projects/endpoint-security/p6-11-sysmon-forwarded.png" alt="Sysmon events arriving on the server" loading="lazy"></a><figcaption>Fig. 9: Sysmon events arriving on the server.</figcaption></figure>
</div>
</details>

<details class="cs-ph">
<summary><strong>4. Hardening</strong><span>A Group Policy (a central Windows setting) records successful and failed logons. Windows LAPS (Local Administrator Password Solution) gives the local administrator account a managed password that is changed automatically.</span><em>Fig. 10–12</em></summary>
<div class="cs-shots">
<figure><a href="/images/projects/endpoint-security/15-audit-gpo.png"><img src="/images/projects/endpoint-security/15-audit-gpo.png" alt="Audit Logon set to success and failure" loading="lazy"></a><figcaption>Fig. 10: Audit Logon set to success and failure.</figcaption></figure>
<figure><a href="/images/projects/endpoint-security/16-audit-proof.png"><img src="/images/projects/endpoint-security/16-audit-proof.png" alt="The policy applied on the client" loading="lazy"></a><figcaption>Fig. 11: The policy applied on the client.</figcaption></figure>
<figure><a href="/images/projects/endpoint-security/p6-17-laps.png"><img src="/images/projects/endpoint-security/p6-17-laps.png" alt="LAPS stores the encrypted password in Active Directory" loading="lazy"></a><figcaption>Fig. 12: LAPS stores the encrypted password in Active Directory.</figcaption></figure>
</div>
</details>

<details class="cs-ph">
<summary><strong>5. Detection tests</strong><span>I caused harmless security events and then looked for them. EICAR is a standard test file that antivirus programs treat as a virus.</span><em>Fig. 13–17</em></summary>
<div class="cs-shots">
<figure><a href="/images/projects/endpoint-security/p6-09-failed-logon.png"><img src="/images/projects/endpoint-security/p6-09-failed-logon.png" alt="Failed logons on the server (4625 is Windows' number for a failed logon)" loading="lazy"></a><figcaption>Fig. 13: Failed logons on the server (4625 is Windows' number for a failed logon).</figcaption></figure>
<figure><a href="/images/projects/endpoint-security/p6-12-eicar-client.png"><img src="/images/projects/endpoint-security/p6-12-eicar-client.png" alt="Defender detection on the client" loading="lazy"></a><figcaption>Fig. 14: Defender detection on the client.</figcaption></figure>
<figure><a href="/images/projects/endpoint-security/p6-12b-eicar-browser-block.png"><img src="/images/projects/endpoint-security/p6-12b-eicar-browser-block.png" alt="Defender blocks opening the test file" loading="lazy"></a><figcaption>Fig. 15: Defender blocks opening the test file.</figcaption></figure>
<figure><a href="/images/projects/endpoint-security/p6-13-eicar-collector.png"><img src="/images/projects/endpoint-security/p6-13-eicar-collector.png" alt="Defender events on the server (1116 and 1117)" loading="lazy"></a><figcaption>Fig. 16: Defender events on the server (1116 and 1117).</figcaption></figure>
<figure><a href="/images/projects/endpoint-security/p6-14-new-admin.png"><img src="/images/projects/endpoint-security/p6-14-new-admin.png" alt="New account and group change (4720 and 4732)" loading="lazy"></a><figcaption>Fig. 17: New account and group change (4720 and 4732).</figcaption></figure>
</div>
</details>
