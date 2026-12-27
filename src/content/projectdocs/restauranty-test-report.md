---
project: "restauranty"
title: "Test and troubleshooting report"
summary: "Test results and problems met."
order: 2
updated: 2026-12-27
---
### Tests
Containers up locally. Terraform apply completed. Pods Running. Pipeline stopped at the approval step. Grafana reachable. Backup folder present.

### BF-01: Login check
JWT secret missing in two services. Fixed by adding it.

### BF-02: Node traffic
Security group gap. Fixed and saved in Terraform.

### BF-03: Health check
Protocol mismatch. Fixed the request.

### Other problem met
The first cluster used an unsupported Kubernetes version and was rebuilt.
