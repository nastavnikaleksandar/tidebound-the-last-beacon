# Tidebound: The Last Beacon

[![make.fun · best-open-world-game-20261224-0000](https://make.fun/badge/best-open-world-game-20261224-0000.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)
[![rank](https://make.fun/badge/best-open-world-game-20261224-0000/nastavnikaleksandar/tidebound-the-last-beacon/rank.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)
[![reward](https://make.fun/badge/best-open-world-game-20261224-0000/nastavnikaleksandar/tidebound-the-last-beacon/reward.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)

**Competition:** [Make the best open world game — $175 USDC](https://make.fun/bounty/best-open-world-game-20261224-0000)

A compact archipelago adventure about reading the tide, finding three pieces of an old keeper's lens, and restoring Northlight. The world is drawn locally in canvas and runs without a build step or network access.

## Play

- Move with **WASD** or the **arrow keys**.
- Press **E** near the keeper, a lens shard, or the beacon.
- Press **R** to restart.
- The outer salt road is walkable at ebb and submerged at flood. If the water rises before you reach the next shard, wait on an island for the next ebb.

## Run locally

Use Node.js 22.18 or later:

```sh
node serve.ts
```

Then open `http://localhost:8080`. The game files are in `game/`; `main.ts` packages the game and its genuine browser screenshots into the make.fun dossier.

## Screenshots

`shots.json` lists four deterministic capture states: the voyage start, the open salt road, a flood-tide crossing with two lens pieces recovered, and the restored beacon.
