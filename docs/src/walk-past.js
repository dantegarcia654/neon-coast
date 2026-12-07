// A short, collision-aware walk past a stationary camera. No teleporting.
export function createWalkPastShot() {
  let shot = null;
  return {
    get active() { return shot !== null; },
    start(player) {
      const forward = {x: -Math.sin(player.a), z: -Math.cos(player.a)};
      const right = {x: Math.cos(player.a), z: -Math.sin(player.a)};
      shot = {start: {...player}, forward, distance: 0, beatRemaining: .5,
        camera: {x: player.x + forward.x * 4 + right.x * 3.4,
          z: player.z + forward.z * 4 + right.z * 3.4},
        aim: {x: player.x + forward.x * 4, z: player.z + forward.z * 4}};
    },
    cancel() { shot = null; },
    step(dt, player, move) {
      if (!shot || dt <= 0) return;
      if (shot.beatRemaining > 0) {
        const beat = Math.min(dt,shot.beatRemaining);
        shot.beatRemaining -= beat;
        dt -= beat;
        if (dt <= 0) return;
      }
      const before = {x: player.x, z: player.z};
      move(player, shot.forward.x * 2.6 * dt, shot.forward.z * 2.6 * dt, .5);
      const travelled = Math.hypot(player.x - before.x, player.z - before.z);
      shot.distance += travelled;
      player.a = shot.start.a;
      if (travelled < 2.6 * dt * .5 || shot.distance >= 8) shot = null;
    },
    frame() { return shot && {camera: {...shot.camera}, aim: {...shot.aim}, distance: shot.distance, beatRemaining: shot.beatRemaining}; },
  };
}

// Turn only while the lens is in the character's forward field of view.
export function lensGaze(heading, dx, dy, dz) {
  const distance = Math.hypot(dx, dz);
  const yaw = Math.atan2(Math.sin(Math.atan2(-dx, -dz) - heading), Math.cos(Math.atan2(-dx, -dz) - heading));
  const weight = Math.max(0, Math.min(1, (1.95 - Math.abs(yaw)) / .45));
  return {yaw: Math.max(-1.4, Math.min(1.4, yaw)) * weight,
    pitch: Math.atan2(dy, Math.max(distance, .01)) * weight};
}
