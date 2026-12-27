---
title: "Voting-App auf AWS: Terraform und Ansible"
summary: "Eine fünfteilige Voting-App auf drei AWS-Servern, erstellt mit Terraform und konfiguriert mit Ansible."
category: "devops"
status: "complete"
draft: false
tags: ["AWS", "Terraform", "Ansible", "Docker"]
stack: ["AWS EC2", "VPC", "NAT Gateway", "S3", "Terraform", "Ansible", "Docker", "Redis", "PostgreSQL"]
environment: "AWS EC2, 3 t2.micro-Server (us-east-1)"
result: "Abstimmung und Ergebnis live auf AWS"
repoUrl: "https://github.com/nhcp/ironhack-project-1"
featured: false
brief: {"problem": "Server von Hand einzurichten ist langsam und schwer zu wiederholen.", "solution": "Terraform erstellt Netzwerk und Server, Ansible installiert Docker und startet die Container.", "why": "Derselbe Aufbau lässt sich aus Code neu erstellen."}
lessons: "Private Server brauchen ein NAT Gateway, um Software zu laden, obwohl sie von außen nicht erreichbar sind."
security: "Redis und Postgres laufen auf Servern ohne öffentliche Adresse, erreichbar über den Frontend-Server als Bastion. Der Terraform-State liegt verschlüsselt in S3. Bekannte Lücken: SSH auf dem Frontend ist für jede Adresse offen, das Datenbank-Passwort ist der Standardwert und steht in den Playbooks, und die App nutzt nur HTTP."
facts: [{"value": "5", "label": "Teile der App"}, {"value": "3", "label": "Server"}, {"value": "2", "label": "Subnetze"}, {"value": "3", "label": "Eigene Docker-Images"}]
date: 2026-07-14
---
## Architektur

<div class="cs-arch">
  <div class="cs-node">Browser<span>Ports 8080 und 8081</span></div>
  <div class="cs-node key">Frontend-Server<span>Vote, Result, Bastion</span></div>
  <div class="cs-node">Backend-Server<span>Redis, Worker</span></div>
  <div class="cs-node">Datenbank-Server<span>PostgreSQL</span></div>
</div>

## Nachweise

Phase anklicken, um die Screenshots zu sehen.

<details class="cs-ph">
<summary><strong>1. Docker-Images</strong><span>Lokal mit Compose getestet, dann auf Docker Hub veröffentlicht.</span><em>Abb. 1–2</em></summary>
<div class="cs-shots">
<figure><a href="/images/projects/voting-app-terraform-ansible/01-compose.png"><img src="/images/projects/voting-app-terraform-ansible/01-compose.png" alt="Fünf Container laufen lokal" loading="lazy"></a><figcaption>Abb. 1: Fünf Container laufen lokal.</figcaption></figure>
<figure><a href="/images/projects/voting-app-terraform-ansible/02-docker-hub.png"><img src="/images/projects/voting-app-terraform-ansible/02-docker-hub.png" alt="Images auf Docker Hub" loading="lazy"></a><figcaption>Abb. 2: Images auf Docker Hub.</figcaption></figure>
</div>
</details>

<details class="cs-ph">
<summary><strong>2. AWS-Infrastruktur</strong><span>Ein öffentliches und ein privates Subnetz, drei Server.</span><em>Abb. 3–4</em></summary>
<div class="cs-shots">
<figure><a href="/images/projects/voting-app-terraform-ansible/03-vpc-map.png"><img src="/images/projects/voting-app-terraform-ansible/03-vpc-map.png" alt="VPC-Ressourcenübersicht" loading="lazy"></a><figcaption>Abb. 3: VPC-Ressourcenübersicht.</figcaption></figure>
<figure><a href="/images/projects/voting-app-terraform-ansible/04-instances.png"><img src="/images/projects/voting-app-terraform-ansible/04-instances.png" alt="Drei Instanzen laufen" loading="lazy"></a><figcaption>Abb. 4: Drei Instanzen laufen.</figcaption></figure>
</div>
</details>

<details class="cs-ph">
<summary><strong>3. Konfiguration mit Ansible</strong><span>Die privaten Server werden über den Frontend-Server erreicht.</span><em>Abb. 5–7</em></summary>
<div class="cs-shots">
<figure><a href="/images/projects/voting-app-terraform-ansible/05-ansible-ping.png"><img src="/images/projects/voting-app-terraform-ansible/05-ansible-ping.png" alt="Ansible erreicht alle drei Server" loading="lazy"></a><figcaption>Abb. 5: Ansible erreicht alle drei Server.</figcaption></figure>
<figure><a href="/images/projects/voting-app-terraform-ansible/06-install-docker.png"><img src="/images/projects/voting-app-terraform-ansible/06-install-docker.png" alt="Docker per Playbook installiert" loading="lazy"></a><figcaption>Abb. 6: Docker per Playbook installiert.</figcaption></figure>
<figure><a href="/images/projects/voting-app-terraform-ansible/07-bastion-ssh.png"><img src="/images/projects/voting-app-terraform-ansible/07-bastion-ssh.png" alt="SSH zum privaten Backend-Server" loading="lazy"></a><figcaption>Abb. 7: SSH zum privaten Backend-Server.</figcaption></figure>
</div>
</details>

<details class="cs-ph">
<summary><strong>4. Deployment und Test</strong><span>Drei Playbooks starten die Container; eine Stimme erscheint auf der Ergebnisseite.</span><em>Abb. 8–11</em></summary>
<div class="cs-shots">
<figure><a href="/images/projects/voting-app-terraform-ansible/08-deploy.png"><img src="/images/projects/voting-app-terraform-ansible/08-deploy.png" alt="Deploy-Playbooks ohne Fehler" loading="lazy"></a><figcaption>Abb. 8: Deploy-Playbooks ohne Fehler.</figcaption></figure>
<figure><a href="/images/projects/voting-app-terraform-ansible/09-docker-ps.png"><img src="/images/projects/voting-app-terraform-ansible/09-docker-ps.png" alt="Container laufen auf allen Servern" loading="lazy"></a><figcaption>Abb. 9: Container laufen auf allen Servern.</figcaption></figure>
<figure><a href="/images/projects/voting-app-terraform-ansible/10-vote.png"><img src="/images/projects/voting-app-terraform-ansible/10-vote.png" alt="Abstimmungsseite auf AWS" loading="lazy"></a><figcaption>Abb. 10: Abstimmungsseite auf AWS.</figcaption></figure>
<figure><a href="/images/projects/voting-app-terraform-ansible/11-result.png"><img src="/images/projects/voting-app-terraform-ansible/11-result.png" alt="Ergebnisseite mit einer Stimme" loading="lazy"></a><figcaption>Abb. 11: Ergebnisseite mit einer Stimme.</figcaption></figure>
</div>
</details>
