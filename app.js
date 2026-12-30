'use strict';
{
// ---- shop settings: put the WhatsApp number here (e.g. '923001234567') and the pass gets a WhatsApp button
const SHOP={whatsapp:''};
const $=i=>document.getElementById(i),q=(s,e=document)=>e.querySelector(s),fmt=n=>Math.round(n).toLocaleString('en-US');
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const paint={};CARS.forEach(c=>paint[c.id]=c.p);const wallOf=c=>hex(PAINTS[paint[c.id]][2]);
let W=1,H=1,D=1,PO=false,T=null,q0=1,now=0,dt=.016,mx=0,my=0,intro=0,ready=false;
const TX={};const txt=(k,s)=>TX[k]||(TX[k]=textTex(s||k));
function size(){
  W=document.documentElement.clientWidth;H=cv.clientHeight||innerHeight;PO=W/H<.9;D=Math.min(devicePixelRatio||1,W<800?1.75:1.6)*q0;
  const w=Math.round(W*D),h=Math.round(H*D);if(cv.width!==w||cv.height!==h||!T){cv.width=w;cv.height=h;if(T)T.free();T=targets(w,h)}
}
const damp=(a,b,k)=>mix(a,b,1-Math.exp(-k*dt));
// progress of a tall section, 0..1
function prog01(el){const r=el.getBoundingClientRect();return clamp(-r.top/Math.max(1,r.height-innerHeight))}

// ================= hall
const BZ=i=>-(13+i*10),SD=i=>i%2?-1:1,ARCH=[];let hall,sideL,sideR,facade,unit;
function buildHall(){
  const seg=(a,b,t,c,e,z,d=.12)=>{const dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy);return{p:[(a[0]+b[0])/2,(a[1]+b[1])/2,z],s:[l,t,d],c,e,m:M4.rot([0,0,1],Math.atan2(dy,dx))}};
  const L=[];const N=[1,.97,.93];
  for(let k=0;k<21;k++){const z=-4.5*k-1;const P=[[-6,0],[-6,4],[0,6.3],[6,4],[6,0]];
    for(let i=0;i<4;i++){L.push(seg(P[i],P[i+1],.075,N,2.6,z));L.push(seg(P[i].map((v,j)=>v*(j?1.03:1.03)),P[i+1].map((v,j)=>v*1.03),.26,[.02,.021,.024],0,z-.1,.3))}
    if(k){const s=k%2?1:-1;L.push({p:[s*1.7,4.35,z+2.2],s:[1.9,.05,1.1],c:[1,.98,.95],e:1.9,m:M4.rot([0,0,1],s*.12)})}}
  L.push({p:[0,3,-97],s:[14,7,.2],c:[.03,.03,.035],e:0});
  for(let i=-8;i<=8;i++)L.push({p:[i*.7,2.6,-96.8],s:[.1,5.2,.05],c:N,e:1.1});
  hall=boxes(L);
  const side=s=>{const O=[];for(let k=0;k<20;k++)O.push({p:[s*6.35,2,-4.5*k-3.3],s:[.1,4,4.3],c:k%2?[.05,.052,.06]:[.035,.037,.042],e:0},{p:[s*3.1,5.45,-4.5*k-3.3],s:[6.9,.08,4.3],c:[.03,.031,.035],e:0,m:M4.rot([0,0,1],-s*.365)});return boxes(O)};
  sideL=side(-1);sideR=side(1);
  const F=[],Q=[[-7.4,0],[-7.4,4.7],[0,8.1],[7.4,4.7],[7.4,0]];
  for(let i=0;i<4;i++){F.push(seg(Q[i],Q[i+1],.11,[.92,.97,1],2.9,.15));F.push(seg(Q[i].map(v=>v*1.06),Q[i+1].map(v=>v*1.06),.7,[.05,.055,.065],0,-.05,.5))}
  for(const s of[-1,1]){for(let i=0;i<14;i++)F.push({p:[s*(9.4+i*2.6),1.6,-.6],s:[2.5,3.2,.3],c:i%2?[.10,.105,.115]:[.085,.09,.10],e:0});F.push({p:[s*26,3.3,-.45],s:[36,.07,.1],c:[.85,.93,1],e:1.7})}
  facade=boxes(F);unit=boxes([{p:[0,0,0],s:[1,1,1],c:[1,1,1],e:0}]);
}
const EXT=[-8.7,-6,-3.4,3.0,5.3,7.6,10];
const walk={on:-1,k:0,az:0,el:.14,r:6,taz:0,tel:.14,wall:0,lights:1,view:0};
let hallT=0,wallSlide=0;
const poses=()=>{ // t: 0 outside, 1 door, 2..8 cars, 9 end
  const A=[PO?{e:[0,2.2,34],a:[0,3.0,0]}:{e:[0,1.9,25.5],a:[0,2.5,0]},{e:[0,1.45,3],a:[0,1.6,-9]}];
  CARS.forEach((c,i)=>{const s=SD(i),z=BZ(i);A.push(PO?{e:[-s*4.7,1.5,z-1.2],a:[s*2,1.05,z+.05]}:{e:[-s*3.3,1.18,z-1.7],a:[s*3,1.15,z-.1]})});
  A.push({e:[0,1.5,-88],a:[0,1.7,-100]});return A};
