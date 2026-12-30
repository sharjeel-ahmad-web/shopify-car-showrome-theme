// Small WebGL2 renderer: car paint, neon hall, mirrored floor, bloom.
'use strict';
const M4={
  mul(a,b){const o=new Float32Array(16);for(let c=0;c<4;c++)for(let r=0;r<4;r++)o[c*4+r]=a[r]*b[c*4]+a[4+r]*b[c*4+1]+a[8+r]*b[c*4+2]+a[12+r]*b[c*4+3];return o},
  persp(f,a,n,z){const t=1/Math.tan(f/2),o=new Float32Array(16);o[0]=t/a;o[5]=t;o[10]=(z+n)/(n-z);o[11]=-1;o[14]=2*z*n/(n-z);return o},
  look(e,c,u=[0,1,0]){let z=V.norm(V.sub(e,c)),x=V.norm(V.cross(u,z)),y=V.cross(z,x);return new Float32Array([x[0],y[0],z[0],0,x[1],y[1],z[1],0,x[2],y[2],z[2],0,-V.dot(x,e),-V.dot(y,e),-V.dot(z,e),1])},
  trs(p,ry=0,s=[1,1,1]){const c=Math.cos(ry),n=Math.sin(ry);return new Float32Array([c*s[0],0,-n*s[0],0,0,s[1],0,0,n*s[2],0,c*s[2],0,p[0],p[1],p[2],1])},
  rot(ax,a){const c=Math.cos(a),s=Math.sin(a),t=1-c,[x,y,z]=ax;return new Float32Array([t*x*x+c,t*x*y+s*z,t*x*z-s*y,0,t*x*y-s*z,t*y*y+c,t*y*z+s*x,0,t*x*z+s*y,t*y*z-s*x,t*z*z+c,0,0,0,0,1])},
  id(){return M4.trs([0,0,0])}
};
const V={sub:(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],add:(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]],mul:(a,s)=>[a[0]*s,a[1]*s,a[2]*s],dot:(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],cross:(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],norm(a){const l=Math.hypot(...a)||1;return[a[0]/l,a[1]/l,a[2]/l]},mix:(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t)};
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),mix=(a,b,t)=>a+(b-a)*t,smooth=(a,b,x)=>{const t=clamp((x-a)/(b-a));return t*t*(3-2*t)};
const hex=h=>[1,3,5].map(i=>Math.pow(parseInt(h.slice(i,i+2),16)/255,2.2));

const cv=document.getElementById('gl');
const gl=cv.getContext('webgl2',{antialias:false,alpha:false,powerPreference:'high-performance'});
const FLOAT=gl&&(gl.getExtension('EXT_color_buffer_float')||gl.getExtension('EXT_color_buffer_half_float'));
if(gl)gl.getExtension('OES_texture_float_linear');
const ANISO=gl&&gl.getExtension('EXT_texture_filter_anisotropic');

