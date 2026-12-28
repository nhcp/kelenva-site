---
title: "Voting App on EKS"
summary: "A five-part voting app moved onto Amazon EKS, deployed by GitHub Actions and served over HTTPS."
category: "devops"
status: "complete"
draft: false
tags: ["Kubernetes", "AWS", "EKS", "CI/CD", "GitHub Actions"]
stack: ["Amazon EKS", "eksctl", "Docker", "GitHub Actions", "NGINX Ingress", "cert-manager", "Redis", "PostgreSQL"]
environment: "Amazon EKS, 2 t3.medium nodes (us-east-1)"
result: "Automated deploy · HTTPS"
repoUrl: "https://github.com/nhcp/voting-app-eks-nazmul"
date: 2026-07-29
featured: false
brief:
  problem: "Running containers by hand means slow, error-prone releases."
  solution: "A managed Kubernetes cluster, with a pipeline that builds and deploys on every push to main."
  why: "A change reaches the cluster the same way every time."
lessons: "Apps should not assume they run at the root of a domain: most routing faults here came from that. Kubernetes also adds its own environment variables for Services, which can collide with the app settings."
facts:
  - value: "5"
    label: "Workloads"
  - value: "2"
    label: "Worker nodes"
  - value: "5"
    label: "Build phases"
  - value: "6"
    label: "Break/fix incidents solved"
highlights:
  - label: "What I built"
    text: "An EKS cluster, Kubernetes manifests, persistent storage for Postgres, NGINX Ingress, a CI/CD pipeline and a TLS certificate."
  - label: "What I tested"
    text: "Node and pod status, the volume claim, both routes, the pipeline run and live results over HTTPS."
  - label: "What I found"
    text: "Storage, environment variables, URL paths and an API token all needed fixes before the app worked end to end."
incidents:
  - id: "BF-01"
    status: "done"
    title: "Postgres volume claim stuck in Pending"
    test: "Not a planned test: it happened during the build."
    rootCause: "The EBS CSI driver was missing and the existing StorageClass used the old provisioner."
    foundWith: "kubectl describe on the pod and claim."
    fix: "Installed the driver add-on and created a StorageClass. The claim is Bound."
    images:
      - src: "/images/projects/voting-app-eks/04-redis-postgres-running.png"
        caption: "Volume claim Bound, Redis and Postgres running"
  - id: "BF-02"
    status: "done"
    title: "Vote pod in a crash loop"
    test: "Not a planned test: it happened during the build."
    rootCause: "Kubernetes set REDIS_PORT for the Service named redis to a full address, but the app expected a number."
    foundWith: "The Python error at startup."
    fix: "Set REDIS_PORT explicitly in the Deployment. The pod runs."
    images:
      - src: "/images/projects/voting-app-eks/05-all-pods-running.png"
        caption: "All five pods running"
  - id: "BF-03"
    status: "done"
    title: "Pages broke under /vote and /result"
    test: "Not a planned test: it happened during the build."
    rootCause: "The apps assumed they ran at the domain root, so styles, form and live updates used wrong paths."
    foundWith: "Testing each path in the browser."
    fix: "Relative paths, extra Flask routes and the default Socket.IO path. Results update."
    images:
      - src: "/images/projects/voting-app-eks/10-final-demo.png"
        caption: "Result page through the load balancer (HTTP)"
  - id: "BF-04"
    status: "done"
    title: "Certificate was not issued"
    test: "Not a planned test: it happened during the build."
    rootCause: "The Cloudflare API token had a trailing newline from being saved in a text file."
    foundWith: "The DNS-01 challenge error: invalid token."
    fix: "Removed the newline and recreated the Secret. The site loads over HTTPS."
    images:
      - src: "/images/projects/voting-app-eks/11-https-cert-live.png"
        caption: "Result page on the real domain over HTTPS"
  - id: "BF-05"
    status: "done"
    title: "First pipeline runs failed"
    test: "Not a planned test: it happened during the build."
    rootCause: "The source folders had never been committed, and the Docker Hub token could not push."
    foundWith: "The failed GitHub Actions runs."
    fix: "Committed the folders and created a token with push permission. The run succeeded."
    images:
      - src: "/images/projects/voting-app-eks/08a-pipeline-history.png"
        caption: "Pipeline history: two failed runs, then a successful one"
  - id: "BF-06"
    status: "done"
    title: "Vote checkmark disappeared"
    test: "Not a planned test: it happened during the build."
    rootCause: "jQuery was loaded over plain HTTP, so the browser blocked it on the HTTPS page."
    foundWith: "Voting on the HTTPS site."
    fix: "Loaded jQuery over HTTPS. The checkmark is back."
security: "Database credentials come from a Kubernetes Secret, and the public address uses a Let’s Encrypt certificate. Known gaps: the pipeline uses stored AWS access keys instead of OIDC, images are tagged latest, and the manifests have no health probes or resource limits."
---
This is the same app as in [Voting App on AWS: Terraform and Ansible](/projects/voting-app-terraform-ansible/), moved from virtual servers to Kubernetes.

## Architecture

<div class="cs-arch">
  <div class="cs-node">GitHub Actions<span>build, push, deploy</span></div>
  <div class="cs-node key">NGINX Ingress<span>HTTPS, /vote and /result</span></div>
  <div class="cs-node">Vote and Result<span>Python and Node.js</span></div>
  <div class="cs-node">Redis, Worker, Postgres<span>queue, .NET, storage</span></div>
