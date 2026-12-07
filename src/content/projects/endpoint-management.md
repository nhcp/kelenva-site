---
title: "Endpoint Management with Intune"
summary: "Windows 11 devices enrolled, kept compliant and secured from the cloud, with a Defender baseline."
category: "microsoft"
status: "in-progress"
draft: true
tags: ["Lab", "Endpoints", "Security"]
stack: ["Intune", "Microsoft Entra ID", "Windows 11", "Microsoft Defender", "BitLocker"]
environment: "Windows 11 VM plus Microsoft 365 Business Premium trial"
date: 2026-12-10
featured: false
---
## Business problem

[TWO SENTENCES: laptops nobody can see or secure, and slow onboarding for new hires.]

## Architecture

> Diagram: Windows 11 → Entra join → Intune → compliance policy → Conditional Access

## Chapter 1: Enrollment

[HOW THE DEVICE JOINS AND SHOWS UP IN INTUNE.]

> Screenshot: device in Intune

## Chapter 2: Compliance and security baseline

[RULES: BitLocker, minimum OS version, password, Defender.]

> Screenshot: compliance policy and a non-compliant device

## Chapter 3: Apps and configuration

[WHAT YOU DEPLOYED AND CONFIGURED.]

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

## Documentation

[RUNBOOK: how to enroll a new laptop. TEST REPORT. CHANGE LOG.]

## Lessons learned

[WHAT YOU WOULD DO DIFFERENTLY WITH 500 DEVICES.]
