import test from 'node:test';
import assert from 'node:assert/strict';
import {createWalkPastShot,lensGaze} from '../docs/src/walk-past.js';
const move=(p,x,z)=>{p.x+=x;p.z+=z;};
test('walk crosses the stationary lens plane at any heading without teleporting',()=>{
  for(const a of [0,Math.PI/2,Math.PI,-1.3]) {
    const p={x:10,z:20,a},shot=createWalkPastShot();shot.start(p);
    const frame=shot.frame();assert.deepEqual(p,{x:10,z:20,a});
    for(let i=0;i<75;i++)shot.step(1/30,p,move);
    assert.deepEqual(shot.frame().camera,frame.camera);
    assert.ok(shot.frame().distance>4);
    assert.equal(p.a,a);
    for(let i=0;i<60;i++)shot.step(1/30,p,move);
    assert.equal(shot.active,false);
    assert.ok(Math.abs(Math.hypot(p.x-10,p.z-20)-8)<.1);
  }
});
test('obstacles stop the shot and cancellation restores manual movement',()=>{
  const p={x:0,z:0,a:0},shot=createWalkPastShot();shot.start(p);
  shot.step(.54,p,()=>{});assert.equal(shot.active,false);
  shot.start(p);shot.cancel();shot.step(1,p,move);assert.equal(p.z,0);
});
test('gaze aims toward the lens, fades behind the shoulder, and stays anatomical',()=>{
  assert.ok(lensGaze(0,1,0,-3).yaw<0);
  assert.ok(lensGaze(0,-1,0,-3).yaw>0);
  assert.ok(lensGaze(0,0,1,-3).pitch>0);
  assert.ok(Math.abs(lensGaze(0,0,0,3).yaw)===0);
  for(let a=-Math.PI;a<Math.PI;a+=.1)assert.ok(Math.abs(lensGaze(a,3,0,1).yaw)<=1.4);
});

test('G holds a half-second beat before walking and a paused clock does not consume it',()=>{
  const p={x:1,z:15,a:0},shot=createWalkPastShot();shot.start(p);
  shot.step(0,p,move);assert.equal(shot.frame().beatRemaining,.5);
  shot.step(.3,p,move);assert.equal(p.z,15);
  shot.step(.2,p,move);assert.equal(p.z,15);
  shot.step(.1,p,move);assert.ok(Math.abs(p.z-14.74)<1e-8);
  shot.cancel();assert.equal(shot.active,false);
});
