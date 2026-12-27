---
title: "Restauranty"
summary: "A three-service restaurant app, run on Amazon EKS and then moved to a permanent home on my own server."
category: "devops"
status: "complete"
draft: false
tags: ["Kubernetes", "AWS", "EKS", "CI/CD", "Terraform", "Monitoring"]
stack: ["Node.js", "React", "MongoDB", "Docker", "Terraform", "Amazon EKS", "GitHub Actions", "Traefik", "Prometheus", "Grafana"]
environment: "Amazon EKS (us-east-1), Hetzner VPS"
result: "Approval-gated deploy · HTTPS"
repoUrl: "https://github.com/nhcp/devops.restauranty"
date: 2026-08-13
featured: true
brief: {"problem": "An app that only runs on a laptop cannot be released or operated reliably.", "solution": "Containers, Terraform, a GitHub Actions pipeline with manual approval, monitoring and daily backups.", "why": "Every release follows the same steps and a person approves it."}
lessons: "Every service needs the same login secret, firewall rules must cover traffic between nodes, and a health check has to use the right protocol."
security: "Secrets stay out of Git and images, CORS allows only the real site, Kubernetes NetworkPolicies limit access to the services, and certificates renew automatically. The cluster has since been shut down."
facts: [{"value": "3", "label": "Backend services"}, {"value": "52", "label": "Terraform resources created"}, {"value": "2", "label": "Hosting environments"}, {"value": "3", "label": "Problems solved"}]
highlights: [{"label": "What I built", "text": "EKS cluster with Terraform, Kubernetes manifests, CI/CD pipeline, Prometheus and Grafana, database backups."}, {"label": "What I ran", "text": "The full stack locally, on EKS and on a Hetzner server behind Traefik."}, {"label": "What I found", "text": "A missing secret, a blocked connection between nodes and a wrong health check."}]
incidents: [{"id": "BF-01", "status": "done", "title": "Login check failed in two services", "test": "Not a planned test: it happened during the build.", "rootCause": "The JWT secret was set for one service only.", "foundWith": "Pod logs", "fix": "Added the same secret to the other two."}, {"id": "BF-02", "status": "done", "title": "Nodes could not reach each other", "test": "Not a planned test: it happened during the build.", "rootCause": "A security group rule missed this connection, seen after a pod moved.", "foundWith": "Traffic failing after a reschedule", "fix": "Opened it and saved the rule in Terraform."}, {"id": "BF-03", "status": "done", "title": "Deploy health check kept failing", "test": "Not a planned test: it happened during the build.", "rootCause": "The check used the wrong protocol.", "foundWith": "Failures that retries did not fix", "fix": "Corrected the request. The check passed."}]
---
## Architecture

<div class="cs-arch">
  <div class="cs-node">GitHub Actions<span>build, push, approve, deploy</span></div>
  <div class="cs-node key">Ingress / Traefik<span>HTTPS, path routing</span></div>
  <div class="cs-node">React and 3 Node services<span>auth, discounts, items</span></div>
  <div class="cs-node">MongoDB<span>daily backup</span></div>
</div>

In simple words: the browser talks to one entry point, which sends each request to the right service. Only the services talk to the database.

## Evidence

Click a phase to see its screenshots.

<details class="cs-ph">
<summary><strong>1. Local development</strong><span>One command starts the whole stack in containers.</span><em>Fig. 1</em></summary>
<div class="cs-shots">
<figure><a href="/images/projects/restauranty/01-compose-up.png"><img src="/images/projects/restauranty/01-compose-up.png" alt="All containers up and the site answering" loading="lazy"></a><figcaption>Fig. 1: All containers up and the site answering.</figcaption></figure>
</div>
</details>

<details class="cs-ph">
<summary><strong>2. Infrastructure and Kubernetes</strong><span>Terraform builds the network and cluster; the app runs as pods.</span><em>Fig. 2–3</em></summary>
<div class="cs-shots">
<figure><a href="/images/projects/restauranty/02-terraform-apply.png"><img src="/images/projects/restauranty/02-terraform-apply.png" alt="Terraform apply completed" loading="lazy"></a><figcaption>Fig. 2: Terraform apply completed.</figcaption></figure>
<figure><a href="/images/projects/restauranty/03-pods-running.png"><img src="/images/projects/restauranty/03-pods-running.png" alt="All pods running" loading="lazy"></a><figcaption>Fig. 3: All pods running.</figcaption></figure>
</div>
</details>

<details class="cs-ph">
<summary><strong>3. CI/CD pipeline</strong><span>Images are built and pushed, then the deploy waits for approval.</span><em>Fig. 4</em></summary>
<div class="cs-shots">
<figure><a href="/images/projects/restauranty/04-approval-gate.png"><img src="/images/projects/restauranty/04-approval-gate.png" alt="Deploy job waiting for review" loading="lazy"></a><figcaption>Fig. 4: Deploy job waiting for review.</figcaption></figure>
</div>
</details>

<details class="cs-ph">
<summary><strong>4. Monitoring, backup and status</strong><span>Metrics, a daily database dump and a public status page.</span><em>Fig. 5–7</em></summary>
<div class="cs-shots">
<figure><a href="/images/projects/restauranty/05-grafana.png"><img src="/images/projects/restauranty/05-grafana.png" alt="Grafana dashboard" loading="lazy"></a><figcaption>Fig. 5: Grafana dashboard.</figcaption></figure>
<figure><a href="/images/projects/restauranty/06-backup.png"><img src="/images/projects/restauranty/06-backup.png" alt="Backup folder on the server" loading="lazy"></a><figcaption>Fig. 6: Backup folder on the server.</figcaption></figure>
<figure><a href="/images/projects/restauranty/07-status-page.png"><img src="/images/projects/restauranty/07-status-page.png" alt="Status page with all services up" loading="lazy"></a><figcaption>Fig. 7: Status page with all services up.</figcaption></figure>
</div>
</details>
