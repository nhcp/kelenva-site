---
project: "identity-access"
title: "Runbook"
summary: "Verfahrensanweisung: onboarding, MFA enrolment, offboarding."
order: 1
updated: 2026-12-10
---
### Purpose

This runbook describes how user accounts are created, secured and removed in the tenant. It is written so another administrator can follow it without asking.

### Onboarding a new employee

Create the account with the onboarding script or in the Microsoft Entra admin center. Set department, job title and usage location DE, because licences cannot be assigned without a usage location. Add the user to the security group of their department. Run the audit script and confirm the new account shows PASS.

### MFA enrolment

Add the user to the Pilot-MFA group. Ask the user to sign in and register Microsoft Authenticator. Check in the user's authentication methods that the registration is listed.

### Offboarding an employee

Block sign-in on the account. Revoke all sessions with Revoke-MgUserSignInSession, because blocking sign-in alone does not end sessions that are already open. Remove the user from all groups. Check the sign-in logs to confirm the next sign-in attempt fails.

### Emergency access

The emergency admin account is used only when no other administrator can sign in. Every use is recorded in the change log.