function hallScene(){
  const p=prog01($('showroom'));const raw=p*9.35;const base=Math.min(8,Math.floor(raw)),fr=raw-base;hallT=Math.min(9,base+(base===0?fr:smooth(.22,.86,fr)));
  const A=poses(),i=Math.min(8,Math.floor(hallT)),k=hallT-i,a=A[i],b=A[Math.min(9,i+1)];
  let eye=V.mix(a.e,b.e,k),d0=V.norm(V.sub(a.a,a.e)),d1=V.norm(V.sub(b.a,b.e)),dir=V.mix(d0,d1,k);
  if(i>=1){const m=4*k*(1-k)*.9;dir=V.add(V.mul(dir,1-m*.6),[0,0,-m])}dir=V.norm(dir);
  if(i===0){const kk=k<.35?smooth(0,.35,k)*.1:mix(.1,1,smooth(.35,1,k));eye=V.mix(a.e,b.e,kk);dir=V.norm(V.mix(d0,d1,kk))}
  const near=hallT>=1.5?clamp(Math.round(hallT)-2,0,6):-1,off=near<0?1:Math.abs(hallT-2-near);
  let sx=0,sy=0,fov=PO?(hallT<1?.72:1.2):mix(.54,.80,smooth(.5,1.6,hallT));
  if(near>=0){const g=1-smooth(.1,.5,off);if(PO)sy=-.40*g;else sx=-SD(near)*.46*g}
  if(PO&&hallT<1)sy=-.02;
  eye=[eye[0]+mx*.12,eye[1]-my*.06,eye[2]];let at=V.add(eye,dir);
  // walking round a car
  const wi=walk.on>=0?walk.on:walk.last||0;walk.k=damp(walk.k,walk.on>=0?1:0,still?99:4.2);
  if(walk.k>.002){const c=CARS[wi],s=SD(wi);walk.az=damp(walk.az,walk.taz,6);walk.el=damp(walk.el,walk.tel,6);
    walk.pos=walk.pos?V.mix(walk.pos,[s*2.5,c.H*.42,BZ(wi)],1-Math.exp(-3.6*dt)):[s*2.5,c.H*.42,BZ(wi)];
    const R=(PO?7.8:6.2)*(.72+c.L/16),e=[walk.pos[0]+Math.cos(walk.az)*Math.cos(walk.el)*R,Math.max(.35,walk.pos[1]+Math.sin(walk.el)*R),walk.pos[2]+Math.sin(walk.az)*Math.cos(walk.el)*R];
    const K=smooth(0,1,walk.k);const D0=dir;eye=V.mix(eye,e,K);const D1=V.norm(V.sub(walk.pos,e));at=V.add(eye,V.norm(V.mix(D0,D1,K)));sx=mix(sx,PO?0:.32,K);sy=mix(sy,PO?-.52:0,K);fov=mix(fov,PO?1.18:.68,K)}
  const out=hallT<.97&&walk.k<.01,open=smooth(.10,.62,hallT);
  const act=walk.on>=0?wi:near;const lit=j=>{const w=walk.on>=0?(j===wi?1:0):1-smooth(.35,.75,Math.abs(hallT-2-j));return w};
  const c=act>=0?CARS[act]:null;
  const wc=c?(walk.on>=0&&walk.wall===1?[.75,.76,.78]:walk.on>=0&&walk.wall===2?[.35,.36,.4]:wallOf(c)):[0,0,0];
  const shadows=[];const cars=[];
  CARS.forEach((c,j)=>{
    if(eye[2]>1.2){const x=EXT[j],z=4.2+Math.abs(x)*.17,ry=Math.atan2(-.9,x<0?.42:-.42);const po=PO?.86:1;cars.push([c,{pos:[x*po,0,z],ry,lights:mix(.12,1,smooth(0,.3,hallT)),paint:paint[c.id]}]);shadows.push(shadow(c,x*po,z,ry))}
    if(hallT>.15&&Math.abs(eye[2]-BZ(j))<34){const s=SD(j),ry=Math.atan2(.80,-s*.62);cars.push([c,{pos:[s*2.5,0,BZ(j)],ry,lights:walk.on===j?walk.lights:.9,paint:paint[c.id],fade:mix(.5,1,lit(j))}]);shadows.push(shadow(c,s*2.5,BZ(j),ry))}});
  const S={eye,at,fov,sx,sy,env:out&&eye[2]>1.5?3:0,t:now,fog:out?[.004,.009,.022,.012]:[.006,.006,.008,.018],bg:[.003,.007,.018],bloom:.34,exp:1.05,
    wall:out&&eye[2]>1.5?[0,0,7,6]:[act>=0?SD(act)*6:99,act>=0?BZ(act):0,4.4,4.8],wallC:out&&eye[2]>1.5?[.2,.22,.26]:wc.map(v=>v*(act>=0?lit(act):0)),
    floor:{c:out?[.012,.016,.024]:[.022,.021,.022],refl:out?.75:.6,blur:out?2.2:1.7,tile:out?0:3,shadows,z:eye[2]-60},
    paint(G,refl){
      if(eye[2]>-3){use(P.stat,{...G,uM:M4.id(),uEm:1});draw(facade);
        // slats
        const n=refl?24:44;for(let j=0;j<n;j++){const x=(j+.5)/n*14.4-7.2,h=4.7+3.4*(1-Math.abs(x)/7.4)-.1,o=clamp(open*1.9-Math.abs(x)/7.4*.75),ox=x+Math.sign(x)*smooth(.45,1,o)*(7.2-Math.abs(x))*.97;
          use(P.stat,{...G,uM:M4.trs([ox,h/2,-.15],o*1.5,[14.4/n*.96,h,.05]),uEm:0});set(P.stat,{uDim:.13+(j%3)*.045});draw(unit)}
        if(hallT>.05&&hallT<.62){const f=smooth(.08,.26,hallT)*(1-smooth(.27,.42,hallT));if(f>.01){flat(G,4,M4.trs([0,2.35,-.9],0,[13.6,4.7,1]),[1.7*f,1.8*f,2*f,Math.min(1,f*1.3)]);flat(G,4,M4.mul(M4.trs([0,4.7,-.9]),M4.trs([0,1.2,0],0,[8,2.4,1])),[1.5*f,1.6*f,1.8*f,f])}}
        const sg=1-smooth(.08,.2,hallT);if(sg>.01){const a=txt('JIMMY');const w=8.6;flat(G,0,M4.trs([0,3.5,.35],0,[w,w/a.a,1]),[1.15,1.2,1.25,sg],null,a.t);const b=txt('AUTO CAR'),w2=4.1;flat(G,0,M4.trs([0,2.0,.35],0,[w2,w2/b.a,1]),[.85,.95,1.05,sg],null,b.t)}}
      if(hallT>.12||walk.k>0){use(P.stat,{...G,uM:M4.id(),uEm:1});draw(hall);if(eye[0]>-6)draw(sideL);if(eye[0]<6)draw(sideR);
        CARS.forEach((c,j)=>{const s=SD(j);if(eye[0]*s>5.7||Math.abs(eye[2]-BZ(j))>40)return;const L=lit(j);const st=walk.on===j?walk.wall:0,col=st===1?[.8,.81,.83]:wallOf(c);
          flat(G,1,M4.trs([s*5.85,2.4,BZ(j)],-s*Math.PI/2,[8.6,4.8,1]),[...col,.03+.97*L],[8.6,4.8,st===2?1:0,0]);
          const a=txt(c.name);let h=PO?1.15:1.75,w=h*a.a;const mw=PO?3.9:6.0;if(w>mw){h*=mw/w;w=mw}const off=PO?0:walk.on===j?0:.0;
          if(st!==2)flat(G,0,M4.trs([s*5.78,PO?3.15:3.3,BZ(j)+off],-s*Math.PI/2,[w,h,1]),st===1?[.03,.03,.035,L]:[1.05,1.05,1.05,.06+.94*L],null,a.t)})}
      cars.forEach(([c,o])=>drawCar(G,c,o));
    }};
  // HUD
  const show=near>=0&&walk.on<0?1-smooth(.12,.34,off):0;hudTo(near,show);
  $('hero').style.opacity=1-smooth(.03,.13,hallT);$('hero').style.pointerEvents=hallT>.08?'none':'';
  $('rul').style.opacity=hallT>1.3&&hallT<8.7?1:0;$('rul').style.pointerEvents=hallT>1.3?'':'none';
  mark.style.transform=`translateX(${clamp((hallT-2)/7+1/14,0,1)*($('rul').clientWidth-(PO?16:clamp(W*.06,32,96)))}px)`;
  return S;
}
let hudI=-2;const hud=$('hud');
function hudTo(i,a){
  if(i>=0&&i!==hudI){hudI=i;const c=CARS[i];hud.className='pad '+(SD(i)>0?'L':'R');q('.mk',hud).textContent=c.make;q('h2',hud).innerHTML=`${c.name} <small>${c.trim}</small>`;q('.ln',hud).textContent=c.line;
    q('.nums',hud).innerHTML=`<div>${c.hp} hp<small>Power</small></div><div>${c.nm} Nm<small>Torque</small></div><div>${fmt(c.cc)} cc<small>Engine</small></div>`;
    [...rulB].forEach((b,j)=>b.classList.toggle('on',j===i))}
  if(i>=0){const s=String(a>.3?CARS[i].units:0).padStart(6,'0');[...hud.querySelectorAll('.odo b')].forEach((b,j)=>b.style.transform=`translateY(-${+s[j]*27}px)`)}
  hud.style.opacity=a;hud.style.pointerEvents=a>.5?'':'none';hud.style.transform=still?'':`translateY(${(1-a)*18}px)`;
}
q('.odo').innerHTML=Array.from({length:6},()=>`<span><b>${[0,1,2,3,4,5,6,7,8,9].map(n=>`<i>${n}</i>`).join('')}</b></span>`).join('')+'<em>sold in 2026, Jan to Nov</em>';
const mark=document.createElement('i');$('rul').innerHTML=CARS.map(c=>`<button>${c.name}</button>`).join('');const rulB=$('rul').querySelectorAll('button');$('rul').append(mark);mark.style.left=PO?'8px':'clamp(16px,3vw,48px)';
function toCar(i,b='smooth'){const s=$('showroom');scrollTo({top:s.offsetTop+(i+2+.02)/9.35*(s.offsetHeight-innerHeight),behavior:still?'auto':b})}
rulB.forEach((b,i)=>b.onclick=()=>toCar(i));
$('open').onclick=()=>glide($('showroom').offsetTop+2.03/9.35*($('showroom').offsetHeight-innerHeight),still?1:4200);
let gl_=0;function glide(y,ms){const a=scrollY,t0=performance.now(),id=++gl_;const f=t=>{if(id!==gl_)return;const k=clamp((t-t0)/ms);scrollTo(0,a+(y-a)*(k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2));if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)}
for(const e of['wheel','touchstart','keydown'])addEventListener(e,()=>gl_++,{passive:true});

// ---- walk-around panel
const VIEWS=[['Three quarter',.62,.13],['Front',0,.06],['Side',Math.PI/2,.04],['Rear',2.62,.12],['Top',.9,1.05]];
$('views').innerHTML=VIEWS.map(v=>`<button aria-pressed="false">${v[0]}</button>`).join('')+'<span>or drag to turn it</span>';
const vb=$('views').querySelectorAll('button');
function carRy(i){return Math.atan2(.80,-SD(i)*.62)}
function view(k){walk.view=k;const i=walk.on,ry=carRy(i),s=SD(i);let a=-ry+VIEWS[k][1]*(s>0?1:-1);while(a-walk.az>Math.PI)a-=2*Math.PI;while(a-walk.az<-Math.PI)a+=2*Math.PI;walk.taz=a;walk.tel=VIEWS[k][2];vb.forEach((b,j)=>b.setAttribute('aria-pressed',j===k))}
vb.forEach((b,i)=>b.onclick=()=>view(i));
function swatches(el,c,cb){el.innerHTML=c.paints.map(p=>`<button aria-label="${PAINTS[p][0]}" aria-pressed="${paint[c.id]===p}" style="background:${PAINTS[p][1]}"></button>`).join('');el.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{paint[c.id]=c.paints[i];cb()})}
function panel(){const c=CARS[walk.on],w=$('walk');q('h3',w).textContent=c.make+' '+c.name;q('.ln',w).textContent=c.line;$('pn').textContent=PAINTS[paint[c.id]][0];swatches($('ps'),c,()=>{panel();tick()});
  q('dl',w).innerHTML=[['Version',c.trim],['Engine',fmt(c.cc)+' cc, '+c.fuel.toLowerCase()],['Power',c.hp+' hp'],['Torque',c.nm+' Nm'],['Body',c.body],...(c.size?[['Size',c.size]]:[]),['Sold, Jan to Nov 2026',fmt(c.units)],['Counted as',c.grp]].map(r=>`<div><dt>${r[0]}</dt><dd>${r[1]}</dd></div>`).join('');
  $('wl').innerHTML=['To match','White','Stripes'].map((t,i)=>`<button aria-pressed="${walk.wall===i}">${t}</button>`).join('');$('wl').querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{walk.wall=i;panel()})}
