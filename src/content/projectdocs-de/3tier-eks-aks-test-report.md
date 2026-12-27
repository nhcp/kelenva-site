---
project: "3tier-eks-aks"
title: "Test- und Fehlerbericht"
summary: "Testergebnisse und aufgetretene Probleme."
order: 2
updated: 2026-12-27
---
### Tests
EKS: Pods laufen, Ingress erreichbar, Benutzer gespeichert.
AKS: Nodes Ready, App-Seite erreichbar, Speichern schlug fehl.

### BF-01: Label-Konflikt
Mit eindeutigem Label und Volume Claim behoben.

### BF-02: API-Adresse
Mit Ingress-Pfad /api und öffentlichem Hostnamen behoben.

### BF-03: AKS-DNS
Cluster neu erstellt.

### Offen: Speichern auf AKS
Doppeltes /api in der Adresse und 404 bei /api/user. Nicht gelöst.
