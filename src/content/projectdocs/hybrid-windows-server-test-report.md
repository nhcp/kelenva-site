---
project: "hybrid-windows-server"
title: "Test and troubleshooting report"
summary: "Test results and the three break and fix incidents."
order: 2
updated: 2026-12-15
---
### DNS and DHCP

Result: PASS (Fig. 1–2).

### Organisational units and UPN suffix

Result: PASS (Fig. 3–4).

### Pre-sync check and Entra Connect

Result: PASS (Fig. 5–8).

### Sync verification

Result: PASS (Fig. 9–11).

### Self-service password reset

Result: PASS (Fig. 12–13).

### Group Policy and file access

Result: PASS (Fig. 14–16).

<h3 id="troubleshooting">Break and fix incidents</h3>

#### BF-01: User synced with the wrong sign-in name

Change: A test user was given a UPN suffix that Entra ID does not have as a verified domain.

Root cause: The suffix did not match a verified domain, so Entra ID used the onmicrosoft.com address.

Investigation: The user list in Entra ID and the UPN in Active Directory.

Fix and verification: Suffix corrected, delta sync run and the sign-in name checked in Entra ID.

#### BF-02: Changes no longer reached the cloud

Change: The ADSync service was stopped.

Root cause: The service that runs the synchronisation was not running.

Investigation: The service state and the last sync time.

Fix and verification: Service started, delta sync run and the change confirmed in Entra ID.

#### BF-03: User disappeared from Entra ID

Change: A user was moved out of the synced organisational unit.

Root cause: An object outside the sync scope is treated as deleted in the cloud.

Investigation: Deleted users in Entra ID and the object location in Active Directory.

Fix and verification: User moved back, delta sync run and the account confirmed as active.
