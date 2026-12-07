import {test} from 'node:test';
import assert from 'node:assert/strict';
import {moveClassroom} from '../docs/src/classroom-motion.js';

test('classroom spawn can walk down the aisle',()=>{
  const p={x:2.5,z:7.5};moveClassroom(p,0,-3);
  assert.ok(Math.abs(p.z-4.5)<1e-10);assert.equal(p.x,2.5);
});
test('classroom desks and walls stop even a large movement step',()=>{
  const p={x:0,z:8};moveClassroom(p,0,-20);
  assert.ok(p.z>=6.2);assert.ok(p.z<6.5);
  const aisle={x:2.5,z:7.5};moveClassroom(aisle,0,-40);
  assert.ok(aisle.z>=-9.55);assert.ok(aisle.z< -9.2);
});
