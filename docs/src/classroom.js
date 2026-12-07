import * as THREE from 'three';
import {DESKS,moveClassroom} from './classroom-motion.js';

const LEADS=[{id:'ellis',name:'Ellis Chalk',tag:'THE SUBSTITUTE',color:0xd8ad68,
  note:'An original classroom character · placeholder for Milton Bumford'},
  {id:'nico',name:'Nico Ledger',tag:'THE APPLICANT',color:0x3c9c97,
    note:'Original stand-in · Unemployed Corp follow-up'},
  {id:'rowan',name:'Rowan Vale',tag:'THE NIGHT LECTURER',color:0x793d57,
    note:'Original stand-in · MaikeFuture / Brad Pitt follow-up'}];

export function createClassroom(renderer, canvas) {
  const panel=document.createElement('section');
  panel.id='classroom-flow';panel.hidden=true;
  panel.innerHTML=`<div class="classroom-card"><small>NEON COAST / CHARACTER SELECT</small>
    <h2>Take your place.</h2><p>Choose a lead. Drop into the classroom.</p>
    <div class="character-wheel" role="group" aria-label="Classroom character wheel"></div>
    <button class="classroom-close">BACK</button></div>
    <div class="classroom-map" hidden><div class="map-grid"><span>VICE HARBOR</span><b>＋<br>COAST COMMUNITY CLASSROOM</b></div><h2>ZOOMING TO CLASSROOM</h2></div>
    <div class="classroom-hud" hidden><div><small>COAST COMMUNITY / ROOM 04</small><h2></h2><p>WASD / arrows · Shift sprint · R reset · Esc pause</p></div><button class="classroom-choose">CHANGE CHARACTER</button><button class="classroom-exit">RETURN TO CITY</button></div>
    <div class="classroom-pause" hidden><h2>CLASS BREAK.</h2><button>RESUME CLASSROOM</button></div>`;
  document.body.append(panel);
  const $=s=>panel.querySelector(s);
  const card=$('.classroom-card'),map=$('.classroom-map'),hud=$('.classroom-hud'),pause=$('.classroom-pause');
  let phase='closed',selected=LEADS[0],zoom=0,walkTime=0,travelled=0,paused=false,returnTo='closed';
  const keys=new Set(),actor={x:2.5,z:7.5,a:0};
  const scene=new THREE.Scene();scene.background=new THREE.Color(0xddd8cb);
  const camera=new THREE.PerspectiveCamera(50,innerWidth/innerHeight,.1,80);
  scene.add(new THREE.HemisphereLight(0xfff5df,0x536766,3));
  const sun=new THREE.DirectionalLight(0xffffff,3);sun.position.set(-6,9,4);scene.add(sun);
  const mats=new Map();
  function box(w,h,d,x,y,z,color,parent=scene) {
    if(!mats.has(color))mats.set(color,new THREE.MeshStandardMaterial({color,roughness:.75}));
    const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mats.get(color));m.position.set(x,y,z);parent.add(m);return m;
  }
  box(18,.15,20,0,-.075,0,0xaaa08d);
  // Open camera-side wall keeps the playable room visible without clipping.
  box(18,5,.2,0,2.5,-10,0xe5d8b9);box(.2,5,20,-9,2.5,0,0xe5d8b9);box(.2,5,20,9,2.5,0,0xc6d5d0);
  box(10,2.3,.12,0,2.7,-9.8,0x254e49);box(10.3,.12,.3,0,1.5,-9.6,0x91664a);
  for(const z of [-6,0,6]){box(.12,2.4,3.1,-8.85,3,z,0xa3dce8);box(.2,.1,3.4,-8.7,1.8,z,0xffffff);}
  for(const desk of DESKS){
    box(desk.w,.18,desk.d,desk.x,1.15,desk.z,0xbc8956);
    for(const x of [-1,1])for(const z of [-.55,.55])box(.09,1.1,.09,desk.x+x,.55,desk.z+z,0x465c60);
    box(.9,.12,.8,desk.x,.65,desk.z+1.25,0x4b7b78);box(.9,.8,.1,desk.x,1,desk.z+1.6,0x4b7b78);
    box(.55,.04,.4,desk.x+.4,1.27,desk.z,0xeee5cb);
  }
  box(3,.15,1.3,0,1.1,-7.5,0x91664a);
  box(3,1,.15,0,.5,-7.5,0x91664a);
  const board=document.createElement('canvas');board.width=1024;board.height=256;
  const ink=board.getContext('2d');ink.fillStyle='#254e49';ink.fillRect(0,0,1024,256);ink.fillStyle='#f1edce';
  ink.font='48px sans-serif';ink.fillText('WELCOME TO COAST COMMUNITY',40,90);ink.font='30px sans-serif';ink.fillText('Today: make your own way.',40,170);
  const sign=new THREE.Mesh(new THREE.PlaneGeometry(8,2),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(board)}));sign.position.set(0,2.8,-9.72);scene.add(sign);
  const lead=new THREE.Group();scene.add(lead);
  const torso=box(.72,.85,.36,0,1.25,0,selected.color,lead);
  box(.28,.62,.38,0,1.3,-.025,0xf1e4c9,lead);box(.1,.45,.04,0,1.32,-.235,0x536f69,lead);
  box(.54,.55,.48,0,1.98,0,0xc7926d,lead);box(.57,.16,.5,0,2.26,.01,0x473e36,lead);
  for(const x of [-.14,.14]){box(.23,.13,.04,x,2.04,-.26,0x263637,lead);box(.15,.065,.045,x,2.05,-.285,0xc2e3dc,lead);}
  box(.1,.09,.13,0,1.95,-.3,0xc7926d,lead);
  const limbs=[];
  for(const side of [-1,1]){
    const arm=new THREE.Group();arm.position.set(side*.47,1.65,0);lead.add(arm);box(.22,.68,.25,0,-.3,0,selected.color,arm);box(.2,.19,.23,0,-.7,0,0xc7926d,arm);
    const leg=new THREE.Group();leg.position.set(side*.2,.85,0);lead.add(leg);box(.26,.7,.29,0,-.32,0,0x3a4755,leg);box(.29,.15,.47,0,-.76,-.08,0x343431,leg);limbs.push({arm,leg,side});
  }
  const applicant=new THREE.Group();lead.add(applicant);applicant.visible=false;
  box(.62,.25,.54,0,2.29,0,0x263637,applicant);
  box(.5,.65,.08,.48,1,-.24,0xc6b38b,applicant);
  box(.3,.04,.09,.48,1.37,-.24,0xefe4cb,applicant);
  const lecturer=new THREE.Group();lead.add(lecturer);lecturer.visible=false;
  box(.63,.18,.08,0,2.06,-.32,0xb9d9df,lecturer);
  box(.06,.17,.09,-.12,2.06,-.37,0x355d66,lecturer);
  box(.81,.34,.4,0,.85,0,0x793d57,lecturer);
  function showWheel(){
    document.querySelector('#intro').inert=true;
    returnTo=phase==='play'?'play':'closed';phase='wheel';keys.clear();panel.hidden=false;card.hidden=false;map.hidden=hud.hidden=pause.hidden=true;
    $('.character-wheel button').focus();
  }
  for(const def of LEADS){
    const button=document.createElement('button');button.innerHTML=`<span class="lead-monogram">${def.name.split(' ').map(n=>n[0]).join('')}</span><b>${def.name}</b><small>${def.tag}</small><p>${def.note}</p>`;
    button.onclick=()=>{selected=def;phase='zoom';zoom=0;card.hidden=true;map.hidden=false;map.classList.remove('zooming');void map.offsetWidth;map.classList.add('zooming');keys.clear();};
    $('.character-wheel').append(button);
  }
  function close(){phase='closed';panel.hidden=true;keys.clear();document.querySelector('#intro').inert=false;canvas.focus({preventScroll:true});}
  $('.classroom-close').onclick=()=>{if(returnTo==='play'){phase='play';card.hidden=true;hud.hidden=false;}else close();};
  $('.classroom-choose').onclick=showWheel;$('.classroom-exit').onclick=close;
  pause.querySelector('button').onclick=()=>{paused=false;pause.hidden=true;canvas.focus({preventScroll:true});};
  function spawn(){
    phase='play';map.hidden=true;hud.hidden=false;paused=false;pause.hidden=true;
    Object.assign(actor,{x:2.5,z:7.5,a:0});travelled=walkTime=0;
    torso.material.color.setHex(selected.color);
    applicant.visible=selected.id==='nico';
    lecturer.visible=selected.id==='rowan';
    hud.querySelector('h2').textContent=selected.name+' / ON FOOT';canvas.focus({preventScroll:true});
  }
  addEventListener('keydown',event=>{
    if(phase==='closed')return;
    // Own input only while the classroom flow is visible. City input stays intact.
    if(!['Tab','Enter'].includes(event.code)){event.stopImmediatePropagation();event.preventDefault();}
    if(phase!=='play')return;
    if(event.code==='Escape'&&!event.repeat){paused=!paused;pause.hidden=!paused;keys.clear();}
    if(event.code==='KeyR'&&!event.repeat){spawn();keys.clear();}
    if(!paused)keys.add(event.code);
  },true);
  addEventListener('keyup',e=>keys.delete(e.code),true);
  addEventListener('blur',()=>{keys.clear();if(phase==='play'){paused=true;pause.hidden=false;}});
  return {
    open:showWheel,
    get active(){return phase!=='closed';},
    state:()=>({phase,selected:selected.id,name:selected.name,paused,position:{x:actor.x,z:actor.z},travelled,originalStandIn:true}),
    render(dt){
      if(phase==='zoom'){zoom+=dt;if(zoom>=2.2)spawn();}
      if(phase==='play'&&!paused){
        let x=Number(keys.has('KeyD')||keys.has('ArrowRight'))-Number(keys.has('KeyA')||keys.has('ArrowLeft'));
        let z=Number(keys.has('KeyS')||keys.has('ArrowDown'))-Number(keys.has('KeyW')||keys.has('ArrowUp'));
        const length=Math.hypot(x,z),before={...actor};
        if(length){const speed=keys.has('ShiftLeft')||keys.has('ShiftRight')?6:3.5;moveClassroom(actor,x/length*speed*dt,z/length*speed*dt);actor.a=Math.atan2(-x,-z);}
        const distance=Math.hypot(actor.x-before.x,actor.z-before.z);travelled+=distance;walkTime+=distance*3;
        for(const {arm,leg,side} of limbs){arm.rotation.x=distance?Math.sin(walkTime)*.5*side:0;leg.rotation.x=distance?-Math.sin(walkTime)*.6*side:0;}
      }
      lead.position.set(actor.x,0,actor.z);lead.rotation.y=actor.a;
      camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();
      camera.position.set(actor.x*.3,9.5,actor.z*.25+12);camera.lookAt(actor.x*.7,1,actor.z*.7-1);
      renderer.render(scene,camera);
    },
  };
}