function enter(i){walk.on=i;walk.last=i;if(walk.k<.05){walk.pos=null;const s=SD(i);walk.az=s>0?Math.PI*1.12:-.38;walk.el=.1}document.body.classList.add('lock');$('s0').classList.add('wk');panel();view(0);$('walk').scrollTop=0;toCar(i,'auto')}
function leave(){walk.on=-1;document.body.classList.remove('lock');$('s0').classList.remove('wk')}
$('go').onclick=()=>enter(hudI);$('back').onclick=leave;$('pv').onclick=()=>enter((walk.on+6)%7);$('nx').onclick=()=>enter((walk.on+1)%7);$('hl').onclick=e=>{walk.lights=walk.lights?0:1;e.target.setAttribute('aria-pressed',!!walk.lights)};
addEventListener('keydown',e=>{if(walk.on>=0&&e.key==='Escape')leave()});
{let d=null;const el=$('drag');el.onpointerdown=e=>{if(walk.on<0){if(hallT<.08)$('open').click();return}d=[e.clientX,e.clientY];el.setPointerCapture(e.pointerId)};
 el.onpointermove=e=>{if(!d)return;walk.taz+=(e.clientX-d[0])*.0075;walk.tel=clamp(walk.tel+(e.clientY-d[1])*.005,.0,1.25);d=[e.clientX,e.clientY];vb.forEach(b=>b.setAttribute('aria-pressed',false))};el.onpointerup=el.onpointercancel=()=>d=null}

// ================= race
const MON=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov'];let race=-1;
$('rows').innerHTML=CARS.map(c=>`<div><b>0</b><span>${c.name}</span><small>${c.make}${/alone/.test(c.grp)?'':', with its group'}</small></div>`).join('')+'<p>The pace is evened out over the year. The finishing totals are the reported ones.</p>';const rows=$('rows').querySelectorAll('div');
$('again').onclick=()=>race=-.8;
function raceScene(vis){
  if(vis>.6&&race<0&&race>-.5)race=0;if(race===-1&&vis>.45)race=-.8;if(race>-1&&vis>.2)race=Math.min(6.2,race+dt*(still?99:1));if(vis<.02&&race>6)race=-1;
  const k=clamp(race/6),e=k*k*(1.6-.6*k);const M=MON[Math.min(10,Math.floor(k*11))];if($('mon').textContent!==M)$('mon').textContent=M;$('again').style.visibility=k>=1?'visible':'hidden';
  const far=PO?27:44,dist=c=>c.units/70577*far*e;
  CARS.forEach((c,i)=>{rows[i].firstChild.textContent=fmt(c.units*e);rows[i].style.setProperty('--w',e*c.units/70577*100+'%');rows[i].style.setProperty('--c',ribbon(c))});
  const g=smooth(0,1,k);const eye=PO?V.mix([0,15,40],[1,32,50],g):V.mix([-1.5,3.4,15],[7,12.5,58],g),at=PO?V.mix([0,0,1],[0,0,9.5],g):V.mix([0,.4,0],[-.5,0,17],g);
  const lane=i=>(i-3)*2.45;const sh=CARS.map((c,i)=>shadow(c,lane(i),dist(c)-c.L/2-.3,-Math.PI/2));
  return{eye,at,fov:PO?.8:mix(.62,.54,g),sy:PO?-.14:0,sx:0,env:1,t:now,fog:[1,1.05,1.1,.0085],bg:[1,1.05,1.1],bloom:.05,exp:.74,vig:.1,thr:2.2,floor:{c:[.66,.70,.74],refl:.10,blur:2.4,tile:0,shadows:sh},
    paint(G,refl){if(!refl){
        for(let i=0;i<=7;i++)for(let z=0;z<9;z++)flat(G,4,floorQ((i-3.5)*2.45,.012,z*7+3,.09,3.4),[.95,.96,.97,1]);
        flat(G,4,floorQ(0,.012,.25,17.4,.22),[.05,.055,.06,1]);
        CARS.forEach((c,i)=>{const d=dist(c),col=hex(ribbon(c));if(d>.3)flat(G,4,floorQ(lane(i),.02,d/2-1.6,1.5,d+2.2),[...col,1]);
          const a=txt(c.name),w=Math.min(2.2,a.a*.8);flat(G,0,floorQ(lane(i),.03,1.0+.0,w,w/a.a),[.05,.055,.06,1-smooth(.02,.12,k)],null,a.t);
          if(k>.75){const n=txt('n'+c.id,fmt(c.units)),w=1.42;const z=d-c.L-1.0-w/n.a;if(z>-2.4)flat(G,0,floorQ(lane(i),.035,Math.max(z,-1.4),w,w/n.a*1.35),[1,1,1,smooth(.75,.95,k)],null,n.t)}})}
      CARS.forEach((c,i)=>drawCar(G,c,{pos:[lane(i),0,dist(c)-c.L/2-.3],ry:-Math.PI/2,paint:paint[c.id],spin:-dist(c)/c.R,lights:.25,pitch:race>0&&k<.25?.012*Math.sin(k*4*Math.PI):0}))}};
}
const floorQ=(x,y,z,w,h)=>M4.mul(M4.mul(M4.trs([x,y,z]),M4.rot([1,0,0],-Math.PI/2)),M4.trs([0,0,0],0,[w,h,1]));
const ribbon=c=>paint[c.id]==='white'?'#e0a30a':paint[c.id]==='silver'?'#1f6fd0':paint[c.id]==='black'?'#15181c':PAINTS[paint[c.id]][1];

// ================= air
const AIR=[3,1,4,6];let fan,press=false,airI=-1;
function airMesh(c){
  if(c.air_)return c.air_;const f=shape(c),L=c.L/2,rnd=(s=>()=>(s=Math.imul(s^s>>>15,s|1),s^=s+Math.imul(s^s>>>7,s|61),((s^s>>>14)>>>0)/4294967296))(c.units);
  const X0=6.5,X1=-9,N=110,h=Array.from({length:N},(_,i)=>{const u=f.U(mix(X0,X1,i/(N-1)));return u<-.02||u>1.02?0:f.top(clamp(u))});
  let sm=h;for(let r=0;r<3;r++)sm=sm.map((v,i)=>{let s=0,w=0;for(let j=-4;j<=4;j++){const q=sm[clamp(i+j,0,N-1)|0];s+=q;w++}return s/w});
  const top=h.map((v,i)=>Math.max(v,sm[i])),d=[],ix=[];
  for(let l=0;l<190;l++){const z0=(rnd()*2-1)*1.5,y0=.12+Math.pow(rnd(),1.5)*1.75,seed=rnd(),P=[],lowSide=y0<.75&&rnd()<.55,ph=rnd()*6.28;
    for(let i=0;i<N;i++){const x=mix(X0,X1,i/(N-1)),inside=c.W/2+.02,az=Math.abs(z0);let y=y0,z=z0;const near=smooth(L+1.8,L-.1,x)*1;
      if(lowSide||az>inside){const w=f.hw(clamp(f.U(x)))+.05,b=smooth(L+1.2,L-.25,x)*(1-smooth(-L-.2,-L-3.2,x)*.8);z=Math.sign(z0||1)*mix(az,Math.max(az,w+.05+az*.12),b)}
      else{const cr=top[i]*Math.pow(Math.max(0,1-Math.pow(az/(inside+.12),4)),.4);y=y0+Math.max(0,cr+.035+y0*.10-y0*.72)*(cr>.05?smooth(0,.35,cr):0);y=Math.max(y,cr?cr+.03+y0*.10:0)}
      const wk=smooth(-L-.1,-L-3.5,x);y+=wk*(.16*Math.sin(x*2.1+ph)+.08*Math.sin(x*4.7+ph*2))*(1+top[i]*.1)-wk*Math.max(0,y-y0)*.35;z+=wk*.18*Math.cos(x*1.9+ph*1.7);
      P.push([x,Math.max(.03,y),z])}
    const o=d.length/9;for(let i=0;i<N;i++){const t=V.norm(V.sub(P[Math.min(N-1,i+1)],P[Math.max(0,i-1)]));for(const s of[-1,1])d.push(...P[i],...t,s,i/(N-1),seed);if(i<N-1){const a=o+i*2;ix.push(a,a+1,a+2,a+1,a+3,a+2)}}}
  return c.air_=mesh(d,[3,3,3],ix);
}
function buildFan(){const L=[];for(let i=0;i<64;i++){const a=i/64*6.2832;L.push({p:[Math.cos(a)*3.05,Math.sin(a)*3.05,0],s:[.34,.31,1.1],c:[.05,.10,.24],e:0,m:M4.rot([0,0,1],a)},{p:[Math.cos(a)*2.84,Math.sin(a)*2.84,.5],s:[.04,.29,.04],c:[.3,.6,1.3],e:1.1,m:M4.rot([0,0,1],a)})}
  fan={ring:boxes(L)};const B=[{p:[0,0,.1],s:[.9,.9,.7],c:[.05,.1,.22],e:0},{p:[0,0,.1],s:[.9,.9,.7],c:[.05,.1,.22],e:0,m:M4.rot([0,0,1],.785)}];for(let i=0;i<13;i++){const a=i/13*6.2832;B.push({p:[Math.cos(a)*1.6,Math.sin(a)*1.6,0],s:[2.4,.62,.05],c:[.10,.19,.42],e:.05,m:M4.mul(M4.rot([0,0,1],a),M4.rot([1,0,0],.7))})}fan.blades=boxes(B)}
