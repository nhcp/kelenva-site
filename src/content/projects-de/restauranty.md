---
title: "Restauranty"
summary: "Eine Restaurant-App aus drei Diensten, betrieben auf Amazon EKS und danach dauerhaft auf meinem eigenen Server."
category: "devops"
status: "complete"
draft: false
tags: ["Kubernetes", "AWS", "EKS", "CI/CD", "Terraform", "Monitoring"]
stack: ["Node.js", "React", "MongoDB", "Docker", "Terraform", "Amazon EKS", "GitHub Actions", "Traefik", "Prometheus", "Grafana"]
environment: "Amazon EKS (us-east-1), Hetzner-VPS"
result: "Deployment mit Freigabe · HTTPS"
repoUrl: "https://github.com/nhcp/devops.restauranty"
date: 2026-08-13
featured: true
brief: {"problem": "Eine App, die nur auf einem Laptop läuft, lässt sich nicht zuverlässig ausliefern oder betreiben.", "solution": "Container, Terraform, eine GitHub-Actions-Pipeline mit manueller Freigabe, Monitoring und tägliche Backups.", "why": "Jedes Release läuft gleich ab und wird von einem Menschen freigegeben."}
lessons: "Jeder Dienst braucht dasselbe Login-Secret, Firewall-Regeln müssen den Verkehr zwischen den Nodes abdecken, und ein Health-Check muss das richtige Protokoll verwenden."
security: "Secrets liegen weder in Git noch in Images, CORS erlaubt nur die echte Website, Kubernetes-NetworkPolicies beschränken den Zugriff auf die Dienste, und Zertifikate werden automatisch erneuert. Der Cluster wurde inzwischen abgeschaltet."
facts: [{"value": "3", "label": "Backend-Dienste"}, {"value": "52", "label": "Erstellte Terraform-Ressourcen"}, {"value": "2", "label": "Betriebsumgebungen"}, {"value": "3", "label": "Gelöste Probleme"}]
highlights: [{"label": "Was ich gebaut habe", "text": "EKS-Cluster mit Terraform, Kubernetes-Manifeste, CI/CD-Pipeline, Prometheus und Grafana, Datenbank-Backups."}, {"label": "Was ich betrieben habe", "text": "Den gesamten Stack lokal, auf EKS und auf einem Hetzner-Server hinter Traefik."}, {"label": "Was ich gefunden habe", "text": "Ein fehlendes Secret, eine blockierte Verbindung zwischen Nodes und einen falschen Health-Check."}]
incidents: [{"id": "BF-01", "status": "done", "title": "Login-Prüfung in zwei Diensten fehlgeschlagen", "test": "Kein geplanter Test: Es passierte während des Aufbaus.", "rootCause": "Das JWT-Secret war nur für einen Dienst gesetzt.", "foundWith": "Pod-Logs", "fix": "Dasselbe Secret bei den anderen beiden ergänzt."}, {"id": "BF-02", "status": "done", "title": "Nodes konnten sich nicht erreichen", "test": "Kein geplanter Test: Es passierte während des Aufbaus.", "rootCause": "Eine Security-Group-Regel fehlte, sichtbar nach dem Umzug eines Pods.", "foundWith": "Fehlender Datenverkehr nach einem Neustart des Pods", "fix": "Verbindung geöffnet und die Regel in Terraform gespeichert."}, {"id": "BF-03", "status": "done", "title": "Health-Check nach dem Deployment schlug fehl", "test": "Kein geplanter Test: Es passierte während des Aufbaus.", "rootCause": "Die Prüfung nutzte das falsche Protokoll.", "foundWith": "Fehler, die auch Wiederholungen nicht behoben", "fix": "Anfrage korrigiert. Die Prüfung war erfolgreich."}]
---
## Architektur

<div class="cs-arch">
  <div class="cs-node">GitHub Actions<span>bauen, pushen, freigeben, ausrollen</span></div>
  <div class="cs-node key">Ingress / Traefik<span>HTTPS, Routing nach Pfad</span></div>
  <div class="cs-node">React und 3 Node-Dienste<span>auth, discounts, items</span></div>
  <div class="cs-node">MongoDB<span>tägliches Backup</span></div>
</div>

Einfach gesagt: Der Browser spricht mit einem Eingang, der jede Anfrage an den richtigen Dienst weiterleitet. Nur die Dienste sprechen mit der Datenbank.

## Nachweise

Phase anklicken, um die Screenshots zu sehen.

<details class="cs-ph">
<summary><strong>1. Lokale Entwicklung</strong><span>Ein Befehl startet den gesamten Stack in Containern.</span><em>Abb. 1</em></summary>
<div class="cs-shots">
<figure><a href="/images/projects/restauranty/01-compose-up.png"><img src="/images/projects/restauranty/01-compose-up.png" alt="Alle Container laufen und die Seite antwortet" loading="lazy"></a><figcaption>Abb. 1: Alle Container laufen und die Seite antwortet.</figcaption></figure>
</div>
</details>

<details class="cs-ph">
<summary><strong>2. Infrastruktur und Kubernetes</strong><span>Terraform erstellt Netzwerk und Cluster; die App läuft als Pods.</span><em>Abb. 2–3</em></summary>
<div class="cs-shots">
<figure><a href="/images/projects/restauranty/02-terraform-apply.png"><img src="/images/projects/restauranty/02-terraform-apply.png" alt="Terraform apply abgeschlossen" loading="lazy"></a><figcaption>Abb. 2: Terraform apply abgeschlossen.</figcaption></figure>
<figure><a href="/images/projects/restauranty/03-pods-running.png"><img src="/images/projects/restauranty/03-pods-running.png" alt="Alle Pods laufen" loading="lazy"></a><figcaption>Abb. 3: Alle Pods laufen.</figcaption></figure>
</div>
</details>

<details class="cs-ph">
<summary><strong>3. CI/CD-Pipeline</strong><span>Images werden gebaut und gepusht, dann wartet das Deployment auf Freigabe.</span><em>Abb. 4</em></summary>
<div class="cs-shots">
<figure><a href="/images/projects/restauranty/04-approval-gate.png"><img src="/images/projects/restauranty/04-approval-gate.png" alt="Deploy-Job wartet auf Freigabe" loading="lazy"></a><figcaption>Abb. 4: Deploy-Job wartet auf Freigabe.</figcaption></figure>
</div>
</details>

<details class="cs-ph">
<summary><strong>4. Monitoring, Backup und Status</strong><span>Metriken, täglicher Datenbank-Dump und öffentliche Statusseite.</span><em>Abb. 5–7</em></summary>
<div class="cs-shots">
<figure><a href="/images/projects/restauranty/05-grafana.png"><img src="/images/projects/restauranty/05-grafana.png" alt="Grafana-Dashboard" loading="lazy"></a><figcaption>Abb. 5: Grafana-Dashboard.</figcaption></figure>
<figure><a href="/images/projects/restauranty/06-backup.png"><img src="/images/projects/restauranty/06-backup.png" alt="Backup-Ordner auf dem Server" loading="lazy"></a><figcaption>Abb. 6: Backup-Ordner auf dem Server.</figcaption></figure>
<figure><a href="/images/projects/restauranty/07-status-page.png"><img src="/images/projects/restauranty/07-status-page.png" alt="Statusseite: alle Dienste erreichbar" loading="lazy"></a><figcaption>Abb. 7: Statusseite: alle Dienste erreichbar.</figcaption></figure>
</div>
</details>
