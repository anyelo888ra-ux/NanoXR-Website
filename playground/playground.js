import {NanoXR,NanoXRScene,NanoXRNode,NanoXRMesh,NanoXRGeometry,NanoXRMaterial} from 'https://cdn.jsdelivr.net/gh/anyelo888ra-ux/NanoXR@v0.2.1/nanoxr.js';
const canvas=document.querySelector('#nanoxr-canvas'),status=document.querySelector('#engine-status'),sceneStatus=document.querySelector('#scene-status'),fpsEl=document.querySelector('#fps');
const nameEl=document.querySelector('#demo-name'),titleEl=document.querySelector('#demo-title'),descEl=document.querySelector('#demo-description'),chip=document.querySelector('#demo-chip');
const choices=[...document.querySelectorAll('.demo-choice')],pauseBtn=document.querySelector('#pause'),resetBtn=document.querySelector('#reset'),vrBtn=document.querySelector('#vr');
const descriptions={
 dvd:{name:'ENGINE SCENE 01 / DVD BOUNCE',title:'DVD Bounce',description:'A real 3D cube bouncing around the scene, changing material color when it reaches an edge.',chip:'NANOXR WEBGL2'},
 logo:{name:'ENGINE SCENE 02 / NANOXR N',title:'NanoXR N',description:'A three-dimensional N built from individual meshes grouped into one transformable scene node.',chip:'SCENE GRAPH'},
 orb:{name:'ENGINE SCENE 03 / ENERGY ORB',title:'Energy Orb',description:'A shaded sphere surrounded by orbiting 3D satellites, rendered by NanoXR.',chip:'SPHERE GEOMETRY'},
 room:{name:'ENGINE SCENE 04 / MINI ROOM',title:'Mini Room',description:'A small room assembled from actual 3D walls, floor, bed, window and display meshes.',chip:'3D ENVIRONMENT'}
};
let engine=null,scene=null,active='dvd',paused=false,raf=0,last=0,bx=0,by=0,vx=1.25,vy=.85,hits=0,yaw=.15,pitch=.12,distance=5,target=[0,0,0],dragging=false,lastX=0,lastY=0,animated=[];
const mat=color=>new NanoXRMaterial({color});
const mesh=(g,color,name,pos=[0,0,0],scale=[1,1,1])=>new NanoXRMesh(g,mat(color),{name,position:pos,scale});
function build(id){
 const s=new NanoXRScene(),anim=[];
 if(id==='dvd'){const m=mesh(NanoXRGeometry.box(.85,.85,.85),[.1,.72,1],'DVD 3D Cube');s.add(m);anim.push({type:'dvd',node:m});}
 if(id==='logo'){const n=new NanoXRNode({name:'NanoXR N'}),g=NanoXRGeometry.box(.24,1.35,.22),d=NanoXRGeometry.box(.24,1.62,.22);n.add(mesh(g,[.12,.78,1],'N left bar',[-.48,0,0]),mesh(g,[.12,.78,1],'N right bar',[.48,0,0]),mesh(d,[.45,.42,1],'N diagonal'));n.children[2].rotation.z=-.58;s.add(n);anim.push({type:'rotate',node:n});}
 if(id==='orb'){const group=new NanoXRNode({name:'Energy Orb'}),core=mesh(NanoXRGeometry.sphere(.66,24,16),[.25,.48,1],'Orb core');group.add(core);const satellites=[];for(let i=0;i<12;i++){const a=i*Math.PI*2/12,o=mesh(NanoXRGeometry.sphere(.09,8,6),i%2?[.6,.42,1]:[.25,.9,1],'Orb satellite',[Math.cos(a)*1.05,Math.sin(a)*.62,0]);group.add(o);satellites.push({node:o,angle:a});}s.add(group);anim.push({type:'orb',node:group,satellites});}
 if(id==='room'){s.add(mesh(NanoXRGeometry.box(5,.12,4),[.22,.3,.42],'Room floor',[0,-1,0]));s.add(mesh(NanoXRGeometry.box(5,3,.12),[.12,.2,.32],'Back wall',[0,.5,-1.95]));s.add(mesh(NanoXRGeometry.box(.12,3,4),[.16,.18,.34],'Left wall',[-2.5,.5,0]));s.add(mesh(NanoXRGeometry.box(1.5,.34,1.1),[.38,.48,.66],'Bed',[-.65,-.72,.55]));s.add(mesh(NanoXRGeometry.box(1.5,.7,.12),[.24,.34,.5],'Headboard',[-.65,-.38,1.02]));s.add(mesh(NanoXRGeometry.box(1.05,.68,.12),[.04,.08,.14],'TV screen',[.85,.45,-1.84]));s.add(mesh(NanoXRGeometry.box(1.3,.82,.06),[.18,.52,.75],'Window glass',[-1.45,.68,-1.86]));s.add(mesh(NanoXRGeometry.box(.5,.45,.5),[.45,.3,.2],'Side table',[.65,-.55,.65]));s.add(mesh(NanoXRGeometry.box(.12,1.6,.12),[.65,.7,.8],'Lamp',[.65,.45,.65]));target=[0,0,0];distance=7;yaw=.18;pitch=.16;anim.push({type:'room'});}
 if(id!=='room'){target=[0,0,0];distance=5;yaw=.15;pitch=.12;}
 return{scene:s,animated:anim};
}
function applyCamera(){if(!engine)return;const cp=Math.cos(pitch);engine.camera.target=[...target];engine.camera.position=[target[0]+Math.sin(yaw)*cp*distance,target[1]+Math.sin(pitch)*distance,target[2]+Math.cos(yaw)*cp*distance];}
function resetMotion(){bx=0;by=0;vx=1.25;vy=.85;hits=0;last=0;}
function choose(id){active=id;choices.forEach(b=>b.classList.toggle('active',b.dataset.demo===id));const d=descriptions[id],built=build(id);nameEl.textContent=d.name;titleEl.textContent=d.title;descEl.textContent=d.description;chip.textContent=d.chip;scene=built.scene;animated=built.animated;engine.setScene(scene);applyCamera();resetMotion();sceneStatus.textContent='NANOXR SCENE READY · '+id.toUpperCase();debugUpdate();}
function update(t){if(!engine||paused)return;if(!last)last=t;const dt=Math.min(.04,(t-last)/1000);last=t;for(const a of animated){if(a.type==='dvd'){bx+=vx*dt;by+=vy*dt;if(bx>1.85||bx< -1.85){vx*=-1;bx=Math.max(-1.85,Math.min(1.85,bx));a.node.material.color=[Math.random()*.5+.3,Math.random()*.5+.3,1];hits++;}if(by>.95||by<-.95){vy*=-1;by=Math.max(-.95,Math.min(.95,by));a.node.material.color=[.2,Math.random()*.6+.3,Math.random()*.6+.3];hits++;}a.node.position[0]=bx;a.node.position[1]=by;a.node.rotation[0]+=dt*.8;a.node.rotation[1]+=dt*1.15;sceneStatus.textContent='DVD BOUNCES · '+String(hits).padStart(3,'0');}else if(a.type==='rotate'){a.node.rotation[0]+=.35*dt;a.node.rotation[1]+=.8*dt;}else if(a.type==='orb'){a.node.rotation.y+=.3*dt;for(const q of a.satellites){q.angle+=dt*.8;q.node.position[0]=Math.cos(q.angle)*1.05;q.node.position[1]=Math.sin(q.angle)*.62;q.node.position[2]=Math.sin(q.angle*2)*.18;}}}}
function loop(t){update(t);raf=requestAnimationFrame(loop);}