// ---------- shaders
const HEAD=`#version 300 es
precision highp float;precision highp int;
uniform mat4 uVP,uM;uniform vec3 uEye;uniform float uT;
uniform vec4 uFog; // rgb, density
uniform int uEnv;  // 0 hall 1 day 2 wind 3 studio
uniform vec4 uWall; // plane x (hall) or z (studio), centre, half width, height
uniform vec3 uWallC;uniform float uDim;
`;
const ENV=`
float box(vec2 p,vec2 b,float s){vec2 q=smoothstep(b+s,b-s,abs(p));return q.x*q.y;}
vec3 env(vec3 p,vec3 d,float r){
  vec3 c;float s=.04+r*1.4;
  if(uEnv==1){
    float h=d.y;c=mix(vec3(.62,.65,.68),vec3(.92,.96,1.02),smoothstep(-.05,.5,h));
    c=mix(c,vec3(.36,.38,.40),smoothstep(.0+r*.3,-.12-r*.3,h));
    if(h>.02){vec2 q=d.xz/h;c+=1.6*box(q,vec2(3.2,.7),s*1.5)+.9*box(q-vec2(0,2.6),vec2(4.,.35),s*1.5);}
    c*=mix(1.,.55,smoothstep(.12,.0,abs(h-.03))*(1.-r));
    return c;
  }
  if(uEnv==2){
    c=mix(vec3(.004,.012,.04),vec3(.02,.06,.16),smoothstep(-.4,.7,d.y));
    if(d.y>.02){vec2 q=d.xz/d.y;c+=vec3(.75,.9,1.2)*1.7*box(q,vec2(3.4,.3),s)+vec3(.3,.5,1.)*.7*box(q-vec2(0,-2.),vec2(4.,.25),s);}
    c+=vec3(.08,.25,.8)*smoothstep(.55,1.,-d.x)*.6;
    return c;
  }
  c=vec3(.012,.013,.016)+vec3(.03)*smoothstep(-.2,1.,d.y);
  if(uEnv==0){
    if(d.y>.02){
      float t=(4.7-p.y)/d.y;vec2 q=p.xz+d.xz*t;
      float z=mod(q.y+2.25,4.5)-2.25;float f=exp(-t*.05);
      c+=f*vec3(1.,.97,.93)*2.3*box(vec2(q.x,z),vec2(1.15,.75),s*2.2);
      c+=f*vec3(1.,.97,.94)*1.4*box(vec2(abs(q.x)-3.4,0.),vec2(.1,1.),s*1.3);
    }
    c+=vec3(.10,.10,.11)*smoothstep(.2,1.,abs(d.z))*smoothstep(-.3,.3,d.y);
    if(abs(d.x)>.03){
      float sx=sign(d.x),t=(sx*6.-p.x)/d.x;vec2 q=p.zy+d.zy*t;
      if(q.y>-.4&&q.y<5.){
        float z=mod(q.x+2.25,4.5)-2.25;
        float aw=.16+s*.8+min(fwidth(q.x),2.)*.9;c+=vec3(1.,.97,.93)*1.5*smoothstep(aw,.0,abs(z))*min(1.,.26/aw)*(1.-r*.5);
        if(sx==sign(uWall.x))c+=uWallC*1.15*box(q-vec2(uWall.y,uWall.w*.5),vec2(uWall.z,uWall.w*.5),s*2.);
      }
    }
  }else{
    if(d.y>.02){vec2 q=p.xz+d.xz/d.y*(4.2-p.y);c+=vec3(1.,.98,.95)*2.6*box(q-vec2(0.,.6),vec2(3.4,.55),s*2.)+1.1*box(q-vec2(0.,3.2),vec2(4.4,.22),s*2.);}
    if(d.z<-.03){float t=(uWall.x-p.z)/d.z;vec2 q=p.xy+d.xy*t;c+=uWallC*box(q-vec2(uWall.y,uWall.w*.5),vec2(uWall.z,uWall.w*.5),s*2.5);}
    c+=vec3(.9)*smoothstep(.6-r*.4,1.,d.z)*.16;
    if(abs(d.z)>.03){float t=(sign(d.z)*7.-p.z)/d.z;vec2 q=p.xy+d.xy*t;c+=1.5*box(q-vec2(0.,3.1),vec2(6.,.38),s*3.);}
    if(d.x>.03){float t=(8.-p.x)/d.x;vec2 q=p.zy+d.zy*t;c+=1.2*box(q-vec2(1.,2.6),vec2(3.2,.45),s*3.)+.30*box(q-vec2(0.,1.),vec2(5.,1.2),s*4.);}
  }
  c*=mix(1.,.25,smoothstep(.05,-.25,d.y)*(1.-r*.5));
  return c;
}
vec3 fogit(vec3 c,vec3 p){if(any(isnan(c))||any(isinf(c)))c=vec3(0.);c=clamp(c,0.,40.);float f=1.-exp(-pow(distance(p,uEye)*uFog.w,2.));return mix(c,uFog.rgb,f);}
`;
const CAR_VS=HEAD+`layout(location=0)in vec3 aP;layout(location=1)in vec3 aN;layout(location=2)in float aK;
uniform mat4 uL;out vec3 vP,vN,vL,vLN;flat out int vK;
void main(){vec4 l=uL*vec4(aP,1.);vL=l.xyz;vLN=mat3(uL)*aN;vec4 w=uM*l;vP=w.xyz;vN=mat3(uM)*vLN;vK=int(aK+.5);gl_Position=uVP*w;}`;
const CAR_FS=HEAD+ENV+`in vec3 vP,vN,vL,vLN;flat in int vK;out vec4 o;
uniform vec3 uPaint;uniform vec2 uFinish;uniform sampler2D uMask;uniform vec4 uArch;uniform vec3 uDim3;
uniform float uLights,uMode,uFade;
vec3 lin(vec3 c){return pow(c,vec3(2.2));}
void main(){
  vec3 V=normalize(uEye-vP),N=normalize(vN+vec3(1e-5));vec3 ln=normalize(vLN+vec3(1e-5));
  if(vK==0){
    vec2 a=vec2(uArch.x,uArch.z),b=vec2(uArch.y,uArch.z);
    if(vL.y<uArch.z+uArch.w&&abs(vL.z)>uDim3.y*.5-.30&&(distance(vL.xy,a)<uArch.w||distance(vL.xy,b)<uArch.w))discard;
    if(!gl_FrontFacing&&dot(N,V)<0.){ if(uMode>1.5&&uMode<2.5)discard; o=vec4(vec3(.002),1.);return;}
  }
  if(dot(N,V)<0.)N=-N;
  float fr=pow(1.-max(dot(N,V),0.),5.);
  vec3 R=reflect(-V,N),c;
  if(uMode>1.5&&uMode<2.5){ // wire
    float g=vL.x*15.+vL.y*1.5;float w=fwidth(g);float l=smoothstep(w*1.6,0.,abs(fract(g)-.5)-.02);
    float rim=pow(1.-abs(dot(N,V)),2.5);
    o=vec4(vec3(.35,.62,1.)*(l*.55+rim*2.2)*uFade,1.);if(l+rim<.12)discard;return;}
  float gloss=1.,ao=mix(.5,1.,smoothstep(.1,.7,vL.y));
  vec3 em=vec3(0.),base=uPaint;float met=uFinish.x,rough=uFinish.y,cc=1.;
  if(vK==0){
    vec3 an=abs(ln);vec2 uv;
    if(an.z>=an.x&&an.z>=an.y)uv=vec2((vL.x+2.5)/5.,(2.-vL.y)/6.);
    else if(an.y>=an.x)uv=vec2((vL.x+2.5)/5.,(2.+vL.z+1.)/6.);
    else if(ln.x>0.)uv=vec2((1.-vL.z)/5.,(4.+2.-vL.y)/6.);
    else uv=vec2((2.+vL.z+1.)/5.,(4.+2.-vL.y)/6.);
    vec3 dx=dFdx(vL),dy=dFdy(vL);vec2 gx,gy;
    if(an.z>=an.x&&an.z>=an.y){gx=dx.xy*vec2(.2,-.16667);gy=dy.xy*vec2(.2,-.16667);}
    else if(an.y>=an.x){gx=dx.xz*vec2(.2,.16667);gy=dy.xz*vec2(.2,.16667);}
    else{gx=dx.zy*vec2(.2,-.16667);gy=dy.zy*vec2(.2,-.16667);}
    vec4 t=textureGrad(uMask,uv,gx,gy);
    if(t.a>.004){vec3 k=t.rgb;
      float mn=min(k.r,min(k.g,k.b));
      if(mn>.9&&t.a>.6){em=vec3(1.,.97,.9)*mix(.08,4.5,uLights);base=vec3(.5);met=0.;}
      else if(k.r>.55&&k.g<.25&&t.a>.6){em=vec3(1.,.03,.02)*mix(.12,1.7,uLights);base=vec3(.25,.0,.0);met=0.;}
      else{base=mix(base,lin(k),t.a);met*=1.-t.a;float lum=dot(k,vec3(.333));
        float mat=smoothstep(.09,.1,lum)*smoothstep(.17,.13,lum)*t.a;rough=mix(rough,mix(.05,.75,mat),t.a);cc=1.-mat*.92;}
    }
  }else if(vK==1){base=vec3(.012);met=0.;rough=.8;cc=.05;}
  else if(vK==2){base=vec3(.55,.56,.58);met=1.;rough=.22;cc=.4;}
  else if(vK==3){base=vec3(.014);met=0.;rough=.5;cc=.25;}
  else if(vK==5){base=vec3(.16);met=1.;rough=.45;cc=0.;}
  if(uMode>.5&&uMode<1.5){ // pressure picture
    float q=dot(normalize(ln),vec3(1.,0.,0.));float push=smoothstep(.35,.95,q);
    float pull=smoothstep(.55,1.,ln.y)*smoothstep(.6,1.2,vL.y)+.8*smoothstep(-.1,-.7,q)*.5+smoothstep(.12,.45,q)*.55;
    base=mix(vec3(.62,.68,.78),vec3(.02,.12,.85),clamp(pull,0.,1.));base=mix(base,vec3(.95,.03,.03),push);
    if(vK!=0&&vK!=7)base=vec3(.1,.18,.45);met=0.;rough=.6;cc=.35;em=base*.22;}
  vec3 dif=env(vP,normalize(N+vec3(0.,.35,0.)),1.)*1.0+env(vP,N,1.)*.35;
  vec3 spec=env(vP,R,rough);
  float shade=ao*mix(.5,1.,smoothstep(-.6,.3,N.y));float f0=vK==0&&dot(base,vec3(1.))<.02?.1:.045;
  c=base*(1.-met)*dif*.9+base*met*(spec*.75+dif*.55);
  c=c*shade+env(vP,R,.05)*(f0+(1.-f0)*fr)*cc*mix(.35,1.,ao)*(uEnv==1?.6:1.);
  if(uMode>2.5)c=c*.08+vec3(.10,.28,.8)*pow(1.-max(dot(N,V),0.),3.)*.8; // ghost
  c+=em;c*=uFade*uDim;
  o=vec4(fogit(c,vP),1.);
}`;
const STAT_VS=HEAD+`layout(location=0)in vec3 aP;layout(location=1)in vec3 aN;layout(location=2)in vec4 aC;
out vec3 vP,vN;out vec4 vC;void main(){vec4 w=uM*vec4(aP,1.);vP=w.xyz;vN=mat3(uM)*aN;vC=aC;gl_Position=uVP*w;}`;
const STAT_FS=HEAD+ENV+`in vec3 vP,vN;in vec4 vC;out vec4 o;uniform float uEm;
void main(){vec3 N=normalize(vN),V=normalize(uEye-vP);if(dot(N,V)<0.)N=-N;
 vec3 c=vC.rgb*(vC.a*uEm+(1.-min(vC.a,1.))*(env(vP,N,1.)*1.2+env(vP,reflect(-V,N),.35)*.3));
 o=vec4(fogit(c*uDim,vP),1.);}`;
