---
project: "endpoint-security"
title: "Test and troubleshooting report"
summary: "Test results and problems met."
order: 2
updated: 2026-12-26
---
### Tests
Failed logon: event 4625 arrived. New local account added to a group: 4720 and 4732 arrived. EICAR file: Defender blocked it, 1116 and 1117 arrived. Sysmon: events arrived.

### BF-01: Event Log service crashed
Events 7034 and 1000 showed the service crashing in wevtsvc.dll. The old log was set aside, then services and new events were checked. The reason for the crash was not determined.

### Other problems met
WinRM was stopped on the client after a restart. The policy first pointed at a name that did not exist in DNS, because the computer name differs from the virtual machine name.
