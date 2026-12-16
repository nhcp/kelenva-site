---
title: "Endpoint Management with Intune"
summary: "A Windows 11 device enrolled in Intune, encrypted, patched and allowed to sign in only while compliant."
category: "microsoft"
status: "complete"
draft: false
tags: ["Project 03", "Endpoint Management"]
stack: ["Intune", "Microsoft Entra ID", "Windows 11", "BitLocker", "Conditional Access"]
environment: "Windows 11 VM plus Microsoft 365 Business Premium trial"
result: "Compliant access · 1 incident fixed"
date: 2026-12-17
featured: false
facts:
  - value: "7"
    label: "Build phases"
  - value: "15"
    label: "Evidence screenshots"
  - value: "1"
    label: "Break/fix incident solved"
highlights:
  - label: "What I built"
    text: "Scoped enrolment, a compliance policy, BitLocker, a security baseline, an app deployment, an update ring and Conditional Access."
  - label: "What I tested"
    text: "Join state, compliance, encryption, baseline status, app status and sign-in."
  - label: "What I found"
    text: "A noncompliant device is blocked at sign-in and regains access once compliant."
incidents:
  - id: "BF-01"
    status: "done"
    title: "Sign-in blocked on a noncompliant device"
    test: "BitLocker was turned off on the managed device."
    rootCause: "The device no longer met the BitLocker rule, so Conditional Access refused the sign-in."
    foundWith: "The sign-in message and the compliance column in Intune."
    fix: "Encryption restored; the device showed Compliant and sign-in worked again."
    images:
      - src: "/images/projects/endpoint-management/BF01-1-before.png"
        caption: "Before: compliant"
      - src: "/images/projects/endpoint-management/BF01-2-noncompliant.png"
        caption: "Failure: noncompliant"
      - src: "/images/projects/endpoint-management/BF01-3-blocked.png"
        caption: "Impact: sign-in blocked"
      - src: "/images/projects/endpoint-management/BF01-4-fixed.png"
        caption: "Fixed: compliant again"
      - src: "/images/projects/endpoint-management/BF01-5-access-restored.png"
        caption: "Verified: access restored"
security: "Only compliant devices may sign in, the system drive is encrypted and enrolment is limited to a pilot group. This is a lab, so no compliance claims are made."
---
## Architecture

<div class="cs-arch">
  <div class="cs-node">Windows 11<span>virtual machine</span></div>
  <div class="cs-node">Microsoft Entra ID<span>device join</span></div>
  <div class="cs-node key">Intune<span>compliance, settings, apps</span></div>
  <div class="cs-node">Conditional Access<span>compliant devices only</span></div>
</div>

In simple words: the company manages a work computer from the cloud. It checks that the computer is safe, and only then lets the user in.

## Evidence

Seven phases, in the order the work was done. Click a phase to see its screenshots, and click a screenshot to open it full size.

<details class="cs-ph">
<summary><strong>1. Enrollment scope and licences</strong><span>I decided who may enrol devices: only the pilot group, not the whole company. Its two members need a licence that includes Intune. Starting small means a wrong setting affects few people. The scope is the list of users whose devices Intune is allowed to take over. A licence is needed too: without it, enrolment fails even when the scope is correct.</span><em>Fig. 1–2</em></summary>
<div class="cs-shots">
<figure><a href="/images/projects/endpoint-management/01-mdm-user-scope.png"><img src="/images/projects/endpoint-management/01-mdm-user-scope.png" alt="MDM user scope limited to the Intune-Pilot group" loading="lazy"></a><figcaption>Fig. 1: MDM user scope limited to the Intune-Pilot group.</figcaption></figure>
<figure><a href="/images/projects/endpoint-management/02-pilot-group-license.png"><img src="/images/projects/endpoint-management/02-pilot-group-license.png" alt="Pilot group members and their Business Premium licences" loading="lazy"></a><figcaption>Fig. 2: Pilot group members and their Business Premium licences.</figcaption></figure>
</div>
</details>

<details class="cs-ph">
<summary><strong>2. Device join and enrolment</strong><span>A Windows 11 virtual machine was joined to Entra ID, the company directory in the cloud. It then appears in Intune, where an administrator can see and manage it without physical access. The command dsregcmd /status shows on the computer itself whether the join worked. I checked both sides, the device and the Intune portal, because one side alone does not prove the result.</span><em>Fig. 3–4</em></summary>
<div class="cs-shots">
<figure><a href="/images/projects/endpoint-management/03-dsregcmd-joined.png"><img src="/images/projects/endpoint-management/03-dsregcmd-joined.png" alt="dsregcmd /status shows AzureAdJoined: YES" loading="lazy"></a><figcaption>Fig. 3: dsregcmd /status shows AzureAdJoined: YES.</figcaption></figure>
<figure><a href="/images/projects/endpoint-management/04-intune-device.png"><img src="/images/projects/endpoint-management/04-intune-device.png" alt="Device in Intune with primary user and compliance state" loading="lazy"></a><figcaption>Fig. 4: Device in Intune with primary user and compliance state.</figcaption></figure>
</div>
</details>