$('an').innerHTML=AIR.map(i=>`<button>${CARS[i].name}</button>`).join('');const ab=$('an').querySelectorAll('button');ab.forEach((b,i)=>b.onclick=()=>{const s=$('air');scrollTo({top:s.offsetTop+(.2+.8*(i+.45)/4)*(s.offsetHeight-innerHeight),behavior:still?'auto':'smooth'})});
$('prs').onclick=()=>{press=!press;$('prs').textContent=press?'Show the paint':'Show the pressure';$('prs').setAttribute('aria-pressed',press);$('key').hidden=!press};
function airScene(){
  const p=prog01($('air')),k=clamp((p-.2)/.8)*4,i=Math.min(3,Math.floor(k)),fr=k-i,c=CARS[AIR[i]],on=smooth(.12,.24,p),flash=smooth(0,.16,fr)*(i<3?1-smooth(.86,1,fr):1)*on;
  if(i!==airI){airI=i;q('#ac h3').textContent=c.make+' '+c.name;$('acc').textContent='Engine '+fmt(c.cc)+' cc';q('#ac p').textContent=c.air;ab.forEach((b,j)=>b.classList.toggle('on',j===i))}
  $('at').style.opacity=1-smooth(.1,.18,p);$('ac').style.opacity=on;$('ac').style.pointerEvents=on>.5?'':'none';
  const z=mix(0,1,smooth(0,.24,p)),az=mix(PO?1.35:1.12,1.5,z)+(p>.24?(fr-.5)*-.34:0),R=(PO?18:9.6)*(.62+c.L/12);
  const eye=[Math.cos(az)*R,mix(1.5,1.15,z)+.2,Math.sin(az)*R];const M=M4.trs([0,0,0]);
  return{eye,at:[PO?0:mix(2.2,0,z),PO?1.1:1.35,0],fov:PO?.62:.58,sx:PO?0:mix(-.34,0,z),sy:PO?-.12:mix(.02,.1,z),env:2,t:now,fog:[.004,.014,.05,.022],bg:[.004,.014,.05],bloom:.5,exp:1.1,floor:{c:[.006,.018,.055],refl:.7,blur:2.3,tile:0,shadows:[shadow(c,0,0,0)]},
    paint(G,refl){
      const FM=M4.trs([mix(6.2,9.5,z),2.7,-3.6],-.75);use(P.stat,{...G,uM:FM,uEm:1});draw(fan.ring);use(P.stat,{...G,uM:M4.mul(FM,M4.rot([0,0,1],-now*(still?.2:3.2))),uEm:1});draw(fan.blades);
      if(flash>.01){const a=txt('cc'+c.id,fmt(c.cc)),w=PO?3.4:5.6;flat(G,0,M4.trs([0,PO?2.75:2.95,-2.6],Math.PI/2-az,[w,w/a.a,1]),[.10,.24,.62,flash*.95],null,a.t)}
      drawCar(G,c,{pos:[0,0,0],ry:0,paint:paint[c.id],mode:on<.5?3:press?1:0,spin:-now*14,fade:on<.5?1:.25+.75*flash,lights:.6});
      if(!refl||!PO){gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE);gl.depthMask(false);use(P.air,{...G,uM:M4.mul(M,M4.trs([0,my*-.05,0],mx*.05)),uW:PO?.0007:.0008,uPow:(refl?.07:.17)*(on<.5?1.7:.5+.5*flash)*(press?.7:1)});draw(airMesh(c));gl.disable(gl.BLEND);gl.depthMask(true)}
    }};
}

// ================= stills rendered from the 3D cars
let ST;
function still_(w,h,S){
  if(!ST||ST.T.w!==w||ST.T.h!==h){if(ST){ST.T.free();gl.deleteTexture(ST.o.t);gl.deleteFramebuffer(ST.o.f)}ST={T:targets(w,h),o:target(w,h,false)}}
  render({t:0,fog:[0,0,0,0],env:3,alpha:!S.floor,vig:0,bloom:S.floor?.35:0,...S},ST.T,{x:0,y:0,w,h,f:ST.o.f});
  const b=new Uint8Array(w*h*4);gl.bindFramebuffer(gl.FRAMEBUFFER,ST.o.f);gl.readPixels(0,0,w,h,gl.RGBA,gl.UNSIGNED_BYTE,b);gl.bindFramebuffer(gl.FRAMEBUFFER,null);
  const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d'),I=x.createImageData(w,h);for(let y=0;y<h;y++)I.data.set(b.subarray((h-1-y)*w*4,(h-y)*w*4),y*w*4);x.putImageData(I,0,0);return c;
}
function orbit(c,az,el,r,fov,ay=.5){return{eye:[Math.cos(az)*Math.cos(el)*r,c.H*ay+Math.sin(el)*r,Math.sin(az)*Math.cos(el)*r],at:[0,c.H*ay,0],fov}}
const side=c=>still_(480,240,{...orbit(c,Math.PI/2,.05,16,.155),env:3,wall:[-6,0,9,6],wallC:[.35,.37,.4],exp:1.25,paint(G){drawCar(G,c,{pos:[0,0,0],ry:0,paint:paint[c.id],lights:.3})}});
// painted places
const DR=[
 {n:'Motorway M-2',t:'Kallar Kahar bends, windows up, Alto flat out at the limit.',c:0,sky:['#2f6fb0','#a9d0e4','#f1e6c8'],hill:['#7d9aa6','#5d7a72','#3c5a45'],g:'#4a4d50',bg:'#0d5fae',az:.55},
 {n:'Karakoram Highway',t:'Thin air, big rock, and a diesel that does not mind.',c:5,sky:['#16427a','#6ea6cf','#dbe9f0'],hill:['#dfe8ee','#8a97a3','#57616b'],g:'#55585b',bg:'#1c3f63',az:.7,peak:1},
 {n:'Sea View, Karachi',t:'Salt wind and a slow evening lap in the City.',c:2,sky:['#432a63','#e06a4a','#ffc56b'],hill:['#7a4a66','#7a4a66','#2f5570'],g:'#8b6a55',bg:'#a33a2a',az:.45,sea:1},
 {n:'Mall Road, Lahore',t:'Old trees, new Swift, one more round before dinner.',c:3,sky:['#0f1d3d','#33406b','#c7836b'],hill:['#2b3152','#1c2b30','#13231c'],g:'#25282d',bg:'#5c2a78',az:.6,city:1},
 {n:'Murree Expressway',t:'Pine shade, hybrid hush, chai at the top.',c:4,sky:['#5f8f9f','#b9d3cf','#eef1e4'],hill:['#7fa08f','#3f6b50','#1f4630'],g:'#46494b',bg:'#0b5a35',az:.5,pine:1},
 {n:'Thar at noon',t:'Straight road, white sky, Corolla cooling properly.',c:1,sky:['#4f93c9','#bcdcea','#ffeec2'],hill:['#e3b06a','#d2934a','#b8742f'],g:'#6b5f52',bg:'#b8651b',az:.75},
 {n:'Gwadar coast',t:'Load the Every, follow the cliffs, stop for fish.',c:6,sky:['#1c6f8f','#7cc7cf','#fbe9c0'],hill:['#d8c19a','#b79468','#2f8fa0'],g:'#a08a6b',bg:'#0a6f7d',az:.6,sea:1},
 {n:'Islamabad by night',t:'Margalla on one side, seven avenues on the other.',c:0,sky:['#050a1c','#122550','#3d4f86'],hill:['#1a2850','#101b38','#0a1226'],g:'#1b1e25',bg:'#17213f',az:-.6,city:1}];
