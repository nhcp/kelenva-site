---
project: "restauranty"
title: "Test- und Fehlerbericht"
summary: "Testergebnisse und aufgetretene Probleme."
order: 2
updated: 2026-12-27
---
### Tests
Container laufen lokal. Terraform apply abgeschlossen. Pods laufen. Pipeline hält bei der Freigabe. Grafana erreichbar. Backup-Ordner vorhanden.

### BF-01: Login-Prüfung
JWT-Secret fehlte in zwei Diensten. Ergänzt.

### BF-02: Verkehr zwischen Nodes
Lücke in der Security Group. Behoben und in Terraform gespeichert.

### BF-03: Health-Check
Falsches Protokoll. Anfrage korrigiert.

### Weiteres Problem
Der erste Cluster nutzte eine nicht mehr unterstützte Kubernetes-Version und wurde neu aufgebaut.
