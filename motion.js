(()=>{if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
const bar=document.getElementById('progress'),f=()=>bar.style.transform=`scaleX(${scrollY/(document.documentElement.scrollHeight-innerHeight||1)})`;
addEventListener('scroll',f,{passive:true});f();
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;io.unobserve(e.target);
e.target.animate([{opacity:0,translate:'0 16px',scale:1,filter:'blur(8px)'},{opacity:1,translate:'0 0',scale:1,filter:'blur(0px)'}],{duration:500,easing:'cubic-bezier(.2,.8,.2,1)',fill:'backwards'})}),{threshold:.1});
document.querySelectorAll('.glass-card,section h2').forEach(el=>io.observe(el));
})();
(()=>{if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
const all=s=>document.querySelectorAll(s);
// hero entrance, one piece after another
all('#hero h1,#hero p,#hero .btn').forEach((el,i)=>el.animate([{opacity:0,translate:'0 14px',filter:'blur(8px)'},{opacity:1,translate:'0 0',filter:'blur(0px)'}],{duration:800,delay:i*60,easing:'ease-out',fill:'backwards'}));
// numbers count up when seen
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;io.unobserve(e.target);const el=e.target,m=el.textContent.trim().match(/^(\D*)([\d,.]+)(.*)$/);if(!m)return;
const end=parseFloat(m[2].replace(/,/g,'')),d=(m[2].split('.')[1]||'').length,t0=performance.now(),final=el.textContent;
const step=t=>{const k=Math.min((t-t0)/1600,1);el.textContent=k<1?m[1]+(end*(1-(1-k)**3)).toLocaleString('en-US',{minimumFractionDigits:d,maximumFractionDigits:d})+m[3]:final;if(k<1)requestAnimationFrame(step)};requestAnimationFrame(step)}));
all('.metric-val').forEach(el=>io.observe(el));
})();
