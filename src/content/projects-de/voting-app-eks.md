---
title: "Voting App auf EKS"
summary: "Eine Voting App aus fünf Teilen auf Amazon EKS, ausgerollt mit GitHub Actions und über HTTPS erreichbar."
category: "devops"
status: "complete"
draft: false
tags: ["Kubernetes", "AWS", "EKS", "CI/CD", "GitHub Actions"]
stack: ["Amazon EKS", "eksctl", "Docker", "GitHub Actions", "NGINX Ingress", "cert-manager", "Redis", "PostgreSQL"]
environment: "Amazon EKS, 2 t3.medium-Nodes (us-east-1)"
result: "Automatisches Deployment · HTTPS"
repoUrl: "https://github.com/nhcp/voting-app-eks-nazmul"
date: 2026-07-29
featured: false
brief:
  problem: "Container von Hand zu betreiben macht Releases langsam und fehleranfällig."
  solution: "Ein verwalteter Kubernetes-Cluster mit einer Pipeline, die bei jedem Push auf main baut und ausrollt."
  why: "Eine Änderung erreicht den Cluster immer auf demselben Weg."
lessons: "Anwendungen sollten nicht davon ausgehen, im Stammverzeichnis einer Domain zu laufen: Daher kamen die meisten Routing-Fehler. Kubernetes setzt außerdem eigene Umgebungsvariablen für Services, die mit Einstellungen der App kollidieren können."
facts:
  - value: "5"
    label: "Workloads"
  - value: "2"
    label: "Worker-Nodes"
  - value: "5"
    label: "Aufbauphasen"
  - value: "6"
    label: "Störfälle behoben"
highlights:
  - label: "Was ich gebaut habe"
    text: "Einen EKS-Cluster, Kubernetes-Manifeste, dauerhaften Speicher für Postgres, NGINX Ingress, eine CI/CD-Pipeline und ein TLS-Zertifikat."
  - label: "Was ich getestet habe"
    text: "Status von Nodes und Pods, den Volume Claim, beide Routen, den Pipeline-Lauf und Live-Ergebnisse über HTTPS."
  - label: "Was ich gefunden habe"
    text: "Speicher, Umgebungsvariablen, URL-Pfade und ein API-Token mussten korrigiert werden, bevor alles durchgängig lief."
incidents:
  - id: "BF-01"
    status: "done"
    title: "Volume Claim von Postgres blieb auf Pending"
    test: "Kein geplanter Test: Der Fehler trat während des Aufbaus auf."
    rootCause: "Der EBS-CSI-Treiber fehlte, und die vorhandene StorageClass nutzte den alten Provisioner."
    foundWith: "kubectl describe für Pod und Claim."
    fix: "Treiber als Add-on installiert und eine StorageClass angelegt. Der Claim ist gebunden."
    images:
      - src: "/images/projects/voting-app-eks/04-redis-postgres-running.png"
        caption: "Volume Claim gebunden, Redis und Postgres laufen"
  - id: "BF-02"
    status: "done"
    title: "Vote-Pod in einer Absturzschleife"
    test: "Kein geplanter Test: Der Fehler trat während des Aufbaus auf."
    rootCause: "Kubernetes setzte für den Service redis die Variable REDIS_PORT auf eine vollständige Adresse, die App erwartete eine Zahl."
    foundWith: "Die Python-Fehlermeldung beim Start."
    fix: "REDIS_PORT ausdrücklich im Deployment gesetzt. Der Pod läuft."
    images:
      - src: "/images/projects/voting-app-eks/05-all-pods-running.png"
        caption: "Alle fünf Pods laufen"
  - id: "BF-03"
    status: "done"
    title: "Seiten fehlerhaft unter /vote und /result"
    test: "Kein geplanter Test: Der Fehler trat während des Aufbaus auf."
    rootCause: "Die Apps gingen vom Stammverzeichnis aus, daher stimmten die Pfade für Styles, Formular und Live-Aktualisierung nicht."
    foundWith: "Test jedes Pfads im Browser."
    fix: "Relative Pfade, zusätzliche Flask-Routen und der Standardpfad von Socket.IO. Die Ergebnisse aktualisieren sich."
    images:
      - src: "/images/projects/voting-app-eks/10-final-demo.png"
        caption: "Ergebnisseite über den Load Balancer (HTTP)"
  - id: "BF-04"
    status: "done"
    title: "Zertifikat wurde nicht ausgestellt"
    test: "Kein geplanter Test: Der Fehler trat während des Aufbaus auf."
    rootCause: "Das API-Token von Cloudflare enthielt einen Zeilenumbruch aus einer Textdatei."
    foundWith: "Fehler der DNS-01-Challenge: ungültiges Token."
    fix: "Zeilenumbruch entfernt und Secret neu erstellt. Die Seite lädt über HTTPS."
    images:
      - src: "/images/projects/voting-app-eks/11-https-cert-live.png"
        caption: "Ergebnisseite auf der eigenen Domain über HTTPS"
  - id: "BF-05"
    status: "done"
    title: "Erste Pipeline-Läufe schlugen fehl"
    test: "Kein geplanter Test: Der Fehler trat während des Aufbaus auf."
    rootCause: "Die Quellordner waren nie committet worden, und das Token von Docker Hub durfte nicht pushen."
    foundWith: "Die fehlgeschlagenen Läufe in GitHub Actions."
    fix: "Ordner committet und ein Token mit Push-Recht erstellt. Der Lauf war erfolgreich."
    images:
      - src: "/images/projects/voting-app-eks/08a-pipeline-history.png"
        caption: "Pipeline-Verlauf: zwei fehlgeschlagene Läufe, dann ein erfolgreicher"
  - id: "BF-06"
    status: "done"
    title: "Häkchen nach der Abstimmung fehlte"
    test: "Kein geplanter Test: Der Fehler trat während des Aufbaus auf."
    rootCause: "jQuery wurde über HTTP geladen, daher blockierte der Browser es auf der HTTPS-Seite."
    foundWith: "Abstimmen auf der HTTPS-Seite."
    fix: "jQuery über HTTPS geladen. Das Häkchen ist wieder da."
