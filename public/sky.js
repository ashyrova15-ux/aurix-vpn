/* AURIX — живой фон. Цветной свет, звёзды и орбиты вокруг логотипа, пока VPN включён. */
(function(){
'use strict';
const cv=document.getElementById('sky'),g=cv&&cv.getContext('2d');if(!g)return;
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches,B=document.body,orb=document.querySelector('.orb');
let shown=0,slow=0,seen=0,step=30;
let W=0,H=0,k=1,power=0,rush=0,last=0,raf=0,waves=[],nextWave=0,tilt={x:0,y:0,tx:0,ty:0};
const sprite=(r,c)=>{const s=document.createElement('canvas');s.width=s.height=r*2;const x=s.getContext('2d'),q=x.createRadialGradient(r,r,0,r,r,r);q.addColorStop(0,`rgba(${c},1)`);q.addColorStop(.35,`rgba(${c},.42)`);q.addColorStop(1,`rgba(${c},0)`);x.fillStyle=q;x.fillRect(0,0,r*2,r*2);return s};
const blue=sprite(128,'8,110,255'),cyan=sprite(128,'34,211,238'),deep=sprite(128,'36,62,190'),dot=sprite(16,'190,240,255');
// пятна света: где, размер, скорость, яркость выкл/вкл
const lights=[[blue,.18,.2,.95,.11,.20,.34],[cyan,.92,.34,.75,.083,.05,.22],[deep,.75,.86,1.05,.067,.30,.34],[blue,.1,.78,.8,.097,.10,.24]];
let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
const stars=Array.from({length:54},()=>({x:rnd(),y:rnd(),r:.5+rnd()*1.1,s:.3+rnd(),p:rnd()*6.3}));
const motes=Array.from({length:64},()=>({a:rnd()*6.283,d:.62+Math.pow(rnd(),1.5)*.75,v:.10+rnd()*.16,q:.30+rnd()*.12,t:-.41+(rnd()-.5)*.5,r:.8+rnd()*1.7,p:rnd()*6.3}));
function size(){W=innerWidth;H=innerHeight;k=Math.min(devicePixelRatio||1,step===66?1:1.5);cv.width=W*k;cv.height=H*k}
function draw(ms){
  const t=ms/1000,dt=Math.min(.1,t-last||.033);last=t;
  const on=B.classList.contains('on'),con=B.classList.contains('con');
  power+=((on?1:0)-power)*Math.min(1,dt*1.6);rush+=((con?1:0)-rush)*Math.min(1,dt*3);
  tilt.x+=(tilt.tx-tilt.x)*.06;tilt.y+=(tilt.ty-tilt.y)*.06;
  g.setTransform(k,0,0,k,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over';g.fillStyle='#020617';g.fillRect(0,0,W,H);
  g.globalCompositeOperation='lighter';
  const M=Math.max(W,H*.62);
  for(const [s,x,y,r,v,a0,a1] of lights){const R=M*r*(1+.08*Math.sin(t*v*2.3)),X=(x+.13*Math.sin(t*v+x*9)+tilt.x*.02)*W,Y=(y+.09*Math.cos(t*v*1.3+y*7)+tilt.y*.02)*H;g.globalAlpha=a0+(a1-a0)*power;g.drawImage(s,X-R/2,Y-R/2,R,R)}
  g.fillStyle='#CFE4FF';
  for(const s of stars){const y=((s.y-t*.004*s.s)%1+1)%1;g.globalAlpha=(.16+.3*(.5+.5*Math.sin(t*s.s+s.p)))*(.7+.3*power);g.beginPath();g.arc((s.x+tilt.x*.012*s.s)*W,y*H,s.r,0,6.3);g.fill()}
  const o=orb.getBoundingClientRect(),e=Math.max(power,rush);
  if(o.width&&e>.01){const cx=o.left+o.width/2,cy=o.top+o.height/2,S=o.width/2;
    if(on&&t>nextWave){waves.push(t);nextWave=t+4.2}
    waves=waves.filter(w=>t-w<5);
    g.lineWidth=1.2;g.strokeStyle='#5CC8FF';
    for(const w of waves){const q=(t-w)/5;g.globalAlpha=.30*power*Math.pow(1-q,1.6)*Math.min(1,q*8);g.beginPath();g.arc(cx,cy,S*(.6+q*1.25),0,6.3);g.stroke()}
    for(const m of motes){m.a+=dt*m.v*(1+rush*9);const R=S*m.d*(1+.05*Math.sin(t*.6+m.p)),x=Math.cos(m.a)*R,y=Math.sin(m.a)*R*m.q,c=Math.cos(m.t),s=Math.sin(m.t),z=Math.sin(m.a);
      const X=cx+x*c-y*s,Y=cy+x*s+y*c;if(z<0&&Math.hypot(X-cx,Y-cy)<S*.58)continue;
      const r=m.r*(1.15+.45*z)*2.6;g.globalAlpha=e*(.45+.4*z)*(.75+.25*Math.sin(t*1.7+m.p));g.drawImage(dot,X-r,Y-r,r*2,r*2)}
  }
}
function lite(){B.classList.add('lite');step=66;motes.length=26;k=1;size();document.documentElement.dataset.lite='1'}
// телефон не успевает: 60 кадров подряд медленнее 20 в секунду, включаем лёгкий режим
function loop(ms){raf=requestAnimationFrame(loop);const gap=ms-shown;if(gap<step)return;if(step===30&&shown&&gap<400){seen++;if(gap>50)slow++;if(seen>=60){if(slow>=36)lite();seen=slow=0}}shown=ms;draw(ms)}     // 30 кадров: плавно и бережёт батарею
function start(){cancelAnimationFrame(raf);if(calm){last=0;draw(4000);return}if(!document.hidden)raf=requestAnimationFrame(loop)}
addEventListener('resize',()=>{size();if(calm)draw(4000)});
document.addEventListener('visibilitychange',()=>document.hidden?cancelAnimationFrame(raf):start());
addEventListener('pointermove',e=>{tilt.tx=(e.clientX/W-.5)*2;tilt.ty=(e.clientY/H-.5)*2;orb.style.setProperty('--gx',(36+tilt.tx*12)+'%');orb.style.setProperty('--gy',(24+tilt.ty*8)+'%')},{passive:true});
size();if(navigator.deviceMemory&&navigator.deviceMemory<=2)lite();start();
if(calm)new MutationObserver(()=>{power=B.classList.contains('on')?1:0;draw(4000)}).observe(B,{attributes:true,attributeFilter:['class']});
})();
