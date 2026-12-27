---
project: "voting-app-terraform-ansible"
title: "Runbook (Verfahrensanweisung)"
summary: "Ablauf: erstellen, ausrollen, prüfen und entfernen."
order: 1
updated: 2026-12-27
---
### Erstellen
terraform init und terraform apply in terraform/bootstrap ausführen, dann in terraform/main.

### Ausrollen
In ansible/: ansible all -i inventory.ini -m ping, dann install-docker.yml, deploy-database.yml, deploy-backend.yml und deploy-frontend.yml mit ansible-playbook -i inventory.ini ausführen.

### Prüfen
docker ps auf jedem Server. Auf Port 8080 abstimmen und Port 8081 prüfen.

### Entfernen
terraform destroy in terraform/main. Dabei werden Server und Datenbankdaten gelöscht.
