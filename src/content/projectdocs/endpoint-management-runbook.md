---
project: "endpoint-management"
title: "Runbook"
summary: "Procedure: enrol a new device and handle a noncompliant one."
order: 1
updated: 2026-12-17
---
### Purpose

How to bring a new Windows 11 device under management.

### New device

Add the user to Intune-Pilot and check the licence. Join the device to Entra ID with the work account. Run dsregcmd /status and confirm AzureAdJoined: YES. In Intune, check that the device is Compliant.

### Noncompliant device

Open the device in Intune and check device compliance. For encryption, run manage-bde -status C: on the device. Turn BitLocker back on, sync the device and test the sign-in.
