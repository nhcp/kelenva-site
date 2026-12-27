---
project: "backup-recovery"
title: "Runbook"
summary: "Procedure: check the backup, restore a file, restore a user."
order: 1
updated: 2026-12-27
---
### Purpose

How to check the daily backup and recover a deleted file or user.

### Check the backup

Open Veeam Agent and confirm the last P4-Shares run succeeded. If not, check that drive R: is online and that the service VeeamEndpointBackupSvc is running.

### Restore a file

Open Veeam File Level Restore, choose a restore point from before the deletion, browse to the file and restore it. Compare the hash with Get-FileHash if the original hash is known.

### Restore a deleted user

With the AD Recycle Bin enabled, find the object with Get-ADObject -IncludeDeletedObjects and recover it with Restore-ADObject.
