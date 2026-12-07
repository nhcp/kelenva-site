---
title: "Identity and Access Management"
summary: "Users, groups and access control for a simulated 20-person company in Microsoft Entra ID and Microsoft 365, automated and audited with Graph PowerShell."
category: "microsoft"
status: "in-progress"
tags: ["Lab", "Identity", "Security"]
stack: ["Microsoft Entra ID", "Microsoft 365", "Microsoft Graph PowerShell", "Conditional Access", "MFA"]
environment: "Microsoft 365 Business Premium trial tenant"
date: 2026-12-08
featured: false
---
## Scope

A simulated company with 20 employees across 10 departments, managed in a Microsoft 365 Business Premium tenant. The goal is the daily work of an identity administrator: create people, give them the right access, prove the setup is correct, and secure sign-in.

## What is built

I created 20 simulated employee accounts with department, job title and German usage location. I created 10 departmental security groups in Microsoft Entra ID and assigned each employee to the right one. The whole setup was automated with Microsoft Graph PowerShell, and an audit script checks every account and membership. The last audit result was 20 PASS and 0 FAIL. I also checked the result in the Microsoft Entra and Microsoft 365 admin centers.

## What comes next

Multi-factor authentication, Conditional Access policies, sign-in log analysis, least-privilege admin roles and an emergency break-glass account. These security steps are the second half of this case study.

## Evidence and documentation

Screenshots, data exports and the audit script are being added to the project repository. A runbook for onboarding and offboarding, a test report and a change log will be published here as each chapter is finished.