security: "Die Datenbank-Zugangsdaten kommen aus einem Kubernetes Secret, die öffentliche Adresse nutzt ein Zertifikat von Let’s Encrypt. Bekannte Lücken: Die Pipeline nutzt gespeicherte AWS-Zugriffsschlüssel statt OIDC, die Images tragen den Tag latest, und die Manifeste haben weder Health Probes noch Ressourcenlimits."
---
Es ist dieselbe App wie in [Voting App auf AWS: Terraform und Ansible](/de/projects/voting-app-terraform-ansible/), von virtuellen Servern auf Kubernetes übertragen.

## Architektur

<div class="cs-arch">
  <div class="cs-node">GitHub Actions<span>bauen, pushen, ausrollen</span></div>
  <div class="cs-node key">NGINX Ingress<span>HTTPS, /vote und /result</span></div>
  <div class="cs-node">Vote und Result<span>Python und Node.js</span></div>
  <div class="cs-node">Redis, Worker, Postgres<span>Warteschlange, .NET, Speicher</span></div>
</div>

Einfach gesagt: Man klickt eine Stimme an, sie wartet in einer Warteschlange, ein Hintergrundprogramm speichert sie in der Datenbank, und die Ergebnisseite zeigt den neuen Stand.

## Belege

Fünf Phasen. Ein Klick auf eine Phase zeigt die Screenshots, ein Klick auf ein Bild öffnet es in voller Größe. Der Cluster wurde inzwischen gelöscht, um Kosten zu vermeiden.

<details class="cs-ph">
<summary><strong>1. Cluster mit eksctl</strong><span>eksctl erstellte Netzwerk, IAM-Rollen, Control Plane und zwei Nodes aus einer Konfigurationsdatei.</span><em>Abb. 1–3</em></summary>
<div class="cs-shots">
<figure><a href="/images/projects/voting-app-eks/01-repo-structure.png"><img src="/images/projects/voting-app-eks/01-repo-structure.png" alt="Ordnerstruktur des Repositorys" loading="lazy"></a><figcaption>Abb. 1: Ordnerstruktur des Repositorys.</figcaption></figure>
<figure><a href="/images/projects/voting-app-eks/02-cluster-created.png"><img src="/images/projects/voting-app-eks/02-cluster-created.png" alt="eksctl meldet den Cluster als bereit" loading="lazy"></a><figcaption>Abb. 2: eksctl meldet den Cluster als bereit.</figcaption></figure>
<figure><a href="/images/projects/voting-app-eks/03-nodes-ready.png"><img src="/images/projects/voting-app-eks/03-nodes-ready.png" alt="Beide Worker-Nodes sind Ready" loading="lazy"></a><figcaption>Abb. 3: Beide Worker-Nodes sind Ready.</figcaption></figure>
</div>
</details>

