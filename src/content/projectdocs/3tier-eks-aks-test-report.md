---
project: "3tier-eks-aks"
title: "Test and troubleshooting report"
summary: "Test results and problems met."
order: 2
updated: 2026-12-27
---
### Tests
EKS: pods running, Ingress reachable, user saved.
AKS: nodes Ready, app page reachable, saving a user failed.

### BF-01: Label collision
Fixed with a unique label and volume claim.

### BF-02: API address
Fixed with an /api Ingress path and the public hostname.

### BF-03: AKS DNS
Cluster recreated.

### Open: AKS save
Duplicate /api in the address and a 404 on /api/user. Not solved.
