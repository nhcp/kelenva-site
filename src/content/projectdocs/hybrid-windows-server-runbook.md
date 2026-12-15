---
project: "hybrid-windows-server"
title: "Runbook"
summary: "Procedure: new synced user, sync check, password reset."
order: 1
updated: 2026-12-15
---
### Purpose

How to create a synced user and check synchronisation.

### New user

Create the account in a synced organisational unit, set the verified UPN suffix and add the department group. Start a delta sync with Start-ADSyncSyncCycle -PolicyType Delta on the Entra Connect server. Confirm the user appears in Entra ID as synced.

### Sync check

Get-ADSyncScheduler shows the schedule. Get-Service ADSync shows whether the sync service is running.

### Password reset

The user resets the password with self-service password reset. Check the audit log if it fails.
