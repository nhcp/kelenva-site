---
project: "endpoint-management"
title: "Test and troubleshooting report"
summary: "Test results and one break and fix incident."
order: 2
updated: 2026-12-17
---
### Enrollment scope and licences

Result: PASS (Fig. 1–2).

### Device join and enrolment

Result: PASS (Fig. 3–4).

### Compliance policy

Result: PASS (Fig. 5–6).

### BitLocker configuration

Result: PASS (Fig. 7–8).

### Windows security baseline

Result: PASS (Fig. 9–10).

### Application deployment

Result: PASS (Fig. 11–12).

### Updates and Conditional Access

Result: PASS (Fig. 13–15).

<h3 id="troubleshooting">Break and fix incident</h3>

#### BF-01: Sign-in blocked on a noncompliant device

Change: BitLocker was turned off on the managed device.

Root cause: The device no longer met the BitLocker rule, so Conditional Access refused the sign-in.

Investigation: The sign-in message and the compliance column in Intune.

Fix and verification: Encryption restored; the device showed Compliant and sign-in worked again.

