---
project: "voting-app-terraform-ansible"
title: "Runbook"
summary: "Procedure: build, deploy, check and remove."
order: 1
updated: 2026-12-27
---
### Build
Run terraform init and terraform apply in terraform/bootstrap, then in terraform/main.

### Deploy
In ansible/: ansible all -i inventory.ini -m ping, then run install-docker.yml, deploy-database.yml, deploy-backend.yml and deploy-frontend.yml with ansible-playbook -i inventory.ini.

### Check
docker ps on each server. Vote on port 8080 and check port 8081.

### Remove
terraform destroy in terraform/main. This deletes the servers and the database data.