function place(d,car,w,h,big){
  const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d'),hz=h*(big?.60:.31);let s=d.n.length*97+3;const R=()=>(s=(s*16807)%2147483647)/2147483647;
  let g=x.createLinearGradient(0,0,0,hz);d.sky.forEach((k,i)=>g.addColorStop(i/2,k));x.fillStyle=g;x.fillRect(0,0,w,h);
  g=x.createRadialGradient(w*.72,hz*.8,0,w*.72,hz*.8,w*.6);g.addColorStop(0,'rgba(255,240,205,.55)');g.addColorStop(1,'rgba(255,240,205,0)');x.fillStyle=g;x.fillRect(0,0,w,hz);
  d.hill.forEach((col,l)=>{const A=h*(d.peak?.30:.13)*(1-l*.28),b=hz-h*.035*(2-l)*.4;if(d.sea&&l===2){x.fillStyle=col;x.fillRect(0,hz-h*.05,w,h*.06);x.fillStyle='rgba(255,255,255,.35)';for(let i=0;i<24;i++)x.fillRect(R()*w,hz-h*.05+R()*h*.045,20+R()*60,1.5);return}
    x.beginPath();x.moveTo(0,hz+4);const ph=R()*9;for(let i=0;i<=80;i++){const t=i/80*5+ph;let y=.5+.3*Math.sin(t*1.7)+.2*Math.sin(t*3.9+l);if(d.peak)y=.34*Math.abs(((t*.7)%2)-1)+.3*Math.abs(((t*1.37+.4)%2)-1)+.16*Math.abs(((t*3.1)%2)-1)+.10*R();x.lineTo(i/80*w,b-Math.max(.05,y)*A)}x.lineTo(w,hz+4);x.fillStyle=col;x.fill()});
  if(d.city)for(let i=0;i<34;i++){const bw=w*(.02+R()*.05),bh=h*(.04+R()*.17),bx=R()*w;x.fillStyle=`rgba(${10+R()*18},${14+R()*18},${30+R()*24},.95)`;x.fillRect(bx,hz-bh,bw,bh);x.fillStyle='rgba(255,214,140,.75)';for(let k=0;k<12;k++)x.fillRect(bx+R()*bw,hz-R()*bh,w*.004,h*.005)}
  if(d.pine)for(let i=0;i<46;i++){const px=R()*w,ph=h*(.07+R()*.13);x.fillStyle=`rgb(${16+R()*14},${48+R()*22},${34+R()*12})`;for(let k=0;k<4;k++){x.beginPath();x.moveTo(px,hz-ph+k*ph*.18);x.lineTo(px-ph*.09*(k+1.4),hz-ph+(k+1.7)*ph*.24);x.lineTo(px+ph*.09*(k+1.4),hz-ph+(k+1.7)*ph*.24);x.fill()}}
  g=x.createLinearGradient(0,hz,0,h);g.addColorStop(0,d.g);g.addColorStop(1,'#141518');x.fillStyle=g;x.fillRect(0,hz,w,h-hz);
  x.fillStyle='rgba(255,255,255,.6)';for(let i=0;i<5;i++){const t=i/5,y=hz+Math.pow(t,1.8)*(h-hz);const y2=y+(h-hz)*.05*(t+.15);const cx=v=>w*.62+(v-hz)*.9;x.beginPath();x.moveTo(cx(y),y);x.lineTo(cx(y)+6+t*10,y);x.lineTo(cx(y2)+8+t*14,y2);x.lineTo(cx(y2),y2);x.fill()}
  const cw=big?w*.62:w*.98,ch=cw*car.height/car.width,cx=(w-cw)/2+(big?w*.08:0),cy=hz-ch*(big?.42:.36);
  x.save();x.translate(w/2+(big?w*.08:0),cy+ch*.80);x.scale(1,.15);g=x.createRadialGradient(0,0,0,0,0,cw*.44);g.addColorStop(0,'rgba(0,0,0,.85)');g.addColorStop(.6,'rgba(0,0,0,.5)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(-cw,-cw,cw*2,cw*2);x.restore();
  x.drawImage(car,cx,cy,cw,ch);return c;
}
function drives(){DR.forEach((d,i)=>{const c=CARS[d.c];jobs.push(()=>{const night=d.city;const car=still_(900,560,{...orbit(c,d.az,.09,11,.36+c.L*.012,.46),env:night?3:1,wall:[-6,0,8,6],wallC:hex(d.sky[1]),exp:night?1.3:.86,paint(G){drawCar(G,c,{pos:[0,0,0],ry:0,lights:night?1:.25})}});
  d.el.style.backgroundImage=`url(${place(d,car,520,634).toDataURL('image/jpeg',.88)})`;d.big=()=>place(d,car,1600,900,true).toDataURL('image/jpeg',.88)})})}

// ================= drag road
let rx=0,rv=0,rdrag=null,CW=300;const N=DR.length;
$('cds').innerHTML=DR.map(d=>`<article class="cd"><div><h3>${d.n}</h3><p>${d.t}</p><button>Open</button></div></article>`).join('');
DR.forEach((d,i)=>{d.el=$('cds').children[i];q('button',d.el).onclick=()=>{if(!d.big)return;$('full').style.backgroundImage=`url(${d.big()})`;q('#full h2').textContent=d.n;q('#full p').textContent=d.t+' '+CARS[d.c].make+' '+CARS[d.c].name+'.';$('full').classList.add('on');$('fx').focus({preventScroll:true})}});
$('fx').onclick=()=>$('full').classList.remove('on');
$('road').onpointerdown=e=>{if(e.target.closest('button')||$('full').classList.contains('on'))return;rdrag={x:e.clientX,t:performance.now()};};
addEventListener('pointermove',e=>{mx=e.clientX/innerWidth*2-1;my=e.clientY/innerHeight*2-1;if(!rdrag)return;const d=e.clientX-rdrag.x;rx-=d;rv=-d*60*.35+rv*.65;rdrag.x=e.clientX},{passive:true});
for(const e of['pointerup','pointercancel'])addEventListener(e,()=>rdrag=null);
const step=()=>CW*1.12;let snapTo=null;const nudge=s=>{rv=0;snapTo=Math.round(rx/step()+s)*step()};$('rl').onclick=()=>nudge(-1);$('rr').onclick=()=>nudge(1);
$('road').onkeydown=e=>{if(e.key==='ArrowLeft')nudge(-1);if(e.key==='ArrowRight')nudge(1);if(e.key==='Escape')$('full').classList.remove('on')};
$('rd').innerHTML='<path id="r1" fill="none" stroke="#17191c"/><path id="r2" fill="none" stroke="#e8e9ea" stroke-width="13"/><path id="r3" fill="none" stroke="#c4161c" stroke-width="13" stroke-dasharray="34 34"/><path id="r4" fill="none"/><text fill="#fff" dy=".34em" font-weight="800" style="font-stretch:125%;font-family:Archivo,Archivo Black,Arial"><textPath href="#r4"></textPath></text>';
const TP=q('#rd textPath'),TT=q('#rd text');TP.textContent=('EASE OFF  ›››  TURN IN  ›››  FEED THE THROTTLE  ›››  MIND THE RICKSHAW  ›››  ').repeat(4);
function roadTick(){
  const E=$('road'),w=E.clientWidth,h=E.clientHeight;CW=Math.min(PO?w*.68:w*.215,h*(PO?.46:.44)/1.22,380);E.style.setProperty('--cw',CW+'px');
  if(!rdrag){if(snapTo!=null){rx=damp(rx,snapTo,7);if(Math.abs(rx-snapTo)<.5)snapTo=null}else{rx+=rv*dt;rv*=Math.exp(-1.7*dt);if(Math.abs(rv)<8)rv=0}}else snapTo=null;
  const yy=x=>h*(PO?.80:.86)+Math.sin(x/w*3.6+rx/w*.5+.6)*h*(PO?.018:.045),L=N*step(),lean=clamp(rv/90,-16,16);
  DR.forEach((d,i)=>{let x=((i*step()-rx+w*.12)%L+L)%L;if(x>L-step()*1.5)x-=L;const m=x+CW/2,sl=Math.atan2(yy(m+40)-yy(m-40),80)*57.3;d.el.style.visibility=x>w+60||x<-CW-60?'hidden':'visible';
    d.el.style.transformOrigin='50% 100%';d.el.style.transform=`translate(${x}px,${yy(m)-CW*1.22-(PO?20:34)-(i%2)*14}px) rotate(${sl*.8+(i%2?2.2:-2.6)-lean}deg)`});
  const mid=((Math.round((rx+w*.38-w*.12-CW/2)/step())%N)+N)%N;E.style.background=DR[mid].bg;
  let p='';for(let x=-60;x<=w+60;x+=30)p+=(p?'L':'M')+x+' '+(yy(x)+(PO?16:28)).toFixed(1);const rw=PO?52:84;for(const id of['r1','r4'])$(id).setAttribute('d',p);$('r1').setAttribute('stroke-width',rw);
  p='';for(let x=-60;x<=w+60;x+=30)p+=(p?'L':'M')+x+' '+(yy(x)+(PO?16:28)+rw/2+6).toFixed(1);$('r2').setAttribute('d',p);$('r3').setAttribute('d',p);$('r3').setAttribute('stroke-dashoffset',rx%68);
  TT.setAttribute('font-size',PO?24:42);TP.setAttribute('startOffset',-(((rx*1)%1200)+1200)%1200-40);$('spd').textContent=Math.abs(rv)>25?Math.round(Math.abs(rv)/22)+' km/h':'Drag to drive';
}

// ================= buying dial
const BUY=[['Idle to keys','Seven steps, start to finish. Scroll, and the needle climbs.'],['Choose','Compare the seven side by side. Bring the family, they will have opinions.'],['Sit inside','Seat, mirrors, boot, air con. Ten quiet minutes tell you a lot.'],['Drive it','Your own roads: a speed breaker, a U-turn and one steep ramp.'],['Check the papers','Invoice, chassis number and engine number, read out and matched.'],['Agree the price','One written figure with taxes and registration shown separately.'],['Register it','Excise file, number plate and token tax before the car leaves.'],['Take the keys','Full walk-round, first service date, and a photo for the group chat.']];
const shots=[];let needle=0;
function dialShots(){const V_=[[0,.5,.10,8.5,.62],[2,1.35,.16,3.6,.75],[3,.42,.05,5,.6],[1,-.45,.12,4.6,.62],[4,2.6,.12,6,.62],[5,.12,.06,5.4,.62],[6,.75,.10,7.4,.62]];
  V_.forEach((v,i)=>jobs.push(()=>{const c=CARS[v[0]];shots[i]=still_(760,560,{...orbit(c,v[1],v[2],v[3],v[4],.5),env:3,fog:[.01,.011,.014,.02],bg:[.012,.013,.017],wall:[-5,0,7,5],wallC:hex(PAINTS[c.p][2]),bloom:.4,floor:{c:[.02,.02,.022],refl:.55,blur:1.8,tile:3,shadows:[shadow(c,0,0,0)]},paint(G){flat(G,1,M4.trs([0,2.5,-5],0,[14,5,1]),[...hex(PAINTS[c.p][2]),.5],[14,5,0,0]);drawCar(G,c,{pos:[0,0,0],ry:0})}})}))}
let buyI=-1;
function dialTick(){
  const cv2=$('dial'),r=Math.min(devicePixelRatio||1,2),w=cv2.clientWidth,h=cv2.clientHeight;if(cv2.width!==Math.round(w*r)){cv2.width=Math.round(w*r);cv2.height=Math.round(h*r)}else if(cv2.height!==Math.round(h*r))cv2.height=Math.round(h*r);
  const x=cv2.getContext('2d');x.setTransform(r,0,0,r,0,0);x.clearRect(0,0,w,h);
  const p=prog01($('buying'))*7.6,b=Math.floor(p),t=Math.min(7,b+smooth(.35,.8,p-b));needle=still?t:damp(needle,t,9);const i=Math.round(needle);
  if(i!==buyI){buyI=i;q('#bt h2').textContent=BUY[i][0];q('#bt p').textContent=BUY[i][1]}
  q('#rpm .big').textContent=fmt(900+needle/7*6300+(still?0:Math.sin(now*9)*14));
  const cx=w/2,cy=PO?h*.70:h*1.0,Ro=PO?Math.min(h*.36,w*.86):Math.min(h*.86,w*.47),Ri=Ro*.36,A0=Math.PI*1.03,A1=Math.PI*1.97;
  // wedge widths swell near the needle
  const wt=[...Array(7)].map((_,j)=>1+2.1*Math.exp(-Math.pow((needle-1-j)/.55,2))*smooth(.3,.9,needle)),sum=wt.reduce((a,b)=>a+b);let a=A0;const ed=wt.map(v=>{const s=a;a+=(A1-A0)*v/sum;return[s,a]});
  const na=(()=>{const n=needle-1;if(n<0)return mix(A0,(ed[0][0]+ed[0][1])/2,clamp(needle));const k=Math.floor(n),m=j=>(ed[j][0]+ed[j][1])/2;return k>=6?m(6):mix(m(k),m(k+1),n-k)})();
  const rot=PO?-Math.PI/2-mix(Math.PI*1.5,na,smooth(0,1,needle))+Math.PI*2:0;x.save();x.translate(cx,cy);x.rotate(rot);
  ed.forEach((e,j)=>{const on=Math.exp(-Math.pow((needle-1-j)/.45,2)),m=(e[0]+e[1])/2;x.save();x.beginPath();x.arc(0,0,Ro*(1+.03*on),e[0]+.006,e[1]-.006);x.arc(0,0,Ri,e[1]-.012,e[0]+.012,true);x.closePath();x.clip();x.fillStyle='#0d0f13';x.fill();
    const s=shots[j];if(s){x.translate(Math.cos(m)*Ro*.70,Math.sin(m)*Ro*.70);x.rotate(PO?m+Math.PI/2:0);const sw=Ro*mix(.92,1.22,on),sh=sw*s.height/s.width;x.globalAlpha=mix(.38,1,on);x.drawImage(s,-sw/2,-sh/2,sw,sh)}x.restore();
    x.save();x.translate(Math.cos(m)*Ro*1.055,Math.sin(m)*Ro*1.055);x.rotate(-rot);x.fillStyle=j===6?'#ff4a3a':on>.5?'#fff':'#8d949c';x.font=`800 ${mix(15,24,on)}px Archivo,"Archivo Black",Arial`;x.textAlign='center';x.textBaseline='middle';x.fillText(j+1,0,0);x.restore()});
  for(let k=0;k<=70;k++){const g=mix(A0,A1,k/70),R=Ro*1.10,l=k%10?6:14;x.strokeStyle=k>60?'#ff4a3a':'#7c838b';x.lineWidth=k%10?1:2;x.beginPath();x.moveTo(Math.cos(g)*R,Math.sin(g)*R);x.lineTo(Math.cos(g)*(R+l),Math.sin(g)*(R+l));x.stroke()}
  x.shadowColor='#ff3a1c';x.shadowBlur=18;x.strokeStyle='#ff4a2c';x.lineWidth=3;x.beginPath();x.moveTo(Math.cos(na)*Ri*.86,Math.sin(na)*Ri*.86);x.lineTo(Math.cos(na)*Ro*1.09,Math.sin(na)*Ro*1.09);x.globalAlpha=1-.72*Math.max(0,1-Math.abs(needle-Math.round(needle))*5)*(needle>.6?1:0);x.stroke();x.restore();
}

// ================= all seven from above
let hov=-1,hk=CARS.map(()=>1);$('sl').innerHTML=CARS.map(c=>`<button>${c.name}<small>${c.make}, ${fmt(c.units)} sold</small></button>`).join('');const sb=[...$('sl').children];
const openFromTop=i=>{toCar(i,'auto');requestAnimationFrame(()=>requestAnimationFrame(()=>enter(i)))};
sb.forEach((b,i)=>{b.onmouseenter=b.onfocus=()=>hov=i;b.onmouseleave=b.onblur=()=>hov=-1;b.onclick=()=>openFromTop(i)});
let lines;function buildLines(){const L=[];for(let i=0;i<8;i++)L.push({p:[(i-3.5)*2.75,.01,.2],s:[.07,.02,6],c:[1,1,1],e:.75});lines=boxes(L)}
let topS;$('s5').onpointermove=e=>{if(!topS||PO||e.target.closest('button'))return;const r=$('s5').getBoundingClientRect(),p=floorHit(topS,(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height);hov=p&&Math.abs(p[2])<3.4?clamp(Math.round(p[0]/2.75+3),0,6):-1;if(p&&Math.abs(p[0])>10)hov=-1;$('s5').style.cursor=hov>=0?'pointer':''};$('s5').onpointerleave=()=>hov=-1;$('s5').onclick=e=>{if(!e.target.closest('button')&&hov>=0)openFromTop(hov)};
let big='';
function sevenScene(){
  const p=prog01($('seven')),n=smooth(.36,.62,p),night=n>.5,arrive=i=>still?1:smooth(0,1,clamp(p*9-i*.35+.9));
  let sweep=-1;if(night&&hov<0&&p<.86){const s=(p-.60)/.24*7;if(s>=0&&s<7)sweep=Math.floor(s)}const act=hov>=0?hov:sweep;
  CARS.forEach((_,i)=>hk[i]=damp(hk[i],act<0||act===i?1:0,8));
  const lab=act>=0?CARS[act].name:'All seven';if(lab!==big){big=lab;q('#sb .big').textContent=lab;$('s1l').textContent=act>=0?CARS[act].line:'Pick a car to walk around it.';$('s1r').textContent=act>=0?fmt(CARS[act].units)+' sold':''}
  $('s5').classList.toggle('n',n>.45);
  const pos=i=>PO?[-1.35,0,(i-3)*2.45]:[(i-3)*2.75,0,mix(9,0,arrive(i))],ry=PO?0:Math.PI/2;
  const fl=V.mix([1.05,.74,.48],[.018,.022,.032],n),dim=night?smooth(.5,1,n):mix(1,.35,n*2);
  const S=topS={eye:[0,46,.01],at:[0,0,0],up:[0,0,-1],fov:PO?2*Math.atan(Math.max(11.4,3.6*H/W)/46*1.08):2*Math.atan(Math.max(5.9,10.6*H/W)/46),sy:PO?.19:-.32,near:20,far:80,env:night?3:1,t:now,fog:[0,0,0,0],bg:fl,bloom:night?.3:.03,exp:night?1.25:.72,thr:night?1.1:3,vig:night?.5:.1,wall:[-99,0,1,1],
    floor:{c:fl,a:1,refl:0,blur:1,tile:0,shadows:CARS.map((c,i)=>shadow(c,pos(i)[0]+(night?0:.28),pos(i)[2]+(night?0:.22),ry)),spots:night?CARS.map((c,i)=>{const P=pos(i);return PO?[P[0]+4.2,P[2],2.4,0]:[P[0],P[2]+3.9,1.5,.22*hk[i]*n]}):[]},
    paint(G,r){if(r)return;use(P.stat,{...G,uM:PO?M4.trs([-1.4,0,0],Math.PI/2,[.89,1,.8]):M4.id(),uEm:night?.35:1,uDim:1});draw(lines);CARS.forEach((c,i)=>drawCar({...G,uDim:dim},c,{pos:pos(i),ry,paint:paint[c.id],fade:night?.22+.78*hk[i]:1,lights:night?hk[i]:0}))}};
  return S;
}
function sevenLabels(){if(!topS||!topS.VP)return;CARS.forEach((c,i)=>{const s=project(topS,PO?[1.25,0,(i-3)*2.45]:[(i-3)*2.75,0,3.3]);sb[i].style.left=s[0]*100+'%';sb[i].style.top=s[1]*100+'%';sb[i].style.opacity=.35+.65*hk[i]})}

// ================= booking
let bk=0,bx=0,bprev=0,bgo=0,made='',cut=false;const days=[];{const d=new Date();for(let i=1;i<=7;i++){const e=new Date(d.getFullYear(),d.getMonth(),d.getDate()+i);days.push(e)}}let day=0;
const long=d=>d.toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'long'});
$('days').innerHTML=days.map(d=>`<button>${d.toLocaleDateString('en-GB',{weekday:'short'})}<b>${d.getDate()}</b></button>`).join('');
const tb=()=>$('thumbs').children;
function tick(){const c=CARS[bk];$('tn').textContent=c.name;$('tm').textContent=c.make;$('tpn').textContent=PAINTS[paint[c.id]][0];$('ti').style.setProperty('--c',PAINTS[paint[c.id]][2]);swatches($('tps'),c,()=>{tick()});$('dl').textContent=long(days[day]);
  [...$('days').children].forEach((b,i)=>{b.setAttribute('aria-pressed',i===day);b.onclick=()=>{day=i;tick()}});[...tb()].forEach((b,i)=>b.setAttribute('aria-pressed',i===bk));
  if(ready)jobs.unshift(()=>{const u=side(c).toDataURL();$('tim').src=u;q('img',tb()[bk]).src=u})}
