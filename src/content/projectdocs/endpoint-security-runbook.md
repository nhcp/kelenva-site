---
project: "endpoint-security"
title: "Runbook"
summary: "Procedure: add a client to central logging and check events."
order: 1
updated: 2026-12-26
---
### Add a client
Join the computer to lab.local and move it to the Workstations OU. The linked policies apply event forwarding, auditing and LAPS. Run gpupdate /force and install Sysmon on the client.

### Check forwarding
On the server run wecutil gr LabEndpointEvents. The client should be Active with LastError 0. Events appear in Event Viewer under Forwarded Events.

### Nothing arrives
Check WinRM on the client. Check Wecsvc and EventLog on the server. Check that the policy uses the server's computer name (Company.lab.local), not the virtual machine name.
