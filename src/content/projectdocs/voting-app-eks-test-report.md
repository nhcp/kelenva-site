---
project: "voting-app-eks"
title: "Test and troubleshooting report"
summary: "Test results and problems met."
order: 2
updated: 2026-12-26
---
### Tests
Both nodes Ready. Volume claim Bound. All five pods Running. Both routes reachable. Pipeline run successful and pods recreated. Results updating over HTTPS.

### BF-01: Volume claim Pending
Missing EBS CSI driver and an old StorageClass. Fixed with the add-on and a new StorageClass.

### BF-02: Vote crash loop
Automatic REDIS_PORT variable. Fixed by setting it in the Deployment.

### BF-03: Sub-path faults
Absolute paths, missing Flask routes and a fixed Socket.IO path. Fixed in the app code.

### BF-04: No certificate
Newline in the API token. Fixed by recreating the Secret.

### Other problems met
The first pipeline run failed because the source folders were not committed, the second because the Docker Hub token could not push. The vote checkmark was blocked because jQuery loaded over http.
