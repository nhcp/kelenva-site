---
title: "Identity and Access Management"
summary: "A simulated 20-person company in Microsoft Entra ID: accounts, groups, MFA, least-privilege roles, licensing and offboarding, automated and tested with PowerShell."
category: "microsoft"
status: "complete"
tags: ["Lab", "Identity", "Security"]
stack: ["Microsoft Entra ID", "Microsoft 365", "Microsoft Graph PowerShell", "Conditional Access", "MFA"]
environment: "Microsoft 365 Business Premium trial tenant"
result: "Audit 20 PASS · 3 incidents fixed"
date: 2026-12-08
featured: false
facts:
  - value: "20"
    label: "Employee accounts"
  - value: "10"
    label: "Security groups"
  - value: "5"
    label: "Conditional Access policies (1 custom)"
  - value: "3"
    label: "Break/fix incidents solved"
highlights:
  - label: "What I built"
    text: "Accounts and groups, two emergency admin accounts, MFA with Conditional Access, a Helpdesk role, group licensing and an offboarding routine."
  - label: "What I tested"
    text: "An audit script, MFA in report-only mode before enforcing it, role limits, sign-in logs and offboarding."
  - label: "What I found"
    text: "Three failures were introduced on purpose. Each was traced to its root cause with logs and PowerShell, then fixed and verified."
incidents:
  - id: "BF-01"
    title: "MFA policy not applied to a user"
    status: "done"
    test: "A test user was removed from the group that the MFA policy targets."
    rootCause: "The user was outside the policy's target group."
    foundWith: "Entra sign-in log, Conditional Access tab: policy not applied."
    fix: "Group membership restored. The next sign-in applied the policy and MFA succeeded."
    images:
      - src: "/images/projects/identity-access/BF01-01-mfa-group-membership-removed.png"
        caption: "User removed from the group"
      - src: "/images/projects/identity-access/BF01-02-signin-log-policy-not-applied.png"
        caption: "Sign-in log: not applied"
      - src: "/images/projects/identity-access/BF01-03-mfa-policy-restored-success.png"
        caption: "Restored: policy applied"
  - id: "BF-02"
    title: "Group licence assignment failed"
    status: "done"
    test: "A licensed group could not assign a licence to a member."
    rootCause: "There were not enough available licences."
    foundWith: "The group's Licenses page, Errors and issues."
    fix: "A licence was made available again and the licence state changed to Active."
    images:
      - src: "/images/projects/identity-access/BF-02a-group-license-error.png"
        caption: "The licence error"
      - src: "/images/projects/identity-access/BF-02b-group-license-active.png"
        caption: "Fixed: licence active"
  - id: "BF-03"
    title: "Sessions after offboarding"
    status: "done"
    test: "All active sessions of a blocked account were revoked with PowerShell."
    rootCause: "Blocking sign-in does not end sessions that are already open."
    foundWith: "Microsoft Graph PowerShell: Revoke-MgUserSignInSession."
    fix: "All sessions revoked. The command returned success."
    images:
      - src: "/images/projects/identity-access/BF-01-03-session-revocation-success.png"
        caption: "Sessions revoked"
security: "Two emergency admin accounts were created before any policy and are excluded from all of them. MFA was tested in report-only mode on a pilot group before it was switched on. Daily password resets use the Helpdesk Administrator role, which cannot change security settings. Offboarding blocks sign-in and revokes all sessions. This is a lab, so no compliance claims are made."
---
## Architecture

<div class="cs-arch">
  <div class="cs-node">20 users<span>department, job title, usage location DE</span></div>
  <div class="cs-node">10 security groups<span>one per department</span></div>
  <div class="cs-node key">Conditional Access<span>MFA for the pilot group first</span></div>
  <div class="cs-node">Microsoft 365 apps<span>Outlook, Teams, SharePoint</span></div>
</div>

The emergency admin accounts sit outside every policy. Accounts and groups are created and checked by Graph PowerShell scripts.

## Evidence

Seven phases, in the order the work was done. Click a phase to see its screenshots, and click a screenshot to open it full size.

