---
title: "FlinkTrade"
summary: "My own trading research platform: strategies tested in simulation and with a very small real account, monitored on Linux servers. Most ideas failed, and the page shows why."
repoUrl: "https://github.com/nhcp/FlinkTrade"
category: "devops"
status: "complete"
tags: ["Python", "Linux", "CI", "Monitoring"]
stack: ["Python", "Flask", "SQLite", "GitHub Actions", "systemd", "cron", "Caddy", "Cloudflare", "Hetzner"]
environment: "Hetzner Linux servers"
result: "4 failures traced and fixed"
date: 2026-08-10
featured: true
brief:
  problem: "A strategy that looks good in simulation can still lose money."
  solution: "Separate paper mode, small real tests, monitoring and written verdicts."
  why: "Decisions should rest on evidence."
incidents:
  - id: "BF-01"
    title: "Safety job blocked the main job"
    status: "done"
    test: "The hourly job skipped its cycle for 21 hours."
    rootCause: "A new watcher ran at the same minute and took the shared lock first."
    foundWith: "Job logs."
    fix: "Moved the watcher to another schedule; all 21 cycles ran the next day."
  - id: "BF-02"
    title: "Safety watcher never went live"
    status: "done"
    test: "Positions were still closed only by the hourly job."
    rootCause: "It was deployed in test mode and never switched."
    foundWith: "Every log line was marked as a dry run."
    fix: "Switched to live and confirmed the first live log line."
  - id: "BF-03"
    title: "Valid API keys rejected"
    status: "done"
    test: "Several new exchange keys returned an invalid key error."
    rootCause: "EU accounts use a different API address."
    foundWith: "The exchange's EU documentation."
    fix: "Changed the address and confirmed with read-only requests."
  - id: "BF-04"
    title: "Automatic check failed"
    status: "done"
    test: "The CI check on a pull request failed."
    rootCause: "An empty setting could not be read as a number."
    foundWith: "The GitHub Actions log."
    fix: "Empty settings now fall back to a default value; the fix was merged."
    images:
      - src: "/images/projects/flinktrade/bf04-check-failed.png"
        caption: "Failed check on the pull request"
      - src: "/images/projects/flinktrade/bf04-log.png"
        caption: "Log with the exact error"
lessons: "Good simulation results are not proof. My paper trading looked profitable, but the small real account did not show an edge."
security: "The app is built to store exchange keys encrypted and offers two-factor login. The connection shown here has read and spot trading rights only."
---
## Evidence

Click a phase to see its screenshots. This is a personal research project, not a paid service. I wrote the code with an AI coding assistant (Claude Code) and made the design and operating decisions.

<details class="cs-ph">
<summary><strong>1. The application</strong><span>A web dashboard with a clearly marked paper mode, which means simulated money.</span><em>Fig. 1</em></summary>
<div class="cs-shots">
<figure><a href="/images/projects/flinktrade/dashboard.png"><img src="/images/projects/flinktrade/dashboard.png" alt="Dashboard in paper mode" loading="lazy"></a><figcaption>Fig. 1: Dashboard in paper mode</figcaption></figure>
</div>
</details>

<details class="cs-ph">
<summary><strong>2. Testing strategies</strong><span>Ten strategies ran side by side with trading costs included. Losing ones are shown too.</span><em>Fig. 2–3</em></summary>
<div class="cs-shots">
<figure><a href="/images/projects/flinktrade/strategy-lab.png"><img src="/images/projects/flinktrade/strategy-lab.png" alt="Strategy comparison" loading="lazy"></a><figcaption>Fig. 2: Strategy comparison</figcaption></figure>
<figure><a href="/images/projects/flinktrade/dca-rejected.png"><img src="/images/projects/flinktrade/dca-rejected.png" alt="A strategy that lost in simulation" loading="lazy"></a><figcaption>Fig. 3: A strategy that lost in simulation</figcaption></figure>
</div>
</details>

<details class="cs-ph">
<summary><strong>3. Simulated results</strong><span>These fills were simulated and looked good. That was not enough.</span><em>Fig. 4–5</em></summary>
<div class="cs-shots">
<figure><a href="/images/projects/flinktrade/paper-pairs.png"><img src="/images/projects/flinktrade/paper-pairs.png" alt="Simulated results per trading pair" loading="lazy"></a><figcaption>Fig. 4: Simulated results per trading pair</figcaption></figure>
<figure><a href="/images/projects/flinktrade/paper-cohort.png"><img src="/images/projects/flinktrade/paper-cohort.png" alt="Combined simulated results" loading="lazy"></a><figcaption>Fig. 5: Combined simulated results</figcaption></figure>
</div>
</details>

<details class="cs-ph">
<summary><strong>4. Small real test</strong><span>A very small real account showed wins and losses, without a proven edge.</span><em>Fig. 6–7</em></summary>
<div class="cs-shots">
<figure><a href="/images/projects/flinktrade/broker-keys.png"><img src="/images/projects/flinktrade/broker-keys.png" alt="Exchange connection with limited rights" loading="lazy"></a><figcaption>Fig. 6: Exchange connection with limited rights</figcaption></figure>
<figure><a href="/images/projects/flinktrade/live-trades.png"><img src="/images/projects/flinktrade/live-trades.png" alt="Closed real trades" loading="lazy"></a><figcaption>Fig. 7: Closed real trades</figcaption></figure>
</div>
</details>

<details class="cs-ph">
<summary><strong>5. Monitoring</strong><span>A separate dashboard reads bot data from the research server. Shadow mode means no real orders.</span><em>Fig. 8</em></summary>
<div class="cs-shots">
<figure><a href="/images/projects/flinktrade/lab-monitor.png"><img src="/images/projects/flinktrade/lab-monitor.png" alt="Bots reporting in shadow mode" loading="lazy"></a><figcaption>Fig. 8: Bots reporting in shadow mode</figcaption></figure>
</div>
</details>
