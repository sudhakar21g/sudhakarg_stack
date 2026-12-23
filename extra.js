(()=>{const $=id=>document.getElementById(id);if(!$('cpScore'))return;let balls=[];
function draw(){const size=Math.min(15,Math.max(2,+$('cpSize').value||11));
 let r=0,w=0,n=0,overs=[0],seq=[[]],falls=[];
 for(const b of balls){const o=Math.floor(n/6);overs[o]??=0;seq[o]??=[];overs[o]+=b.r;seq[o].push(b.out?'W':b.r);r+=b.r;n++;if(b.out)falls.push(`${++w}-${r}: ${b.out}`)}
 const done=w>=size-1,max=Math.max(6,...overs);
 $('cpScore').textContent=`${r}/${w}  (${Math.floor(n/6)}.${n%6} overs, run rate ${n?(r*6/n).toFixed(2):'0.00'})${done?' All out':''}`;
 $('cpBalls').textContent='Latest over: '+((seq[seq.length-1]||[]).join('  ')||'none yet');
 $('cpChart').innerHTML=overs.map((v,i)=>`<div><span>${v}</span><i style="height:${v/max*90}px"></i><small>${i+1}</small></div>`).join('');
 $('cpFalls').innerHTML=falls.map(f=>`<li>${f}</li>`).join('');
 document.querySelectorAll('#cpRuns button,#cpWkt').forEach(b=>b.disabled=done)}
for(const v of [0,1,2,3,4,6]){const b=document.createElement('button');b.className='btn btn-secondary btn-sm';b.textContent=v;b.onclick=()=>{balls.push({r:v});draw()};$('cpRuns').append(b)}
$('cpWkt').onclick=()=>{balls.push({r:0,out:$('cpOut').value});draw()};
$('cpUndo').onclick=()=>{balls.pop();draw()};$('cpReset').onclick=()=>{balls=[];draw()};
$('cpSize').onchange=()=>{balls=[];draw()};draw()})();
// animated background
(()=>{if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
const c=document.createElement('canvas'),x=c.getContext('2d');c.style.cssText='position:fixed;inset:0;pointer-events:none;z-index:0;opacity:.25';document.body.prepend(c);
let p=[],m={x:-999,y:-999};
const size=()=>{c.width=innerWidth;c.height=innerHeight;p=Array.from({length:innerWidth<768?0:Math.min(35,innerWidth/40|0)},()=>({x:Math.random()*c.width,y:Math.random()*c.height,a:(Math.random()-.5)*.2,b:(Math.random()-.5)*.2}))};
size();addEventListener('resize',size);addEventListener('pointermove',e=>m={x:e.clientX,y:e.clientY});
const line=(a,b,d,max)=>{if(d<max){x.globalAlpha=1-d/max;x.beginPath();x.moveTo(a.x,a.y);x.lineTo(b.x,b.y);x.stroke()}};
(function loop(){x.clearRect(0,0,c.width,c.height);x.strokeStyle=x.fillStyle='#6366f1';
 p.forEach((q,i)=>{q.x=(q.x+q.a+c.width)%c.width;q.y=(q.y+q.b+c.height)%c.height;x.globalAlpha=1;x.beginPath();x.arc(q.x,q.y,2,0,7);x.fill();
  for(let j=i+1;j<p.length;j++)line(q,p[j],Math.hypot(q.x-p[j].x,q.y-p[j].y),120);line(q,m,Math.hypot(q.x-m.x,q.y-m.y),170)});
 requestAnimationFrame(loop)})()})();
