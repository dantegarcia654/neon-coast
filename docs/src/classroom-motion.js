export const ROOM = {halfWidth:9, halfDepth:10};
export const DESKS = [-5,0,5].flatMap(x=>[-3,1,5].map(z=>({x,z,w:2.5,d:1.6})));

export function moveClassroom(actor, dx, dz) {
  const blocked=(x,z)=>Math.abs(x)>ROOM.halfWidth-.45 || Math.abs(z)>ROOM.halfDepth-.45 ||
    DESKS.some(d=>Math.abs(x-d.x)<d.w/2+.4 && Math.abs(z-d.z)<d.d/2+.4);
  // Small substeps prevent sprinting through a desk after a slow frame.
  const steps=Math.max(1,Math.ceil(Math.hypot(dx,dz)/.2));
  for(let i=0;i<steps;i++) {
    if(!blocked(actor.x+dx/steps,actor.z))actor.x+=dx/steps;
    if(!blocked(actor.x,actor.z+dz/steps))actor.z+=dz/steps;
  }
}
