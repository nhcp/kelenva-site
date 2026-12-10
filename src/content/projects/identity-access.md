---
title: "Identity and Access Management"
summary: "20 users, 10 groups, MFA and Conditional Access in Microsoft Entra ID, automated and audited with PowerShell."
category: "microsoft"
status: "in-progress"
tags: ["Lab", "Identity", "Security"]
stack: ["Microsoft Entra ID", "Microsoft 365", "Microsoft Graph PowerShell", "Conditional Access", "MFA"]
environment: "Microsoft 365 Business Premium trial tenant"
result: "Audit 20 PASS · 0 FAIL"
date: 2026-12-08
featured: false
highlights:
  - label: "Scope"
    text: "A simulated 20-person company. Give people the right access, prove it, secure sign-in."
  - label: "Built"
    text: "Users, groups, audit script, break-glass admin, MFA pilot group."
  - label: "Next"
    text: "Conditional Access, Helpdesk role, offboarding, break and fix."
incidents:
  - id: "BF-01"
    title: "MFA not applied to a user"
    status: "planned"
    test: "Remove a test user from the policy group and trace why sign-in no longer asks for MFA."
  - id: "BF-02"
    title: "Licence assignment failed"
    status: "planned"
    test: "Clear a user's usage location and investigate the group licence error."
  - id: "BF-03"
    title: "Offboarded user still signed in"
    status: "planned"
    test: "Block sign-in without revoking sessions and prove the existing session still works."
security: "The emergency admin account was created before any policy and is excluded from all of them. MFA is tested on a pilot group in report-only mode before rollout. Daily password resets use the Helpdesk Administrator role, not Global Administrator. This is a lab, so no compliance claims are made."
---
## Architecture

<div class="cs-arch">
  <div class="cs-node">20 users<span>department, job title, usage location DE</span></div>
  <div class="cs-node">10 security groups<span>one per department</span></div>
  <div class="cs-node key">Conditional Access<span>MFA, pilot group first</span></div>
  <div class="cs-node">Microsoft 365 apps<span>Outlook, Teams, SharePoint</span></div>
</div>

The emergency admin account sits outside every policy. Accounts and groups are created and checked by Graph PowerShell scripts.

## Evidence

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
*Fig. 5: Output of the identity audit script: 20 PASS, 0 FAIL.*

### Phase 2: Emergency access

[![Role assignment for the emergency admin account](/images/projects/identity-access/06-emergency-admin-role-assignment.png)](/images/projects/identity-access/06-emergency-admin-role-assignment.png)
*Fig. 6: The emergency (break-glass) admin account, created before any policy.*

### Phase 3: MFA and Conditional Access

[![Security defaults disabled in Microsoft Entra ID](/images/projects/identity-access/07-security-defaults-disabled.png)](/images/projects/identity-access/07-security-defaults-disabled.png)
*Fig. 7: Security defaults disabled so Conditional Access policies can be used.*

[![Pilot-MFA group in Entra ID](/images/projects/identity-access/08-pilot-mfa-group.png)](/images/projects/identity-access/08-pilot-mfa-group.png)
*Fig. 8: The Pilot-MFA group used to test MFA before wider rollout.*

[![Microsoft Authenticator registration screen](/images/projects/identity-access/13-authenticator-registration.png)](/images/projects/identity-access/13-authenticator-registration.png)
*Fig. 9: Microsoft Authenticator registration.*
