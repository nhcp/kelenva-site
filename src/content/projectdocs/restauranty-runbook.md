---
project: "restauranty"
title: "Runbook"
summary: "Procedure: run, deploy, back up and remove."
order: 1
updated: 2026-12-27
---
### Run locally
docker compose up -d --build, then open http://localhost.

### Create the cluster
In terraform/: terraform init, then terraform apply. Then run the aws eks update-kubeconfig command from the output.

### Deploy
Push to main and approve the deploy job in GitHub Actions.

### Back up
backups/mongo-backup.sh writes a dump to /srv/backups/mongo and keeps the newest 7.

### Remove the cluster
Delete the Ingress load balancer and volume claims first, then terraform destroy.
