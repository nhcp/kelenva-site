---
project: "3tier-eks-aks"
title: "Runbook (Verfahrensanweisung)"
summary: "Ablauf: ausrollen, prüfen und entfernen."
order: 1
updated: 2026-12-27
---
### Ausrollen
kubectl mit dem Cluster verbinden, dann kubectl apply -f für k8s/postgres-deployment.yaml, api-deployment.yaml, ui-deployment.yaml und ui-ingress.yaml ausführen. Ein NGINX Ingress Controller muss installiert sein.

### Prüfen
kubectl get nodes, kubectl get pods, kubectl get svc und kubectl get ingress. App öffnen und einen Benutzer speichern.

### Entfernen
Die angewendeten Manifeste löschen. Auf AKS die Ressourcengruppe löschen.
