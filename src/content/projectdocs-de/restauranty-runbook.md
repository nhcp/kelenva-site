---
project: "restauranty"
title: "Runbook (Verfahrensanweisung)"
summary: "Ablauf: starten, ausrollen, sichern und entfernen."
order: 1
updated: 2026-12-27
---
### Lokal starten
docker compose up -d --build, dann http://localhost öffnen.

### Cluster erstellen
In terraform/: terraform init, dann terraform apply. Danach den Befehl aws eks update-kubeconfig aus der Ausgabe ausführen.

### Ausrollen
Nach main pushen und den Deploy-Job in GitHub Actions freigeben.

### Sichern
backups/mongo-backup.sh schreibt einen Dump nach /srv/backups/mongo und behält die neuesten 7.

### Cluster entfernen
Zuerst Ingress-Load-Balancer und Volume Claims löschen, dann terraform destroy.
