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

## Evidence gallery

Screenshots from the live tenant, in the order the work was done. Click any image to open it full size.

### Phase 1: Users, groups and audit

[![Entra admin center showing the list of simulated employee accounts](/images/projects/identity-access/01-users-list.png)](/images/projects/identity-access/01-users-list.png)
*Fig. 1: The simulated employee accounts in Microsoft Entra ID.*

[![A single user profile showing department, job title and usage location](/images/projects/identity-access/02-user-profile.png)](/images/projects/identity-access/02-user-profile.png)
*Fig. 2: One user profile with its attributes.*

[![Entra admin center showing the departmental security groups](/images/projects/identity-access/03-groups-list.png)](/images/projects/identity-access/03-groups-list.png)
*Fig. 3: The departmental security groups.*

[![Members tab of one security group](/images/projects/identity-access/04-group-members.png)](/images/projects/identity-access/04-group-members.png)
*Fig. 4: The Members tab of one group, confirming the assignments.*

[![Identity audit script output](/images/projects/identity-access/05-identity-audit.png)](/images/projects/identity-access/05-identity-audit.png)
*Fig. 5: Output of the identity audit script.*

### Phase 2: Emergency access

[![Role assignment for the emergency admin account](/images/projects/identity-access/06-emergency-admin-role-assignment.png)](/images/projects/identity-access/06-emergency-admin-role-assignment.png)
*Fig. 6: Role assignment for the emergency (break-glass) admin account, created before any policy.*

### Phase 3: MFA and Conditional Access

[![Security defaults disabled in Microsoft Entra ID](/images/projects/identity-access/07-security-defaults-disabled.png)](/images/projects/identity-access/07-security-defaults-disabled.png)
*Fig. 7: Security defaults disabled so Conditional Access policies can be used.*

[![Pilot-MFA group in Entra ID](/images/projects/identity-access/08-pilot-mfa-group.png)](/images/projects/identity-access/08-pilot-mfa-group.png)
*Fig. 8: The Pilot-MFA group used to test MFA before wider rollout.*

[![Microsoft Authenticator registration screen](/images/projects/identity-access/13-authenticator-registration.png)](/images/projects/identity-access/13-authenticator-registration.png)
*Fig. 13: Microsoft Authenticator registration.*
