---
title: "Backup and Recovery"
summary: "Scheduled Veeam backups of Windows file shares, with a tested file restore and recovery of a deleted Active Directory user."
category: "microsoft"
status: "complete"
draft: false
tags: ["Backup"]
stack: ["Veeam Agent for Windows", "Windows Server", "Active Directory", "PowerShell", "Hyper-V"]
environment: "Hyper-V lab"
result: "File and user restore verified · 2 incidents fixed"
date: 2026-12-27
featured: false
brief: {"problem": "A backup that has never been restored is only an assumption.", "solution": "Daily file share backups to a separate disk, followed by real restore tests.", "why": "Deleted files and accounts are common support requests."}
lessons: "A successful job is not the proof. The proof is a restored file with the same hash as the original."
security: "The backup disk is a second virtual disk on the same physical PC, so there is no off-site or offline copy. A full server restore was not tested. This is a lab, so no compliance claims are made."
facts: [{"value": "3 days", "label": "Retention"}, {"value": "Daily 22:00", "label": "Schedule"}, {"value": "2", "label": "Break/fix incidents solved"}]
highlights: [{"label": "What I built", "text": "A Veeam Agent file-level job for C:\\Shares with a dedicated backup disk."}, {"label": "What I tested", "text": "Restore of a deleted file with hash comparison, and a deleted user through the AD Recycle Bin."}, {"label": "What I found", "text": "A missing backup disk and a stopped service both stopped the backups until fixed."}]
incidents: [{"id": "BF-01", "title": "Backup disk not available", "status": "done", "test": "The backup disk was taken offline.", "rootCause": "The backup folder on R: could not be reached.", "foundWith": "The Veeam session error: local repository not found.", "fix": "Disk set online and a successful incremental backup run.", "images": [{"src": "/images/projects/backup-recovery/P4-BF01-fail.png", "caption": "The failure"}, {"src": "/images/projects/backup-recovery/P4-BF01-fix.png", "caption": "Fixed and verified"}]}, {"id": "BF-02", "title": "Backup service stopped", "status": "done", "test": "The Veeam Agent service was stopped.", "rootCause": "The service that runs the backups was not running.", "foundWith": "The Veeam error message and the service state.", "fix": "Service started and a successful incremental backup run.", "images": [{"src": "/images/projects/backup-recovery/P4-BF02-fail.png", "caption": "The failure"}, {"src": "/images/projects/backup-recovery/P4-BF02-fix.png", "caption": "Fixed and verified"}]}]
---
## Architecture

<div class="cs-arch">
  <div class="cs-node">File server<span>C:\Shares on Windows Server</span></div>
  <div class="cs-node key">Veeam Agent<span>daily file-level job</span></div>
  <div class="cs-node">Backup disk<span>R:\VeeamBackup</span></div>
  <div class="cs-node">Restore<span>file, verified by hash</span></div>
</div>

In simple words: the server keeps company files. A copy is made every evening on a separate disk, so a deleted file can be brought back. Deleted user accounts are recovered separately with the Active Directory Recycle Bin, because this backup job covers files only.

## Evidence

Five phases, in the order the work was done. Click a phase to see its screenshots, and click a screenshot to open it full size.

<details class="cs-ph">
<summary><strong>1. Preparation</strong><span>I added a separate disk for backups and created test files. A hash, a fingerprint of a file's content, records their state before the backup.</span><em>Fig. 1–2</em></summary>
<div class="cs-shots">
<figure><a href="/images/projects/backup-recovery/P4-01-backup-disk.png"><img src="/images/projects/backup-recovery/P4-01-backup-disk.png" alt="Backup disk" loading="lazy"></a><figcaption>Fig. 1: Backup disk.</figcaption></figure>
<figure><a href="/images/projects/backup-recovery/P4-02-test-data-hash.png"><img src="/images/projects/backup-recovery/P4-02-test-data-hash.png" alt="Test files and their hashes" loading="lazy"></a><figcaption>Fig. 2: Test files and their hashes.</figcaption></figure>
</div>
</details>

