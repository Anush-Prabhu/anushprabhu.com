---
title: Cisco ASA/FTD Log Anomaly Scanner
order: 2
stack: [Python]
repo: https://github.com/Anush-Prabhu/Anush-Prabhu-Cisco-ASA-FTD-Anomaly-Detection
summary: Synthetic ASA/FTD syslog events labelled by four detection rules, with a Random Forest trained to flag them for SOC triage.
status: approved
---

## The problem

SOC teams triaging Cisco ASA and Firepower Threat Defense (FTD) firewall logs need a fast first signal for which events deserve attention. This project explores that triage step: rule-based anomaly labels, then a model that learns to flag the same events.

## What I built

A Jupyter notebook that runs end to end with no external dataset.

1. **Generate** about 9,600 synthetic ASA/FTD syslog events across 16 message signatures (600 each), such as `ASA-6-302013` connection events and `FTD-6-430003` events. Each event has interfaces, zones, source and destination addresses and ports, protocol, user, action and bytes transferred, plus derived time fields.
2. **Label** each event as normal or anomalous with four rules.
3. **Train** a Random Forest classifier (250 trees) on one-hot-encoded features with a stratified 80/20 split, then plot feature importances and a confusion matrix.

## Detection rules

| Label | Fires when |
|---|---|
| `blocked_or_vpn` | the action is deny, teardown or VPN |
| `low_severity_alert` | syslog severity is 4 or lower (more urgent) |
| `off_hours` | the event falls outside business hours, or on a weekend when enabled |
| `high_traffic_volume` | bytes transferred exceed the mean plus three standard deviations |

When several rules match, the reasons are joined, so an analyst sees every reason an event was flagged. Business hours, weekend handling, rows per signature and the random seed are configurable.

## Limits

The data is synthetic and the labels come from the same rules the model learns, so the classifier's accuracy shows how well it reproduces those rules, not how well it finds real attacks. Validating against real ASA/FTD logs is the next step.
