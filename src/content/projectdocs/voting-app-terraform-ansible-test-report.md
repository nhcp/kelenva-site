---
project: "voting-app-terraform-ansible"
title: "Test and troubleshooting report"
summary: "Test results and problems met."
order: 2
updated: 2026-12-27
---
### Tests
Ansible ping successful on three servers. Playbooks finished with failed=0. All containers Up. A vote appeared on the result page.

### Problem met
The private servers could not download software. Fixed with a NAT Gateway and a private route table.