<details class="cs-ph">
<summary><strong>2. Backup job</strong><span>I installed the free Veeam Agent and set what is backed up, where it goes, how long it is kept and when it runs.</span><em>Fig. 3–6</em></summary>
<div class="cs-shots">
<figure><a href="/images/projects/backup-recovery/P4-03-veeam-installed.png"><img src="/images/projects/backup-recovery/P4-03-veeam-installed.png" alt="First backup job wizard" loading="lazy"></a><figcaption>Fig. 3: First backup job wizard.</figcaption></figure>
<figure><a href="/images/projects/backup-recovery/P4-04-job-scope.png"><img src="/images/projects/backup-recovery/P4-04-job-scope.png" alt="Only the file shares selected" loading="lazy"></a><figcaption>Fig. 4: Only the file shares selected.</figcaption></figure>
<figure><a href="/images/projects/backup-recovery/P4-05-job-destination.png"><img src="/images/projects/backup-recovery/P4-05-job-destination.png" alt="Backup folder and 3 days retention" loading="lazy"></a><figcaption>Fig. 5: Backup folder and 3 days retention.</figcaption></figure>
<figure><a href="/images/projects/backup-recovery/P4-06-job-schedule.png"><img src="/images/projects/backup-recovery/P4-06-job-schedule.png" alt="Daily schedule at 22:00" loading="lazy"></a><figcaption>Fig. 6: Daily schedule at 22:00.</figcaption></figure>
</div>
</details>

<details class="cs-ph">
<summary><strong>3. Backup runs</strong><span>I ran the job by hand, changed a file and ran it again, which gives two points in time to restore from.</span><em>Fig. 7–8</em></summary>
<div class="cs-shots">
<figure><a href="/images/projects/backup-recovery/P4-07-backup-success.png"><img src="/images/projects/backup-recovery/P4-07-backup-success.png" alt="First full backup" loading="lazy"></a><figcaption>Fig. 7: First full backup.</figcaption></figure>
<figure><a href="/images/projects/backup-recovery/P4-08-restore-points.png"><img src="/images/projects/backup-recovery/P4-08-restore-points.png" alt="Two restore points" loading="lazy"></a><figcaption>Fig. 8: Two restore points.</figcaption></figure>
</div>
</details>

<details class="cs-ph">
<summary><strong>4. File restore</strong><span>I deleted a file, restored it from the backup and compared its hash with the original.</span><em>Fig. 9–11</em></summary>
<div class="cs-shots">
<figure><a href="/images/projects/backup-recovery/P4-09-file-deleted.png"><img src="/images/projects/backup-recovery/P4-09-file-deleted.png" alt="File deleted" loading="lazy"></a><figcaption>Fig. 9: File deleted.</figcaption></figure>
<figure><a href="/images/projects/backup-recovery/P4-10-file-restore.png"><img src="/images/projects/backup-recovery/P4-10-file-restore.png" alt="File restored from the backup" loading="lazy"></a><figcaption>Fig. 10: File restored from the backup.</figcaption></figure>
<figure><a href="/images/projects/backup-recovery/P4-11-hash-verified.png"><img src="/images/projects/backup-recovery/P4-11-hash-verified.png" alt="Hash matches the original" loading="lazy"></a><figcaption>Fig. 11: Hash matches the original.</figcaption></figure>
</div>
</details>

<details class="cs-ph">
<summary><strong>5. Active Directory user</strong><span>I deleted a test user and brought it back with the AD Recycle Bin, which keeps deleted directory objects.</span><em>Fig. 12–12</em></summary>
<div class="cs-shots">
<figure><a href="/images/projects/backup-recovery/P4-12-ad-user-restored.png"><img src="/images/projects/backup-recovery/P4-12-ad-user-restored.png" alt="Deleted user restored" loading="lazy"></a><figcaption>Fig. 12: Deleted user restored.</figcaption></figure>
</div>
</details>

