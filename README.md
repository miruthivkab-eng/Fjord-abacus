# Fjord Abacus

A single-screen 2D HTML5 Canvas strategy puzzle game with **20 progressive phases** across 4 Arctic Fjord chapters.

## Core Mechanic
Operate glacier-floe abacus rigs across narrow fjord channels:
- **Slide Bead Counters** (`1`–`5`) along each horizontal abacus rail to balance every column sum before the **Ledger Locks**.
- **High-Friction State**: Beads grip packed frost and slide **1 slot** per move for precision placement.
- **Zero-Friction State**: Beads glide across black ice until colliding with a fjord wall, basalt rock reef, another bead, or a drifting iceberg.
- **Alternating Rooms**: Channels cycle dynamically between High-Friction and Zero-Friction states.
- **Split-Lane Dual Targets**: Upper and Lower fjord channels separated by basalt dividers each track independent column targets.
- **Calving Icebergs**: Drifting icebergs patrol marked vertical trenches and collide dynamically with beads; calving glacial shelves also encroach on the fjord mouth.

## 20-Phase Progression
- **Chapter I — Frostbite Channels (Phases 1–5)**:
  - **Phase 1 (Controlled Tutorial)**: Basic High-Friction abacus alignment before calving icebergs begin cycling.
  - **Phase 2 (Dual-Target Split Narrows)**: Split-lane dual targets across narrow fjord channels with alternating High/Zero friction, cycling icebergs, and tighter timing.
  - **Phases 3–5**: Pure Zero-Friction black ice, basalt reef gateways, and alternating surges.
- **Chapter II — Glacial Split (Phases 6–10)**: Multi-channel split-lane puzzles and mirror ice slaloms.
- **Chapter III — Calving Narrows (Phases 11–15)**: Multi-bead coordination, 6-column channels, and tighter ledger timers.
- **Chapter IV — Elder Fjord Ledger (Phases 16–20)**: 5-row, 6-column master puzzles culminating in the **Elder Fjord Finale**.

## Controls
- **Mouse / Touch**: Click a bead to select, drag left/right to slide, click the on-canvas `◀` / `▶` chips, or click a slot on the same row.
- **Keyboard**:
  - `Arrow Up/Down` or `W/S` or `Tab`: Select bead
  - `ArrowLeft/Right` or `A/D`: Slide selected bead
  - `Z`: Undo last move
  - `R`: Instant restart
  - `M`: Mute/unmute synthesized Web Audio SFX
  - `Space` / `Enter`: Start / Advance to next phase

## Running Locally & Verifying All 20 Phases
Open `index.html` directly in any modern browser, or serve the folder statically.

To run the automated BFS solvability verifier across all 20 phases:
```bash
node tests/verify_levels.js
```