$('thumbs').innerHTML=CARS.map(c=>`<button aria-pressed="false"><img alt="" src="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==">${c.name}</button>`).join('');
[...tb()].forEach((b,i)=>b.onclick=()=>{if(i===bk)return;bprev=bk;bk=i;bx=1;uncut();tick()});
const uncut=()=>{cut=false;$('tk').classList.remove('cut')};
$('mk').onclick=()=>{const n=$('who').value.trim();if(!n){$('who').focus();$('nt').textContent='Add your name first.';return}made=n;TX.who=textTex(n,TX.who);cut=true;$('dn').textContent=n;$('dd').textContent=CARS[bk].make+' '+CARS[bk].name+', '+long(days[day]);$('tk').classList.add('cut');$('nt').textContent='Preview only. No booking is sent yet.'};
$('bb').onclick=uncut;const pass=()=>`Test drive pass, Jimmy Auto Car\nDriver: ${made}\nCar: ${CARS[bk].make} ${CARS[bk].name}, ${PAINTS[paint[CARS[bk].id]][0]}\nDay: ${long(days[day])}`;
$('cp').onclick=async()=>{try{await navigator.clipboard.writeText(pass());$('cp').textContent='Copied'}catch{$('cp').textContent='Copy is blocked here'}setTimeout(()=>$('cp').textContent='Copy pass details',1800)};
if(SHOP.whatsapp){const a=document.createElement('a');a.className='btn';a.textContent='Send on WhatsApp';a.onclick=()=>a.href='https://wa.me/'+SHOP.whatsapp+'?text='+encodeURIComponent(pass());a.href='#';a.target='_blank';$('cp').before(a);$('nt').textContent='We confirm every drive on WhatsApp.'}
let wcol=null;
function bookScene(){
  const c=CARS[bk];bx=damp(bx,0,still?99:3.4);bgo=damp(bgo,cut?1:0,still?99:cut?1.9:3.2);const wc=wallOf(c);wcol=wcol?V.mix(wcol,wc,1-Math.exp(-5*dt)):wc;
  const X=PO?0:-1.9,ry=PO?-2.55:-2.62+.02*mx;const list=[[c,X+bx*13+(bgo*bgo)*-16,1]];if(bx>.02)list.push([CARS[bprev],X-(1-bx)*15,1]);
  const S={eye:[PO?0:mx*.25,1.5,PO?12.5:10.4],at:[0,PO?1.6:1.72,0],fov:PO?.66:.56,sy:PO?-.05:0,env:3,t:now,fog:[.004,.005,.008,.008],bg:[.004,.005,.008],bloom:.32,exp:1.1,wall:[-4.2,0,9,6],wallC:wcol.map(v=>v*.9),
    floor:{c:[.014,.015,.018],refl:.75,blur:1.9,tile:0,shadows:list.map(l=>shadow(l[0],l[1],0,ry))},
    paint(G){flat(G,2,M4.trs([0,3.6,-4.2],0,[26,7.2,1]),[...wcol,1],[26,7.2,PO?.5:.42,0]);
      const nm=(t,a)=>{if(a<.01)return;const mw=PO?3.7:4.9;let h=PO?1.2:1.75,w=h*t.a;if(w>mw){h*=mw/w;w=mw}flat(G,0,M4.trs([PO?.5:-1.5,PO?3.0:3.05,-4.1],0,[w,h,1]),[1.05,1.05,1.05,a],null,t.t)};
      nm(txt(c.name),(1-bx)*(1-smooth(.2,.6,bgo)));if(TX.who)nm(TX.who,smooth(.4,.9,bgo));
      if(bgo>.05&&bgo<.97){flat(G,5,M4.trs([X-bgo*bgo*16+5.5,.86,.6],Math.PI,[11,.07,1]),[1.6,.05,.03,(1-bgo)*1.6],[0,0,0,0],null,true)}
      list.forEach(([k,x])=>{if(Math.abs(x)<13)drawCar(G,k,{pos:[x,0,0],ry,paint:paint[k.id],spin:-x/k.R*(ry<-1.6?-1:1),lights:1})})}};
  return S;
}

