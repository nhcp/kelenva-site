---
project: "voting-app-eks"
title: "Runbook"
summary: "Procedure: build the cluster, deploy the app and remove it again."
order: 1
updated: 2026-12-26
---
### Create the cluster
eksctl create cluster -f cluster-config.yaml, then kubectl get nodes until both are Ready. Install the EBS CSI driver add-on.

### Prepare
Create the Secret db-credentials (POSTGRES_USER, POSTGRES_PASSWORD). Install ingress-nginx and cert-manager with Helm. Create the Secret cloudflare-api-token without a trailing newline and point the DNS record at the load balancer.

### Deploy
Push to main, or run kubectl apply -R -f k8s/ by hand.

### Check
kubectl get pods, kubectl get pvc, kubectl get ingress and kubectl get certificate. Open /vote/ and /result/.

### Remove
Delete the app, the Ingress load balancer and the volume claim first, then eksctl delete cluster. Check that the VPC is gone.
