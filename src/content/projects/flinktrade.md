---
title: "FlinkTrade"
summary: "A personal algorithmic trading platform with a separate paper-trading staging environment and documented troubleshooting"
status: in-progress
tags: ["Trading", "Python", "Linux", "CI/CD", "Automation"]
stack: ["Python", "Flask", "SQLite", "systemd", "cron", "Nginx", "Caddy", "Cloudflare", "Hetzner VPS"]
incidents:
  - id: "BF-01"
    title: "Safety job blocked the main job"
    status: done
    test: "The hourly trading job skipped its cycle for 21 hours in a row."
    rootCause: "A new safety watcher ran at the same minute, took the shared lock first and was still in test mode."
    foundWith: "Job logs showing the cycle skipped because of the lock."
    fix: "Moved the watcher to a different schedule. All 21 hourly cycles ran the next day."
  - id: "BF-02"
    title: "Safety watcher never went live"
    status: done
    test: "Positions were still closed only by the hourly job."
    rootCause: "The watcher was deployed in dry-run mode and never switched to live."
    foundWith: "Every log line was marked as a dry run."
    fix: "Switched it to live, compared the schedule file and confirmed the first live log line."
  - id: "BF-03"
    title: "Valid API keys rejected"
    status: done
    test: "Several newly created exchange API keys all returned an invalid key error."
    rootCause: "EU accounts use a different API address from the global one."
    foundWith: "The exchange's EU documentation."
    fix: "Pointed the client at the EU address and confirmed with read-only requests."
date: 2026-08-10
featured: true
---

FlinkTrade is my own algorithmic trading platform, used to research, test and run trading strategies on Linux servers. I wrote the code with an AI coding assistant (Claude Code) and made the design, deployment and troubleshooting decisions.

Testing is separated from real money: a staging environment ran in paper mode with its own database and keys. A dashboard with two-factor login shows bot results, synced read-only from the research server.

Strategies are tested against realistic trading costs before they are trusted. Most are rejected, and the reasons are recorded.
