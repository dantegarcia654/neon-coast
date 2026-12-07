# Playable classroom branch

Agent-authored implementation and verification notes. No human creative acceptance or likeness clearance is established.

## Launch

```sh
git clone --branch codex/classroom-playable --single-branch https://github.com/dantegarcia654/neon-coast.git
cd neon-coast
node server.mjs
```

Open http://127.0.0.1:5173/ in a desktop browser with WebGL 2. No dependency installation is required.

Choose CHARACTER WHEEL → CLASSROOM, then Ellis Chalk. The map zooms to Coast Community Room 04 and spawns the character. WASD/arrows move, Shift sprints, R resets, Esc pauses. CHANGE CHARACTER opens the wheel; RETURN TO CITY restores the city/menu. X opens the classroom wheel from the city. The classroom is a separate playable scene, not a physically connected city interior.

## Main path: Milton Bumford placeholder

Ellis Chalk is an original procedural classroom character with glasses and a cardigan. No Milton Bumford asset or likeness was used. Base commit: cf8e493 (codex/walk-past-camera). Main path commit: b84436b. The original walk-past module, existing character system and shot tests remain unchanged.

## Follow-up: Unemployed Corp

Nico Ledger is a playable original applicant in a teal jacket and dark knit cap, carrying a blank folder. Separate commit: 5db34e8. Browser verification confirmed wheel → zoom → spawn → keyboard movement → pause/resume.

Proposed shot, not implemented: empty interview desk, a long beat over a blank application, then an awkward walk out of frame. No company branding, reference footage or dialogue was used.

## Follow-up: MaikeFuture / Brad Pitt

Rowan Vale is a playable original lecturer in burgundy with a geometric silver visor. Separate commit: 6bf801a. Browser verification confirmed wheel → zoom → spawn → keyboard movement → pause/resume. No attempt was made to recreate Brad Pitt's face or voice, and no source assets were used.

Proposed shot, not implemented: overhead classroom reveal, a slow turn toward a practical light, then a side-profile exit.

## Verification

All 21 Node tests passed on runtime commit 6bf801a, including classroom desk/wall collisions and the existing G-shot tests. Agent-owned Chrome ran the full flow for all three characters. Each spawned at (2.5, 7.5); 800 ms of W moved Ellis to z=4.66745, Nico to z=4.67410 and Rowan to z=4.67095. Pause/resume passed for all three. Earlier primary-only verification captured the wheel, map zoom, classroom spawn and movement screenshots.

The Mac's disk pressure caused iCloud source reads and evidence writes to fail. The successful final test used a small unsynced scratch checkout; unchanged bundled assets were streamed directly from its Git objects to avoid another disk copy. The full final browser G-shot regression capture did not complete. Its source is unchanged and all four existing shot tests passed. No merge or deploy occurred.

## Brief provenance and rights

The implementation follows the Dec 6 instructions in this chat. A separately saved latest character brief could not be located; its source remains unresolved. These are broad original placeholders, not a claim of matching an unseen brief. Reference names identify creative direction. No ad likeness or third-party asset permission is assumed. Classroom geometry, characters and added UI are original procedural prototype work authored by the Codex agent.