</div>

In simple words: you click a vote, it waits in a queue, a background program saves it in the database, and the result page shows the new count.

## Evidence

Five phases. Click a phase to see its screenshots, and click a screenshot to open it full size. The cluster has since been deleted to avoid costs.

<details class="cs-ph">
<summary><strong>1. Cluster with eksctl</strong><span>eksctl created the network, IAM roles, control plane and two nodes from one configuration file.</span><em>Fig. 1–3</em></summary>
<div class="cs-shots">
<figure><a href="/images/projects/voting-app-eks/01-repo-structure.png"><img src="/images/projects/voting-app-eks/01-repo-structure.png" alt="Repository folder structure" loading="lazy"></a><figcaption>Fig. 1: Repository folder structure.</figcaption></figure>
<figure><a href="/images/projects/voting-app-eks/02-cluster-created.png"><img src="/images/projects/voting-app-eks/02-cluster-created.png" alt="eksctl reports the cluster as ready" loading="lazy"></a><figcaption>Fig. 2: eksctl reports the cluster as ready.</figcaption></figure>
<figure><a href="/images/projects/voting-app-eks/03-nodes-ready.png"><img src="/images/projects/voting-app-eks/03-nodes-ready.png" alt="Both worker nodes are Ready" loading="lazy"></a><figcaption>Fig. 3: Both worker nodes are Ready.</figcaption></figure>
</div>
</details>

<details class="cs-ph">
<summary><strong>2. Workloads and storage</strong><span>Redis and Postgres first, then vote, result and worker. Postgres keeps its data on an AWS disk.</span><em>Fig. 4–5</em></summary>
<div class="cs-shots">
<figure><a href="/images/projects/voting-app-eks/04-redis-postgres-running.png"><img src="/images/projects/voting-app-eks/04-redis-postgres-running.png" alt="Volume claim Bound, Redis and Postgres running" loading="lazy"></a><figcaption>Fig. 4: Volume claim Bound, Redis and Postgres running.</figcaption></figure>
<figure><a href="/images/projects/voting-app-eks/05-all-pods-running.png"><img src="/images/projects/voting-app-eks/05-all-pods-running.png" alt="All five pods running" loading="lazy"></a><figcaption>Fig. 5: All five pods running.</figcaption></figure>
</div>
</details>

<details class="cs-ph">
<summary><strong>3. Ingress routing</strong><span>One load balancer is the public entry point. The path decides which service answers.</span><em>Fig. 6–8</em></summary>
<div class="cs-shots">
<figure><a href="/images/projects/voting-app-eks/06-ingress-controller-live.png"><img src="/images/projects/voting-app-eks/06-ingress-controller-live.png" alt="Ingress controller with its load balancer address" loading="lazy"></a><figcaption>Fig. 6: Ingress controller with its load balancer address.</figcaption></figure>
<figure><a href="/images/projects/voting-app-eks/07-ingress-routing-working.png"><img src="/images/projects/voting-app-eks/07-ingress-routing-working.png" alt="The Ingress resource has an address" loading="lazy"></a><figcaption>Fig. 7: The Ingress resource has an address.</figcaption></figure>
<figure><a href="/images/projects/voting-app-eks/10-final-demo.png"><img src="/images/projects/voting-app-eks/10-final-demo.png" alt="Result page through the load balancer (HTTP)" loading="lazy"></a><figcaption>Fig. 8: Result page through the load balancer (HTTP).</figcaption></figure>
</div>
</details>

<details class="cs-ph">
<summary><strong>4. CI/CD pipeline</strong><span>A push to main builds three images, pushes them to Docker Hub, applies the manifests and restarts the deployments.</span><em>Fig. 9–11</em></summary>
<div class="cs-shots">
<figure><a href="/images/projects/voting-app-eks/08a-pipeline-history.png"><img src="/images/projects/voting-app-eks/08a-pipeline-history.png" alt="Pipeline history: two failed runs, then a successful one" loading="lazy"></a><figcaption>Fig. 9: Pipeline history: two failed runs, then a successful one.</figcaption></figure>
<figure><a href="/images/projects/voting-app-eks/08-cicd-pipeline-success.png"><img src="/images/projects/voting-app-eks/08-cicd-pipeline-success.png" alt="GitHub Actions run succeeded" loading="lazy"></a><figcaption>Fig. 10: GitHub Actions run succeeded.</figcaption></figure>
<figure><a href="/images/projects/voting-app-eks/09-pipeline-verified-in-cluster.png"><img src="/images/projects/voting-app-eks/09-pipeline-verified-in-cluster.png" alt="New pod ages after the pipeline restart" loading="lazy"></a><figcaption>Fig. 11: New pod ages after the pipeline restart.</figcaption></figure>
</div>
</details>

<details class="cs-ph">
<summary><strong>5. HTTPS on a real domain</strong><span>cert-manager requested the certificate and proved domain ownership through a Cloudflare DNS record.</span><em>Fig. 12</em></summary>
<div class="cs-shots">
<figure><a href="/images/projects/voting-app-eks/11-https-cert-live.png"><img src="/images/projects/voting-app-eks/11-https-cert-live.png" alt="Result page on the real domain over HTTPS" loading="lazy"></a><figcaption>Fig. 12: Result page on the real domain over HTTPS.</figcaption></figure>
</div>
</details>