const FLAT_VS=HEAD+`layout(location=0)in vec2 aP;out vec2 vU;out vec3 vP;void main(){vec4 w=uM*vec4(aP,0.,1.);vU=aP+.5;vP=w.xyz;gl_Position=uVP*w;}`;
const FLAT_FS=HEAD+`in vec2 vU;in vec3 vP;out vec4 o;uniform int uKind;uniform vec4 uC;uniform sampler2D uTex;uniform vec4 uA;
vec3 fg(vec3 c){float f=1.-exp(-pow(distance(vP,uEye)*uFog.w,2.));return mix(c,uFog.rgb,f);}
void main(){
 if(uKind==0){float a=texture(uTex,vec2(vU.x,1.-vU.y)).a*uC.a;if(a<.004)discard;o=vec4(uC.rgb*a,a);return;}
 if(uKind==1){ // lit colour wall with panel seams
   vec2 p=vU*vec2(uA.x,uA.y);vec2 g=abs(fract(p/vec2(1.4,1.3)+.5)-.5)*vec2(1.4,1.3);
   float seam=smoothstep(.004,.016,min(g.x,g.y));
   vec2 q=(vU-vec2(.5,.62))*vec2(1.25,1.15);float l=exp(-dot(q,q)*2.6);
   vec3 col=uC.rgb;
   if(uA.z>.5){float s=vU.x*3.4+vU.y*1.3-1.35;float k=floor(s*3.);if(s>0.&&s<1.33)col=k<1.?vec3(.0,.22,.1):k<2.?vec3(.85):k<3.?vec3(.55,.01,.03):vec3(.02,.09,.35);else col=vec3(.42,.44,.47);}
   vec3 c=col*(.22+1.05*l)*mix(.72,1.,seam)*uC.a+vec3(.006);
   o=vec4(fg(c),1.);return;}
 if(uKind==2){ // corrugated wall with diagonal band
   float x=vU.x*uA.x,rib=.55+.45*sin(x*22.);float band=smoothstep(-.02,.02,vU.y-(.18+.42*(vU.x)))*smoothstep(.02,-.02,vU.y-(.52+.42*vU.x));
   vec2 q=(vU-vec2(uA.z,.42))*vec2(2.2,1.5);float l=exp(-dot(q,q)*1.4);
   vec3 c=mix(vec3(.028,.03,.035)*(.4+rib),uC.rgb*(.82+.18*rib),band)*(.10+1.05*l)*uC.a;o=vec4(fg(c),1.);return;}
 if(uKind==3){vec2 q=(vU-.5)*2.;float d=length(q);o=vec4(uC.rgb*uC.a*pow(max(0.,1.-d),2.),0.);return;} // glow add
 if(uKind==4){o=vec4(fg(uC.rgb),1.)*uC.a;return;} // solid
 if(uKind==5){float e=min(vU.y,1.);float a=uC.a*smoothstep(0.,.02,vU.x)*smoothstep(1.,.98,vU.x);o=vec4(uC.rgb*a*mix(uA.x,1.,vU.y),a*mix(uA.x,1.,vU.y));return;}
 if(uKind==6){vec2 q=vec2(vU.x-.5,vU.y);float w=mix(.05,.5,1.-vU.y);float a=smoothstep(w,w*.3,abs(q.x))*pow(vU.y,1.5);o=vec4(uC.rgb*uC.a*a,0.);return;}
}`;
const FLOOR_FS=HEAD+ENV+`in vec2 vU;in vec3 vP;out vec4 o;uniform sampler2D uRef;uniform vec2 uRes;uniform vec4 uC;uniform vec4 uF; // colour; refl, blur, tile, lines
uniform vec4 uSh[14];uniform int uNS;uniform vec4 uSpot[8];uniform int uNSp;
float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){
 vec2 p=vP.xz;vec3 V=normalize(uEye-vP);vec2 uv=gl_FragCoord.xy/uRes;
 float nn=n(p*1.3)*.6+n(p*5.)*.3+n(p*23.)*.1;
 float lod=uF.y*(.7+nn*.7);vec3 r=vec3(0.);float w=0.;
 for(int i=-3;i<=3;i++){float k=exp(-float(i*i)*.18);r+=k*textureLod(uRef,uv+vec2(0.,float(i)*.0035*uF.y),lod).rgb;w+=k;}
 r/=w;
 float fr=mix(.25,1.,pow(1.-max(V.y,0.),3.));
 vec3 base=uC.rgb*(uEnv==1?1.:uC.a)*(.82+.36*nn);
 if(uF.z>0.){vec2 g=abs(fract(p/uF.z+.5)-.5)*uF.z;float d=distance(vP,uEye);base*=mix(.55,1.,smoothstep(.006,.02+d*.002,min(g.x,g.y)));}
 float sh=1.;
 for(int i=0;i<uNS;i++){vec4 s=uSh[i];float yaw=floor(s.z)/100.,hl=fract(s.z)*10.;vec2 q=p-s.xy;float c=cos(yaw),t=sin(yaw);q=vec2(c*q.x-t*q.y,t*q.x+c*q.y);
  vec2 b=abs(q)-vec2(hl-.25,s.w-.22);float d=length(max(b,0.))+min(max(b.x,b.y),0.);sh*=mix(.06,1.,smoothstep(-.25,.42,d));}
 vec3 sp=vec3(0.);for(int i=0;i<uNSp;i++){vec2 q=(p-uSpot[i].xy)/uSpot[i].z;sp+=uSpot[i].w*exp(-dot(q,q)*2.2);}
 vec3 c=(base+sp*(.3+.7*nn))*sh+r*uF.x*fr*mix(.75,1.15,nn)*(uEnv==1?1.:mix(.5,1.,sh));
 o=vec4(fogit(c*uDim,vP),1.);
}`;
const AIR_VS=HEAD+`layout(location=0)in vec3 aP;layout(location=1)in vec3 aD;layout(location=2)in vec3 aS; // side,s,seed
uniform float uW;out float vS,vE,vSeed;void main(){vec4 w=uM*vec4(aP,1.);vec3 v=normalize(uEye-w.xyz);vec3 n=normalize(cross(aD,v));float d=distance(uEye,w.xyz);
 w.xyz+=n*aS.x*uW*d*(.6+aS.z);vS=aS.y;vE=aS.x;vSeed=aS.z;gl_Position=uVP*w;}`;
