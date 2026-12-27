---
title: "3-Tier App: EKS and AKS"
summary: "One .NET app deployed to Amazon EKS and Azure AKS from the same Docker images."
category: "devops"
status: "complete"
draft: false
tags: ["Kubernetes", "AWS", "Azure", "EKS", "AKS"]
stack: [".NET", "PostgreSQL", "Kubernetes", "NGINX Ingress", "Docker Hub"]
environment: "Amazon EKS (us-east-1), Azure AKS (eastus)"
result: "EKS working · AKS one open bug"
repoUrl: "https://github.com/nhcp/3-tier-application"
featured: false
brief: {"problem": "A team may need the same app on a second cloud.", "solution": "The same images and Kubernetes manifests on EKS and AKS, with an Ingress in front.", "why": "It shows what changes between platforms and what stays the same."}
lessons: "The same images run on both clouds, but routing and addresses must be checked on each. A browser cannot reach cluster-internal names."
security: "The clusters were lab setups and have been removed. Known gaps: plain HTTP, and a simple database password in the repository's deployment workflow."
facts: [{"value": "2", "label": "Cloud platforms"}, {"value": "3", "label": "App tiers"}, {"value": "3", "label": "API replicas"}, {"value": "1", "label": "Open issue"}]
incidents: [{"id": "BF-01", "status": "done", "title": "Database label collision", "test": "A second Postgres in the shared cluster used the same label.", "foundWith": "Pod and service check", "fix": "Gave the new one its own label and volume claim."}, {"id": "BF-02", "status": "done", "title": "Frontend could not reach the API", "test": "API_URL used a cluster-internal DNS name, which a browser cannot resolve.", "foundWith": "Testing in the browser", "fix": "Added an /api path to the Ingress and used the public hostname."}, {"id": "BF-03", "status": "done", "title": "AKS API server name did not resolve", "test": "The first cluster never received its DNS record.", "foundWith": "kubectl errors in Azure Cloud Shell", "fix": "Deleted it and created a new cluster."}]
date: 2026-08-04
---
## Architecture

<div class="cs-arch">
  <div class="cs-node">Browser<span>HTTP</span></div>
  <div class="cs-node key">NGINX Ingress<span>routes / and /api</span></div>
  <div class="cs-node">UI and API<span>Nginx and .NET</span></div>
  <div class="cs-node">PostgreSQL<span>persistent volume</span></div>
</div>

## Evidence

Click a phase to see its screenshots.

<details class="cs-ph">
<summary><strong>1. Amazon EKS</strong><span>Deployed on the existing cluster and tested with a saved record.</span><em>Fig. 1–3</em></summary>
<div class="cs-shots">
<figure><a href="/images/projects/3tier-eks-aks/01-eks-pods.png"><img src="/images/projects/3tier-eks-aks/01-eks-pods.png" alt="Pods running" loading="lazy"></a><figcaption>Fig. 1: Pods running.</figcaption></figure>
<figure><a href="/images/projects/3tier-eks-aks/02-eks-ingress.png"><img src="/images/projects/3tier-eks-aks/02-eks-ingress.png" alt="Ingress with its hostname" loading="lazy"></a><figcaption>Fig. 2: Ingress with its hostname.</figcaption></figure>
<figure><a href="/images/projects/3tier-eks-aks/03-eks-saved-user.png"><img src="/images/projects/3tier-eks-aks/03-eks-saved-user.png" alt="A user saved through the UI" loading="lazy"></a><figcaption>Fig. 3: A user saved through the UI.</figcaption></figure>
</div>
</details>

<details class="cs-ph">
<summary><strong>2. Azure AKS</strong><span>Same images on a new cluster.</span><em>Fig. 4–7</em></summary>
<div class="cs-shots">
<figure><a href="/images/projects/3tier-eks-aks/04-aks-dns-error.png"><img src="/images/projects/3tier-eks-aks/04-aks-dns-error.png" alt="DNS error on the first cluster" loading="lazy"></a><figcaption>Fig. 4: DNS error on the first cluster.</figcaption></figure>
<figure><a href="/images/projects/3tier-eks-aks/05-aks-deploy.png"><img src="/images/projects/3tier-eks-aks/05-aks-deploy.png" alt="Nodes, pods and services" loading="lazy"></a><figcaption>Fig. 5: Nodes, pods and services.</figcaption></figure>
<figure><a href="/images/projects/3tier-eks-aks/06-aks-ingress.png"><img src="/images/projects/3tier-eks-aks/06-aks-ingress.png" alt="Ingress with an external address" loading="lazy"></a><figcaption>Fig. 6: Ingress with an external address.</figcaption></figure>
<figure><a href="/images/projects/3tier-eks-aks/07-aks-save-error.png"><img src="/images/projects/3tier-eks-aks/07-aks-save-error.png" alt="Save error still open" loading="lazy"></a><figcaption>Fig. 7: Save error still open.</figcaption></figure>
</div>
</details>

## Open issue on AKS

Saving a user failed. The frontend adds api/user to API_URL itself, so a URL ending in /api produced /api/api/user. A direct request to /api/user also returned 404. I removed the lab before solving it.