<details class="cs-ph">
<summary><strong>1. Users, groups and audit</strong><span>20 accounts and 10 department groups, created with PowerShell and checked by an audit script.</span><em>Fig. 1–5</em></summary>
<div class="cs-shots">
<figure><a href="/images/projects/identity-access/01-users-list.png"><img src="/images/projects/identity-access/01-users-list.png" alt="List of simulated employee accounts" loading="lazy"></a><figcaption>Fig. 1: The employee accounts in Entra ID.</figcaption></figure>
<figure><a href="/images/projects/identity-access/02-user-profile.png"><img src="/images/projects/identity-access/02-user-profile.png" alt="User profile with department, job title and usage location" loading="lazy"></a><figcaption>Fig. 2: One profile with its attributes.</figcaption></figure>
<figure><a href="/images/projects/identity-access/03-groups-list.png"><img src="/images/projects/identity-access/03-groups-list.png" alt="Departmental security groups" loading="lazy"></a><figcaption>Fig. 3: The department groups.</figcaption></figure>
<figure><a href="/images/projects/identity-access/04-group-members.png"><img src="/images/projects/identity-access/04-group-members.png" alt="Members tab of one group" loading="lazy"></a><figcaption>Fig. 4: Members of one group.</figcaption></figure>
<figure><a href="/images/projects/identity-access/05-identity-audit.png"><img src="/images/projects/identity-access/05-identity-audit.png" alt="Identity audit script output" loading="lazy"></a><figcaption>Fig. 5: Audit script result: 20 PASS, 0 FAIL.</figcaption></figure>
</div>
</details>

<details class="cs-ph">
<summary><strong>2. Emergency access</strong><span>Emergency admin accounts exist before any policy, so a policy mistake cannot lock everyone out.</span><em>Fig. 6</em></summary>
<div class="cs-shots">
<figure><a href="/images/projects/identity-access/06-emergency-admin-role-assignment.png"><img src="/images/projects/identity-access/06-emergency-admin-role-assignment.png" alt="Role assignment for the emergency admin account" loading="lazy"></a><figcaption>Fig. 6: Role assignment of the emergency admin account.</figcaption></figure>
</div>
</details>

<details class="cs-ph">
<summary><strong>3. MFA and Conditional Access</strong><span>MFA was tested in report-only mode first, then switched on.</span><em>Fig. 7–13</em></summary>
<div class="cs-shots">
<figure><a href="/images/projects/identity-access/07-security-defaults-disabled.png"><img src="/images/projects/identity-access/07-security-defaults-disabled.png" alt="Security defaults disabled" loading="lazy"></a><figcaption>Fig. 7: Security defaults off, so custom policies can be used.</figcaption></figure>
<figure><a href="/images/projects/identity-access/08-pilot-mfa-group.png"><img src="/images/projects/identity-access/08-pilot-mfa-group.png" alt="Pilot MFA group" loading="lazy"></a><figcaption>Fig. 8: The pilot group for MFA.</figcaption></figure>
<figure><a href="/images/projects/identity-access/09-conditional-access-policy.png"><img src="/images/projects/identity-access/09-conditional-access-policy.png" alt="Conditional Access policy requiring MFA" loading="lazy"></a><figcaption>Fig. 9: The policy requiring MFA.</figcaption></figure>
<figure><a href="/images/projects/identity-access/10-report-only-signin-evaluation.png"><img src="/images/projects/identity-access/10-report-only-signin-evaluation.png" alt="Report-only sign-in evaluation" loading="lazy"></a><figcaption>Fig. 10: Report-only: what the policy would have done.</figcaption></figure>
<figure><a href="/images/projects/identity-access/11-conditional-access-policy-enabled.png"><img src="/images/projects/identity-access/11-conditional-access-policy-enabled.png" alt="Conditional Access policy enabled" loading="lazy"></a><figcaption>Fig. 11: The policy switched on.</figcaption></figure>
<figure><a href="/images/projects/identity-access/12-mfa-prompt-during-signin.png"><img src="/images/projects/identity-access/12-mfa-prompt-during-signin.png" alt="MFA prompt during sign-in" loading="lazy"></a><figcaption>Fig. 12: MFA prompt at sign-in.</figcaption></figure>
<figure><a href="/images/projects/identity-access/13-authenticator-registration.png"><img src="/images/projects/identity-access/13-authenticator-registration.png" alt="Authenticator registration" loading="lazy"></a><figcaption>Fig. 13: Authenticator registration.</figcaption></figure>
</div>
</details>