const AIR_FS=HEAD+`in float vS,vE,vSeed;out vec4 o;uniform float uPow;void main(){
 float k=fract(vS*1.3-uT*(.35+.25*vSeed)+vSeed*7.);float a=smoothstep(0.,.5,k)*smoothstep(1.,.93,k);a=.12+a*.95;
 a*=smoothstep(0.,.12,vS)*smoothstep(1.,.75,vS)*(1.-vE*vE);
 o=vec4(mix(vec3(.12,.35,1.),vec3(.7,.88,1.25),k)*a*uPow,0.);}`;
const QUAD_VS=`#version 300 es
out vec2 u;void main(){vec2 p=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);u=p*.5+.5;gl_Position=vec4(p,0.,1.);}`;
const DOWN_FS=`#version 300 es
precision highp float;in vec2 u;out vec4 o;uniform sampler2D t;uniform vec2 px;uniform float thr;void main(){vec4 c=texture(t,u)*4.+texture(t,u+px)+texture(t,u-px)+texture(t,u+vec2(px.x,-px.y))+texture(t,u-vec2(px.x,-px.y));c/=8.;
if(thr>0.){float l=max(c.r,max(c.g,c.b));c.rgb*=smoothstep(thr*.7,thr*1.6,l);c.rgb=min(c.rgb,vec3(6.));}if(any(isnan(c))||any(isinf(c)))c=vec4(0.);o=c;}`;
const UP_FS=`#version 300 es
precision highp float;in vec2 u;out vec4 o;uniform sampler2D t;uniform vec2 px;uniform float k;void main(){vec4 c=vec4(0.);
c+=texture(t,u+vec2(-px.x*2.,0.))+texture(t,u+vec2(px.x*2.,0.))+texture(t,u+vec2(0.,px.y*2.))+texture(t,u-vec2(0.,px.y*2.));
c+=2.*(texture(t,u+px)+texture(t,u-px)+texture(t,u+vec2(px.x,-px.y))+texture(t,u-vec2(px.x,-px.y)));o=c/12.*k;}`;
const COMP_FS=`#version 300 es
precision highp float;in vec2 u;out vec4 o;uniform sampler2D t,b;uniform vec4 k;// bloom, exposure, vignette, keepalpha
uniform float tm;float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
void main(){vec4 s=texture(t,u);if(any(isnan(s))||any(isinf(s)))s=vec4(0.,0.,0.,1.);vec3 c=s.rgb+texture(b,u).rgb*k.x;c*=k.y;vec2 q=u-.5;c*=1.-k.z*dot(q,q)*1.6;
c=clamp((c*(2.51*c+.03))/(c*(2.43*c+.59)+.14),0.,1.);c=pow(c,vec3(1./2.2));c+=(h(gl_FragCoord.xy+tm)-.5)/160.;
if(k.w>.5){float a=clamp(s.a,0.,1.);o=vec4(c,a);}else o=vec4(c,1.);}`;

