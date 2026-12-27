---
title: "Voting App on AWS: Terraform and Ansible"
summary: "A five-part voting app on three AWS servers, built with Terraform and configured with Ansible."
category: "devops"
status: "complete"
draft: false
tags: ["AWS", "Terraform", "Ansible", "Docker"]
stack: ["AWS EC2", "VPC", "NAT Gateway", "S3", "Terraform", "Ansible", "Docker", "Redis", "PostgreSQL"]
environment: "AWS EC2, 3 t2.micro servers (us-east-1)"
result: "Vote and result live on AWS"
repoUrl: "https://github.com/nhcp/ironhack-project-1"
featured: false
brief: {"problem": "Setting up servers by hand is slow and hard to repeat.", "solution": "Terraform builds the network and servers, Ansible installs Docker and starts the containers.", "why": "The same setup can be rebuilt from code."}
lessons: "Private servers need a NAT Gateway to download software, even though nothing from outside can reach them."
security: "Redis and Postgres run on servers without a public address, reached through the frontend server as a bastion. Terraform state is stored encrypted in S3. Known gaps: SSH on the frontend is open to any address, the database password is the default and sits in the playbooks, and the app uses plain HTTP."
facts: [{"value": "5", "label": "App parts"}, {"value": "3", "label": "Servers"}, {"value": "2", "label": "Subnets"}, {"value": "3", "label": "Own Docker images"}]
date: 2026-07-14
---
## Architecture

<div class="cs-arch">
  <div class="cs-node">Browser<span>ports 8080 and 8081</span></div>
  <div class="cs-node key">Frontend server<span>Vote, Result, bastion</span></div>
  <div class="cs-node">Backend server<span>Redis, Worker</span></div>
  <div class="cs-node">Database server<span>PostgreSQL</span></div>
</div>

## Evidence

Click a phase to see its screenshots.

<details class="cs-ph">
<summary><strong>1. Docker images</strong><span>Tested locally with Compose, then published to Docker Hub.</span><em>Fig. 1–2</em></summary>
<div class="cs-shots">
<figure><a href="/images/projects/voting-app-terraform-ansible/01-compose.png"><img src="/images/projects/voting-app-terraform-ansible/01-compose.png" alt="Five containers running locally" loading="lazy"></a><figcaption>Fig. 1: Five containers running locally.</figcaption></figure>
<figure><a href="/images/projects/voting-app-terraform-ansible/02-docker-hub.png"><img src="/images/projects/voting-app-terraform-ansible/02-docker-hub.png" alt="Images on Docker Hub" loading="lazy"></a><figcaption>Fig. 2: Images on Docker Hub.</figcaption></figure>
</div>
</details>

<details class="cs-ph">
<summary><strong>2. AWS infrastructure</strong><span>One public and one private subnet, three servers.</span><em>Fig. 3–4</em></summary>
<div class="cs-shots">
<figure><a href="/images/projects/voting-app-terraform-ansible/03-vpc-map.png"><img src="/images/projects/voting-app-terraform-ansible/03-vpc-map.png" alt="VPC resource map" loading="lazy"></a><figcaption>Fig. 3: VPC resource map.</figcaption></figure>
<figure><a href="/images/projects/voting-app-terraform-ansible/04-instances.png"><img src="/images/projects/voting-app-terraform-ansible/04-instances.png" alt="Three instances running" loading="lazy"></a><figcaption>Fig. 4: Three instances running.</figcaption></figure>
</div>
</details>

<details class="cs-ph">
<summary><strong>3. Ansible configuration</strong><span>The private servers are reached through the frontend server.</span><em>Fig. 5–7</em></summary>
<div class="cs-shots">
<figure><a href="/images/projects/voting-app-terraform-ansible/05-ansible-ping.png"><img src="/images/projects/voting-app-terraform-ansible/05-ansible-ping.png" alt="Ansible reaches all three servers" loading="lazy"></a><figcaption>Fig. 5: Ansible reaches all three servers.</figcaption></figure>
<figure><a href="/images/projects/voting-app-terraform-ansible/06-install-docker.png"><img src="/images/projects/voting-app-terraform-ansible/06-install-docker.png" alt="Docker installed by playbook" loading="lazy"></a><figcaption>Fig. 6: Docker installed by playbook.</figcaption></figure>
<figure><a href="/images/projects/voting-app-terraform-ansible/07-bastion-ssh.png"><img src="/images/projects/voting-app-terraform-ansible/07-bastion-ssh.png" alt="SSH to the private backend server" loading="lazy"></a><figcaption>Fig. 7: SSH to the private backend server.</figcaption></figure>
</div>
</details>

<details class="cs-ph">
<summary><strong>4. Deployment and test</strong><span>Three playbooks start the containers; a vote shows on the result page.</span><em>Fig. 8–11</em></summary>
<div class="cs-shots">
<figure><a href="/images/projects/voting-app-terraform-ansible/08-deploy.png"><img src="/images/projects/voting-app-terraform-ansible/08-deploy.png" alt="Deploy playbooks without failures" loading="lazy"></a><figcaption>Fig. 8: Deploy playbooks without failures.</figcaption></figure>
<figure><a href="/images/projects/voting-app-terraform-ansible/09-docker-ps.png"><img src="/images/projects/voting-app-terraform-ansible/09-docker-ps.png" alt="Containers running on all servers" loading="lazy"></a><figcaption>Fig. 9: Containers running on all servers.</figcaption></figure>
<figure><a href="/images/projects/voting-app-terraform-ansible/10-vote.png"><img src="/images/projects/voting-app-terraform-ansible/10-vote.png" alt="Vote page on AWS" loading="lazy"></a><figcaption>Fig. 10: Vote page on AWS.</figcaption></figure>
<figure><a href="/images/projects/voting-app-terraform-ansible/11-result.png"><img src="/images/projects/voting-app-terraform-ansible/11-result.png" alt="Result page with one vote" loading="lazy"></a><figcaption>Fig. 11: Result page with one vote.</figcaption></figure>
</div>
</details>
