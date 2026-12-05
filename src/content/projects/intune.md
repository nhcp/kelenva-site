---
title: "Intune Endpoint Management"
summary: "A Windows 11 machine enrolled, kept compliant and managed from the cloud, the way an IT team manages a fleet of laptops."
category: "microsoft"
status: "in-progress"
draft: true
tags: ["Lab", "Endpoints", "Intune"]
stack: ["Intune", "Entra ID", "Windows 11", "Company Portal", "PowerShell"]
environment: "Windows 11 VM plus Microsoft 365 trial"
date: 2026-12-06
featured: false
---
## Business problem

[TWO SENTENCES: a company with N laptops where nobody knows which are encrypted or patched, and new hires wait days for a working machine.]

## Architecture

> Your own diagram: Windows 11 VM → Entra join → Intune → compliance policy → Conditional Access

## Before you start

Intune and Conditional Access need Microsoft 365 Business Premium. Confirm the trial plan first.

> Screenshot: Licenses page showing the plan

## Build steps

### 1. Create a device group and assign the license

[WHAT YOU DID AND WHY.]

> Screenshot: dynamic device group

### 2. Join the Windows 11 VM to Entra ID and confirm enrollment

[WHAT YOU DID AND WHY.]

> Screenshot: device visible in Intune

### 3. Write a compliance policy

[WHICH RULES: BitLocker, minimum OS version, password, Defender.]

> Screenshot: policy settings

### 4. Push a configuration profile

[WHAT YOU CONFIGURED.]

> Screenshot: profile assigned and succeeded

### 5. Deploy an app and require compliance for sign-in

[WHICH APP, AND THE CONDITIONAL ACCESS RULE.]

> Screenshot: app installed on the device

## Problems I fixed

| Symptom | Cause | Fix |
| --- | --- | --- |
| [WHAT YOU SAW] | [ROOT CAUSE] | [WHAT YOU CHANGED] |

## Testing

| Test | Result |
| --- | --- |
| A device without encryption shows Non-compliant | [RESULT] |
| A non-compliant device is blocked from Microsoft 365 | [RESULT] |
| Fixing the setting turns it Compliant | [RESULT AND TIME] |

## Security decisions

[WHY: encryption required, grace period length, which users are in scope, a test group before everyone.]

## Scripts and exports

```powershell
Get-MgDeviceManagementManagedDevice | Select DeviceName, ComplianceState, OperatingSystem
```

Export every policy as JSON before the trial ends. The tenant disappears, the evidence stays.

## Lessons learned

[WHAT YOU WOULD DO DIFFERENTLY WITH 500 DEVICES.]