function prog(vs,fs){
  const p=gl.createProgram();
  for(const[t,s]of[[gl.VERTEX_SHADER,vs],[gl.FRAGMENT_SHADER,fs]]){const h=gl.createShader(t);gl.shaderSource(h,s);gl.compileShader(h);gl.attachShader(p,h);p['s'+t]=h}
  gl.linkProgram(p);
  if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getShaderInfoLog(p['s'+gl.VERTEX_SHADER])+gl.getShaderInfoLog(p['s'+gl.FRAGMENT_SHADER])+gl.getProgramInfoLog(p));
  const u={},n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);
  for(let i=0;i<n;i++){const a=gl.getActiveUniform(p,i);u[a.name.replace('[0]','')]={l:gl.getUniformLocation(p,a.name),t:a.type,n:a.size}}
  return{p,u};
}
let cur=null;
function use(p,vals){if(cur!==p){gl.useProgram(p.p);cur=p}set(p,vals)}
function set(p,vals){for(const k in vals){const a=p.u[k];if(!a)continue;const v=vals[k];
  switch(a.t){case gl.FLOAT_MAT4:gl.uniformMatrix4fv(a.l,false,v);break;case gl.FLOAT_VEC4:gl.uniform4fv(a.l,v);break;case gl.FLOAT_VEC3:gl.uniform3fv(a.l,v);break;case gl.FLOAT_VEC2:gl.uniform2fv(a.l,v);break;case gl.FLOAT:gl.uniform1f(a.l,v);break;default:gl.uniform1i(a.l,v)}}}
