---
title: "Backup and Disaster Recovery"
summary: "Veeam backups of a Windows domain, with a real restore test and a documented recovery procedure."
category: "microsoft"
status: "in-progress"
draft: true
tags: ["Lab", "Backup", "Recovery"]
stack: ["Veeam Backup & Replication", "Hyper-V", "Windows Server"]
environment: "Hyper-V lab"
date: 2026-12-11
featured: false
---
## Business problem

[TWO SENTENCES: a company that has backups but has never proven it can restore.]

## Architecture

> Diagram: Hyper-V host → Veeam server → backup repository → restore target

## Chapter 1: Backup jobs and retention

[JOBS, SCHEDULE, RETENTION, REPOSITORY.]

> Screenshot: successful backup job

## Chapter 2: Restore tests

[FILE RESTORE AND FULL VM RESTORE, WITH TIMES.]

> Screenshot: restored VM running

## Chapter 3: Ransomware-style scenario

[YOU DELETE OR ENCRYPT DATA IN THE LAB, THEN RECOVER IT. RECORD THE RECOVERY TIME.]

## Recovery objectives

[YOUR RPO AND RTO FOR THE LAB, AND HOW THE TEST COMPARES.]

## Problems I fixed

| Symptom | Cause | Fix |
| --- | --- | --- |
| [WHAT YOU SAW] | [ROOT CAUSE] | [WHAT YOU CHANGED] |

## Documentation

[RECOVERY PROCEDURE (RUNBOOK), TEST REPORT, CHANGE LOG.]

## Lessons learned

[WHAT YOU WOULD DO DIFFERENTLY IN A REAL COMPANY.]
