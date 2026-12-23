---
title: ICS-Shield
order: 7
stack: [Python, Pygame]
repo: https://github.com/Anush-Prabhu/ICS-Shield
summary: A Pygame tower-defense game whose side panel streams ICS-style incident logs as the plant's defences fail.
status: approved
---

## What it is

A tower-defense game in Pygame with an industrial-control-system twist. You place and upgrade turrets on a tiled map while enemies follow a waypoint path, and a side panel streams operations logs that read like an ICS incident unfolding.

## What I built

- **Level loading** from the Tiled map editor's JSON export, with a tile layer for the map and a waypoint layer for the enemies' path.
- **Game systems:** enemies that follow waypoints and damage the base when they get through, turrets with range, targeting, cooldowns and upgrade levels, plus health, money and a speed control.
- **Configurable balance.** Grid size, economy, spawn timing and turret and enemy stats live in data files, not in the game loop.
- **An ICS log generator** that writes messages by category and severity: control integrity, safety systems, telemetry, availability, data integrity and persistence, each at info, warning or critical. Every entry carries a unique trace ID and a plausible asset tag such as `PLC-02`, `SIS-01` or `HMI-01`. A critical safety-system event, for example, reads "SIS bypass confirmed; safety interlocks compromised".
