(()=>{if(matchMedia('(prefers-reduced-motion: reduce)').matches||!matchMedia('(pointer:fine)').matches)return;
const c=document.createElement('canvas');c.style.cssText='position:fixed;inset:0;pointer-events:none;z-index:9998';document.body.append(c);
const x=c.getContext('2d');const size=()=>{c.width=innerWidth*1;c.height=innerHeight*1;c.style.width='100%';c.style.height='100%';x.setTransform(1,0,0,1,0,0)};size();addEventListener('resize',size);
let m={x:-200,y:-200},sparks=[];
addEventListener('pointermove',e=>{m={x:e.clientX,y:e.clientY};
 sparks.push({x:m.x,y:m.y,vx:(Math.random()-.5)*1.5,vy:(Math.random()-.5)*1.5,l:1})});
addEventListener('click',e=>{for(let i=0;i<12;i++){const a=i/12*6.283;sparks.push({x:e.clientX,y:e.clientY,vx:Math.cos(a)*4,vy:Math.sin(a)*4,l:1})}});
(function draw(){x.clearRect(0,0,innerWidth,innerHeight);
 sparks=sparks.filter(s=>(s.l-=.025)>0).slice(-30);
 for(const s of sparks){s.x+=s.vx;s.y+=s.vy;x.globalAlpha=s.l;x.fillStyle='#06b6d4';x.beginPath();x.arc(s.x,s.y,2.5*s.l,0,7);x.fill()}
 x.globalAlpha=1;requestAnimationFrame(draw)})();
// magnetic buttons
document.querySelectorAll('.btn').forEach(b=>{b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();b.style.translate=`${(e.clientX-r.x-r.width/2)*.2}px ${(e.clientY-r.y-r.height/2)*.3}px`});b.addEventListener('pointerleave',()=>b.style.translate='')});
})();