// ================= letters you can knock over
const LT=(()=>{const R=(a,b,c,d)=>[[a,b],[c,b],[c,d],[a,d]];return{
 J:[.9,[R(.55,0,.9,1),R(0,0,.6,.3),R(0,.25,.3,.48)]],I:[.34,[R(0,0,.34,1)]],
 M:[1.22,[R(0,0,.3,1),R(.92,0,1.22,1),[[.05,1],[.34,1],[.74,.28],[.48,.28]],[[1.17,1],[.88,1],[.48,.28],[.74,.28]]]],
 Y:[1.06,[R(.36,0,.70,.52),[[0,1],[.36,1],[.70,.42],[.36,.42]],[[1.06,1],[.70,1],[.36,.42],[.70,.42]]]],
 A:[1.1,[[[0,0],[.32,0],[.70,1],[.40,1]],[[1.1,0],[.78,0],[.40,1],[.70,1]],R(.26,.2,.84,.43)]],
 U:[.98,[R(0,0,.32,1),R(.66,0,.98,1),R(0,0,.98,.3)]],T:[.96,[R(0,.71,.96,1),R(.31,0,.65,1)]],O:[1.04,[R(0,0,.32,1),R(.72,0,1.04,1),R(0,0,1.04,.29),R(0,.71,1.04,1)]]}})();
const let_=[];function buildLetters(){const m={};for(const k in LT){const[w,ps]=LT[k],d=[],ix=[];ps.forEach(p0=>{let ar=0;p0.forEach((a,i)=>{const b=p0[(i+1)%p0.length];ar+=a[0]*b[1]-b[0]*a[1]});const p=(ar<0?p0.slice().reverse():p0).map(v=>[v[0]-w/2,v[1]]);
    const face=(z,n)=>{const o=d.length/10;p.forEach(v=>d.push(v[0],v[1],z,0,0,n,.80,.82,.85,.03));for(let i=1;i<p.length-1;i++)ix.push(o,o+i,o+i+1)};face(.17,1);face(-.17,-1);
    p.forEach((a,i)=>{const b=p[(i+1)%p.length],n=V.norm([b[1]-a[1],a[0]-b[0],0]);[[.17,.06,[.75,.77,.8]],[.06,-.05,[.0,.30,.13]],[-.05,-.17,[.75,.77,.8]]].forEach(([z0,z1,c])=>{const o=d.length/10;[[a,z0],[b,z0],[b,z1],[a,z1]].forEach(([v,z])=>d.push(v[0],v[1],z,...n,...c,c[0]?.02:.12));ix.push(o,o+1,o+2,o,o+2,o+3)})})});m[k]={w,m:mesh(d,[3,3,4],ix)}}
  LT.m=m;stand()}
function stand(){let_.length=0;const K=PO?1.15:1.36;const row=(s,z,x0)=>{let w=0;for(const c of s)w+=(c===' '?.42:LT.m[c].w)+.13;let x=-w*K/2;for(const c of s){const lw=(c===' '?.42:LT.m[c].w);if(c!==' ')let_.push({m:LT.m[c].m,w:lw*K,K,x:x+lw*K/2,z,vx:0,vz:0,ry:0,vr:0,tip:0,vt:0,dx:0,dz:1});x+=(lw+.13)*K}};
  if(PO){row('JIMMY',-3);row('AUTO',1)}else row('JIMMY AUTO',-1);downN=-1}
