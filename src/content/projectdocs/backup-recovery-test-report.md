---
project: "backup-recovery"
title: "Test and troubleshooting report"
summary: "Restore tests and two incidents."
order: 2
updated: 2026-12-27
---
### Tests

| Test | Result |
| --- | --- |
| First backup of C:\Shares | Successful full backup |
| Second backup after a change | Second restore point |
| Restore of deleted payroll.txt | Completed, hash matches |
| Restore of deleted AD user | User present again |
| Full server restore | Not tested |

### Incidents

| Symptom | Cause | Fix |
| --- | --- | --- |
| Local repository not found | Backup disk offline | Disk set online, backup successful |
| Veeam service stopped working | Agent service stopped | Service started, backup successful |
