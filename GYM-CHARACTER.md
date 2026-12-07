# Playable gym character

Agent-authored implementation, based on `codex/classroom-playable`. The gym is a separate playable scene available from the existing game, not a city building interior. No merge or production deployment.

## Play

Run `node server.mjs` and open http://127.0.0.1:5173/ (or set `PORT`). Choose **OPEN GYM / YOUR CHARACTER**. Press **Y** from the city to enter the gym directly.

- WASD / arrows: move and face the direction of travel
- Space: full forward floor roll; hold to chain rolls
- Shift: sprint
- C: toggle closer character camera
- R: reset position and roll state
- Esc: pause; Resume Gym continues play
- Return to City: restore the previous city/menu state

The supplied GLB is copied without geometry or texture reduction to `docs/assets/characters/gym-roller.glb`. Its 20,981 vertices, embedded base color / normal / material maps and rig remain intact. The gym uses the centered model with procedural whole-body rolls; its embedded animation clip is retained but not played. Normal movement currently translates the standing pose. Rolling follows the selected heading and returns upright after a complete rotation. Geometry bounds determine floor clearance throughout each roll.

The scene includes maple floorboards and grain, court markings, two hoops with nets, wall padding, windows, overhead fixtures, a scoreboard, bleachers, mats and basketballs. The imported model casts real shadows. Court walls and bleachers block movement, including large movement steps. Keyboard inputs belong to the active gym scene; blur pauses and clears held keys. Failed model loads show a retry button.

## Verification

`npm test`: 23 tests pass, including the existing classroom and walk-past-camera tests, plus gym collision and sliding checks.

Isolated agent-owned Chrome verified the actual supplied GLB loading, movement, a complete roll and upright landing, chained rolls, wall collision, pause/resume, reset, close camera, return-to-city, Y reentry and the existing classroom movement flow. Screenshots are in the parent workspace's `output/playwright/` directory. The detailed model was visually inspected in-browser.
