---
project: "voting-app-eks"
title: "Verfahrensanweisung"
summary: "Ablauf: Cluster aufbauen, App ausrollen und wieder entfernen."
order: 1
updated: 2026-12-26
---
### Cluster erstellen
eksctl create cluster -f cluster-config.yaml, dann kubectl get nodes, bis beide Ready sind. Das Add-on für den EBS-CSI-Treiber installieren.

### Vorbereiten
Secret db-credentials anlegen (POSTGRES_USER, POSTGRES_PASSWORD). ingress-nginx und cert-manager mit Helm installieren. Secret cloudflare-api-token ohne Zeilenumbruch anlegen und den DNS-Eintrag auf den Load Balancer zeigen lassen.

### Ausrollen
Auf main pushen oder kubectl apply -R -f k8s/ von Hand ausführen.

### Prüfen
kubectl get pods, kubectl get pvc, kubectl get ingress und kubectl get certificate. /vote/ und /result/ öffnen.

### Entfernen
Zuerst App, Load Balancer des Ingress und Volume Claim löschen, dann eksctl delete cluster. Prüfen, dass die VPC entfernt ist.
