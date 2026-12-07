import * as THREE from 'three';
import {GLTFLoader} from '../vendor/addons/loaders/GLTFLoader.js';
import {moveGym,EQUIPMENT} from './gym-motion.js';

export function createGym(renderer,canvas){
  const panel=document.createElement('section');panel.id='gym-flow';panel.hidden=true;
  panel.innerHTML=`<div class="gym-top"><div><small>NEON COAST / COAST ATHLETIC CLUB</small><h2>Open court.</h2><p class="gym-status" role="status">Loading your character…</p></div><button class="gym-exit">RETURN TO CITY</button></div><div class="gym-controls"><b>WASD / arrows</b> move · <b>Space</b> roll · <b>Shift</b> sprint · <b>C</b> close camera · <b>R</b> reset · <b>Esc</b> pause<p>Hold Space while moving to keep rolling.</p></div><div class="gym-pause" hidden><h2>TIME OUT.</h2><button class="gym-resume">RESUME GYM</button></div><button class="gym-retry" hidden>RETRY CHARACTER LOAD</button>`;
  document.body.append(panel);const $=s=>panel.querySelector(s);
  const scene=new THREE.Scene();scene.background=new THREE.Color(0x182a38);scene.fog=new THREE.Fog(0x182a38,38,85);
  const camera=new THREE.PerspectiveCamera(48,innerWidth/innerHeight,.1,100);
  scene.add(new THREE.HemisphereLight(0xd6edff,0x816044,2.3));
  const key=new THREE.DirectionalLight(0xffedcf,3.2);key.position.set(-8,15,10);key.castShadow=true;key.shadow.mapSize.set(2048,2048);Object.assign(key.shadow.camera,{left:-22,right:22,top:28,bottom:-24,near:.5,far:70});key.shadow.normalBias=.035;scene.add(key);
  const fill=new THREE.DirectionalLight(0x98deff,1.5);fill.position.set(10,8,-12);scene.add(fill);
  const materials=new Map();
  function mat(color,roughness=.65){const id=color+':'+roughness;if(!materials.has(id))materials.set(id,new THREE.MeshStandardMaterial({color,roughness}));return materials.get(id);}
  function box(w,h,d,x,y,z,color,roughness=.65){const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat(color,roughness));m.position.set(x,y,z);m.receiveShadow=true;scene.add(m);return m;}
  function line(points,color=0xf6ead0){const g=new THREE.BufferGeometry().setFromPoints(points.map(p=>new THREE.Vector3(p[0],.025,p[1])));const l=new THREE.Line(g,new THREE.LineBasicMaterial({color}));scene.add(l);}
  function circle(x,z,r,color=0xf6ead0){line(Array.from({length:97},(_,i)=>[x+Math.cos(i/96*Math.PI*2)*r,z+Math.sin(i/96*Math.PI*2)*r]),color);}
  function label(text,w,h,x,y,z,color='#f8e7c3',background='#173d4a'){
    const c=document.createElement('canvas');c.width=1024;c.height=256;const ctx=c.getContext('2d');ctx.fillStyle=background;ctx.fillRect(0,0,c.width,c.height);ctx.fillStyle=color;ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='bold 72px sans-serif';ctx.fillText(text,512,128,980);
    const mesh=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c)}));mesh.position.set(x,y,z);scene.add(mesh);return mesh;
  }
  // Individual maple boards, staggered joints and thin grain marks keep the court readable up close.
  box(28,.2,42,0,-.12,0,0x74452c);
  const plank=new THREE.BoxGeometry(.69,.035,3.48),floor=new THREE.InstancedMesh(plank,mat(0xffffff,.36),480);
  const transform=new THREE.Object3D();let index=0;
  for(let col=0;col<40;col++)for(let row=0;row<12;row++){
    transform.position.set(-13.65+col*.7,0,-19.25+row*3.5);transform.updateMatrix();floor.setMatrixAt(index,transform.matrix);floor.setColorAt(index++,new THREE.Color().setHSL(.085+(col%3)*.004,.43,.46+((col*13+row*7)%11)*.012));
  }floor.receiveShadow=true;scene.add(floor);
  for(let col=0;col<40;col++)for(let row=0;row<8;row++)line([[-13.6+col*.7,-20+row*5],[-13.6+col*.7,-18.5+row*5]],0xb78952);
  box(28,9,.3,0,4.5,-21,0xe0dfd4);box(.3,9,42,-14,4.5,0,0xd7ddd8);box(.3,9,42,14,4.5,0,0xd7ddd8);
  box(28,1.3,.15,0,.65,-20.78,0x153f50);
  for(const x of [-13.8,13.8])for(let z=-18;z<20;z+=3){box(.15,1.6,2.8,x,.8,z,0x16495c);box(.18,.08,2.9,x,1.65,z,0x39b9bc);}
  for(const x of [-13.8,13.8])for(const z of [-14,-6,2,10,18]){
    box(.12,2.5,4.3,x,5.6,z,0x9ec6ce,.2);for(const dz of [-2.1,0,2.1])box(.17,2.6,.09,x,5.6,z+dz,0xe9e8dd);
  }
  for(const z of [-16,-8,0,8,16]){
    box(27,.18,.2,0,8.7,z,0x456170);box(9,.05,.45,0,8.55,z,0xf0f4e3);
    for(const x of [-9,9])box(.12,.8,.12,x,8.3,z,0x456170);
  }
  line([[-9,-17],[9,-17],[9,17],[-9,17],[-9,-17]]);line([[-9,0],[9,0]]);circle(0,0,2.5);circle(0,0,2.25,0x1c6470);
  for(const end of [-1,1]){
    const z=end*17;line([[-3.1,z],[-3.1,z-end*5.6],[3.1,z-end*5.6],[3.1,z]]);circle(0,z-end*5.6,1.8);
    const arc=[];for(let i=0;i<=64;i++){const a=i/64*Math.PI;arc.push([Math.cos(a)*7,z-end*Math.sin(a)*7]);}line(arc);
    box(.25,5.8,.25,0,2.9,end*19.5,0x354b58);box(.22,.22,2.8,0,5.7,end*18.2,0x354b58);
    box(3.3,2,.12,0,5.1,end*16.8,0xdce8e4,.2);box(1.1,.7,.13,0,4.8,end*16.7,0xf7f7f2);
    const hoop=new THREE.Mesh(new THREE.TorusGeometry(.48,.045,10,40),mat(0xf27532));hoop.rotation.x=Math.PI/2;hoop.position.set(0,4.3,end*16.15);scene.add(hoop);
    for(let i=0;i<12;i++){const a=i/12*Math.PI*2;const points=[new THREE.Vector3(Math.cos(a)*.46,4.28,end*16.15+Math.sin(a)*.46),new THREE.Vector3(Math.cos(a+.25)*.25,3.6,end*16.15+Math.sin(a+.25)*.25)];scene.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(points),new THREE.LineBasicMaterial({color:0xf2ead3})));}
  }
  // Equipment is kept at the sides; its footprint shares the movement collision data.
  for(const b of EQUIPMENT){for(let step=0;step<3;step++)box(b.w-step*.3,.35,b.d,b.x,.18+step*.4,b.z,0x506b75);for(let step=0;step<3;step++)box(.5,.12,b.d,b.x+(b.x<0?1:-1)*step*.35,.45+step*.4,b.z,0xb6814e);}
  for(const z of [-15,-11]){box(2,.17,2.5,11,.1,z,0x3798a1);box(1.9,.04,2.4,11,.21,z,0x48bec0);}
  for(let i=0;i<5;i++){
    const ball=new THREE.Mesh(new THREE.SphereGeometry(.25,24,16),mat(0xc56d29));ball.position.set(-11+i*.48,.32,17);scene.add(ball);
    const seam=new THREE.Mesh(new THREE.TorusGeometry(.251,.008,6,32),mat(0x352b24));seam.position.copy(ball.position);scene.add(seam);
  }
  box(3,.12,1.1,-10.5,.65,17,0x405c66);box(.12,.65,.12,-11.8,.32,17,0x405c66);box(.12,.65,.12,-9.2,.32,17,0x405c66);
  label('COAST ATHLETIC CLUB',12,2,0,7,-20.78);
  label('HOME  00     08:00     00  GUEST',8,1.3,0,4.8,-20.7,'#ffcb68','#122630');
  for(const x of [-10,-7,7,10])label('COAST',1.7,2.6,x,6.8,-20.7,'#ecd29b','#1c6372');
  const logo=label('NEON COAST',5,1.25,0,.04,0,'#1c6372','#cda26a');logo.rotation.x=-Math.PI/2;
  const root=new THREE.Group(),pivot=new THREE.Group();scene.add(root);root.add(pivot);
  const actor={x:0,z:7},keys=new Set();let active=false,paused=false,loaded=false,loading=false,error=null,closeCamera=false,rollTime=0,rollCount=0,travelled=0,heading=Math.PI,rollHeading=0,model=null,vertices=0;
  const rollDuration=.72;let halfDepth=.42;
  async function load(){
    if(loaded||loading)return;loading=true;error=null;$('.gym-retry').hidden=true;$('.gym-status').textContent='Loading your textured character…';
    try{
      const gltf=await new GLTFLoader().loadAsync('./assets/characters/gym-roller.glb');model=gltf.scene;
      const bounds=new THREE.Box3().setFromObject(model),size=bounds.getSize(new THREE.Vector3()),center=bounds.getCenter(new THREE.Vector3());
      const scale=2.35/size.y;halfDepth=size.z*scale/2;model.scale.setScalar(scale);model.position.set(-center.x*scale,-center.y*scale,-center.z*scale);
      model.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true;vertices+=o.geometry.attributes.position.count;for(const m of [].concat(o.material)){if(m.map)m.map.anisotropy=renderer.capabilities.getMaxAnisotropy();m.emissiveIntensity=.16;}}});
      pivot.add(model);loaded=true;$('.gym-status').textContent='Your character / ready to roll';
    }catch(e){error=e.message;$('.gym-status').textContent='Character could not load. Retry to enter the court.';$('.gym-retry').hidden=false;}
    finally{loading=false;}
  }
  function reset(){actor.x=0;actor.z=7;heading=Math.PI;rollTime=0;rollCount=0;travelled=0;keys.clear();pivot.quaternion.identity();}
  function open(){active=true;paused=false;panel.hidden=false;$('.gym-pause').hidden=true;document.querySelector('#intro').inert=true;reset();load();canvas.focus({preventScroll:true});}
  function close(){active=false;keys.clear();panel.hidden=true;document.querySelector('#intro').inert=false;canvas.focus({preventScroll:true});}
  $('.gym-exit').onclick=close;$('.gym-retry').onclick=load;
  $('.gym-resume').onclick=()=>{paused=false;$('.gym-pause').hidden=true;canvas.focus({preventScroll:true});};
  addEventListener('keydown',e=>{
    if(!active)return;if(['Tab','Enter'].includes(e.code))return;e.preventDefault();e.stopImmediatePropagation();
    if(e.code==='Escape'&&!e.repeat){paused=!paused;$('.gym-pause').hidden=!paused;keys.clear();}
    if(e.code==='KeyR'&&!e.repeat)reset();
    if(e.code==='KeyC'&&!e.repeat)closeCamera=!closeCamera;
    if(!paused)keys.add(e.code);
  },true);
  addEventListener('keyup',e=>keys.delete(e.code),true);
  addEventListener('blur',()=>{keys.clear();if(active){paused=true;$('.gym-pause').hidden=false;}});
  const axis=new THREE.Vector3();
  return {open,get active(){return active;},state:()=>({active,paused,loaded,error,vertices,position:{...actor},travelled,rolling:rollTime>0,rollCount,closeCamera,rollProgress:rollTime/rollDuration}),render(dt){
    if(loaded&&!paused){
      let x=Number(keys.has('KeyD')||keys.has('ArrowRight'))-Number(keys.has('KeyA')||keys.has('ArrowLeft'));
      let z=Number(keys.has('KeyS')||keys.has('ArrowDown'))-Number(keys.has('KeyW')||keys.has('ArrowUp'));const length=Math.hypot(x,z);
      if(length){x/=length;z/=length;}
      if(!rollTime&&keys.has('Space')){rollTime=Number.EPSILON;rollHeading=length?Math.atan2(x,z):heading;rollCount++;}
      const before={...actor};
      if(rollTime){heading=rollHeading;const step=Math.min(dt,rollDuration-rollTime);moveGym(actor,Math.sin(heading)*8*step,Math.cos(heading)*8*step);rollTime=Math.min(rollDuration,rollTime+step);axis.set(Math.cos(heading),0,-Math.sin(heading));pivot.quaternion.setFromAxisAngle(axis,rollTime/rollDuration*Math.PI*2);if(rollTime>=rollDuration){rollTime=0;pivot.quaternion.identity();}}
      else if(length){heading=Math.atan2(x,z);const speed=keys.has('ShiftLeft')||keys.has('ShiftRight')?6:3.4;moveGym(actor,x*speed*dt,z*speed*dt);}
      travelled+=Math.hypot(actor.x-before.x,actor.z-before.z);
    }
    // Rotate the centered model about a stable floor-level rolling envelope.
    const angle=rollTime/rollDuration*Math.PI*2;
    const floorHeight=1.175*Math.abs(Math.cos(angle))+halfDepth*Math.abs(Math.sin(angle));
    root.position.set(actor.x,floorHeight,actor.z);root.rotation.y=0;
    if(model)model.rotation.y=heading;
    camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();
    const distance=closeCamera?5.4:10;camera.position.set(actor.x*.82+(closeCamera?1.8:3),closeCamera?3.5:7,actor.z+distance);camera.lookAt(actor.x,1.15,actor.z-1);
    renderer.render(scene,camera);
  }};
}
