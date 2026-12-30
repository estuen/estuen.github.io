// KULÜBE üç boyutlu maç: çizici. Dış kitaplık yok, düz WebGL. Sahneyi, oyuncu bedenini ve duruşlarını çizer.
// Kimin nereye koştuğunu ucoyun.js söyler. Maç sonucuna ve rnd'ye dokunmaz.
// Eksen: x sahanın boyu (ev sahibi +x'e hücum eder), z eni (kamera +z tarafında), y yukarı; birim metre.
const UCM=(()=>{
/* ---- matris ---- */
const pers=(fy,a,n,f)=>{const t=1/Math.tan(fy/2);return[t/a,0,0,0,0,t,0,0,0,0,(f+n)/(n-f),-1,0,0,2*f*n/(n-f),0]};
const carp=(a,b)=>{const o=new Float32Array(16);for(let c=0;c<4;c++)for(let r=0;r<4;r++)o[c*4+r]=a[r]*b[c*4]+a[4+r]*b[c*4+1]+a[8+r]*b[c*4+2]+a[12+r]*b[c*4+3];return o};
const norm=v=>{const l=Math.hypot(v[0],v[1],v[2])||1;return[v[0]/l,v[1]/l,v[2]/l]},cap=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],nok=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
const bak=(e,h)=>{const z=norm([e[0]-h[0],e[1]-h[1],e[2]-h[2]]),x=norm(cap([0,1,0],z)),y=cap(z,x);return[x[0],y[0],z[0],0,x[1],y[1],z[1],0,x[2],y[2],z[2],0,-nok(x,e),-nok(y,e),-nok(z,e),1]};
const rnk=h=>[1,3,5].map(i=>parseInt(h.substr(i,2),16)/255);

/* ---- gölgelendiriciler ---- */
const ISIK=`uniform vec3 uL;uniform vec3 uGok;uniform vec3 uYer;uniform vec3 uGun;
vec3 isik(vec3 n,vec3 c){float d=max(dot(n,uL),0.);return c*(mix(uYer,uGok,n.y*.5+.5)+uGun*d);}`;
const VS={
beden:`attribute vec3 aP;attribute vec3 aN;attribute vec4 aB;uniform vec4 uB[39];uniform mat4 uV;uniform float uS;uniform vec3 uC[8];uniform vec3 uL;varying vec3 vN;varying vec3 vC;varying vec3 vP;varying float vK;
void main(){int i=int(aB.x+.5)*3;int j=int(aB.y+.5)*3;vec4 p=vec4(aP,1.);vec4 a=mix(uB[i],uB[j],aB.z);vec4 b=mix(uB[i+1],uB[j+1],aB.z);vec4 c=mix(uB[i+2],uB[j+2],aB.z);vec3 w=vec3(dot(a,p),dot(b,p),dot(c,p));
vN=vec3(dot(a.xyz,aN),dot(b.xyz,aN),dot(c.xyz,aN));if(uS>0.){w.xz-=uL.xz/uL.y*max(w.y,0.);w.y=.02;}vC=uC[int(aB.w+.5)];vK=aB.w;vP=aP;gl_Position=uV*vec4(w,1.);}`,
duz:`attribute vec3 aP;attribute vec3 aN;attribute vec3 aC;uniform mat4 uV;varying vec3 vN;varying vec3 vC;void main(){vN=aN;vC=aC;gl_Position=uV*vec4(aP,1.);}`,
kap:`attribute vec3 aP;attribute vec2 aU;uniform mat4 uV;varying vec2 vU;varying vec3 vP;void main(){vU=aU;vP=aP;gl_Position=uV*vec4(aP,1.);}`,
gok:`attribute vec3 aP;varying float vY;void main(){vY=aP.y;gl_Position=vec4(aP.xy,.9999,1.);}`,
top:`attribute vec3 aP;uniform mat4 uV;uniform vec3 uO;uniform vec4 uD;uniform float uS;uniform float uR;uniform vec3 uL;varying vec3 vN;varying vec3 vQ;
void main(){float c=cos(uD.w);float s=sin(uD.w);vec3 k=uD.xyz;vec3 r=aP*c+cross(k,aP)*s+k*dot(k,aP)*(1.-c);vN=r;vQ=aP;vec3 w=uO+r*uR;if(uS>0.){w.xz-=uL.xz/uL.y*max(w.y,0.);w.y=.02;}gl_Position=uV*vec4(w,1.);}`};
const FS={
beden:ISIK+`uniform float uS;uniform sampler2D uT;uniform vec4 uNo;uniform vec4 uDs;varying vec3 vN;varying vec3 vC;varying vec3 vP;varying float vK;
void main(){if(uS>0.){gl_FragColor=vec4(0.,0.,0.,uS);return;}vec3 c=vC;
if(vK>.5&&vK<1.5){if(uDs.w>1.5){if(vP.x>0.)c=uDs.rgb;}else if(uDs.w>.5){float s=abs(fract(vP.x/.13+.25)-.5);c=mix(c,uDs.rgb,smoothstep(.23,.27,s));}
if(vP.z<0.){vec2 u=vec2(.5-vP.x/.3,1.-(vP.y-1.1)/.31);if(u.x>0.&&u.x<1.&&u.y>0.&&u.y<1.){vec4 t=texture2D(uT,uNo.xy+u*uNo.zw);c=mix(c,t.rgb,t.a);}}}
if(vK<.5&&vP.z>.06&&vP.y>1.6){float e=length(vec2((abs(vP.x)-.032)*1.,(vP.y-1.672)*1.3));c=mix(vec3(.12,.09,.08),c,smoothstep(.008,.013,e));}
gl_FragColor=vec4(isik(normalize(vN),c),1.);}`,
duz:ISIK+`varying vec3 vN;varying vec3 vC;void main(){gl_FragColor=vec4(isik(normalize(vN),vC),1.);}`,
kap:`uniform sampler2D uT;uniform vec4 uE;uniform float uZ;varying vec2 vU;varying vec3 vP;void main(){vec2 u=vU;float k=floor(u.x*16.);if(uE.x>0.)u.y+=uE.x*abs(sin(uZ*7.+fract(sin(k*12.9)*437.)*6.28))/16.;u.x+=uE.y*uZ;vec4 t=texture2D(uT,u);gl_FragColor=vec4(t.rgb*uE.z,1.);}`,
gok:`uniform vec3 uA;uniform vec3 uB;varying float vY;void main(){gl_FragColor=vec4(mix(uA,uB,clamp(vY*.5+.5,0.,1.)),1.);}`,
cim:`uniform vec3 uGun;uniform vec3 uGok;uniform float uGece;varying vec3 vP;varying vec2 vU;
float kt(vec2 p,vec2 h){vec2 d=abs(p)-h;return abs(length(max(d,0.))+min(max(d.x,d.y),0.));}
float hs(vec2 p){return fract(sin(dot(p,vec2(12.7,31.1)))*4375.5);}
float gr(vec2 p){vec2 i=floor(p);vec2 f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1.,0.)),f.x),mix(hs(i+vec2(0.,1.)),hs(i+vec2(1.,1.)),f.x),f.y);}
void main(){vec2 p=vP.xz;float px=length(fwidth(p))*.6+.004;vec2 a=abs(p);
float d=kt(p,vec2(52.5,34.));if(a.y<34.)d=min(d,a.x);d=min(d,abs(length(p)-9.15));d=min(d,max(length(p)-.14,0.));
d=min(d,kt(a-vec2(44.25,0.),vec2(8.25,20.16)));d=min(d,kt(a-vec2(49.75,0.),vec2(2.75,9.16)));float o=length(a-vec2(41.5,0.));d=min(d,max(o-.12,0.));if(a.x<36.)d=min(d,abs(o-9.15));if(a.x<52.5&&a.y<34.)d=min(d,abs(length(a-vec2(52.5,34.))-1.));
float s=step(.5,fract((p.x+52.5)/10.5));float e=step(.5,fract((p.y+34.)/17.));bool ic=a.x<55.5&&a.y<37.;vec3 c=mix(vec3(.17,.385,.13),vec3(.212,.448,.158),s);c*=ic?1.+.035*(e-.5):.8;
float w=1.-smoothstep(.02,.12,px);c*=.93+.1*gr(p*.55)+.12*(gr(p*vec2(9.,5.))-.5)*w;
if(a.x>57.||a.y>38.5)c=vec3(.13,.14,.16);
float l=clamp((.065-d)/px+.5,0.,1.);if(ic)c=mix(c,vec3(.93,.96,.93),l*.92);
float g=1.;if(uGece>.5)g=.93+.13*cos(p.x*.09)*cos(p.y*.11);gl_FragColor=vec4(c*(uGok+uGun*.86)*g,1.);}`,
file:`varying vec2 vU;varying vec3 vP;void main(){vec2 g=abs(fract(vU)-.5);float px=length(fwidth(vU))*.55+.01;float l=clamp((max(g.x,g.y)-.5+.07)/px+.5,0.,1.);gl_FragColor=vec4(.95,.96,.97,max(l*.75,.1));}`,
top:ISIK+`uniform float uS;varying vec3 vN;varying vec3 vQ;void main(){if(uS>0.){gl_FragColor=vec4(0.,0.,0.,uS);return;}vec3 q=normalize(vQ);float m=0.;vec3 a=abs(q);float f=.8507;float g=.5257;m=max(m,a.x*f+a.y*g);m=max(m,a.y*f+a.z*g);m=max(m,a.z*f+a.x*g);vec3 c=mix(vec3(.97),vec3(.1,.11,.13),smoothstep(.925,.94,m));gl_FragColor=vec4(isik(normalize(vN),c)*1.08,1.);}`};

/* ---- oyuncu bedeni: halkalardan örülü, 13 kemikli. Halka: [y, cx, cz, rx, rz, kemik1, kemik2, pay, renk, eğim] ---- */
/* kemikler: 0 leğen 1 göğüs 2 baş 3-4 sol kol 5-6 sağ kol 7-9 sol bacak 10-12 sağ bacak */
const EK=[[0,.95,0],[0,1.05,0],[0,1.52,0],[.2,1.43,0],[.215,1.16,0],[-.2,1.43,0],[-.215,1.16,0],[.095,.92,0],[.1,.5,0],[.1,.09,0],[-.095,.92,0],[-.1,.5,0],[-.1,.09,0]],EB=[-1,0,1,1,3,1,5,0,7,8,0,10,11];
function bedenKur(){const P=[],N=[],B=[],I=[],S=12;
 const boru=(L,ek)=>{const nr=L.map((r,k)=>{const a=L[Math.max(0,k-1)],b=L[Math.min(L.length-1,k+1)],dy=ek==='z'?b[2]-a[2]:b[0]-a[0],dr=(b[3]+b[4]-a[3]-a[4])/2;return[dr,dy]});
  for(let k=0;k<L.length-1;k++){const t=P.length/3;for(const q of [k,k+1]){const r=L[q],[dr,dy]=nr[q];for(let s=0;s<=S;s++){const f=s/S*Math.PI*2,c=Math.cos(f),n=Math.sin(f);let p,m;if(ek==='z'){p=[r[1]+c*r[3],r[0]+n*r[4],r[2]];m=[c/(r[3]+.01),n/(r[4]+.01),0];const u=Math.hypot(m[0],m[1])||1,z=dy>0?-dr/Math.max(dy,.004):0;m=norm([m[0]/u,m[1]/u,z])}else{p=[r[1]+c*r[3],r[0]+(r[9]||0)*n,r[2]+n*r[4]];m=[c/(r[3]+.01),0,n/(r[4]+.01)];const u=Math.hypot(m[0],m[2])||1,z=Math.abs(dy)>.002?-dr/dy:(dr<0?3:-3);m=norm([m[0]/u,z,m[2]/u])}
     P.push(...p);N.push(...m);B.push(r[5],r[6],r[7],L[k][8])}}
   for(let s=0;s<S;s++){const a=t+s,b=a+1,c=a+S+1,d=c+1;I.push(a,c,b,b,c,d)}}};
 /* gövde */
 boru([[.8,0,0,.1,.09,0,0,0,2],[.84,0,0,.168,.118,0,0,0,2],[.94,0,0,.174,.124,0,0,0,2],[1,0,0,.165,.118,0,0,0,2]]);
 boru([[.93,0,0,.182,.134,0,0,0,1],[1.03,0,0,.172,.126,0,1,.5,1],[1.14,0,0,.178,.126,1,1,0,1],[1.27,0,.004,.2,.134,1,1,0,1],[1.37,0,.002,.205,.126,1,1,0,1],[1.44,0,0,.178,.106,1,1,0,1],[1.485,0,0,.105,.08,1,1,0,1],[1.5,0,0,.066,.066,1,1,0,6],[1.515,0,0,.058,.058,1,1,0,6]]);
 boru([[1.47,0,0,.053,.055,1,1,0,0],[1.53,0,0,.051,.054,1,2,.6,0],[1.555,0,.008,.055,.066,2,2,0,0],[1.585,0,.014,.068,.084,2,2,0,0],[1.63,0,.01,.078,.094,2,2,0,0],[1.69,0,.004,.082,.1,2,2,0,0],[1.74,0,0,.077,.095,2,2,0,0],[1.78,0,-.004,.05,.062,2,2,0,0],[1.795,0,-.004,.004,.004,2,2,0,0]]);
 boru([[1.66,0,-.014,.078,.088,2,2,0,5,.055],[1.7,0,-.012,.09,.103,2,2,0,5,.045],[1.75,0,-.01,.086,.102,2,2,0,5,.02],[1.79,0,-.008,.06,.074,2,2,0,5],[1.812,0,-.008,.004,.004,2,2,0,5]]);
 for(const y of [1,-1]){const a=y>0?3:5,f=a+1,t=y>0?7:10,k=t+1,b=t+2,x=.205*y,X=.098*y;
  boru([[1.475,.17*y,0,.02,.03,1,a,.5,1],[1.45,.19*y,0,.06,.064,1,a,.6,1],[1.4,x,0,.066,.07,a,a,0,1],[1.3,x,0,.064,.066,a,a,0,1],[1.235,x,0,.064,.066,a,a,0,6],[1.215,x,0,.063,.065,a,a,0,6]]);
  boru([[1.25,x,0,.045,.047,a,a,0,0],[1.19,x,0,.042,.043,a,f,.25,0],[1.15,x,0,.04,.042,a,f,.7,0],[1.08,x,.003,.041,.043,f,f,0,0],[.95,x,.006,.028,.03,f,f,0,0],[.925,x,.006,.027,.032,f,f,0,7],[.88,x,.01,.026,.043,f,f,0,7],[.82,x,.012,.018,.034,f,f,0,7],[.8,x,.012,.003,.006,f,f,0,7]]);
  boru([[.95,.08*y,0,.085,.1,0,t,.4,2],[.86,X,0,.098,.112,0,t,.8,2],[.74,X,0,.1,.11,t,t,0,2],[.63,X,0,.1,.108,t,t,0,2],[.625,X,0,.09,.098,t,t,0,2]]);
  boru([[.7,X,0,.076,.084,t,t,0,0],[.58,X,.002,.064,.07,t,t,0,0],[.51,X,.006,.056,.062,t,k,.4,0],[.45,X,.004,.053,.056,t,k,.85,0]]);
  boru([[.46,X,.004,.054,.057,t,k,.85,6],[.435,X,.002,.056,.06,k,k,0,6],[.42,X,0,.056,.061,k,k,0,3],[.34,X,-.008,.06,.066,k,k,0,3],[.2,X,-.002,.044,.047,k,k,0,3],[.09,X,0,.04,.044,k,b,.6,3]]);
  boru([[.075,X,-.085,.02,.03,b,b,0,4],[.068,X,-.07,.038,.062,b,b,0,4],[.066,X,-.01,.043,.064,b,b,0,4],[.052,X,.06,.048,.05,b,b,0,4],[.042,X,.13,.047,.038,b,b,0,4],[.034,X,.175,.032,.026,b,b,0,4],[.03,X,.195,.004,.006,b,b,0,4]],'z')}
 return{P,N,B,I}}

/* ---- duruş: kemik açıları. İleri salınım artı ---- */
const kf=(t,L)=>{if(t<=L[0][0])return L[0][1];for(let i=1;i<L.length;i++)if(t<=L[i][0]){let k=(t-L[i-1][0])/(L[i][0]-L[i-1][0]);k=k*k*(3-2*k);return L[i-1][1]+(L[i][1]-L[i-1][1])*k}return L[L.length-1][1]};
/* sıra: 0 eğilme 1 yatma 2 bel 3 bel dönüş 4 baş 5 sol kol ileri 6 sol kol yana 7 sol dirsek 8-10 sağ kol 11 sol but 12 sol but yana 13 sol diz 14 sağ but 15 yana 16 sağ diz 17 yerden yükseklik (eksi: yere bas) */
const AC=new Float32Array(18),AH=new Float32Array(18);
const td=(t,a,b)=>kf(t,[[0,0],[a,1],[b,1],[1,0]]);
const HAR={ /* süre, hedef açılar (t 0-1) */
 kart:[2.2,(t,o)=>{const k=td(t,.12,.86);o[8]=3*k;o[9]=.08;o[10]=.12;o[5]=.1;o[4]=-.05}],
 yat:[4.4,(t,o,y,z)=>{const k=td(t,.07,.76),s=Math.sin(z*3.1);o[0]=1.45*k;o[2]=-.15*k;o[4]=-.3*k;o[5]=1.5*k;o[8]=1.2*k;o[6]=o[9]=.45;o[7]=1.5*k;o[10]=1.7*k;o[11]=(.5+.15*s)*k;o[14]=.2*k;o[13]=(1.5+.2*s)*k;o[16]=.6*k}],
 plase:[.52,(t,o)=>{o[0]=.06;o[1]=.1;o[3]=kf(t,[[0,0],[.35,-.45],[.6,.4],[1,.05]]);o[14]=kf(t,[[0,0],[.35,-.6],[.5,.5],[.7,.85],[1,.1]]);o[15]=kf(t,[[0,0],[.35,.35],[.7,.25],[1,0]]);o[16]=kf(t,[[0,.3],[.35,1],[.5,.15],[1,.25]]);o[11]=.08;o[13]=.3;o[5]=kf(t,[[0,0],[.35,.5],[.7,-.3],[1,0]]);o[6]=.7;o[9]=.6;o[7]=o[10]=.45}],
 vole:[.62,(t,o)=>{const k=td(t,.4,.6);o[0]=-.32*k;o[1]=.34*k;o[3]=kf(t,[[0,0],[.3,-.5],[.6,.5],[1,0]]);o[14]=kf(t,[[0,0],[.28,-.4],[.45,1.15],[.62,1.5],[1,.1]]);o[15]=.35*k;o[16]=kf(t,[[0,.4],[.28,1.5],[.45,.1],[1,.3]]);o[11]=-.1;o[13]=.35;o[6]=o[9]=1.05*k;o[5]=.4*k;o[8]=-.4*k;o[7]=o[10]=.3;o[17]=.12*k}],
 kontrol:[.5,(t,o)=>{const k=td(t,.25,.55);o[0]=.1;o[14]=.62*k;o[15]=.28*k;o[16]=.55*k;o[11]=-.08;o[13]=.42;o[6]=o[9]=.5*k+.1;o[7]=o[10]=.6;o[4]=.3*k}],
 gogus:[.62,(t,o)=>{const k=td(t,.25,.5);o[0]=-.12*k;o[2]=-.42*k;o[4]=.35*k;o[5]=o[8]=.35*k;o[6]=o[9]=.95*k+.1;o[7]=o[10]=.95;o[13]=o[16]=.5*k;o[11]=o[14]=.2*k;o[17]=.06*k}],
 calim:[.78,(t,o)=>{const s=Math.sin(t*6.283),k=Math.sin(t*3.1416);o[0]=.2*k;o[1]=.2*s;o[3]=.5*s;o[14]=.55*k;o[15]=.5*k*(s>0?1:-.2);o[16]=.55;o[11]=.1;o[12]=.3*k*(s<0?1:.2);o[13]=.6;o[6]=.75*k;o[9]=.75*k;o[7]=o[10]=.7}],
 dus:[2,(t,o)=>{const k=td(t,.14,.62);o[0]=1.45*k;o[2]=-.2*k;o[4]=-.45*k;o[5]=1.9*k;o[8]=1.6*k;o[6]=o[9]=.35;o[7]=1.1*k;o[10]=.7*k;o[11]=.1;o[14]=.35*k;o[13]=.4*k;o[16]=.95*k}],
 itiraz:[1.7,(t,o)=>{const k=td(t,.15,.75);o[4]=-.12*k;o[5]=o[8]=.55*k;o[6]=o[9]=.85*k;o[7]=o[10]=1*k}],
 alkis:[1.8,(t,o,y,z)=>{const k=td(t,.12,.85),s=Math.sin(z*17);o[5]=o[8]=1.75*k;o[6]=o[9]=(.04+.16*s)*k;o[7]=o[10]=.75*k;o[4]=-.1}],
 el:[1.4,(t,o)=>{const k=td(t,.15,.75);o[8]=2.75*k;o[9]=.15;o[10]=.2;o[5]=.15}],
 isaret:[1.3,(t,o)=>{const k=td(t,.18,.7);o[8]=1.5*k;o[9]=.2*k;o[10]=.1;o[3]=.15*k}],
 bel:[2.6,(t,o)=>{const k=td(t,.12,.88);o[5]=o[8]=-.42*k;o[6]=o[9]=.72*k;o[7]=o[10]=1.5*k;o[4]=.08}],
 esne:[2.2,(t,o)=>{const k=td(t,.25,.75);o[0]=.06;o[2]=1.05*k;o[4]=-.2*k;o[5]=o[8]=.75*k;o[7]=o[10]=.2;o[13]=o[16]=.25*k}],
 degaj:[.85,(t,o)=>{o[0]=kf(t,[[0,.1],[.4,-.22],[.65,.2],[1,.05]]);o[3]=kf(t,[[0,0],[.4,-.45],[.6,.35],[1,0]]);o[14]=kf(t,[[0,0],[.4,-1.05],[.52,.55],[.7,1.45],[1,.1]]);o[16]=kf(t,[[0,.3],[.4,1.5],[.53,.08],[1,.3]]);o[11]=.1;o[13]=.3;o[5]=kf(t,[[0,0],[.4,.9],[.7,-.4],[1,0]]);o[6]=.95;o[9]=.75;o[7]=o[10]=.35}],
 elat:[.85,(t,o)=>{o[0]=kf(t,[[0,0],[.4,-.15],[.65,.25],[1,.05]]);o[3]=kf(t,[[0,0],[.4,-.5],[.65,.4],[1,0]]);o[8]=kf(t,[[0,.4],[.4,3],[.62,1.7],[1,.2]]);o[10]=kf(t,[[0,1],[.4,.7],[.62,.1],[1,.3]]);o[9]=.2;o[5]=kf(t,[[0,.4],[.4,1.2],[1,0]]);o[6]=.4;o[11]=kf(t,[[0,0],[.5,.5],[1,.1]]);o[14]=-.25;o[13]=.25;o[16]=.4}],
 diz:[9,(t,o,y,z)=>{o[0]=-.3;o[2]=-.15;o[4]=-.2;o[11]=o[14]=.32;o[12]=o[15]=.2;o[13]=o[16]=2.25;const s=Math.sin(z*5+y);o[5]=o[8]=.9+.15*s;o[6]=o[9]=1.35;o[7]=o[10]=.35}],
 ucak:[9,(t,o,y,z)=>{const s=Math.sin(z*3.2+y);o[1]=.2*s;o[5]=o[8]=.1;o[6]=1.5-.25*s;o[9]=1.5+.25*s;o[7]=o[10]=.08;o[4]=-.1}],
 yumruk:[9,(t,o,y,z)=>{const s=Math.sin(z*7+y);o[8]=2.45+.45*s;o[9]=.15;o[10]=.5-.35*s;o[5]=.5;o[6]=.35;o[7]=1.7;o[2]=-.1;o[11]=.1;o[14]=.1;o[13]=o[16]=.25+.3*Math.max(0,-s);o[17]=.34*Math.max(0,s)}],
 vur:[.55,(t,o)=>{o[0]=kf(t,[[0,.05],[.3,-.08],[.6,.16],[1,.05]]);o[3]=kf(t,[[0,0],[.3,-.35],[.55,.3],[1,0]]);o[14]=kf(t,[[0,0],[.3,-.85],[.45,.55],[.65,1.15],[1,.1]]);o[16]=kf(t,[[0,.3],[.3,1.35],[.46,.12],[.7,.15],[1,.3]]);o[11]=.12;o[13]=.28;o[5]=kf(t,[[0,0],[.3,.7],[.6,-.3],[1,0]]);o[6]=.75;o[8]=kf(t,[[0,0],[.3,-.7],[.6,.5],[1,0]]);o[10]=.5;o[9]=.55;o[7]=.5}],
 pas:[.42,(t,o)=>{o[0]=.08;o[14]=kf(t,[[0,0],[.35,-.45],[.55,.55],[1,.05]]);o[16]=kf(t,[[0,.3],[.35,.8],[.55,.1],[1,.25]]);o[15]=.2;o[11]=.08;o[13]=.22;o[5]=kf(t,[[0,.1],[.35,.4],[1,0]]);o[6]=.4;o[8]=-.2;o[9]=.35;o[7]=o[10]=.5}],
 kafa:[.75,(t,o)=>{o[2]=kf(t,[[0,0],[.38,-.4],[.55,.45],[1,.05]]);o[4]=kf(t,[[0,0],[.38,-.35],[.55,.4],[1,0]]);o[5]=o[8]=kf(t,[[0,0],[.35,.9],[.6,-.2],[1,0]]);o[6]=o[9]=.7;o[7]=o[10]=1.1;o[11]=kf(t,[[0,.2],[.4,-.2],[1,.1]]);o[14]=kf(t,[[0,.2],[.4,-.35],[1,.1]]);o[13]=o[16]=kf(t,[[0,.7],[.4,.9],[.8,.2],[1,.4]]);o[17]=kf(t,[[0,0],[.45,.55],[.9,0],[1,0]])}],
 tac:[.9,(t,o)=>{o[5]=o[8]=kf(t,[[0,2.9],[.45,3.3],[.62,2.1],[1,1]]);o[6]=o[9]=-.12;o[7]=o[10]=kf(t,[[0,1],[.45,1.6],[.62,.2],[1,.3]]);o[2]=kf(t,[[0,0],[.45,-.35],[.65,.3],[1,.1]]);o[11]=.25;o[14]=-.2;o[13]=.15;o[16]=.3}],
 kay:[.95,(t,o)=>{const k=kf(t,[[0,0],[.25,1],[.7,1],[1,0]]);o[0]=-.95*k;o[2]=.45*k;o[4]=.3*k;o[14]=1.35*k;o[16]=.1;o[11]=.75*k;o[13]=1.7*k;o[5]=-.6*k;o[6]=.8*k;o[8]=-.2*k;o[9]=.9*k;o[17]=0}],
 ayak:[.45,(t,o)=>{const k=kf(t,[[0,0],[.4,1],[1,0]]);o[0]=.1;o[14]=.8*k;o[16]=.25;o[15]=.2*k;o[11]=-.1;o[13]=.4;o[6]=o[9]=.6*k;o[7]=o[10]=.6}],
 uc:[1.7,(t,o,y)=>{const k=kf(t,[[0,0],[.16,1],[.7,1],[1,0]]);o[1]=1.42*k*y;o[5]=o[8]=2.75*k+.4*(1-k);o[6]=o[9]=.12+.2*(1-k);o[7]=o[10]=.25;o[11]=(y>0?.6:.1)*k;o[14]=(y>0?.1:.6)*k;o[13]=(y>0?1.1:.25)*k;o[16]=(y>0?.25:1.1)*k;o[17]=kf(t,[[0,0],[.13,.55],[.3,.02],[1,0]])}],
 tut:[1.2,(t,o)=>{const k=kf(t,[[0,0],[.15,1],[.7,1],[1,0]]);o[0]=.3*k;o[5]=o[8]=1.25*k;o[6]=o[9]=-.12;o[7]=o[10]=.9*k;o[11]=o[14]=.5*k;o[13]=o[16]=.9*k}],
 hazir:[9,(t,o)=>{o[0]=.28;o[5]=o[8]=.75;o[6]=o[9]=.35;o[7]=o[10]=.7;o[11]=o[14]=.55;o[12]=o[15]=.18;o[13]=o[16]=1}],
 sev:[9,(t,o,y,z)=>{const s=Math.sin(z*9+y*5);o[5]=o[8]=2.5+.25*s;o[6]=o[9]=.5;o[7]=o[10]=.35;o[2]=-.12;o[4]=-.15}],
 kucak:[9,(t,o,y,z)=>{const s=Math.sin(z*7+y*3);o[0]=.12;o[5]=o[8]=1.5;o[6]=o[9]=.35;o[7]=o[10]=.5+.2*s;o[13]=o[16]=.25+.2*Math.max(0,s);o[17]=.1*Math.max(0,s)}],
 uzul:[9,(t,o)=>{o[2]=.18;o[4]=.35;o[5]=o[8]=2.35;o[6]=o[9]=.55;o[7]=o[10]=2.2}]};
/* p: x z y h(yön) ph(adım) v(hız) a(hareket adı) at(geçen sn) ay(taraf) w(ağırlık) b(boy) */
let olc=1;const GR=Array.from({length:13},()=>new Float32Array(12)),MX=new Float32Array(12);
const cocuk=(o,p,x,y,z,ax,ay,az)=>{const ca=Math.cos(ax),sa=Math.sin(ax),cb=Math.cos(ay),sb=Math.sin(ay),cc=Math.cos(az),sc=Math.sin(az);
 /* R = Ry*Rx*Rz */
 const r0=cb*cc+sb*sa*sc,r1=-cb*sc+sb*sa*cc,r2=sb*ca,r3=ca*sc,r4=ca*cc,r5=-sa,r6=-sb*cc+cb*sa*sc,r7=sb*sc+cb*sa*cc,r8=cb*ca;
 for(let i=0;i<3;i++){const a=p[i*4],b=p[i*4+1],c=p[i*4+2],d=p[i*4+3];o[i*4]=a*r0+b*r3+c*r6;o[i*4+1]=a*r1+b*r4+c*r7;o[i*4+2]=a*r2+b*r5+c*r8;o[i*4+3]=a*x+b*y+c*z+d}};
function durus(p,out,zaman){const A=Math.min(1,Math.abs(p.v)/7.5),s0=Math.sin(p.ph),c=Math.cos(p.ph),o=AC,vf=p.vf===undefined?1:p.vf,vs=p.vs||0,s=s0*vf,st=p.st||[1,1,0],hz_=Math.abs(p.v),am=Math.min(.95,(1.15+.42*hz_)/5.4)*Math.min(1,hz_/.8),yr=Math.min(1,hz_/1.2);
 o.fill(0);o[0]=.05+(.17+st[2])*A*vf+(p.jk?.14:0)+(p.li||0)*.024;o[1]=-(p.ly||0)*.032;o[2]=.04;o[3]=-(.08*yr+.14*A)*s;o[4]=-.12*A;
 const kd=(.6*yr+1.2*A*st[0])*(vf<0?.6:1);o[11]=am*st[0]*s+.2*A;o[14]=-am*st[0]*s+.2*A;o[13]=.1+.25*A+kd*Math.max(0,c)+(p.jk?.3:0);o[16]=.1+.25*A+kd*Math.max(0,-c)+(p.jk?.3:0);if(p.jk){o[11]+=.2;o[14]+=.2}
 o[5]=-am*1.05*st[1]*s;o[8]=am*1.05*st[1]*s;o[6]=o[9]=.13+.06*A+(p.jk?.35:0);o[7]=o[10]=.22+(A<.35?1.1:1.45)*A*st[1];if(vs){const w=Math.abs(vs)*am*1.1;o[12]+=w*Math.max(0,s0);o[15]+=w*Math.max(0,-s0)}
 if(A<.12){const n=Math.sin(zaman*1.4+p.no*1.7);o[2]+=.02*n;o[5]+=.04*n;o[8]-=.04*n;o[12]+=.05;o[15]+=.05}
 o[17]=.05*A*Math.abs(c);
 if(p.a&&HAR[p.a]){const H=HAR[p.a],t=Math.min(1,p.at/H[0]),e=H[0]>5?Math.min(1,p.at/.25):Math.min(1,p.at/.09)*Math.min(1,(H[0]-p.at)/.14);if(e>0){AH.fill(0);AH[4]=0;H[1](t,AH,p.ay||0,zaman);
   const bacak=H[0]>5&&(p.a==='sev'||p.a==='uzul'||p.a==='ucak')?0:H[0]<5&&/^(itiraz|alkis|el|isaret|bel|gogus|elat)$/.test(p.a)?e*(1-A):p.a==='tut'||p.a==='hazir'||p.a==='kucak'?e*(1-A):e;for(let i=0;i<18;i++){const w=i>=11&&i<=17?bacak:e;o[i]+=(AH[i]-o[i])*w}}}
 const b=p.b*olc,sh=Math.sin(p.h)*b,ch=Math.cos(p.h)*b;MX[0]=ch;MX[1]=0;MX[2]=sh;MX[3]=0;MX[4]=0;MX[5]=b;MX[6]=0;MX[7]=0;MX[8]=-sh;MX[9]=0;MX[10]=ch;MX[11]=0;
 cocuk(GR[0],MX,0,0,0,o[0],0,o[1]);const D=(k,ax,ay,az)=>{const q=EB[k];cocuk(GR[k],GR[q],EK[k][0]-EK[q][0],EK[k][1]-EK[q][1],EK[k][2]-EK[q][2],ax,ay,az)};
 const bs=p.a&&/^(uc|yat|dus|kay)$/.test(p.a)?0:p.bs||0;D(1,o[2],o[3]+bs*.22,0);D(2,o[4],-o[3]*.7+bs*.6,0);D(3,-o[5],0,o[6]);D(4,-o[7],0,0);D(5,-o[8],0,-o[9]);D(6,-o[10],0,0);
 D(7,-o[11],0,o[12]);D(8,o[13],0,0);D(10,-o[14],0,-o[15]);D(11,o[16],0,0);const fy=(q,k)=>k>.75?.5:Math.max(-.2,Math.min(.9,q));
 D(9,fy(o[11]-o[13]*.75,o[13]),0,0);D(12,fy(o[14]-o[16]*.75,o[16]),0,0);
 /* en alttaki nokta yere değsin */
 let y=Math.min(GR[9][7]-.07*b,GR[12][7]-.07*b,GR[8][7]-.05*b,GR[11][7]-.05*b,GR[0][7]-.13*b,GR[1][7]+Math.min(0,GR[1][5])*.4-.14*b,GR[4][7]-.05,GR[6][7]-.05,GR[2][7]-.05);const dy=o[17]*b+(p.y||0)-y;
 for(let k=0;k<13;k++){const g=GR[k],e=EK[k],q=k*12;for(let i=0;i<3;i++){const w=g[i*4+3]-(g[i*4]*e[0]+g[i*4+1]*e[1]+g[i*4+2]*e[2]);out[q+i*4]=g[i*4];out[q+i*4+1]=g[i*4+1];out[q+i*4+2]=g[i*4+2];out[q+i*4+3]=w+(i===0?p.x:i===1?dy:p.z)}}
 return dy}

/* ---- sahne: tribün, kale, reklam panosu ---- */
function sahneKur(kat){const P=[],N=[],C=[],I=[];const dort=(a,b,c,d,r)=>{const n=norm(cap([b[0]-a[0],b[1]-a[1],b[2]-a[2]],[d[0]-a[0],d[1]-a[1],d[2]-a[2]])),t=P.length/3;for(const p of [a,b,c,d]){P.push(...p);N.push(...n);C.push(...r)}I.push(t,t+1,t+2,t,t+2,t+3)};
 const kutu=(x0,y0,z0,x1,y1,z1,r)=>{dort([x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1],r);dort([x1,y0,z0],[x0,y0,z0],[x0,y1,z0],[x1,y1,z0],r);dort([x1,y0,z1],[x1,y0,z0],[x1,y1,z0],[x1,y1,z1],r);dort([x0,y0,z0],[x0,y0,z1],[x0,y1,z1],[x0,y1,z0],r);dort([x0,y1,z1],[x1,y1,z1],[x1,y1,z0],[x0,y1,z0],r)};
 const dir=(a,b,k,r)=>{const u=norm([b[0]-a[0],b[1]-a[1],b[2]-a[2]]),v=norm(cap(u,Math.abs(u[1])>.9?[1,0,0]:[0,1,0])),w=cap(u,v),t=P.length/3,n=8;for(let s=0;s<=n;s++){const f=s/n*6.2832,c=Math.cos(f),q=Math.sin(f),m=[v[0]*c+w[0]*q,v[1]*c+w[1]*q,v[2]*c+w[2]*q];for(const p of [a,b]){P.push(p[0]+m[0]*k,p[1]+m[1]*k,p[2]+m[2]*k);N.push(...m);C.push(...r)}}for(let s=0;s<n;s++){const q=t+s*2;I.push(q,q+1,q+2,q+1,q+3,q+2)}};
 const byz=[.95,.95,.95],par=[];const parca=(ad,f)=>{const t=I.length;f();par.push([ad,t,I.length-t])};
 parca('kale',()=>{for(const y of [1,-1]){const x=52.56*y;dir([x,0,3.72],[x,2.5,3.72],.07,byz);dir([x,0,-3.72],[x,2.5,-3.72],.07,byz);dir([x,2.5,-3.78],[x,2.5,3.78],.07,byz);for(const z of [3.72,-3.72]){dir([x,2.45,z],[x+1.1*y,2.35,z],.03,[.7,.7,.7]);dir([x+1.1*y,2.35,z],[x+2.1*y,0,z],.03,[.7,.7,.7])}
   for(const z of [34,-34]){dir([52.5*y,0,z],[52.5*y,1.5,z],.03,[.95,.9,.3]);const t=[52.5*y,1.5,z];dort(t,[t[0]-.45*y,1.35,z+.05],[t[0]-.45*y,1.2,z+.05],[t[0],1.1,z],[.9,.25,.2])}}});
 const bet=[.33,.35,.39],koy=[.17,.18,.21],cat=[.24,.26,.3],K={},say=[],ust=kat>1;
 /* yan: 0 karşı, 1 kamera tarafı, 2 sol kale arkası, 3 sağ kale arkası. a boyunca, d dışarı */
 const nk=(y,a,h,d)=>y===0?[a,h,-d]:y===1?[-a,h,d]:y===2?[-d-15.5,h,-a]:[d+15.5,h,a];
 for(let y=0;y<4;y++){const L=y<2?60:41,g=y<2?0:0,d0=42.5+g,TR=[];parca('tr'+y,()=>{const q=(a,b,c,d,r)=>dort(nk(y,...a),nk(y,...b),nk(y,...c),nk(y,...d),r);
   q([-L,0,d0],[L,0,d0],[L,1.5,d0],[-L,1.5,d0],bet);TR.push([-L,L,1.5,d0,ust?11:10,d0+17]);const h1=ust?11:10,d1=d0+17;
   if(ust){q([-L,h1,d1],[L,h1,d1],[L,h1+4.2,d1],[-L,h1+4.2,d1],koy);q([-L,h1+3,d1-1.2],[L,h1+3,d1-1.2],[L,h1+4.4,d1-1.2],[-L,h1+4.4,d1-1.2],bet);q([-L,h1+3,d1],[L,h1+3,d1],[L,h1+3,d1-1.2],[-L,h1+3,d1-1.2],koy);TR.push([-L,L,h1+4.4,d1-1.2,h1+18,d1+14]);q([-L,h1+18,d1+14],[L,h1+18,d1+14],[L,h1+25,d1+14],[-L,h1+25,d1+14],koy);q([-L,h1+24.5,d1-4],[L,h1+24.5,d1-4],[L,h1+25,d1+15],[-L,h1+25,d1+15],cat);q([-L,h1+24.5,d1-4],[L,h1+24.5,d1-4],[L,h1+26,d1-4],[-L,h1+26,d1-4],[.8,.82,.86])}
   else{q([-L,h1,d1],[L,h1,d1],[L,h1+2,d1],[-L,h1+2,d1],bet);if(y<2){q([-L,h1+9,d1-13],[L,h1+9,d1-13],[L,h1+7.5,d1+1],[-L,h1+7.5,d1+1],cat);q([-L,h1+9,d1-13],[L,h1+9,d1-13],[L,h1+10,d1-13],[-L,h1+10,d1-13],[.8,.82,.86])}q([-L,h1,d1+.5],[L,h1,d1+.5],[L,h1+9,d1+.5],[-L,h1+9,d1+.5],koy)}});K[y]=TR.map(t=>[nk(y,t[0],t[2],t[3]),nk(y,t[1],t[2],t[3]),nk(y,t[1],t[4],t[5]),nk(y,t[0],t[4],t[5]),(t[1]-t[0])/9,Math.hypot(t[4]-t[2],t[5]-t[3])/9]);say.push(0)}
 parca('isik',()=>{for(const x of [-70,70])for(const z of [-60]){kutu(x-.5,0,z-.5,x+.5,ust?42:32,z+.5,[.4,.42,.45]);kutu(x-5,ust?42:32,z,x+5,ust?48:38,z+.6,[3,3,2.8])}kutu(-9,0,36.6,-3,1.7,38,[.2,.22,.27]);kutu(3,0,36.6,9,1.7,38,[.2,.22,.27])});
 /* seyirci ve pano: konum + doku yeri */
 const KP=[],KU=[],KI=[],kp=[];const doku=(ad,L)=>{const t=KI.length;for(const [a,b,c,d,u,v,u0] of L){const s=KP.length/3;KP.push(...a,...b,...c,...d);const q=u0||0;KU.push(q,v,q+u,v,q+u,0,q,0);KI.push(s,s+1,s+2,s,s+2,s+3)}kp.push([ad,t,KI.length-t])};
 for(let y=0;y<4;y++)for(const t of [0]){const L=K[y];doku('ky'+y,L)}
 const pn=(a,b)=>[a,b,[b[0],1.05,b[2]],[a[0],1.05,a[2]],Math.round(Math.hypot(b[0]-a[0],b[2]-a[2])/30),1];
 doku('pn0',[pn([-56,.05,-38.2],[56,.05,-38.2])]);doku('pn1',[pn([56,.05,38.9],[-56,.05,38.9])]);doku('pn2',[pn([-57,.05,38],[-57,.05,-38])]);doku('pn3',[pn([57,.05,-38],[57,.05,38])]);
 const cm=(x,z)=>[x,0,z];doku('cim',[[cm(-90,75),cm(90,75),cm(90,-75),cm(-90,-75),1,1]]);
 const f=[];for(const y of [1,-1]){const x=52.6*y,X=x+1.1*y,Z=x+2.1*y,k=7.44/.24;f.push([[X,2.4,-3.72],[X,2.4,3.72],[Z,0,3.72],[Z,0,-3.72],k,11],[[x,2.48,-3.72],[x,2.48,3.72],[X,2.4,3.72],[X,2.4,-3.72],k,4.5]);for(const z of [3.72,-3.72])f.push([[x,0,z],[Z,0,z],[X,2.4,z],[x,2.45,z],8,10])}doku('file',f);
 return{P,N,C,I,par,KP,KU,KI,kp}}
const topKur=()=>{const P=[],I=[],a=10,b=14;for(let i=0;i<=a;i++)for(let j=0;j<=b;j++){const t=i/a*Math.PI,f=j/b*Math.PI*2;P.push(Math.sin(t)*Math.cos(f),Math.cos(t),Math.sin(t)*Math.sin(f))}for(let i=0;i<a;i++)for(let j=0;j<b;j++){const q=i*(b+1)+j;I.push(q,q+b+1,q+1,q+1,q+b+1,q+b+2)}return{P,I}};

/* ---- çizici ---- */
function yap(tuval){const gl=tuval.getContext('webgl',{antialias:true,stencil:true,alpha:false,powerPreference:'high-performance'});if(!gl||!gl.getExtension('OES_standard_derivatives'))return null;
 const R={gl},hz=(tip,s)=>{const g=gl.createShader(tip);gl.shaderSource(g,(tip===gl.FRAGMENT_SHADER?'#extension GL_OES_standard_derivatives:enable\nprecision highp float;':'precision highp float;')+s);gl.compileShader(g);if(!gl.getShaderParameter(g,gl.COMPILE_STATUS)&&!gl.isContextLost())throw Error('uc '+gl.getShaderInfoLog(g));return g};
 const pr=(v,f)=>{const p=gl.createProgram();gl.attachShader(p,hz(gl.VERTEX_SHADER,VS[v]));gl.attachShader(p,hz(gl.FRAGMENT_SHADER,FS[f]));['aP','aN','aB','aC','aU'].forEach((a,i)=>gl.bindAttribLocation(p,[0,1,2,2,1][i],a));gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS)&&!gl.isContextLost())throw Error('uc '+gl.getProgramInfoLog(p));const u={},n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS)||0;for(let i=0;i<n;i++){const a=gl.getActiveUniform(p,i).name.replace('[0]','');u[a]=gl.getUniformLocation(p,a)}return{p,u}};
 const pB=pr('beden','beden'),pD=pr('duz','duz'),pK=pr('kap','kap'),pG=pr('gok','gok'),pC=pr('kap','cim'),pF=pr('kap','file'),pT=pr('top','top');
 const tmp=(d,t)=>{const b=gl.createBuffer(),h=t===1?gl.ELEMENT_ARRAY_BUFFER:gl.ARRAY_BUFFER;gl.bindBuffer(h,b);gl.bufferData(h,t===1?new Uint16Array(d):new Float32Array(d),gl.STATIC_DRAW);return b};
 const bag=(L,ix)=>{for(let i=0;i<3;i++)if(L[i]){gl.enableVertexAttribArray(i);gl.bindBuffer(gl.ARRAY_BUFFER,L[i][0]);gl.vertexAttribPointer(i,L[i][1],gl.FLOAT,false,0,0)}else gl.disableVertexAttribArray(i);if(ix)gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ix)};
 const b=bedenKur(),bA=[[tmp(b.P),3],[tmp(b.N),3],[tmp(b.B),4]],bI=tmp(b.I,1),bn=b.I.length,t=topKur(),tA=[[tmp(t.P),3]],tI=tmp(t.I,1),tn=t.I.length,gA=[[tmp([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3]],gI=tmp([0,1,2,0,2,3],1);
 let sc=null,sA,sI,kA,kI;const dk={};
 const dokuY=(ad,c,tek)=>{const x=dk[ad]||(dk[ad]=gl.createTexture());gl.bindTexture(gl.TEXTURE_2D,x);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,c);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);const w=tek?gl.CLAMP_TO_EDGE:gl.REPEAT;gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,w);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,w);const e=gl.getExtension('EXT_texture_filter_anisotropic');if(e)gl.texParameterf(gl.TEXTURE_2D,e.TEXTURE_MAX_ANISOTROPY_EXT,4)};
 const tv=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return[c,c.getContext('2d')]};
 /* k: {ev:[r1,r2], dep:[r1,r2], ad:[ev adı, dep adı], gece, kat, no:[22 numara], ny:[yazı rengi ev, dep, kl ev, kl dep]} */
 R.kur=k=>{if(sc)for(const x of [...sA,...kA])gl.deleteBuffer(x[0]);sc=sahneKur(k.kat);sA=[[tmp(sc.P),3],[tmp(sc.N),3],[tmp(sc.C),3]];sI=tmp(sc.I,1);kA=[[tmp(sc.KP),3],[tmp(sc.KU),2]];kI=tmp(sc.KI,1);R.gece=k.gece;let s=1;const h=()=>(s=s*16807%2147483647)/2147483647;
  const kal=(ad,R1)=>{const [c,x]=tv(512,512);x.fillStyle='#262a31';x.fillRect(0,0,512,512);for(let y=0;y<16;y++){x.fillStyle='#363b44';x.fillRect(0,y*32+27,512,5);for(let i=0;i<16;i++){const q=h();if(q<.07){x.fillStyle=R1[0];x.fillRect(i*32+7,y*32+12,18,14);continue}const cx=i*32+16+h()*4-2,dy=h()*4,r=q<.62?R1[0]:q<.8?R1[1]:['#23262d','#8d929b','#e6e6e6','#2f4f7c','#6d3b30'][Math.floor(h()*5)];x.fillStyle=r;x.beginPath();x.arc(cx,y*32+20+dy,9,Math.PI,0);x.rect(cx-9,y*32+20+dy,18,10);x.fill();if(h()<.22){x.fillRect(cx-11,y*32+4+dy,4,14);x.fillRect(cx+7,y*32+4+dy,4,14)}x.fillStyle=['#d9a883','#c58f6a','#e3b996'][Math.floor(h()*3)];x.beginPath();x.arc(cx,y*32+8+dy,5.6,0,7);x.fill();x.fillStyle=['#2a1d16','#1b1613','#5b4030'][Math.floor(h()*3)];x.beginPath();x.arc(cx,y*32+6.5+dy,5.6,Math.PI,0);x.fill()}}dokuY(ad,c)};
  kal('ky',k.ev);const [p,x]=tv(1024,64);x.fillStyle='#0d1015';x.fillRect(0,0,1024,64);const L=[['KULÜBE',k.ev[0]],[k.ad[0].toLocaleUpperCase('tr'),'#0d1015'],['FAIR PLAY','#e9ebee'],[k.ad[1].toLocaleUpperCase('tr'),k.dep[0]]];L.forEach(([a,r],i)=>{x.fillStyle=r;x.fillRect(i*256,0,254,64);x.fillStyle=ustYazi(r);x.font='700 42px "Barlow Condensed","Arial Narrow",sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(a,i*256+127,35,236)});dokuY('pn',p);R.no(k)};
 R.no=k=>{const [c,x]=tv(512,256);x.font='700 58px "Barlow Condensed","Arial Narrow",sans-serif';x.textAlign='center';x.textBaseline='middle';k.no.forEach((n,i)=>{x.fillStyle=k.ny[i%11===0?2+(i>10):+(i>10)];x.fillText(n||'',(i%8)*64+32,Math.floor(i/8)*64+36,60)});dokuY('no',c,1)};
 const M3=new Float32Array(156),RK=new Float32Array(24);R.piksel=1;
 R.boy=(w,h)=>{const d=Math.min(window.devicePixelRatio||1,2)*R.piksel,W=Math.max(2,Math.round(w*d)),H=Math.max(2,Math.round(h*d));if(tuval.width!==W||tuval.height!==H){tuval.width=W;tuval.height=H}R.w=w;R.h=h};
 /* f: {e göz, h hedef, fy, L oyuncular, top:{x,y,z,d eksen,a açı}, z zaman, cos coşku} */
 R.ciz=f=>{if(!sc||gl.isContextLost())return;const V=carp(pers(f.fy,R.w/R.h,.5,260),bak(f.e,f.h)),g=R.gece;R.V=V;const L=norm(g?[.28,1,.22]:[.55,.95,.5]),gok=g?[.5,.53,.6]:[.52,.58,.68],yer=g?[.27,.3,.3]:[.32,.34,.28],gun=g?[.62,.62,.6]:[.72,.68,.58];
  const is=p=>{gl.useProgram(p.p);const u=p.u;if(u.uV)gl.uniformMatrix4fv(u.uV,false,V);if(u.uL)gl.uniform3fv(u.uL,L);if(u.uGok)gl.uniform3fv(u.uGok,gok);if(u.uYer)gl.uniform3fv(u.uYer,yer);if(u.uGun)gl.uniform3fv(u.uGun,gun);return u};
  gl.viewport(0,0,tuval.width,tuval.height);gl.clearColor(.05,.06,.08,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT|gl.STENCIL_BUFFER_BIT);gl.disable(gl.BLEND);gl.disable(gl.CULL_FACE);gl.enable(gl.DEPTH_TEST);gl.depthMask(false);let u;
  const kc=ad=>{const q=sc.kp.find(x=>x[0]===ad);gl.drawElements(gl.TRIANGLES,q[2],gl.UNSIGNED_SHORT,q[1]*2)};
  gl.disable(gl.DEPTH_TEST);u=is(pG);bag(gA,gI);gl.uniform3fv(u.uA,g?[.09,.11,.17]:[.72,.82,.92]);gl.uniform3fv(u.uB,g?[.02,.03,.07]:[.3,.53,.83]);gl.drawElements(gl.TRIANGLES,6,gl.UNSIGNED_SHORT,0);
  u=is(pC);bag(kA,kI);gl.uniform1f(u.uGece,g?1:0);kc('cim');gl.enable(gl.DEPTH_TEST);
  /* gölgeler: her piksel bir kez kararır */
  gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);gl.enable(gl.STENCIL_TEST);gl.stencilFunc(gl.EQUAL,0,255);gl.stencilOp(gl.KEEP,gl.KEEP,gl.INCR);
  const dz=f.L;if(R.mz===undefined||R.mz.length<dz.length*156)R.mz=new Float32Array(dz.length*156);olc=f.olc||1;dz.forEach((p,i)=>{p.dy=durus(p,M3,f.z);R.mz.set(M3,i*156)});
  u=is(pB);bag(bA,bI);gl.uniform1f(u.uS,g?.34:.4);for(let i=0;i<dz.length;i++){gl.uniform4fv(u.uB,R.mz.subarray(i*156,i*156+156));gl.drawElements(gl.TRIANGLES,bn,gl.UNSIGNED_SHORT,0)}
  const T=f.top;if(T){u=is(pT);bag(tA,tI);gl.uniform1f(u.uS,g?.34:.4);gl.uniform3f(u.uO,T.x,T.y,T.z);gl.uniform1f(u.uR,.145*(f.olc||1)*(f.olc?1.12:1));gl.uniform4f(u.uD,T.d[0],T.d[1],T.d[2],T.a);gl.drawElements(gl.TRIANGLES,tn,gl.UNSIGNED_SHORT,0)}
  gl.disable(gl.STENCIL_TEST);gl.disable(gl.BLEND);gl.depthMask(true);
  /* kameranın arkasında kalan tribün çizilmez */
  const gor=[true,f.e[2]<40,f.e[0]>-56,f.e[0]<56];if(f.e[2]<-36)gor[0]=false;u=is(pD);bag(sA,sI);for(const q of sc.par){if(q[0].slice(0,2)==='tr'&&!gor[+q[0][2]])continue;gl.drawElements(gl.TRIANGLES,q[2],gl.UNSIGNED_SHORT,q[1]*2)}
  u=is(pK);bag(kA,kI);gl.uniform1i(u.uT,0);gl.uniform1f(u.uZ,f.z%1000);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,dk.ky);gl.uniform4f(u.uE,f.cos||0,0,g?.68:1.05,0);for(let y=0;y<4;y++)if(gor[y])kc('ky'+y);gl.bindTexture(gl.TEXTURE_2D,dk.pn);gl.uniform4f(u.uE,0,.012,1,0);for(let y=0;y<4;y++)if(y!==1||gor[1])kc('pn'+y);
  u=is(pB);bag(bA,bI);gl.uniform1f(u.uS,0);gl.uniform1i(u.uT,0);gl.bindTexture(gl.TEXTURE_2D,dk.no);for(let i=0;i<dz.length;i++){const p=dz[i];gl.uniform4fv(u.uB,R.mz.subarray(i*156,i*156+156));gl.uniform3fv(u.uC,p.rk);gl.uniform4fv(u.uDs,p.ds);gl.uniform4f(u.uNo,(p.no%8)/8,Math.floor(p.no/8)/4,1/8,1/4);gl.drawElements(gl.TRIANGLES,bn,gl.UNSIGNED_SHORT,0)}
  if(T){u=is(pT);bag(tA,tI);gl.uniform1f(u.uS,0);gl.uniform3f(u.uO,T.x,T.y,T.z);gl.uniform1f(u.uR,.145*(f.olc||1)*(f.olc?1.12:1));gl.uniform4f(u.uD,T.d[0],T.d[1],T.d[2],T.a);gl.drawElements(gl.TRIANGLES,tn,gl.UNSIGNED_SHORT,0)}
  gl.enable(gl.BLEND);gl.depthMask(false);is(pF);bag(kA,kI);kc('file');gl.depthMask(true)};
 /* dünyadaki noktanın ekrandaki yeri (css pikseli) */
 R.yer=(x,y,z)=>{const V=R.V;if(!V)return null;const w=V[3]*x+V[7]*y+V[11]*z+V[15];if(w<=0)return null;return[((V[0]*x+V[4]*y+V[8]*z+V[12])/w*.5+.5)*R.w,(.5-(V[1]*x+V[5]*y+V[9]*z+V[13])/w*.5)*R.h]};
 return R}
return{yap,rnk,HAR}})();