<details class="cs-ph">
<summary><strong>4. Least privilege</strong><span>The Helpdesk role can reset passwords but is blocked from security settings.</span><em>Fig. 14–16</em></summary>
<div class="cs-shots">
<figure><a href="/images/projects/identity-access/14-helpdesk-admin-role-assignment.png"><img src="/images/projects/identity-access/14-helpdesk-admin-role-assignment.png" alt="Helpdesk Administrator role assignment" loading="lazy"></a><figcaption>Fig. 14: Helpdesk Administrator instead of Global Administrator.</figcaption></figure>
<figure><a href="/images/projects/identity-access/15-helpdesk-password-reset-success.png"><img src="/images/projects/identity-access/15-helpdesk-password-reset-success.png" alt="Password reset by Helpdesk" loading="lazy"></a><figcaption>Fig. 15: A password reset by Helpdesk.</figcaption></figure>
<figure><a href="/images/projects/identity-access/16-helpdesk-conditional-access-access-denied.png"><img src="/images/projects/identity-access/16-helpdesk-conditional-access-access-denied.png" alt="Helpdesk denied access to Conditional Access" loading="lazy"></a><figcaption>Fig. 16: Helpdesk is denied Conditional Access settings.</figcaption></figure>
</div>
</details>

<details class="cs-ph">
<summary><strong>5. Sign-in logs</strong><span>Failed and successful sign-ins traced, including which policy applied.</span><em>Fig. 17–19</em></summary>
<div class="cs-shots">
<figure><a href="/images/projects/identity-access/17-failed-sign-in-log.png"><img src="/images/projects/identity-access/17-failed-sign-in-log.png" alt="Failed sign-in in the log" loading="lazy"></a><figcaption>Fig. 17: A failed sign-in.</figcaption></figure>
<figure><a href="/images/projects/identity-access/18-successful-sign-in-ca-result.png"><img src="/images/projects/identity-access/18-successful-sign-in-ca-result.png" alt="Successful sign-in with Conditional Access result" loading="lazy"></a><figcaption>Fig. 18: A successful sign-in with the policy result.</figcaption></figure>
<figure><a href="/images/projects/identity-access/19-filtered-sign-in-logs.png"><img src="/images/projects/identity-access/19-filtered-sign-in-logs.png" alt="Filtered sign-in logs" loading="lazy"></a><figcaption>Fig. 19: Logs filtered to one user.</figcaption></figure>
</div>
</details>

<details class="cs-ph">
<summary><strong>6. Offboarding</strong><span>Sign-in blocked, sessions revoked, and the next sign-in fails.</span><em>Fig. 20–22</em></summary>
<div class="cs-shots">
<figure><a href="/images/projects/identity-access/20-offboarding-account-disabled.png"><img src="/images/projects/identity-access/20-offboarding-account-disabled.png" alt="Offboarded account disabled" loading="lazy"></a><figcaption>Fig. 20: The leaver's account with sign-in blocked.</figcaption></figure>
<figure><a href="/images/projects/identity-access/21-offboarding-sessions-revoked.png"><img src="/images/projects/identity-access/21-offboarding-sessions-revoked.png" alt="Sessions revoked" loading="lazy"></a><figcaption>Fig. 21: All sessions revoked.</figcaption></figure>
<figure><a href="/images/projects/identity-access/22-offboarding-sign-in-blocked.png"><img src="/images/projects/identity-access/22-offboarding-sign-in-blocked.png" alt="Sign-in blocked" loading="lazy"></a><figcaption>Fig. 22: The next sign-in attempt is blocked.</figcaption></figure>
</div>
</details>

<details class="cs-ph">
<summary><strong>7. Policy overview and exports</strong><span>All policies listed, then exported with Graph PowerShell for documentation and review.</span><em>Fig. 23–25</em></summary>
<div class="cs-shots">
<figure><a href="/images/projects/identity-access/23-conditional-access-policy-list.png"><img src="/images/projects/identity-access/23-conditional-access-policy-list.png" alt="List of all Conditional Access policies" loading="lazy"></a><figcaption>Fig. 23: Five policies: four Microsoft-managed and one custom.</figcaption></figure>
<figure><a href="/images/projects/identity-access/24-conditional-access-json-export.png"><img src="/images/projects/identity-access/24-conditional-access-json-export.png" alt="Conditional Access policy JSON export" loading="lazy"></a><figcaption>Fig. 24: Policy configuration exported as JSON.</figcaption></figure>
<figure><a href="/images/projects/identity-access/25-global-admin-membership-export.png"><img src="/images/projects/identity-access/25-global-admin-membership-export.png" alt="Global Administrator membership export" loading="lazy"></a><figcaption>Fig. 25: Export of Global Administrator membership.</figcaption></figure>
</div>
</details>
