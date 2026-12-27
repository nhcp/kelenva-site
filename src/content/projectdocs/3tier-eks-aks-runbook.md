---
project: "3tier-eks-aks"
title: "Runbook"
summary: "Procedure: deploy, check and remove."
order: 1
updated: 2026-12-27
---
### Deploy
Connect kubectl to the cluster, then run kubectl apply -f for k8s/postgres-deployment.yaml, api-deployment.yaml, ui-deployment.yaml and ui-ingress.yaml. An NGINX Ingress Controller must be installed.

### Check
kubectl get nodes, kubectl get pods, kubectl get svc and kubectl get ingress. Open the app and save a user.

### Remove
Delete the applied manifests. On AKS, delete the resource group.
