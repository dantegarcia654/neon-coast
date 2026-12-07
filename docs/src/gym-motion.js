export const GYM = {halfWidth:14,halfDepth:21,radius:.65};
export const EQUIPMENT=[{x:-11,z:8,w:2,d:5},{x:11,z:8,w:2,d:5},{x:-11,z:-8,w:2,d:5},{x:11,z:-8,w:2,d:5}];
export function moveGym(actor,dx,dz){
  const blocked=(x,z)=>Math.abs(x)>GYM.halfWidth-GYM.radius||Math.abs(z)>GYM.halfDepth-GYM.radius||EQUIPMENT.some(b=>Math.abs(x-b.x)<b.w/2+GYM.radius&&Math.abs(z-b.z)<b.d/2+GYM.radius);
  const steps=Math.max(1,Math.ceil(Math.hypot(dx,dz)/.15));
  for(let i=0;i<steps;i++){if(!blocked(actor.x+dx/steps,actor.z))actor.x+=dx/steps;if(!blocked(actor.x,actor.z+dz/steps))actor.z+=dz/steps;}
}