let downN=-1,dcar=0;const drv={x:-13,z:4,h:0,v:0,tx:-5.5,tz:3.6,tr:[],spin:0,st:0};let endS;
$('pk').innerHTML=CARS.map(c=>`<button aria-pressed="false">${c.name}</button>`).join('');[...$('pk').children].forEach((b,i,a)=>{const f=()=>{dcar=i;a.forEach((x,j)=>x.setAttribute('aria-pressed',j===i))};b.onclick=f;if(!i)f()});
$('up').onclick=stand;$('s7').onpointerdown=e=>{if(e.target.closest('button,a')||!endS)return;const r=$('s7').getBoundingClientRect(),p=floorHit(endS,(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height);if(p){drv.tx=clamp(p[0],-13,13);drv.tz=clamp(p[2],-9,PO?9:7)}};
function endScene(){
  const c=CARS[dcar],D2=Math.hypot(drv.tx-drv.x,drv.tz-drv.z),h=Math.min(dt,.04);let want=Math.atan2(-(drv.tz-drv.z),drv.tx-drv.x),dh=((want-drv.h+Math.PI*3)%(Math.PI*2))-Math.PI;
  const go=D2>1.3?clamp(D2*2.4,2.5,11):0;drv.v=damp(drv.v,go*(Math.abs(dh)>1.6?.55:1),go?2.6:5);drv.st=damp(drv.st,clamp(dh,-.6,.6),8);drv.h+=clamp(dh,-1,1)*Math.min(1,drv.v/3)*3.0*h;
  drv.x+=Math.cos(drv.h)*drv.v*h;drv.z-=Math.sin(drv.h)*drv.v*h;drv.spin-=drv.v*h/c.R;
  const L=drv.tr[drv.tr.length-1];if(!L||Math.hypot(L[0]-drv.x,L[1]-drv.z)>.32){drv.tr.push([drv.x-Math.cos(drv.h)*c.L*.42,drv.z+Math.sin(drv.h)*c.L*.42,drv.h]);if(drv.tr.length>64)drv.tr.shift()}
  const fx=Math.cos(drv.h),fz=-Math.sin(drv.h);let n=0;
  for(const l of let_){const dx=l.x-drv.x,dz=l.z-drv.z,a=dx*fx+dz*fz,b=-dx*fz+dz*fx,rad=l.w*.42+(l.tip>.6?.35:0);
    if(Math.abs(a)<c.L/2+rad&&Math.abs(b)<c.W/2+rad&&drv.v>.6){const s=Math.sign(b)||1;l.vx+=(fx*drv.v*1.05-fz*s*1.8-l.vx)*.5;l.vz+=(fz*drv.v*1.05+fx*s*1.8-l.vz)*.5;l.vr+=s*(1+drv.v*.18)*.3;if(l.tip<.02){const m=Math.hypot(l.vx,l.vz)||1;l.dx=l.vx/m;l.dz=l.vz/m;l.vt=1.4+drv.v*.12}drv.v*=.988}
    for(const o of let_){if(o===l)continue;const x=o.x-l.x,z=o.z-l.z,d=Math.hypot(x,z)||1,r=(o.w+l.w)*.36;if(d<r&&Math.hypot(l.vx,l.vz)>.7){o.vx+=x/d*1.1+l.vx*.18;o.vz+=z/d*1.1+l.vz*.18;l.vx*=.94;l.vz*=.94;if(o.tip<.02){const m=Math.hypot(o.vx,o.vz)||1;o.dx=o.vx/m;o.dz=o.vz/m;o.vt=1.1}}}
    l.x+=l.vx*h;l.z+=l.vz*h;const f=Math.exp(-2.3*h);l.vx*=f;l.vz*=f;l.ry+=l.vr*h;l.vr*=f;if(l.vt){l.vt+=5.5*h*(.3+l.tip);l.tip+=l.vt*h;if(l.tip>=1){l.tip=1;l.vt=l.vt>1.6?-l.vt*.22:0}}if(l.tip>.5)n++}
  if(n!==downN){downN=n;$('dc').textContent=n?`${n} of ${let_.length} down`:'Press anywhere. The car drives there, letters or not.'}
  return endS={eye:PO?[0,8.6,17]:[mx*.4,5,16.5],at:[0,PO?.4:.7,PO?-1:0],fov:PO?.78:.52,sy:PO?-.46:-.30,env:3,t:now,fog:[.007,.008,.011,.016],bg:[.007,.008,.011],bloom:.34,exp:1.15,wall:[-14,0,16,8],wallC:[.12,.13,.15],
    floor:{c:[.02,.022,.026],refl:.7,blur:2.1,tile:0,shadows:[shadow(c,drv.x,drv.z,drv.h),...let_.map(l=>[l.x+l.dx*l.tip*l.K*.5,l.z+l.dz*l.tip*l.K*.5,l.ry,l.w/2,mix(.3,.75,l.tip)])],spots:[[drv.x+fx*4.4,drv.z+fz*4.4,2.3,.35]]},
    paint(G,r){if(!r){for(let i=0;i<9;i++)flat(G,4,floorQ((i-4)*(PO?1.6:2.5),.01,PO?4.4:2.6,.07,2.2),[.35,.37,.4,1]);const s=PO?.75:1.1;for(const[a,b]of[[-1,-1],[1,-1],[1,1],[-1,1]]){flat(G,4,floorQ(drv.tx+a*s,.02,drv.tz+b*s*.7-b*.14,.07,.36),[.9,.92,.95,1]);flat(G,4,floorQ(drv.tx+a*s-a*.16,.02,drv.tz+b*s*.7,.36,.07),[.9,.92,.95,1])}
        for(let i=1;i<drv.tr.length;i++){const a=drv.tr[i-1],b=drv.tr[i],l=Math.hypot(b[0]-a[0],b[1]-a[1]),g=Math.atan2(-(b[1]-a[1]),b[0]-a[0]),k=i/drv.tr.length;for(const[o,col]of[[-.24,[.75,.78,.8]],[.24,[.0,.42,.18]]]){const m=M4.mul(M4.mul(M4.trs([(a[0]+b[0])/2+Math.sin(g)*o,.016,(a[1]+b[1])/2+Math.cos(g)*o],g),M4.rot([1,0,0],-Math.PI/2)),M4.trs([0,0,0],0,[l+.04,.42,1]));flat(G,4,m,[...col,k*.9])}}}
      for(const l of let_){const an=l.tip*Math.PI/2,ax=V.norm([l.dz,0,-l.dx]);let M=M4.trs([l.x,.17*l.K*Math.sin(an),l.z]);M=M4.mul(M,M4.rot(ax,an));M=M4.mul(M,M4.trs([0,0,0],l.ry,[l.K,l.K*1.12,l.K]));use(P.stat,{...G,uM:M,uEm:1});draw(l.m)}
      drawCar(G,c,{pos:[drv.x,0,drv.z],ry:drv.h,paint:paint[c.id],spin:drv.spin,steer:drv.st,lights:1})}};
}

// ================= loop
const jobs=[],SEC=[[$('s0'),hallScene],[$('s1'),raceScene],[$('s2'),airScene],[$('s5'),sevenScene,sevenLabels],[$('s6'),bookScene],[$('s7'),endScene]];
const navA=[...document.querySelectorAll('#nv a')];let ly=0,slow=0,frames=0;
function vis(el){const r=el.getBoundingClientRect();return Math.max(0,Math.min(r.bottom,innerHeight)-Math.max(r.top,0))/innerHeight}
function loop(t){
  requestAnimationFrame(loop);if(document.hidden)return;const s=t/1000;dt=clamp(s-now,.001,.08);now=s;
  if(cv.width!==Math.round(document.documentElement.clientWidth*D)||Math.abs(cv.clientHeight-H)>1){const o=PO;size();if(o!==PO&&LT.m)stand()}
  if(!ready){boot();return}
  if(intro<1){intro=Math.min(1,intro+dt/(still?.1:2.1));const c=CARS[1],a=now*2.1,K=smooth(0,.25,intro)*(1-smooth(.86,1,intro));render({eye:[Math.cos(a)*13,2.2,Math.sin(a)*13],at:[0,.8,0],fov:PO?.8:.42,env:3,t:now,fog:[0,0,0,0],bg:[.002,.004,.010],bloom:.7,paint(G){drawCar(G,c,{pos:[0,0,0],ry:0,mode:2,fade:K,spin:now*5})}},T,{x:0,y:0,w:cv.width,h:cv.height});
    if(intro>=1){document.body.classList.remove('wait');$('load').classList.add('x');if(location.hash.length>1){const e=document.getElementById(location.hash.slice(1));e&&e.scrollIntoView()}}return}
  if(jobs.length&&frames%2)jobs.shift()();
  let any=false;gl.bindFramebuffer(gl.FRAMEBUFFER,null);
  for(const[el,f,after]of SEC){const v=vis(el);if(v<=.002){if(f===raceScene&&race>6)race=-1;continue}const r=el.getBoundingClientRect(),h=cv.height;
    const S=f(v);S.t=now%900;if(!T2(r.height)){}render(S,Tn,{x:0,y:Math.round(h-(r.top+r.height)*D),w:Tn.w,h:Tn.h});after&&after();any=true}
  if(vis($('road')))roadTick();if(vis($('buying')))dialTick();
  frames++;if(any&&dt<.079){slow=slow*.95+dt*.05;if(frames>90&&slow>.030&&q0>.55&&!jobs.length){q0*=.85;slow=.016;frames=0;size()}}
  // header
  const y=scrollY;if(Math.abs(y-ly)>6){$('hd').classList.toggle('off',y>ly&&y>innerHeight*.5&&hallT>8.9&&!$('nv').classList.contains('open'));ly=y}
  let on='';for(const a of navA){const e=document.getElementById(a.hash.slice(1));if(e.getBoundingClientRect().top<innerHeight*.5)on=a.hash}if($('book').getBoundingClientRect().top<innerHeight*.5)on='';navA.forEach(a=>a.classList.toggle('on',a.hash===on));
}
// stages are 100svh while the canvas is 100lvh, so keep one target per stage height
let Tn=null,cache={};function T2(hh){const h=Math.round(hh*D),w=cv.width,k=w+'x'+h;if(h===T.h){Tn=T;return true}if(!cache[k]){for(const j in cache){if(!j.startsWith(w+'x')||Object.keys(cache).length>1){cache[j].free();delete cache[j]}}cache[k]=targets(w,h)}Tn=cache[k];return true}
let bi=0;
function boot(){ // one piece per frame so the page stays responsive
  if(bi===0){initGL();buildHall();buildFan();buildLetters();buildLines()}
  else if(bi<=7){buildCar(CARS[bi-1]);$('loadt').textContent=`Rolling in the cars, ${bi} of 7`}
  else{CARS.forEach(c=>jobs.push(()=>{q('img',tb()[CARS.indexOf(c)]).src=side(c).toDataURL()}));drives();dialShots();ready=true;tick();}
  bi++;
}
$('mb').onclick=()=>{const o=$('nv').classList.toggle('open');$('mb').setAttribute('aria-expanded',o)};
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a||a.getAttribute('href')==='#')return;e.preventDefault();$('nv').classList.remove('open');$('mb').setAttribute('aria-expanded',false);if(walk.on>=0)leave();
  const id=a.hash.slice(1);if(id==='top'){scrollTo({top:0});return}if(id==='showroom'){toCar(0,'auto');return}document.getElementById(id).scrollIntoView();});
// keep the name through a page update
const hot=window.claude&&window.claude.hot;hot&&hot.snapshot&&hot.snapshot(()=>({n:$('who').value,bk,day,paint}));
const back=d=>{if(!d)return;if(d.n)$('who').value=d.n;if(d.paint)Object.assign(paint,d.paint);if(d.bk>=0)bk=d.bk;if(d.day>=0)day=d.day;tick()};hot&&(hot.ready?hot.ready(back):back(hot.data));

if(!gl){$('nogl').style.display='grid';$('load').remove()}
else{document.body.classList.add('wait');history.scrollRestoration='manual';
  const start=()=>{size();requestAnimationFrame(loop)};
  Promise.race([document.fonts?Promise.all([document.fonts.load('expanded 800 40px Archivo','JIMMY'),document.fonts.load('600 16px Archivo','a')]).catch(()=>0):0,new Promise(r=>setTimeout(r,2500))]).then(start)}
window.__j={enter,leave,toCar,view,$,jobs,get race(){return race},set q0(v){q0=v}};
}
