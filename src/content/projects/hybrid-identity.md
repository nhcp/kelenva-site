---
title: "Hybrid Identity and Microsoft 365 Administration"
summary: "On-premises Active Directory synced to Entra ID on my own domain, with licensing, MFA and Conditional Access."
category: "microsoft"
status: "in-progress"
tags: ["Lab", "Identity", "Entra ID"]
stack: ["Active Directory", "Entra Connect", "Microsoft 365", "PowerShell", "Microsoft Graph"]
environment: "Hyper-V lab plus Microsoft 365 trial"
date: 2026-12-05
featured: false
---
## Business problem

[TWO SENTENCES: the fictional company, its size, and what was wrong with its identity setup.]

## Architecture

> Your own diagram: Domain Controller → Entra Connect → Entra ID → Microsoft 365 → Windows 11 client

[ONE PARAGRAPH: why this design, and what each component does.]

## Build steps

### 1. Verify the custom domain in Entra ID

[WHAT YOU DID AND WHY.]

> Screenshot: domain shown as Verified

### 2. Set the UPN suffix and run Entra Connect

[WHAT YOU DID AND WHY.]

> Screenshot: Entra Connect sync healthy

### 3. Assign licenses by group and enforce MFA

[WHAT YOU DID AND WHY.]

> Screenshot: Conditional Access policy

## Problems I fixed

| Symptom | Cause | Fix |
| --- | --- | --- |
| [WHAT YOU SAW] | [ROOT CAUSE] | [WHAT YOU CHANGED] |
| [WHAT YOU SAW] | [ROOT CAUSE] | [WHAT YOU CHANGED] |

> Screenshot: the error message, then the fixed state

## Testing

| Test | Result |
| --- | --- |
| New AD user appears in Entra ID | [RESULT AND TIME] |
| User signs in and gets the MFA prompt | [RESULT] |
| Disabled user can no longer sign in | [RESULT] |

## Security decisions

[WHY: MFA for all users, a break-glass admin account, least-privilege admin roles, no standing global admin for daily work.]

## Scripts

```powershell
Get-MgUser -Filter "accountEnabled eq true" | Select DisplayName, UserPrincipalName
```

## Lessons learned

[WHAT YOU WOULD DO DIFFERENTLY IN A REAL COMPANY.]
