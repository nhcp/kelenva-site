---
title: "3-Tier-App: EKS und AKS"
summary: "Eine .NET-App, aus denselben Docker-Images auf Amazon EKS und Azure AKS bereitgestellt."
category: "devops"
status: "complete"
draft: false
tags: ["Kubernetes", "AWS", "Azure", "EKS", "AKS"]
stack: [".NET", "PostgreSQL", "Kubernetes", "NGINX Ingress", "Docker Hub"]
environment: "Amazon EKS (us-east-1), Azure AKS (eastus)"
result: "EKS funktioniert · AKS ein offener Fehler"
repoUrl: "https://github.com/nhcp/3-tier-application"
featured: false
brief: {"problem": "Ein Team braucht dieselbe App vielleicht in einer zweiten Cloud.", "solution": "Dieselben Images und Kubernetes-Manifeste auf EKS und AKS, mit einem Ingress davor.", "why": "Es zeigt, was sich zwischen den Plattformen ändert und was gleich bleibt."}
lessons: "Dieselben Images laufen in beiden Clouds, aber Routing und Adressen muss man jeweils prüfen. Ein Browser erreicht keine clusterinternen Namen."
security: "Die Cluster waren Lab-Umgebungen und wurden entfernt. Bekannte Lücken: nur HTTP und ein einfaches Datenbank-Passwort im Deployment-Workflow des Repositorys."
facts: [{"value": "2", "label": "Cloud-Plattformen"}, {"value": "3", "label": "Schichten der App"}, {"value": "3", "label": "API-Replikate"}, {"value": "1", "label": "Offener Fehler"}]
incidents: [{"id": "BF-01", "status": "done", "title": "Label-Konflikt bei der Datenbank", "test": "Ein zweites Postgres im gemeinsamen Cluster nutzte dasselbe Label.", "foundWith": "Prüfung von Pods und Services", "fix": "Eigenes Label und eigener Volume Claim."}, {"id": "BF-02", "status": "done", "title": "Frontend erreichte die API nicht", "test": "API_URL nutzte einen clusterinternen DNS-Namen, den ein Browser nicht auflösen kann.", "foundWith": "Test im Browser", "fix": "Pfad /api im Ingress ergänzt und den öffentlichen Hostnamen verwendet."}, {"id": "BF-03", "status": "done", "title": "Name des AKS-API-Servers nicht auflösbar", "test": "Der erste Cluster bekam nie seinen DNS-Eintrag.", "foundWith": "kubectl-Fehler in der Azure Cloud Shell", "fix": "Cluster gelöscht und neu erstellt."}]
date: 2026-08-04
---
## Architektur

<div class="cs-arch">
  <div class="cs-node">Browser<span>HTTP</span></div>
  <div class="cs-node key">NGINX Ingress<span>leitet / und /api</span></div>
  <div class="cs-node">UI und API<span>Nginx und .NET</span></div>
  <div class="cs-node">PostgreSQL<span>persistentes Volume</span></div>
</div>

## Nachweise

Phase anklicken, um die Screenshots zu sehen.

<details class="cs-ph">
<summary><strong>1. Amazon EKS</strong><span>Im vorhandenen Cluster bereitgestellt und mit einem gespeicherten Datensatz getestet.</span><em>Abb. 1–3</em></summary>
<div class="cs-shots">
<figure><a href="/images/projects/3tier-eks-aks/01-eks-pods.png"><img src="/images/projects/3tier-eks-aks/01-eks-pods.png" alt="Pods laufen" loading="lazy"></a><figcaption>Abb. 1: Pods laufen.</figcaption></figure>
<figure><a href="/images/projects/3tier-eks-aks/02-eks-ingress.png"><img src="/images/projects/3tier-eks-aks/02-eks-ingress.png" alt="Ingress mit Hostname" loading="lazy"></a><figcaption>Abb. 2: Ingress mit Hostname.</figcaption></figure>
<figure><a href="/images/projects/3tier-eks-aks/03-eks-saved-user.png"><img src="/images/projects/3tier-eks-aks/03-eks-saved-user.png" alt="Ein Benutzer über die Oberfläche gespeichert" loading="lazy"></a><figcaption>Abb. 3: Ein Benutzer über die Oberfläche gespeichert.</figcaption></figure>
</div>
</details>

<details class="cs-ph">
<summary><strong>2. Azure AKS</strong><span>Dieselben Images in einem neuen Cluster.</span><em>Abb. 4–7</em></summary>
<div class="cs-shots">
<figure><a href="/images/projects/3tier-eks-aks/04-aks-dns-error.png"><img src="/images/projects/3tier-eks-aks/04-aks-dns-error.png" alt="DNS-Fehler beim ersten Cluster" loading="lazy"></a><figcaption>Abb. 4: DNS-Fehler beim ersten Cluster.</figcaption></figure>
<figure><a href="/images/projects/3tier-eks-aks/05-aks-deploy.png"><img src="/images/projects/3tier-eks-aks/05-aks-deploy.png" alt="Nodes, Pods und Services" loading="lazy"></a><figcaption>Abb. 5: Nodes, Pods und Services.</figcaption></figure>
<figure><a href="/images/projects/3tier-eks-aks/06-aks-ingress.png"><img src="/images/projects/3tier-eks-aks/06-aks-ingress.png" alt="Ingress mit externer Adresse" loading="lazy"></a><figcaption>Abb. 6: Ingress mit externer Adresse.</figcaption></figure>
<figure><a href="/images/projects/3tier-eks-aks/07-aks-save-error.png"><img src="/images/projects/3tier-eks-aks/07-aks-save-error.png" alt="Speicherfehler noch offen" loading="lazy"></a><figcaption>Abb. 7: Speicherfehler noch offen.</figcaption></figure>
</div>
</details>

## Offener Fehler auf AKS

Das Speichern eines Benutzers schlug fehl. Das Frontend hängt api/user selbst an API_URL an, daher ergab eine URL mit /api am Ende /api/api/user. Auch eine direkte Anfrage an /api/user lieferte 404. Ich habe das Lab entfernt, bevor der Fehler gelöst war.