const stage=document.getElementById('scene');
const choices=[...document.querySelectorAll('.demo-choice')];
const demos={
 dvd:{name:'DEMO 01 / DVD BOUNCE',title:'DVD Bounce',description:'A little 3D screensaver: the NanoXR cube glides around the stage and changes color when it reaches an edge.',status:'DVD LOGO · BOUNCING AROUND THE STAGE'},
 logo:{name:'DEMO 02 / NANOXR CUBE',title:'NanoXR Cube',description:'A rotating glassy cube with the NanoXR N on its faces. Drag the stage to inspect it from different angles.',status:'NANOXR BRAND OBJECT · DRAG TO ROTATE'},
 orb:{name:'DEMO 03 / ENERGY ORB',title:'Energy Orb',description:'A glowing 3D sphere with orbiting rings. A small material and lighting study for future engine scenes.',status:'ENERGY ORB · MATERIAL STUDY'},
 room:{name:'DEMO 04 / MINI ROOM',title:'Mini Room',description:'A tiny spatial room with a window, display, bed and side table — a first peek at room-scale scene ideas.',status:'MINI ENVIRONMENT · SPATIAL CONCEPT'}
};
let current='dvd',paused=false,raf=0,last=0,x=40,y=45,vx=0.17,vy=0.14,hits=0,rx=-18,ry=28,drag=false,px=0,py=0;
const dvd=document.getElementById('dvd'),logo=document.getElementById('logo'),orb=document.getElementById('orb'),room=document.getElementById('room');
const nameEl=document.getElementById('demo-name'),titleEl=document.getElementById('demo-title'),descEl=document.getElementById('demo-description'),statusEl=document.getElementById('status'),hitsEl=document.getElementById('hits'),pauseBtn=document.getElementById('pause');
function selectDemo(id){current=id;stage.dataset.mode=id;choices.forEach(b=>b.classList.toggle('active',b.dataset.demo===id));const d=demos[id];nameEl.textContent=d.name;titleEl.textContent=d.title;descEl.textContent=d.description;statusEl.textContent=d.status;hitsEl.hidden=id!=='dvd';pauseBtn.textContent=paused?'Resume':'Pause';}
choices.forEach(b=>b.addEventListener('click',()=>selectDemo(b.dataset.demo)));
function bounds(){const r=stage.getBoundingClientRect();return {w:Math.max(100,r.width),h:Math.max(100,r.height)}}
function tick(t){if(!last)last=t;const dt=Math.min(40,t-last);last=t;if(current==='dvd'&&!paused&&!drag){const b=bounds(),w=76,h=76;x+=vx*dt;y+=vy*dt;if(x<0||x>b.w-w){vx*=-1;x=Math.max(0,Math.min(x,b.w-w));bounce()}if(y<0||y>b.h-h){vy*=-1;y=Math.max(0,Math.min(y,b.h-h));bounce()}dvd.style.transform='translate3d('+x+'px,'+y+'px,0) rotateX(-16deg) rotateY(24deg)';}raf=requestAnimationFrame(tick)}
function bounce(){hits++;hitsEl.textContent='BOUNCES '+String(hits).padStart(3,'0');dvd.style.setProperty('--bounce-hue',String((hits*67)%360));}
function reset(){x=40;y=45;vx=.17;vy=.14;hits=0;rx=-18;ry=28;hitsEl.textContent='BOUNCES 000';dvd.style.transform='translate3d('+x+'px,'+y+'px,0) rotateX(-16deg) rotateY(24deg)';logo.style.transform='rotateX('+rx+'deg) rotateY('+ry+'deg)';}
pauseBtn.addEventListener('click',()=>{paused=!paused;pauseBtn.textContent=paused?'Resume':'Pause';});
document.getElementById('reset').addEventListener('click',reset);
stage.addEventListener('pointerdown',e=>{drag=true;px=e.clientX;py=e.clientY;if(stage.setPointerCapture)stage.setPointerCapture(e.pointerId)});
stage.addEventListener('pointermove',e=>{if(!drag)return;const dx=e.clientX-px,dy=e.clientY-py;px=e.clientX;py=e.clientY;if(current==='dvd'){x+=dx;y+=dy}else{ry+=dx*.65;rx-=dy*.65;logo.style.transform='rotateX('+rx+'deg) rotateY('+ry+'deg)';orb.style.transform='rotateX('+rx+'deg) rotateY('+ry+'deg)';room.style.transform='rotateX('+rx*.25+'deg) rotateY('+ry*.25+'deg)'}});
function endDrag(){drag=false}stage.addEventListener('pointerup',endDrag);stage.addEventListener('pointercancel',endDrag);
if(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches)paused=true;
selectDemo('dvd');pauseBtn.textContent=paused?'Resume':'Pause';raf=requestAnimationFrame(tick);
window.addEventListener('pagehide',()=>cancelAnimationFrame(raf));