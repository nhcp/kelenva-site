---
title: "Network, Firewall and VPN"
summary: "A segmented lab network with VLANs, an OPNsense firewall rule set and a WireGuard VPN."
category: "microsoft"
status: "in-progress"
draft: true
tags: ["Lab", "Network", "Security"]
stack: ["OPNsense", "WireGuard", "Hyper-V", "VLAN", "DNS", "DHCP"]
environment: "Hyper-V lab"
date: 2026-12-12
featured: false
---
## Business problem

[TWO SENTENCES: a flat network with no segmentation and no secure remote access.]

## Architecture

> Diagram: VLANs for servers, clients and guests, behind a firewall, with a VPN into the lab. Include the IP plan.

## Chapter 1: VLANs and addressing

[VLAN IDS, SUBNETS, DHCP AND DNS.]

> Screenshot: virtual switch and VLAN setup

## Chapter 2: Firewall rules

[DEFAULT DENY, WHICH TRAFFIC IS ALLOWED BETWEEN VLANS, WITH THE RULE TABLE.]

> Screenshot: firewall rule list

## Chapter 3: VPN

[WHICH VPN, KEY SETUP, WHAT A CONNECTED CLIENT CAN REACH.]

> Screenshot: VPN connected and a successful handshake

## Problems I fixed

| Symptom | Cause | Fix |
| --- | --- | --- |
| [WHAT YOU SAW] | [ROOT CAUSE] | [WHAT YOU CHANGED] |

## Testing

| Test | Result |
| --- | --- |
| A guest VLAN host cannot reach the server VLAN | [RESULT] |
| A VPN client reaches only the allowed services | [RESULT] |

## Documentation

[IP AND VLAN PLAN, FIREWALL RULE DOCUMENT, RUNBOOK, CHANGE LOG.]

## Lessons learned

[WHAT YOU WOULD DO DIFFERENTLY IN A REAL COMPANY.]