<details class="cs-ph">
<summary><strong>3. Compliance policy</strong><span>A compliance policy states what a device must meet to count as safe. Here the rule is that BitLocker, the Windows drive encryption, is required, so data stays unreadable if a laptop is lost. The policy does not change anything on the computer. It only reports Compliant or Noncompliant, and other rules such as Conditional Access can then act on that result.</span><em>Fig. 5–6</em></summary>
<div class="cs-shots">
<figure><a href="/images/projects/endpoint-management/05-compliance-settings.png"><img src="/images/projects/endpoint-management/05-compliance-settings.png" alt="BitLocker required, noncompliant devices marked immediately" loading="lazy"></a><figcaption>Fig. 5: BitLocker required, noncompliant devices marked immediately.</figcaption></figure>
<figure><a href="/images/projects/endpoint-management/06-compliant.png"><img src="/images/projects/endpoint-management/06-compliant.png" alt="The device is reported as Compliant" loading="lazy"></a><figcaption>Fig. 6: The device is reported as Compliant.</figcaption></figure>
</div>
</details>

<details class="cs-ph">
<summary><strong>4. BitLocker configuration</strong><span>A compliance rule only checks, it does not configure. A separate settings profile turns encryption on, and a command on the device confirms that the drive is really encrypted. Encryption protects the files if someone removes the drive or steals the laptop. The manage-bde command is Windows' built-in tool for showing the real encryption state, so I did not rely on the portal alone.</span><em>Fig. 7–8</em></summary>
<div class="cs-shots">
<figure><a href="/images/projects/endpoint-management/07-config-profile.png"><img src="/images/projects/endpoint-management/07-config-profile.png" alt="Settings catalog profile requiring device encryption" loading="lazy"></a><figcaption>Fig. 7: Settings catalog profile requiring device encryption.</figcaption></figure>
<figure><a href="/images/projects/endpoint-management/08-bitlocker-on.png"><img src="/images/projects/endpoint-management/08-bitlocker-on.png" alt="manage-bde: drive C: fully encrypted, protection on" loading="lazy"></a><figcaption>Fig. 8: manage-bde: drive C: fully encrypted, protection on.</figcaption></figure>
</div>
</details>

<details class="cs-ph">
<summary><strong>5. Windows security baseline</strong><span>A security baseline is a set of settings recommended by Microsoft, applied in one step instead of one by one. I assigned it to the pilot group and checked the result on the device. Without a baseline, every setting has to be chosen by hand and some are easily forgotten. The status report shows whether the settings arrived, or whether they failed or conflicted with another profile.</span><em>Fig. 9–10</em></summary>
<div class="cs-shots">
<figure><a href="/images/projects/endpoint-management/09-baseline-assigned.png"><img src="/images/projects/endpoint-management/09-baseline-assigned.png" alt="Windows security baseline assigned to the pilot group" loading="lazy"></a><figcaption>Fig. 9: Windows security baseline assigned to the pilot group.</figcaption></figure>
<figure><a href="/images/projects/endpoint-management/10-baseline-status.png"><img src="/images/projects/endpoint-management/10-baseline-status.png" alt="One device succeeded, no errors or conflicts" loading="lazy"></a><figcaption>Fig. 10: One device succeeded, no errors or conflicts.</figcaption></figure>
</div>
</details>

<details class="cs-ph">
<summary><strong>6. Application deployment</strong><span>Software can be installed automatically, so nobody has to visit each computer. I packaged 7-Zip as a required app with a detection rule, which is how Intune checks that it is installed. Intune installs the app in the background without the user needing administrator rights. The install status shows where it worked, which saves a visit or a remote session for every computer.</span><em>Fig. 11–12</em></summary>
<div class="cs-shots">
<figure><a href="/images/projects/endpoint-management/11-app-config.png"><img src="/images/projects/endpoint-management/11-app-config.png" alt="Detection rule and required assignment" loading="lazy"></a><figcaption>Fig. 11: Detection rule and required assignment.</figcaption></figure>
<figure><a href="/images/projects/endpoint-management/12-7zip-installed.png"><img src="/images/projects/endpoint-management/12-7zip-installed.png" alt="Install status of 7-Zip without failures" loading="lazy"></a><figcaption>Fig. 12: Install status of 7-Zip without failures.</figcaption></figure>
</div>
</details>

<details class="cs-ph">
<summary><strong>7. Updates and Conditional Access</strong><span>An update ring controls when Windows updates install, so they do not interrupt work and are not postponed for ever. Conditional Access then allows sign-in only from compliant devices. A delay period gives time to notice a faulty update before it reaches devices. Conditional Access works like a doorman: even with the correct password, a device that is not compliant is not let in.</span><em>Fig. 13–15</em></summary>
<div class="cs-shots">
<figure><a href="/images/projects/endpoint-management/13-update-ring.png"><img src="/images/projects/endpoint-management/13-update-ring.png" alt="Update ring settings for the pilot group" loading="lazy"></a><figcaption>Fig. 13: Update ring settings for the pilot group.</figcaption></figure>
<figure><a href="/images/projects/endpoint-management/14-ca-policy.png"><img src="/images/projects/endpoint-management/14-ca-policy.png" alt="Policy on: a compliant device is required" loading="lazy"></a><figcaption>Fig. 14: Policy on: a compliant device is required.</figcaption></figure>
<figure><a href="/images/projects/endpoint-management/15-signin-success.png"><img src="/images/projects/endpoint-management/15-signin-success.png" alt="Successful sign-in from the managed device" loading="lazy"></a><figcaption>Fig. 15: Successful sign-in from the managed device.</figcaption></figure>
</div>
</details>

