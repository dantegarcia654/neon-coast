import test from 'node:test';
import assert from 'node:assert/strict';
import {moveGym,GYM,EQUIPMENT} from '../docs/src/gym-motion.js';
test('a long roll stays inside the gym and cannot tunnel through bleachers',()=>{
  const actor={x:0,z:7};moveGym(actor,100,0);assert.ok(actor.x<10);assert.ok(actor.x>8);
  moveGym(actor,0,100);assert.ok(actor.z<=GYM.halfDepth-GYM.radius);
  moveGym(actor,-100,0);assert.ok(actor.x>=-GYM.halfWidth+GYM.radius);
});
test('diagonal contact slides along equipment instead of trapping the character',()=>{
  const b=EQUIPMENT[0],actor={x:b.x+2,z:b.z};moveGym(actor,-2,4);
  assert.ok(actor.z>b.z+3);assert.ok(actor.x>b.x);
});