<details class="cs-ph">
<summary><strong>2. Workloads und Speicher</strong><span>Zuerst Redis und Postgres, dann Vote, Result und Worker. Postgres speichert seine Daten auf einem AWS-Datenträger.</span><em>Abb. 4–5</em></summary>
<div class="cs-shots">
<figure><a href="/images/projects/voting-app-eks/04-redis-postgres-running.png"><img src="/images/projects/voting-app-eks/04-redis-postgres-running.png" alt="Volume Claim gebunden, Redis und Postgres laufen" loading="lazy"></a><figcaption>Abb. 4: Volume Claim gebunden, Redis und Postgres laufen.</figcaption></figure>
<figure><a href="/images/projects/voting-app-eks/05-all-pods-running.png"><img src="/images/projects/voting-app-eks/05-all-pods-running.png" alt="Alle fünf Pods laufen" loading="lazy"></a><figcaption>Abb. 5: Alle fünf Pods laufen.</figcaption></figure>
</div>
</details>

<details class="cs-ph">
<summary><strong>3. Routing mit Ingress</strong><span>Ein Load Balancer ist der öffentliche Einstiegspunkt. Der Pfad entscheidet, welcher Service antwortet.</span><em>Abb. 6–8</em></summary>
<div class="cs-shots">
<figure><a href="/images/projects/voting-app-eks/06-ingress-controller-live.png"><img src="/images/projects/voting-app-eks/06-ingress-controller-live.png" alt="Ingress Controller mit Adresse des Load Balancers" loading="lazy"></a><figcaption>Abb. 6: Ingress Controller mit Adresse des Load Balancers.</figcaption></figure>
<figure><a href="/images/projects/voting-app-eks/07-ingress-routing-working.png"><img src="/images/projects/voting-app-eks/07-ingress-routing-working.png" alt="Die Ingress-Ressource hat eine Adresse" loading="lazy"></a><figcaption>Abb. 7: Die Ingress-Ressource hat eine Adresse.</figcaption></figure>
<figure><a href="/images/projects/voting-app-eks/10-final-demo.png"><img src="/images/projects/voting-app-eks/10-final-demo.png" alt="Ergebnisseite über den Load Balancer (HTTP)" loading="lazy"></a><figcaption>Abb. 8: Ergebnisseite über den Load Balancer (HTTP).</figcaption></figure>
</div>
</details>

<details class="cs-ph">
<summary><strong>4. CI/CD-Pipeline</strong><span>Ein Push auf main baut drei Images, lädt sie zu Docker Hub hoch, wendet die Manifeste an und startet die Deployments neu.</span><em>Abb. 9–11</em></summary>
<div class="cs-shots">
<figure><a href="/images/projects/voting-app-eks/08a-pipeline-history.png"><img src="/images/projects/voting-app-eks/08a-pipeline-history.png" alt="Pipeline-Verlauf: zwei fehlgeschlagene Läufe, dann ein erfolgreicher" loading="lazy"></a><figcaption>Abb. 9: Pipeline-Verlauf: zwei fehlgeschlagene Läufe, dann ein erfolgreicher.</figcaption></figure>
<figure><a href="/images/projects/voting-app-eks/08-cicd-pipeline-success.png"><img src="/images/projects/voting-app-eks/08-cicd-pipeline-success.png" alt="Lauf in GitHub Actions erfolgreich" loading="lazy"></a><figcaption>Abb. 10: Lauf in GitHub Actions erfolgreich.</figcaption></figure>
<figure><a href="/images/projects/voting-app-eks/09-pipeline-verified-in-cluster.png"><img src="/images/projects/voting-app-eks/09-pipeline-verified-in-cluster.png" alt="Neue Pod-Laufzeiten nach dem Neustart durch die Pipeline" loading="lazy"></a><figcaption>Abb. 11: Neue Pod-Laufzeiten nach dem Neustart durch die Pipeline.</figcaption></figure>
</div>
</details>

<details class="cs-ph">
<summary><strong>5. HTTPS auf eigener Domain</strong><span>cert-manager forderte das Zertifikat an und wies die Domain über einen DNS-Eintrag bei Cloudflare nach.</span><em>Abb. 12</em></summary>
<div class="cs-shots">
<figure><a href="/images/projects/voting-app-eks/11-https-cert-live.png"><img src="/images/projects/voting-app-eks/11-https-cert-live.png" alt="Ergebnisseite auf der eigenen Domain über HTTPS" loading="lazy"></a><figcaption>Abb. 12: Ergebnisseite auf der eigenen Domain über HTTPS.</figcaption></figure>
</div>
</details>
