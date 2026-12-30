// The seven best-selling badges of 2026 (Jan-Nov, PAMA via PakWheels) and the generic bodies built for them.
'use strict';
const PAINTS={
  white:['Solid white','#e9eaea','#e0a30a',0,.35],silver:['Silver','#aeb4ba','#1f6fd0',.85,.32],blue:['Deep blue','#0b4db8','#0f62e6',.45,.3],
  red:['Bright red','#b80d16','#c40a18',.35,.3],orange:['Flame orange','#e2560a','#ee6a08',.45,.3],green:['Forest green','#0c5a34','#0d8a4c',.5,.3],
  black:['Super black','#07080a','#b3101c',.3,.25],grey:['Graphite grey','#3f454c','#e4571b',.8,.32]
};
const CARS=[
 {id:'alto',name:'Alto',make:'Suzuki',trim:'660 cc',units:70577,grp:'Alto alone',cc:658,hp:39,nm:56,body:'Hatchback',fuel:'Petrol',size:'3,395 × 1,475 × 1,490 mm',line:'Four in every ten cars sold. Small outside, easy on fuel, at home in any gali.',
  air:'Upright nose, short tail. It parts the air early and lets it go early.',paints:['white','silver','blue','red','black'],p:'red',
  L:3.395,W:1.475,H:1.49,wb:2.46,fo:.50,R:.275,gc:.17,wr:.80,kind:'hatch',
  top:[[0,.70],[.03,.80],[.09,.88],[.19,.97],[.225,1.0],[.37,1.38],[.46,1.46],[.60,1.49],[.82,1.45],[.92,1.36],[.965,1.12],[1,.92]],belt:[[0,.62],[.2,.88],[.5,.92],[.95,.97],[1,.90]],
  win:[.255,.915],bp:[.52],cp:.77,doors:[.27,.52,.745],ws:[.225,.40],rw:[.90,.965],lamp:{y:.73,h:.17,w:.27,s:'round'},grille:{y:.70,h:.05,w:.36},low:{y:.36,h:.17,w:.50},tail:{y:.80,h:.32,w:.13},spokes:7},
 {id:'corolla',name:'Corolla',make:'Toyota',trim:'Altis Grande 1.8',units:36129,grp:'Corolla, Yaris and Corolla Cross together',cc:1798,hp:138,nm:173,body:'Sedan',fuel:'Petrol',size:'4,620 × 1,775 × 1,460 mm',line:'The family sedan every mechanic knows by heart, from Karachi to Gilgit.',
  air:'A long roof and a real boot. The air stays attached almost to the tail lamps.',paints:['white','silver','grey','red','black'],p:'white',
  L:4.62,W:1.775,H:1.46,wb:2.70,fo:.93,R:.32,gc:.16,wr:.70,kind:'sedan',
  top:[[0,.66],[.025,.74],[.08,.83],[.20,.93],[.275,.99],[.42,1.36],[.50,1.45],[.58,1.46],[.68,1.41],[.80,1.17],[.855,1.07],[.95,1.05],[.985,1.0],[1,.88]],belt:[[0,.6],[.25,.90],[.5,.93],[.8,.99],[1,.90]],
  win:[.315,.80],bp:[.545],cp:.70,doors:[.335,.545,.725],ws:[.28,.455],rw:[.655,.82],lamp:{y:.71,h:.115,w:.42,s:'sweep'},grille:{y:.67,h:.045,w:.95},low:{y:.38,h:.27,w:.78},tail:{y:.86,h:.15,w:.42},spokes:10},
 {id:'city',name:'City',make:'Honda',trim:'Aspire 1.5',units:24574,grp:'City and Civic together',cc:1497,hp:118,nm:145,body:'Sedan',fuel:'Petrol',size:'4,451 × 1,694 × 1,498 mm',line:'Rev-happy, roomy at the back, and still the campus favourite.',
  air:'A cab pushed forward, a steep screen and a high boot that cuts the wake.',paints:['white','red','blue','grey','black'],p:'blue',
  L:4.451,W:1.694,H:1.49,wb:2.60,fo:.87,R:.305,gc:.16,wr:.69,kind:'sedan',
  top:[[0,.68],[.025,.77],[.08,.86],[.18,.96],[.235,1.02],[.39,1.39],[.48,1.48],[.57,1.49],[.68,1.43],[.80,1.20],[.86,1.12],[.96,1.10],[.99,1.03],[1,.90]],belt:[[0,.62],[.22,.90],[.5,.95],[.8,1.03],[1,.94]],
  win:[.275,.80],bp:[.525],cp:.70,doors:[.30,.525,.715],ws:[.24,.43],rw:[.66,.82],lamp:{y:.74,h:.12,w:.40,s:'edge'},grille:{y:.70,h:.10,w:.80,chrome:1},low:{y:.38,h:.18,w:.62},tail:{y:.90,h:.18,w:.34},spokes:5},
 {id:'swift',name:'Swift',make:'Suzuki',trim:'GLX CVT',units:19099,grp:'Swift alone',cc:1197,hp:82,nm:113,body:'Hatchback',fuel:'Petrol',size:'3,845 × 1,735 × 1,520 mm',line:'The hatchback that never quite grew up. Wide stance, short tail, quick feet.',
  air:'A floating roof over a round body. The spoiler lip decides where the air lets go.',paints:['white','red','blue','orange','grey'],p:'orange',
  L:3.845,W:1.735,H:1.51,wb:2.45,fo:.80,R:.315,gc:.16,wr:.74,kind:'hatch',
  top:[[0,.70],[.03,.80],[.09,.90],[.22,.99],[.29,1.03],[.42,1.38],[.51,1.48],[.62,1.51],[.80,1.46],[.905,1.38],[.955,1.16],[1,.94]],belt:[[0,.62],[.25,.92],[.5,.96],[.9,1.06],[1,.94]],
  win:[.33,.87],bp:[.565],cp:.76,doors:[.345,.565,.755],ws:[.295,.46],rw:[.885,.955],lamp:{y:.75,h:.17,w:.33,s:'round'},grille:{y:.55,h:.24,w:.72},low:{y:.33,h:.08,w:.80},tail:{y:.88,h:.24,w:.22},spokes:5,black:1},
 {id:'h6',name:'H6',make:'Haval',trim:'1.5 HEV',units:15047,grp:'all Haval and Tank, Oct and Nov not reported',cc:1499,hp:240,nm:530,body:'SUV',fuel:'Petrol hybrid',size:'',line:'A hybrid SUV that moves off in silence, then remembers it has 530 Nm.',
  air:'Tall and blunt, so the roof spoiler works hardest of the seven.',paints:['white','grey','green','red','black'],p:'green',
  L:4.65,W:1.886,H:1.72,wb:2.738,fo:.93,R:.365,gc:.20,wr:.77,kind:'suv',
  top:[[0,.86],[.02,.95],[.07,1.02],[.20,1.09],[.265,1.13],[.39,1.55],[.47,1.67],[.60,1.72],[.82,1.67],[.915,1.58],[.965,1.32],[1,1.08]],belt:[[0,.76],[.25,1.02],[.5,1.06],[.9,1.14],[1,1.06]],
  win:[.30,.90],bp:[.535],cp:.745,doors:[.315,.535,.745],ws:[.27,.425],rw:[.895,.965],lamp:{y:.88,h:.09,w:.36,s:'slim'},grille:{y:.66,h:.34,w:.98},low:{y:.34,h:.09,w:.86},tail:{y:1.0,h:.08,w:1.60,bar:1},spokes:5,clad:1,rails:1},
 {id:'fortuner',name:'Fortuner',make:'Toyota',trim:'2.8 Sigma 4',units:8387,grp:'Fortuner and Hilux-based pickups together',cc:2755,hp:201,nm:500,body:'7-seat SUV',fuel:'Diesel',size:'4,795 × 1,855 × 1,835 mm',line:'500 Nm of diesel and seven seats. The road ends; the Fortuner takes a vote.',
  air:'It does not slip through the air. It asks the air to move.',paints:['white','silver','grey','red','black'],p:'black',
  L:4.795,W:1.855,H:1.82,wb:2.745,fo:.99,R:.40,gc:.26,wr:.76,kind:'suv',
  top:[[0,.94],[.02,1.04],[.07,1.12],[.21,1.17],[.275,1.20],[.375,1.60],[.45,1.76],[.60,1.82],[.84,1.78],[.93,1.68],[.975,1.40],[1,1.12]],belt:[[0,.82],[.25,1.10],[.55,1.13],[.80,1.22],[1,1.12]],
  win:[.305,.925],bp:[.525],cp:.735,doors:[.32,.525,.735],ws:[.28,.41],rw:[.915,.975],lamp:{y:.97,h:.10,w:.36,s:'slim'},grille:{y:.80,h:.26,w:.78,chrome:1},low:{y:.46,h:.16,w:.70},tail:{y:1.08,h:.10,w:.48},spokes:6,clad:1,rails:1},
 {id:'every',name:'Every',make:'Suzuki',trim:'660 cc',units:6183,grp:'Every alone',cc:658,hp:43,nm:58,body:'Microvan',fuel:'Petrol',size:'3,395 × 1,475 × 1,895 mm',line:'School run at seven, shop stock at nine, the whole cousin list by evening.',
  air:'A box, honestly. Every centimetre the air loses, the cargo gains.',paints:['white','silver','grey','black','blue'],p:'silver',
  L:3.395,W:1.475,H:1.89,wb:2.43,fo:.47,R:.265,gc:.16,wr:.84,kind:'van',
  top:[[0,.86],[.02,.97],[.06,1.05],[.095,1.11],[.21,1.68],[.27,1.82],[.38,1.88],[.60,1.89],[.92,1.87],[.965,1.80],[.985,1.45],[1,1.0]],belt:[[0,.76],[.09,1.0],[.5,1.02],[.95,1.04],[1,.95]],
  win:[.13,.95],bp:[.42],cp:.70,doors:[.145,.42,.70],ws:[.095,.235],rw:[.95,.985],lamp:{y:.80,h:.20,w:.22,s:'round'},grille:{y:.80,h:.05,w:.60},low:{y:.34,h:.12,w:.60},tail:{y:.62,h:.34,w:.10},spokes:0}
];
// monotone cubic through points
function curve(pts){
  const n=pts.length,d=[],m=[];for(let i=0;i<n-1;i++)d.push((pts[i+1][1]-pts[i][1])/(pts[i+1][0]-pts[i][0]));
  m[0]=d[0];m[n-1]=d[n-2];for(let i=1;i<n-1;i++)m[i]=d[i-1]*d[i]<=0?0:2*d[i-1]*d[i]/(d[i-1]+d[i]);
  return u=>{u=clamp(u);let i=0;while(i<n-2&&u>pts[i+1][0])i++;const h=pts[i+1][0]-pts[i][0],t=(u-pts[i][0])/h,t2=t*t,t3=t2*t;
    return(2*t3-3*t2+1)*pts[i][1]+(t3-2*t2+t)*h*m[i]+(-2*t3+3*t2)*pts[i+1][1]+(t3-t2)*h*m[i+1]};
}
function shape(c){
  if(c.f)return c.f;const top=curve(c.top),bl=curve(c.belt),hw=c.W/2;
  const van=c.kind==='van',suv=c.kind==='suv';
  const f={X:u=>c.L*(.5-u),U:x=>.5-x/c.L,top,belt:u=>Math.min(bl(u),top(u)-.045),
    hw:u=>hw*(1-(van?.07:.13)*Math.pow(1-smooth(0,van?.12:.20,u),2)-(suv||van?.05:.09)*Math.pow(smooth(.80,1,u),2)),
    yb:u=>c.gc+.07*Math.pow(1-smooth(0,.12,u),2)+.10*Math.pow(smooth(.86,1,u),2),xf:c.L/2-c.fo,ar:c.R+(suv?.065:.045)};
  f.xr=f.xf-c.wb;return c.f=f;
}
function ring(c,u){ // half ring, bottom centre -> roof centre: [z,y]
  const f=shape(c),r=[],yb=f.yb(u),b=f.belt(u),t=f.top(u),hw=f.hw(u),x=f.X(u);
  for(let i=0;i<5;i++)r.push([hw*.88*i/5,yb]);
  const N=26;for(let i=0;i<=N;i++){
    const k=i/N,y=yb+(b-yb)*k;let z=1-.12*Math.pow(1-clamp(k/.22),2)-.05*Math.pow(clamp((k-.62)/.38),2);
    z-=.016*Math.exp(-Math.pow((k-.80)/.05,2))*smooth(.06,.2,u)*(1-smooth(.9,1,u)); // shoulder crease
    z-=.022*Math.exp(-Math.pow((k-.36)/.14,2))*smooth(.2,.3,u)*(1-smooth(.68,.78,u)); // door hollow
    z*=hw;for(const wx of[f.xf,f.xr]){const d=Math.hypot(x-wx,y-c.R);z+=(c.clad?.038:.026)*Math.exp(-Math.pow((d-f.ar-.015)/.075,2))}
    r.push([z,y])}
  const z0=hw*.95,G=t-b,k=smooth(.04,.34,G),wr=mix(z0*.92,hw*c.wr,k);
  for(let i=1;i<=11;i++){const h=i/11;const zz=mix(z0,wr,Math.pow(h,mix(.8,1.25,k)));r.push([zz,b+G*mix(.75,.90,k)*h])}
  for(let i=1;i<=14;i++){const q=i/14;r.push([wr*(1-Math.pow(q,1.15)),b+G*(mix(.75,.90,k)+(1-mix(.75,.90,k))*(1-Math.pow(1-q,2.6)))])}
  return r;
}
function buildCar(c){
  const f=shape(c),d=[],ix=[],NX=128,rings=[];
  const lean=(x,y)=>{const uf=f.U(x),k=(y-c.gc)/(c.H*.62);let s=0;
    s-=(c.kind==='van'?.05:c.kind==='suv'?.05:.10)*smooth(.42,1.1,k)*(1-smooth(0,.14,uf));s-=.05*smooth(.35,0,k)*(1-smooth(0,.1,uf));
    s+=.05*smooth(.35,0,k)*smooth(.9,1,uf);s+=(c.kind==='sedan'?.02:.05)*smooth(.55,1.2,k)*smooth(.92,1,uf);return s};
  const add=(u,x,s,inset)=>{const h=ring(c,u),cy=(f.yb(u)+f.top(u))/2,hh=(f.top(u)-f.yb(u))/2,hw=f.hw(u);
    const sz=s*(1-inset/hw),sy=s*(1-inset*.75/hh);rings.push(h.map(p=>{const y=cy+(p[1]-cy)*sy;return[x+lean(x,y),y,p[0]*sz]}))};
  const rc=c.kind==='van'?.10:.15,uf=rc/c.L;
  for(const s of[.0,.22,.42,.6,.75,.88,.96])add(uf,c.L/2+.012*(1-s*s),s,rc*.62);
  for(let i=0;i<7;i++){const a=Math.PI/2*(1-i/7);add(uf,c.L/2-rc+rc*Math.sin(a),1,rc*.62*(1-Math.cos(a)))}
  for(let i=0;i<=NX;i++){const u=mix(uf,1-uf,i/NX);add(u,f.X(u),1,0)}
  for(let i=1;i<=7;i++){const a=Math.PI/2*i/7;add(1-uf,-c.L/2+rc-rc*Math.sin(a),1,rc*.5*(1-Math.cos(a)))}
  for(const s of[.96,.88,.75,.6,.42,.22,0])add(1-uf,-c.L/2-.012*(1-s*s),s,rc*.5);
  const m=rings[0].length,full=2*m-2,pos=[];
  for(const r of rings){for(let j=0;j<m;j++)pos.push([...r[j]]);for(let j=m-2;j>0;j--)pos.push([r[j][0],r[j][1],-r[j][2]])}
  const nr=pos.map(()=>[0,0,0]);
  for(let i=0;i<rings.length-1;i++)for(let j=0;j<full;j++){
    const a=i*full+j,b=i*full+(j+1)%full,e=a+full,g=b+full;
    for(const t of[[a,b,e],[b,g,e]]){const n=V.cross(V.sub(pos[t[1]],pos[t[0]]),V.sub(pos[t[2]],pos[t[0]]));t.forEach(k=>{nr[k][0]+=n[0];nr[k][1]+=n[1];nr[k][2]+=n[2]});ix.push(...t)}}
  // orient outward
  const mid=Math.floor(rings.length/2)*full+m-1,flip=nr[mid][1]<0?-1:1;if(flip<0)for(let i=0;i<ix.length;i+=3){const t=ix[i];ix[i]=ix[i+1];ix[i+1]=t}
  pos.forEach((p,i)=>{const n=V.norm(V.mul(nr[i],flip));d.push(...p,...n,0)});
  // capsule-like blobs (mirrors), rails, lip
  const blob=(p,s,k,pw=2.6)=>{const o=d.length/7,A=12,B=16;for(let i=0;i<=A;i++)for(let j=0;j<=B;j++){const a=Math.PI*(i/A-.5),b=2*Math.PI*j/B,e=(v)=>Math.sign(v)*Math.pow(Math.abs(v),2/pw);
      const q=[e(Math.cos(a))*e(Math.cos(b)),e(Math.sin(a)),e(Math.cos(a))*e(Math.sin(b))],n=V.norm([Math.cos(a)*Math.cos(b)/s[0],Math.sin(a)/s[1],Math.cos(a)*Math.sin(b)/s[2]]);
      d.push(p[0]+q[0]*s[0],p[1]+q[1]*s[1],p[2]+q[2]*s[2],...n,k)}
    for(let i=0;i<A;i++)for(let j=0;j<B;j++){const a=o+i*(B+1)+j;ix.push(a,a+1,a+B+1,a+1,a+B+2,a+B+1)}};
  const mu=c.win[0]+.035,my=f.belt(mu)+.09,mz=f.hw(mu);
  for(const s of[-1,1]){blob([f.X(mu)+.02,my,s*(mz+.09)],[.055,.065,.105],c.black?3:7);blob([f.X(mu)+.0,my-.055,s*(mz-.01)],[.04,.02,.09],3);
    if(c.rails)for(let i=0;i<12;i++){const u=mix(.46,.86,i/11);blob([f.X(u),f.top(u)+.028,s*f.hw(u)*c.wr*.86],[.115,.012,.014],3)}}
  if(c.kind!=='sedan'){const u=c.kind==='van'?.95:c.top[c.top.length-3][0]-.005;blob([f.X(u)-.05,f.top(u)+.0,0],[.10,.018,c.W/2*c.wr*.88],c.black?3:7,4)}
  else blob([f.X(.66),f.top(.66)+.03,0],[.07,.035,.012],3);
  c.mesh=mesh(d,[3,3,1],ix);c.wheel=buildWheel(c);c.mask=texFrom(paintMask(c));
}
function buildWheel(c){
  const d=[],ix=[],R=c.R,w=c.kind==='suv'?.125:.095,ri=R*(c.kind==='van'||c.id==='alto'?.64:.71);
  const lathe=(pr,k,N=48)=>{const o=d.length/7;pr.forEach((p,i)=>{const a=pr[Math.max(0,i-1)],b=pr[Math.min(pr.length-1,i+1)],nn=V.norm([-(b[1]-a[1]),b[0]-a[0],0]);
      for(let j=0;j<=N;j++){const t=2*Math.PI*j/N,cs=Math.cos(t),sn=Math.sin(t);d.push(cs*p[0],sn*p[0],p[1],cs*-nn[0],sn*-nn[0],-nn[1],k)}});
    for(let i=0;i<pr.length-1;i++)for(let j=0;j<N;j++){const a=o+i*(N+1)+j;ix.push(a,a+1,a+N+1,a+1,a+N+2,a+N+1)}};
  lathe([[ri,-w],[R*.93,-w*1.02],[R,-w*.72],[R,w*.72],[R*.93,w*1.02],[ri,w]],1);
  lathe([[ri,-w],[ri*.93,-w*.6],[ri*.93,w*.7],[ri*.97,w*.98],[ri+.004,w*1.01]],2);
  lathe([[.0,w*.28],[ri*.93,w*.28]],3);lathe([[ri*.18,w*.36],[ri*.66,w*.36]],5);
  const box=(a0,a1,r0,r1,z0,z1,th,k)=>{const o=d.length/7;const P=[[r0,a0-th,z0],[r1,a1-th*.75,z1],[r1,a1+th*.75,z1],[r0,a0+th,z0]].map(([r,a,z])=>[Math.cos(a)*r,Math.sin(a)*r,z]);
      for(const p of P)d.push(...p,0,0,1,k);ix.push(o,o+1,o+2,o,o+2,o+3);
      [[0,1],[3,2]].forEach(([i,j],s)=>{const q=d.length/7,n=V.norm([-Math.sin(a0)*(s?1:-1),Math.cos(a0)*(s?1:-1),.2]);for(const p of[P[i],P[j],[P[j][0],P[j][1],P[j][2]-.05],[P[i][0],P[i][1],P[i][2]-.05]])d.push(...p,...n,k);ix.push(q,q+1,q+2,q,q+2,q+3)})};
  const n=c.spokes;
  if(n){for(let i=0;i<n;i++){const a=2*Math.PI*i/n+.3,g=n>7?0:.20;
      if(g){box(a-.06,a-g*.95,ri*.16,ri*.95,w*.80,w*.93,.075,2);box(a+.06,a+g*.95,ri*.16,ri*.95,w*.80,w*.93,.075,2)}else box(a,a+.12,ri*.16,ri*.95,w*.78,w*.93,.075,2)}}
  else{lathe([[.0,w*.72],[ri*.5,w*.82],[ri*.82,w*.72],[ri*.94,w*.86]],2);for(let i=0;i<8;i++){const a=i*Math.PI/4;box(a,a,ri*.62,ri*.80,w*.835,w*.80,.09,3)}}
  lathe([[.0,w*.88],[ri*.15,w*.88],[ri*.2,w*.76]],2,20);
  return mesh(d,[3,3,1],ix);
}
const MS=innerWidth<800?200:290;
function paintMask(c){
  const cvs=document.createElement('canvas');cvs.width=5*MS;cvs.height=6*MS;const g=cvs.getContext('2d'),f=shape(c);g.lineJoin='round';g.lineCap='round';
  const GL='#05070a',MT='#1d1d1d',SEAM='rgba(0,0,0,.82)',LAMP='#ffffff',TL='#d8101c';
  const poly=(p,col,lw,st)=>{g.beginPath();p.forEach((q,i)=>i?g.lineTo(...q):g.moveTo(...q));if(col){g.closePath();g.fillStyle=col;g.fill()}if(st){g.lineWidth=lw;g.strokeStyle=st;g.stroke()}};
  const rr=(x,y,w,h,r,col)=>{g.beginPath();g.roundRect(x,y,w,h,r);g.fillStyle=col;g.fill()};
  const region=(ox,oy,w,h,fn)=>{g.save();g.scale(MS,MS);g.beginPath();g.rect(ox,oy,w,h);g.clip();g.translate(ox,oy);fn();g.restore()};
  // ---- side: x' = x+2.5, y' = 2-y
  region(0,0,5,2,()=>{
    const X=u=>f.X(u)+2.5,Y=y=>2-y;
    // lower cladding
    const sill=c.clad?.17:.075,s=[];for(let i=0;i<=40;i++){const u=i/40;s.push([X(u),Y(f.yb(u)+sill)])}s.push([X(1),2],[X(0),2]);poly(s,MT);
    for(const wx of[f.xf,f.xr]){g.beginPath();g.arc(wx+2.5,Y(c.R),f.ar+(c.clad?.075:.014),0,7);g.fillStyle=c.clad?MT:'#0a0a0a';g.fill()}
    // glass house
    const[a,b]=c.win,up=[],dn=[];for(let i=0;i<=70;i++){const u=mix(a,b,i/70),be=f.belt(u)+.035,t=f.belt(u)+(f.top(u)-f.belt(u))*.86-.015;if(t-be>.02){up.push([X(u),Y(t)]);dn.unshift([X(u),Y(be)])}}
    const w=[...up,...dn];poly(w,GL,.05,GL);poly(w,'#07090c',.022,'#111418');
    if(c.kind==='sedan'||c.id==='h6'){poly([...dn],null,.012,'#c9ccd0')}
    if(!c.black&&c.kind!=='van'){g.globalCompositeOperation='destination-out';const u=c.cp+.012;poly([[X(u)+.0,Y(f.top(u)+.1)],[X(u)-.055,Y(f.top(u)+.1)],[X(u)-.105,Y(f.belt(u)-.02)],[X(u)-.03,Y(f.belt(u)-.02)]],c.kind==='suv'||c.id==='alto'?'#000':'rgba(0,0,0,0)');g.globalCompositeOperation='source-over'}
    for(const u of[...c.bp,c.cp])poly([[X(u),Y(f.belt(u)+.03)],[X(u)-.02,Y(f.top(u)-.08)]],null,.05,'#15181b');
    // seams
    c.doors.forEach((u,i)=>{const x=X(u),lean=i===2?-.05:0;const near=i===2&&x-(f.xr+2.5)<f.ar+.06;
      const pts=near?[[x,Y(f.belt(u)+.03)],[x+.0,Y(c.R+f.ar+.12)],[x+.14,Y(c.R+f.ar*.62)],[f.xr+2.5+f.ar+.05,Y(f.yb(u)+sill)]]:[[x+lean,Y(f.belt(u)+.03)],[x+.012,Y(.75)],[x,Y(f.yb(u)+sill)]];poly(pts,null,.0085,SEAM)});
    poly([[X(c.doors[0]),Y(f.yb(.5)+sill+.01)],[X(c.doors[2])+.1,Y(f.yb(.5)+sill+.01)]],null,.008,SEAM);
    [[c.doors[1],1],[c.doors[2],1]].forEach(([u])=>{const x=X(u)+.07,y=Y(f.belt(u)-.115);rr(x,y,.19,.034,.017,'rgba(0,0,0,.55)');rr(x+.01,y+.004,.17,.017,.01,'#8a9096')});
    if(c.kind==='van')poly([[X(.44),Y(.98)],[X(.95),Y(.98)]],null,.014,'#101010');
    rr(X(.80)-.06,Y(f.belt(.8)-.08),.13,.13,.03,'rgba(0,0,0,0)');g.strokeStyle=SEAM;g.lineWidth=.006;if(c.kind!=='van')g.strokeRect(X(.845)-.02,Y(f.belt(.84)-.10),.12,.12);
    // lamp wraps
    const l=c.lamp,ln=c.L/2+2.5;poly([[ln,Y(l.y+l.h*.5)],[ln-.24,Y(l.y+l.h*.62)],[ln-(l.s==='round'?.26:.36),Y(l.y+l.h*.55)],[ln-.2,Y(l.y-l.h*.35)],[ln,Y(l.y-l.h*.5)]],'#0c0e11');
    poly([[ln-.02,Y(l.y+l.h*.2)],[ln-.2,Y(l.y+l.h*.42)],[ln-.2,Y(l.y+l.h*.22)],[ln-.02,Y(l.y)]],LAMP);
    const t=c.tail,rn=2.5-c.L/2;poly([[rn,Y(t.y+t.h*.5)],[rn+(t.w>.3?.24:.15),Y(t.y+t.h*.42)],[rn+.12,Y(t.y-t.h*.5)],[rn,Y(t.y-t.h*.5)]],TL);
  });
  // ---- top: x' = x+2.5, y' = z+1
  region(0,2,5,2,()=>{
    const X=u=>f.X(u)+2.5;const zAt=u=>f.hw(u)*c.wr*.93,cow=f.hw(c.ws[0])*.90;
    const ws=[],N=16;for(let i=0;i<=N;i++){const k=i/N,u=mix(c.ws[0]+.006*0,c.ws[1],k);ws.push([X(u),mix(cow,zAt(u)*.96,Math.pow(k,.8))])}
    const curveF=ws.map(p=>[p[0],1-p[1]]).concat([[X(c.ws[1])-.03,1]],ws.slice().reverse().map(p=>[p[0],1+p[1]]),[[X(c.ws[0])+.06,1]]);poly(curveF,GL);
    const[a,b]=c.rw,za=zAt(a)*.94,zb=f.hw(b)*(c.kind==='sedan'?.74:.80);poly([[X(a),1-za],[X(b),1-zb],[X(b)-.03,1],[X(b),1+zb],[X(a),1+za],[X(a)+.03,1]],GL);
    if(c.black){poly([[X(c.ws[1])+.02,1-zAt(.5)*1.12],[X(a)-.03,1-zAt(a)*1.12],[X(a)-.03,1+zAt(a)*1.12],[X(c.ws[1])+.02,1+zAt(.5)*1.12]],'#060606')}
    if(c.id==='h6')rr(X(.66),1-.42,.95,.84,.08,GL);
    // bonnet lines
    if(c.kind!=='van'){for(const s of[-1,1]){poly([[X(.03),1+s*f.hw(.03)*.70],[X(.12),1+s*f.hw(.12)*.83],[X(c.ws[0]-.012),1+s*f.hw(c.ws[0])*.90]],null,.0085,SEAM)}}
    if(c.kind==='sedan')for(const s of[-1,1])poly([[X(c.rw[1]+.008),1+s*f.hw(.86)*.80],[X(.985),1+s*f.hw(.98)*.78]],null,.0085,SEAM);
    poly([[X(c.ws[0])+.05,1-cow*.96],[X(c.ws[0])+.085,1],[X(c.ws[0])+.05,1+cow*.96]],null,.05,'#0b0b0b');
    const ln=c.L/2+2.5,l=c.lamp;for(const s of[-1,1])if(l.s!=='slim')poly([[ln-.14,1+s*(f.hw(.03)-.04)],[ln-.32,1+s*(f.hw(.07)+.05)],[ln-.10,1+s*(f.hw(.03)+.1)]],'#0c0e11');
  });
  // ---- front: x' = 1-z ; rear: x' = 1+z
  const face=(ox,rear)=>region(ox,4,2,2,()=>{
    const Y=y=>2-y,W=f.hw(.04),mir=fn=>{for(const s of[-1,1]){g.save();g.translate(1,0);g.scale(s,1);fn();g.restore()}};
    const yb=f.yb(rear?1:0);
    if(!rear){
      const[a,b]=c.ws,cw=f.hw(a)*.90,cz=f.hw(b)*c.wr*.90;poly([[1-cw,Y(f.top(a)-.03)],[1-cz,Y(f.top(b)-.0)],[1+cz,Y(f.top(b)-.0)],[1+cw,Y(f.top(a)-.03)]],GL);
      const G=c.grille,L=c.low,l=c.lamp;
      if(c.kind!=='van'){poly([[1-W*.80,Y(l.y+l.h*.5+.02)],[1-W*.55,Y(f.top(.02)-.015)],[1,Y(f.top(.02)-.0)],[1+W*.55,Y(f.top(.02)-.015)],[1+W*.80,Y(l.y+l.h*.5+.02)]],null,.007,SEAM)}
      // lower bumper
      poly([[1-W,Y(yb+.10)],[1+W,Y(yb+.10)],[1+W,2],[1-W,2]],MT);
      poly([[1-L.w*.5,Y(L.y+L.h*.5)],[1+L.w*.5,Y(L.y+L.h*.5)],[1+L.w*.56,Y(L.y-L.h*.5)],[1-L.w*.56,Y(L.y-L.h*.5)]],'#08090a',.02,'#08090a');
      g.strokeStyle='#26292d';g.lineWidth=.006;for(let y=L.y-L.h*.5+.03;y<L.y+L.h*.5;y+=.035)poly([[1-L.w*.5,Y(y)],[1+L.w*.5,Y(y)]],null,.007,'#24272b');
      // grille
      rr(1-G.w/2,Y(G.y+G.h/2),G.w,G.h,Math.min(.07,G.h*.45),'#08090a');
      if(G.h>.08){g.save();g.beginPath();g.roundRect(1-G.w/2,Y(G.y+G.h/2),G.w,G.h,.06);g.clip();
        if(c.clad&&!G.chrome)for(let x=-.6;x<.6;x+=.05)for(let y=0;y<G.h;y+=.04)rr(1+x+(Math.round(y/.04)%2)*.025,Y(G.y+G.h/2)+y+.008,.022,.014,.004,'#5a6066');
        else for(let y=.03;y<G.h;y+=.05)rr(1-G.w/2+.03,Y(G.y+G.h/2)+y,G.w-.06,.012,.005,G.chrome?'#9ca2a8':'#3a3e43');g.restore()}
      if(G.chrome)rr(1-G.w/2-.02,Y(G.y+G.h/2)-.012,G.w+.04,.03,.012,'#c7cbd0');
      rr(1-.075,Y(G.y+.028),.15,.056,.02,'#b7bcc2');rr(1-.05,Y(G.y+.012),.10,.024,.01,'#30343a');
      mir(()=>{const x1=W*1.02,x0=x1-l.w,h=l.h,t=Y(l.y+h/2);
        if(l.s==='round'){g.beginPath();g.moveTo(x0,t+h*.75);g.quadraticCurveTo(x0,t,x0+l.w*.45,t);g.lineTo(x1+.05,t-h*.15);g.lineTo(x1+.05,t+h*.9);g.quadraticCurveTo(x0+l.w*.4,t+h*1.15,x0,t+h*.75);g.fillStyle='#0d0f12';g.fill();g.lineWidth=.008;g.strokeStyle='#3b4046';g.stroke();
          for(const k of[.34]){g.beginPath();g.arc(x0+l.w*k,t+h*.52,h*.27,0,7);g.fillStyle=LAMP;g.fill();g.lineWidth=.012;g.strokeStyle='#767d85';g.stroke()}
          rr(x0+l.w*.62,t+h*.30,l.w*.30,h*.4,.02,'#b26a16');}
        else if(l.s==='slim'){poly([[x0,t+h*.75],[x0+.05,t+h*.1],[x1+.06,t-h*.25],[x1+.06,t+h*.75],[x1-.08,t+h]],'#0d0f12',.01,'#33383d');for(let i=0;i<3;i++)rr(x0+.07+i*.085,t+h*.32,.062,h*.42,.012,LAMP);poly([[x0+.03,t+h*.98],[x1-.06,t+h*1.02]],null,.011,LAMP)}
        else{poly([[x0,t+h*.62],[x0+.06,t+h*.12],[x1+.06,t-h*.4],[x1+.06,t+h*.8],[x0+l.w*.55,t+h*1.12]],'#0d0f12',.01,'#33383d');
          g.beginPath();g.arc(x0+l.w*.42,t+h*.55,h*.30,0,7);g.fillStyle=LAMP;g.fill();g.beginPath();g.arc(x0+l.w*.68,t+h*.42,h*.25,0,7);g.fillStyle='#878e96';g.fill();
          poly([[x0+.04,t+h*.98],[x0+l.w*.55,t+h*1.08],[x1,t+h*.72]],null,.013,LAMP)}
        // fog pocket
        const fy=Y(L.y+.02),fx=L.w*.56+.05;if(W-fx>.12){poly([[fx,fy-.07],[W+.04,fy-.09],[W+.04,fy+.09],[fx+.05,fy+.07]],'#0b0c0d');g.beginPath();g.arc(fx+.10,fy,.034,0,7);g.fillStyle='#aab0b6';g.fill()}
      });
      rr(1-.20,Y(Math.max(L.y+.02,yb+.17)),.40,.11,.012,'#d3d5d6');g.fillStyle='#101214';g.font='800 .072px Arial';g.textAlign='center';g.fillText('JIMMY',1,Y(Math.max(L.y+.02,yb+.17))+.082);
    }else{
      const[a,b]=c.rw,za=f.hw(a)*c.wr*.88,zb=f.hw(b)*(c.kind==='sedan'?.72:.80);poly([[1-za,Y(f.top(a)-.02)],[1+za,Y(f.top(a)-.02)],[1+zb,Y(f.top(b)-(c.kind==='sedan'?0:.0))],[1-zb,Y(f.top(b))]],GL,.03,GL);
      poly([[1-W,Y(yb+.12)],[1+W,Y(yb+.12)],[1+W,2],[1-W,2]],MT);
      const t=c.tail;if(t.bar){rr(1-t.w/2-.06,Y(t.y+t.h/2),t.w+.12,t.h,.03,'#1a0507');rr(1-t.w/2-.06,Y(t.y+t.h*.2),t.w+.12,t.h*.42,.02,TL)}
      else mir(()=>{const x1=W*1.04,x0=x1-t.w;poly([[x0,Y(t.y+t.h*.30)],[x1+.05,Y(t.y+t.h*.5)],[x1+.05,Y(t.y-t.h*.5)],[x0+t.w*.25,Y(t.y-t.h*.42)]],'#2a0508',.01,'#120304');poly([[x0+.03,Y(t.y+t.h*.20)],[x1+.05,Y(t.y+t.h*.36)],[x1+.05,Y(t.y+t.h*.02)],[x0+.05,Y(t.y-t.h*.05)]],TL);rr(x1-t.w*.4,Y(t.y-t.h*.18),t.w*.3,t.h*.16,.01,'#9aa0a6')});
      const py=c.kind==='sedan'?t.y-.10:c.kind==='van'?.62:t.y-.22;
      g.strokeStyle=SEAM;g.lineWidth=.008;g.beginPath();g.roundRect(1-W*.80,Y(f.top(b)-.02),W*1.6,f.top(b)-.02-(yb+.26),.05);g.stroke();
      if(!t.bar&&c.kind!=='van')rr(1-.30,Y(py+.075),.60,.026,.01,'#c0c5ca');
      rr(1-.20,Y(py+.03),.40,.11,.012,'#d3d5d6');g.fillStyle='#101214';g.font='800 .072px Arial';g.textAlign='center';g.fillText('JIMMY',1,Y(py+.03)+.082);
      mir(()=>rr(W*.62,Y(yb+.19),.16,.035,.01,'#8f1018'));
    }
  });
  face(0,false);face(2,true);
  return cvs;
}
// o: {pos,ry,paint,lights,mode,fade,spin,steer,tilt}
function drawCar(G,c,o){
  if(!c.mesh)return;const f=shape(c),p=PAINTS[o.paint||c.p];let M=M4.trs(o.pos,o.ry||0);if(o.tilt)M=M4.mul(M,M4.rot([1,0,0],o.tilt));if(o.pitch)M=M4.mul(M,M4.rot([0,0,1],o.pitch));
  bindTex(0,c.mask);const I=M4.id();
  use(P.car,{...G,uM:M,uL:I,uPaint:hex(p[1]),uFinish:[p[3],p[4]],uMask:0,uArch:[f.xf,f.xr,c.R,f.ar],uDim3:[c.L,c.W,c.H],uLights:o.lights==null?1:o.lights,uMode:o.mode||0,uFade:o.fade==null?1:o.fade});
  draw(c.mesh);
  if(o.mode===2&&o.nowheel)return;
  const z=c.W/2-(c.kind==='suv'?.125:.11);
  for(const x of[f.xf,f.xr])for(const s of[-1,1]){let L=M4.trs([x,c.R,s*z],(s<0?Math.PI:0)+(x>0?(o.steer||0):0));L=M4.mul(L,M4.rot([0,0,1],(o.spin||0)*(s<0?1:-1)));set(P.car,{uL:L});draw(c.wheel)}
}
const shadow=(c,x,z,ry)=>[x,z,ry,c.L/2,c.W/2];