function mesh(data,sizes,idx){
  const o={vao:gl.createVertexArray()};gl.bindVertexArray(o.vao);
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(data),gl.STATIC_DRAW);
  const st=sizes.reduce((a,b)=>a+b)*4;let of=0;sizes.forEach((s,i)=>{gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,s,gl.FLOAT,false,st,of);of+=s*4});
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint32Array(idx),gl.STATIC_DRAW);
  o.n=idx.length;gl.bindVertexArray(null);return o;
}
function draw(m){gl.bindVertexArray(m.vao);gl.drawElements(gl.TRIANGLES,m.n,gl.UNSIGNED_INT,0)}
function bindTex(unit,t){gl.activeTexture(gl.TEXTURE0+unit);gl.bindTexture(gl.TEXTURE_2D,t)}
function texFrom(canvas,old){
  const t=old||gl.createTexture();bindTex(0,t);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,canvas);gl.generateMipmap(gl.TEXTURE_2D);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
  if(ANISO)gl.texParameterf(gl.TEXTURE_2D,ANISO.TEXTURE_MAX_ANISOTROPY_EXT,8);return t;
}
function target(w,h,f=true,mip=false){
  const o={w,h,t:gl.createTexture(),f:gl.createFramebuffer()};bindTex(0,o.t);
  const F=f&&FLOAT;gl.texImage2D(gl.TEXTURE_2D,0,F?gl.RGBA16F:gl.RGBA8,w,h,0,gl.RGBA,F?gl.HALF_FLOAT:gl.UNSIGNED_BYTE,null);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,mip?gl.LINEAR_MIPMAP_LINEAR:gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
  gl.bindFramebuffer(gl.FRAMEBUFFER,o.f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,o.t,0);return o;
}
function targets(w,h){
  const o={w,h};const fmt=FLOAT?gl.RGBA16F:gl.RGBA8;
  const s=Math.min(4,gl.getInternalformatParameter(gl.RENDERBUFFER,fmt,gl.SAMPLES)[0]||0);
  o.ms=gl.createFramebuffer();o.rc=gl.createRenderbuffer();o.rd=gl.createRenderbuffer();
  gl.bindFramebuffer(gl.FRAMEBUFFER,o.ms);
  gl.bindRenderbuffer(gl.RENDERBUFFER,o.rc);gl.renderbufferStorageMultisample(gl.RENDERBUFFER,s,fmt,w,h);gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.RENDERBUFFER,o.rc);
  gl.bindRenderbuffer(gl.RENDERBUFFER,o.rd);gl.renderbufferStorageMultisample(gl.RENDERBUFFER,s,gl.DEPTH_COMPONENT24,w,h);gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.RENDERBUFFER,o.rd);
  o.col=target(w,h);const rw=Math.max(2,w>>1),rh=Math.max(2,h>>1);o.ref=target(rw,rh,true,true);
  o.refd=gl.createRenderbuffer();gl.bindRenderbuffer(gl.RENDERBUFFER,o.refd);gl.renderbufferStorage(gl.RENDERBUFFER,gl.DEPTH_COMPONENT24,rw,rh);
  gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.RENDERBUFFER,o.refd);
  o.b=[];let a=w,b=h;for(let i=0;i<5;i++){a=Math.max(2,a>>1);b=Math.max(2,b>>1);o.b.push(target(a,b))}
  o.free=()=>{for(const x of[o.col,o.ref,...o.b]){gl.deleteTexture(x.t);gl.deleteFramebuffer(x.f)}gl.deleteFramebuffer(o.ms);for(const r of[o.rc,o.rd,o.refd])gl.deleteRenderbuffer(r)};
  return o;
}
let P={},QUAD,EMPTY;
function initGL(){
  P={car:prog(CAR_VS,CAR_FS),stat:prog(STAT_VS,STAT_FS),flat:prog(FLAT_VS,FLAT_FS),floor:prog(FLAT_VS,FLOOR_FS),air:prog(AIR_VS,AIR_FS),down:prog(QUAD_VS,DOWN_FS),up:prog(QUAD_VS,UP_FS),comp:prog(QUAD_VS,COMP_FS)};
  QUAD=mesh([-.5,-.5,.5,-.5,.5,.5,-.5,.5],[2],[0,1,2,0,2,3]);EMPTY=gl.createVertexArray();
}
// scene: {eye,at,up,fov,env,fog:[r,g,b,d],bg,floor:{c,a,refl,blur,tile,shadows,spots},paint(G)}
function render(S,T,dst){
  const asp=T.w/T.h,Pm=M4.persp(S.fov,asp,S.near||.1,S.far||160),Vm=M4.look(S.eye,S.at,S.up);Pm[8]=S.sx||0;Pm[9]=S.sy||0;S.VP=M4.mul(Pm,Vm);S.asp=asp;
  const VP=M4.mul(Pm,Vm),VPr=M4.mul(VP,M4.trs([0,0,0],0,[1,-1,1]));
  const G=refl=>({uVP:refl?VPr:VP,uEye:refl?[S.eye[0],-S.eye[1],S.eye[2]]:S.eye,uT:S.t||0,uFog:S.fog,uEnv:S.env,uWall:S.wall||[99,0,0,0],uWallC:S.wallC||[0,0,0],uDim:S.dim==null?1:S.dim,uEm:1});
  gl.enable(gl.DEPTH_TEST);gl.depthMask(true);gl.disable(gl.BLEND);gl.disable(gl.SCISSOR_TEST);gl.disable(gl.CULL_FACE);
  const bg=S.bg||S.fog,al=S.alpha?0:1;
  if(S.floor){
    gl.bindFramebuffer(gl.FRAMEBUFFER,T.ref.f);gl.viewport(0,0,T.ref.w,T.ref.h);gl.clearColor(bg[0],bg[1],bg[2],1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
    gl.frontFace(gl.CW);S.paint(G(true),true);gl.frontFace(gl.CCW);bindTex(0,T.ref.t);gl.generateMipmap(gl.TEXTURE_2D);
  }
  gl.bindFramebuffer(gl.FRAMEBUFFER,T.ms);gl.viewport(0,0,T.w,T.h);gl.clearColor(bg[0]*al,bg[1]*al,bg[2]*al,al);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
  if(S.floor){
    const f=S.floor,sh=new Float32Array(56),sp=new Float32Array(32);let n=0;
    for(const s of(f.shadows||[]).slice(0,14)){let y=((s[2]%6.2832)+6.2832)%6.2832;sh.set([s[0],s[1],Math.round(y*100)+Math.min(.99,s[3]/10),s[4]],n++*4)}
    (f.spots||[]).slice(0,8).forEach((s,i)=>sp.set(s,i*4));
    use(P.floor,{...G(false),uM:M4.mul(M4.trs([f.x||0,0,f.z||0],0,[240,1,240]),M4.rot([1,0,0],-Math.PI/2)),uC:[...f.c,f.a==null?1:f.a],uF:[f.refl,f.blur,f.tile||0,0],uRes:[T.w,T.h],uSh:sh,uNS:n,uSpot:sp,uNSp:Math.min(8,(f.spots||[]).length),uRef:0});
    bindTex(0,T.ref.t);gl.enable(gl.POLYGON_OFFSET_FILL);gl.polygonOffset(1,1);draw(QUAD);gl.disable(gl.POLYGON_OFFSET_FILL);
  }
  S.paint(G(false),false);
  gl.bindFramebuffer(gl.READ_FRAMEBUFFER,T.ms);gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER,T.col.f);gl.blitFramebuffer(0,0,T.w,T.h,0,0,T.w,T.h,gl.COLOR_BUFFER_BIT,gl.NEAREST);
  gl.disable(gl.DEPTH_TEST);gl.depthMask(true);gl.bindVertexArray(EMPTY);
  let src=T.col;T.b.forEach((b,i)=>{gl.bindFramebuffer(gl.FRAMEBUFFER,b.f);gl.viewport(0,0,b.w,b.h);use(P.down,{t:0,px:[1/src.w,1/src.h],thr:i?0:(S.thr||1.1)});bindTex(0,src.t);gl.drawArrays(gl.TRIANGLES,0,3);src=b});
  gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE);
  for(let i=T.b.length-1;i>0;i--){const d=T.b[i-1],s=T.b[i];gl.bindFramebuffer(gl.FRAMEBUFFER,d.f);gl.viewport(0,0,d.w,d.h);use(P.up,{t:0,px:[.5/s.w,.5/s.h],k:.85});bindTex(0,s.t);gl.drawArrays(gl.TRIANGLES,0,3)}
  gl.disable(gl.BLEND);
  gl.bindFramebuffer(gl.FRAMEBUFFER,dst.f||null);
  gl.enable(gl.SCISSOR_TEST);gl.scissor(dst.x,Math.max(0,dst.y),dst.w,dst.h+Math.min(0,dst.y));gl.viewport(dst.x,dst.y,dst.w,dst.h);
  use(P.comp,{t:0,b:1,k:[S.bloom==null?.32:S.bloom,S.exp||1,S.vig==null?.5:S.vig,S.alpha?1:0],tm:(S.t||0)%7});bindTex(1,T.b[0].t);bindTex(0,T.col.t);gl.drawArrays(gl.TRIANGLES,0,3);
  gl.disable(gl.SCISSOR_TEST);
}
function flat(G,kind,m,c,a,tex,add){
  if(tex)bindTex(0,tex);use(P.flat,{...G,uM:m,uKind:kind,uC:c,uA:a||[1,1,0,0],uTex:0});
  const b=kind===0||kind===3||kind===5||kind===6||(kind===4&&c[3]<1);if(b){gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,add?gl.ONE:gl.ONE_MINUS_SRC_ALPHA);gl.depthMask(false)}
  draw(QUAD);if(b){gl.disable(gl.BLEND);gl.depthMask(true)}
}
// coloured boxes merged into one mesh; e>0 glows
function boxes(list){
  const d=[],ix=[];
  for(const b of list){
    const{p,s,c,e=0,m}=b;const F=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]];
    for(const n of F){const u=n[1]?[1,0,0]:[0,1,0],v=V.cross(n,u),k=d.length/10;
      for(const[a,q]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let o=[0,1,2].map(i=>(n[i]+u[i]*a+v[i]*q)*s[i]/2),nn=n;
        if(m){const r=(w)=>[m[0]*w[0]+m[4]*w[1]+m[8]*w[2],m[1]*w[0]+m[5]*w[1]+m[9]*w[2],m[2]*w[0]+m[6]*w[1]+m[10]*w[2]];o=r(o);nn=r(n)}
        d.push(o[0]+p[0],o[1]+p[1],o[2]+p[2],...nn,...c,e)}
      ix.push(k,k+1,k+2,k,k+2,k+3)}
  }
  return mesh(d,[3,3,4],ix);
}
const FONT="'Archivo','Archivo Black',Arial Black,sans-serif";
function textTex(txt,old){
  const c=document.createElement('canvas'),x=c.getContext('2d');const f='expanded 800 220px '+FONT;x.font=f;
  const w=Math.ceil(x.measureText(txt).width)+40;c.width=Math.min(2048,w);c.height=290;x.font=f;x.fillStyle='#fff';x.textBaseline='middle';
  if(w>2048)x.scale(2048/w,1);x.fillText(txt,20,150);
  const o=old||{};o.t=texFrom(c,o.t);o.a=w/290;return o;
}

function project(S,p){const m=S.VP,w=m[3]*p[0]+m[7]*p[1]+m[11]*p[2]+m[15];return[(m[0]*p[0]+m[4]*p[1]+m[8]*p[2]+m[12])/w*.5+.5,.5-(m[1]*p[0]+m[5]*p[1]+m[9]*p[2]+m[13])/w*.5]}
function floorHit(S,nx,ny){ // screen 0..1 -> point on y=0
  const z=V.norm(V.sub(S.eye,S.at)),x=V.norm(V.cross(S.up||[0,1,0],z)),y=V.cross(z,x),t=Math.tan(S.fov/2);
  const a=((nx*2-1)+(S.sx||0))*t*S.asp,b=((1-ny*2)+(S.sy||0))*t;const d=V.sub(V.add(V.mul(x,a),V.mul(y,b)),z);
  if(d[1]>-.02)return null;const k=-S.eye[1]/d[1];return V.add(S.eye,V.mul(d,k));}