/* NanoXR Playground debug console: Ctrl + Shift + F10 */
const debugPanel=document.createElement('section');
debugPanel.id='nanoxr-debug-panel';
debugPanel.hidden=true;
Object.assign(debugPanel.style,{position:'fixed',zIndex:'99999',right:'16px',bottom:'16px',width:'min(560px,calc(100vw - 32px))',maxHeight:'min(70vh,560px)',overflow:'auto',padding:'14px',border:'1px solid #42d9ff',borderRadius:'12px',background:'rgba(5,10,22,.97)',color:'#d9f4ff',boxShadow:'0 12px 48px #000a',font:'12px/1.5 ui-monospace,monospace',whiteSpace:'pre-wrap'});
const debugHead=document.createElement('div');
debugHead.textContent='NANOXR DEBUG CONSOLE  ·  CTRL + SHIFT + F10';
debugHead.style.cssText='font-weight:700;color:#42d9ff;margin-bottom:8px';
const debugBody=document.createElement('pre');
debugBody.style.cssText='margin:0;white-space:pre-wrap;overflow-wrap:anywhere;color:#d9f4ff';
const debugFoot=document.createElement('div');
debugFoot.textContent='Press Ctrl + Shift + F10 to close';
debugFoot.style.cssText='margin-top:10px;color:#91a8bd';
debugPanel.append(debugHead,debugBody,debugFoot);
document.body.append(debugPanel);
const debugLogs=[];
function debugLog(kind,message){debugLogs.push('['+kind+'] '+String(message));if(debugLogs.length>30)debugLogs.shift();debugUpdate();}
function debugUpdate(){
 if(!debugBody)return;
 const p=engine?.device||{};
 debugBody.textContent=[
 'Engine: NanoXR '+(NanoXR.version||'unknown'),
 'Renderer: WebGL2 / NanoXR3DRenderer',
 'Scene: '+active,
 'State: '+(engine?.running?'running':'stopped')+(paused?' / paused':''),
 'Quality: '+(engine?.quality||'initializing')+' · scale '+(engine?.scale??'--'),
 'FPS: '+(engine?.fps??'--'),
 'Device estimate: '+(p.estimatedTier||'--')+' · RAM hint: '+(p.memoryGB??'unknown')+' GB · cores: '+(p.logicalCores??'unknown'),
 'WebGL2: '+(engine?.gl?'initialized':'not initialized'),
 'WebXR: '+(navigator.xr?'API available':'API unavailable'),
 '',
 'Recent events:',
 ...(debugLogs.length?debugLogs:['No events captured yet.'])
 ].join('\n');
}
window.addEventListener('keydown',e=>{
 if(e.ctrlKey&&e.shiftKey&&e.code==='F10'){
  e.preventDefault();e.stopPropagation();debugPanel.hidden=!debugPanel.hidden;
  if(!debugPanel.hidden)debugUpdate();
 }
},true);
window.addEventListener('error',e=>debugLog('ERROR',e.message+' ('+e.filename+':'+e.lineno+')'));
window.addEventListener('unhandledrejection',e=>debugLog('PROMISE',e.reason?.message||e.reason||'Unhandled rejection'));
choices.forEach(b=>b.addEventListener('click',()=>choose(b.dataset.demo)));
pauseBtn.addEventListener('click',()=>{paused=!paused;pauseBtn.textContent=paused?'Resume':'Pause';if(paused)engine?.stop();else{last=0;engine?.start();}});
resetBtn.addEventListener('click',()=>{choose(active);});
vrBtn.addEventListener('click',async()=>{try{await engine.enterVR();sceneStatus.textContent='WEBXR SESSION ACTIVE';}catch(e){sceneStatus.textContent='WEBXR: '+e.message;}});
canvas.addEventListener('pointerdown',e=>{dragging=true;lastX=e.clientX;lastY=e.clientY;canvas.setPointerCapture?.(e.pointerId);});
canvas.addEventListener('pointermove',e=>{if(!dragging)return;const dx=e.clientX-lastX,dy=e.clientY-lastY;lastX=e.clientX;lastY=e.clientY;yaw-=dx*.006;pitch=Math.max(-1.15,Math.min(1.15,pitch+dy*.006));applyCamera();});
for(const ev of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(ev,()=>dragging=false);
try{status.textContent='Loading NanoXR 3D engine…';engine=new NanoXR({canvas,quality:'low',autoOptimize:true});engine.onStats=({fps})=>{fpsEl.textContent=fps+' FPS';debugUpdate();};choose('dvd');engine.start();raf=requestAnimationFrame(loop);if(await engine.isWebXRSupported('immersive-vr')){vrBtn.hidden=false;status.textContent='NANOXR v'+NanoXR.version+' · WEBGL2 · WEBXR READY';}else status.textContent='NANOXR v'+NanoXR.version+' · WEBGL2 READY';}
catch(error){debugLog('INIT',error?.stack||error);status.textContent='NanoXR engine failed to initialize';sceneStatus.textContent=error?.message||String(error);sceneStatus.classList.add('engine-error');console.error('[NanoXR Playground]',error);}
window.addEventListener('pagehide',()=>{cancelAnimationFrame(raf);engine?.dispose();});
