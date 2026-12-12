---
project: "identity-access"
title: "Test and troubleshooting report"
summary: "Test results for each phase and the three break and fix incidents."
order: 2
updated: 2026-12-12
---
### Audit test

The audit script checks every account for the expected department, job title, usage location and group membership. Result: 20 PASS, 0 FAIL (Fig. 5).

### Conditional Access test

The custom policy KEL-CA-001-Require-MFA was first run in report-only mode, and the sign-in log showed the expected result without blocking anyone (Fig. 10). After switching it on, a pilot user was asked for MFA at sign-in (Fig. 12). Result: PASS.

### Least privilege test

The Helpdesk account reset a user's password (Fig. 15) and was denied access to Conditional Access settings (Fig. 16). Result: PASS.

### Sign-in log test

Failed and successful sign-ins were traced in the logs, including the Conditional Access result (Fig. 17 to 19). Result: PASS.

### Offboarding test

Sign-in was blocked, session revocation was requested with Microsoft Graph PowerShell, and the next sign-in attempt failed (Fig. 20 to 22). Result: PASS. Limit: apps that already hold a token can keep working until it expires, so blocking and revoking are done together.

### Export test

All five Conditional Access policies were listed (Fig. 23), the policy configuration was exported as JSON (Fig. 24) and the Global Administrator membership was exported for review (Fig. 25). Result: PASS.

<h3 id="troubleshooting">Break and fix incidents</h3>

Each incident was introduced on purpose after the build.

#### BF-01: MFA policy not applied to a user

Change: a test user was removed from the group the MFA policy targets. Symptom: the user signed in without an MFA prompt. Investigation: the sign-in log, Conditional Access tab, showed the policy as not applied. Root cause: the user was outside the policy's target group. Fix: group membership restored. Verification: the next sign-in applied the policy and MFA succeeded.

#### BF-02: Group licence assignment failed

Symptom: a licensed group could not assign a licence to a member. Investigation: the group's Licenses page, Errors and issues, showed the error. Root cause: not enough available licences. Fix: a licence was made available again. Verification: the licence state changed to Active.

#### BF-03: Sessions after offboarding

Blocking sign-in does not end sessions that are already open. For the blocked account, session revocation was requested with Revoke-MgUserSignInSession from Microsoft Graph PowerShell. Verification: the command returned True, which means the request was accepted, and the next sign-in attempt was blocked. Apps that already hold a token can keep working until it expires.
