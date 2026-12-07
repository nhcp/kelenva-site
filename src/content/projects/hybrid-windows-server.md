---
title: "Hybrid Identity and Windows Server"
summary: "A Windows Server domain with DNS, DHCP and Group Policy, synced to Microsoft Entra ID with Entra Connect."
category: "microsoft"
status: "in-progress"
draft: true
tags: ["Lab", "Servers", "Hybrid"]
stack: ["Windows Server", "Active Directory", "DNS", "DHCP", "Group Policy", "Entra Connect", "Hyper-V"]
environment: "Hyper-V lab plus Microsoft 365 trial"
date: 2026-12-09
featured: false
---
## Business problem

[TWO SENTENCES: the company, and why it needs a local domain synced to the cloud.]

## Architecture

> Diagram: domain controller → Entra Connect → Entra ID → Microsoft 365, with the IP plan

## Chapter 1: Domain, DNS and DHCP

[WHAT YOU BUILT AND WHY.]

> Screenshot: AD Users and Computers with the OU structure

## Chapter 2: Group Policy and security baseline

[WHICH POLICIES: password policy, account lockout, local admin password, drive mapping.]

> Screenshot: Group Policy Management

## Chapter 3: Hybrid sync

[WHAT YOU DID: custom domain, UPN suffix, Entra Connect, sync check.]

> Screenshot: sync healthy in Entra

## Problems I fixed

| Symptom | Cause | Fix |
| --- | --- | --- |
| [WHAT YOU SAW] | [ROOT CAUSE] | [WHAT YOU CHANGED] |

## Testing

| Test | Result |
| --- | --- |
| A new AD user appears in Entra ID | [RESULT] |
| A Group Policy applies on the client | [RESULT] |

## Documentation

[RUNBOOK, IP PLAN, CHANGE LOG: link them in the documents list at the top.]

## Lessons learned

[WHAT YOU WOULD DO DIFFERENTLY IN A REAL COMPANY.]
