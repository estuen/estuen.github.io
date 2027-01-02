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
/* saç çizgisi: baş üzerinde konuma göre */
const SAC=`float sac(vec3 p){vec3 q=(p-vec3(0.,1.665,0.))/vec3(.08,.125,.1);float t=q.z>0.?mix(.02,.55,smoothstep(.15,.8,q.z)):mix(.02,-.6,min(1.,-q.z));return smoothstep(t-.05,t+.05,q.y);}
`;
const VS={
beden:`attribute vec3 aP;attribute vec3 aN;attribute vec4 aB;uniform vec4 uB[39];uniform mat4 uV;uniform float uS;uniform vec3 uC[8];uniform vec3 uL;uniform vec4 uSa;varying vec3 vN;varying vec3 vC;varying vec3 vP;varying float vK;
`+SAC+`void main(){int i=int(aB.x+.5)*3;int j=int(aB.y+.5)*3;vec3 P0=aP;if(aB.w<.5&&aP.y>1.54){float m=sac(aP);P0+=aN*m*(uSa.x+uSa.y*(.5+.5*sin(aP.x*170.)*sin(aP.y*150.+aP.z*160.)));}vec4 p=vec4(P0,1.);vec4 a=mix(uB[i],uB[j],aB.z);vec4 b=mix(uB[i+1],uB[j+1],aB.z);vec4 c=mix(uB[i+2],uB[j+2],aB.z);vec3 w=vec3(dot(a,p),dot(b,p),dot(c,p));
vN=vec3(dot(a.xyz,aN),dot(b.xyz,aN),dot(c.xyz,aN));if(uS>0.){w.xz-=uL.xz/uL.y*max(w.y,0.);w.y=.02;}vC=uC[int(aB.w+.5)];vK=aB.w;vP=aP;gl_Position=uV*vec4(w,1.);}`,
duz:`attribute vec3 aP;attribute vec3 aN;attribute vec3 aC;uniform mat4 uV;varying vec3 vN;varying vec3 vC;void main(){vN=aN;vC=aC;gl_Position=uV*vec4(aP,1.);}`,
kap:`attribute vec3 aP;attribute vec2 aU;uniform mat4 uV;varying vec2 vU;varying vec3 vP;void main(){vU=aU;vP=aP;gl_Position=uV*vec4(aP,1.);}`,
ag:`attribute vec3 aP;attribute vec2 aU;uniform mat4 uV;uniform vec4 uAg;uniform vec3 uAy;varying vec2 vU;varying vec3 vP;void main(){vU=aU;vec3 d=aP-uAg.xyz;float w=uAg.w*exp(-dot(d,d)*.95)*smoothstep(52.6,53.25,abs(aP.x));vec3 p=aP+uAy*w;p.y=max(p.y,0.);vP=p;gl_Position=uV*vec4(p,1.);}`,
gok:`attribute vec3 aP;varying float vY;void main(){vY=aP.y;gl_Position=vec4(aP.xy,.9999,1.);}`,
top:`attribute vec3 aP;uniform mat4 uV;uniform vec3 uO;uniform vec4 uD;uniform float uS;uniform float uR;uniform vec3 uL;varying vec3 vN;varying vec3 vQ;
void main(){float c=cos(uD.w);float s=sin(uD.w);vec3 k=uD.xyz;vec3 r=aP*c+cross(k,aP)*s+k*dot(k,aP)*(1.-c);vN=r;vQ=aP;vec3 w=uO+r*uR;if(uS>0.){w.xz-=uL.xz/uL.y*max(w.y,0.);w.y=.02;}gl_Position=uV*vec4(w,1.);}`};
const FS={
beden:`uniform vec3 uL;uniform vec3 uGok;uniform vec3 uYer;uniform vec3 uGun;uniform float uS;uniform sampler2D uT;uniform vec4 uNo;uniform vec4 uDs;uniform vec4 uSa;uniform vec3 uSr;varying vec3 vN;varying vec3 vC;varying vec3 vP;varying float vK;
`+SAC+`void main(){if(uS>0.){gl_FragColor=vec4(0.,0.,0.,uS);return;}vec3 c=vC;vec3 n=normalize(vN);float g=1.;float ku=0.;
if(vK>.5&&vK<1.5){ku=1.;if(uDs.w>1.5){if(vP.x>0.)c=uDs.rgb;}else if(uDs.w>.5){float s=abs(fract(vP.x/.13+.25)-.5);c=mix(c,uDs.rgb,smoothstep(.23,.27,s));}
if(vP.z<0.){vec2 u=vec2(.5-vP.x/.3,1.-(vP.y-1.1)/.31);if(u.x>0.&&u.x<1.&&u.y>0.&&u.y<1.){vec4 t=texture2D(uT,uNo.xy+u*uNo.zw);c=mix(c,t.rgb,t.a);}}
else{float e=length((vP.xy-vec2(.085,1.335))*vec2(1.,.85));c=mix(vec3(.96),c,smoothstep(.021,.025,e));c=mix(vec3(.75,.12,.14),c,smoothstep(.012,.016,e));}
g*=mix(.72,1.,smoothstep(.9,1.02,vP.y));if(abs(vP.x)>.13&&abs(vP.x)<.19)g*=mix(.8,1.,smoothstep(0.,.05,abs(vP.y-1.33)));}
if(vK>1.5&&vK<2.5){ku=1.2;g*=mix(.68,1.,smoothstep(0.,.07,abs(vP.x)+max(0.,vP.y-.86)));g*=mix(1.,.8,smoothstep(.9,.98,vP.y));}
if(vK>2.5&&vK<3.5)g*=.97+.03*sin(vP.y*230.);
if(ku>0.){float a=vP.y*34.+sin(vP.x*19.+uNo.x*50.)*2.2+vP.z*11.;float b=vP.x*31.+vP.y*17.+uNo.y*30.;float w=ku*(.1+.16*smoothstep(1.28,1.,vP.y));n=normalize(n+w*vec3(sin(b)*cos(a*.5),sin(a)*.8,cos(b*.8+a*.3)));}
if(vK<.5&&vP.y>1.52){float m=sac(vP);vec3 q=vec3(abs(vP.x),vP.y,vP.z);if(vP.z>.03){float e=length((q.xy-vec2(.031,1.672))*vec2(1.,1.9));c=mix(vec3(.93),c,smoothstep(.0125,.0155,e));float i=length((q.xy-vec2(.031,1.672))*vec2(1.,1.1));c=mix(vec3(.1,.07,.05),c,smoothstep(.0065,.009,i));
float k=length((q.xy-vec2(.032,1.695+.1*(.032-q.x)))*vec2(1.,3.6));c=mix(uSr*.8,c,smoothstep(.016,.022,k));float d=length((q.xy-vec2(0.,1.603))*vec2(1.,4.));c=mix(vC*vec3(.72,.5,.48),c,smoothstep(.02,.027,d));}
float sk=smoothstep(1.632,1.61,vP.y)*smoothstep(1.53,1.56,vP.y)*smoothstep(-.03,.02,vP.z);c=mix(c,uSr,sk*uSa.z);c=mix(c,uSr*(.82+.3*sin(vP.x*240.)*sin(vP.z*210.+vP.y*190.)*.5),m*uSa.w);g*=mix(.7,1.,smoothstep(1.52,1.57,vP.y));}
if(vK<.5&&vP.y<1.52&&vP.y>1.4)g*=.82;
float d=clamp((dot(n,uL)+.18)/1.18,0.,1.);vec3 i=mix(uYer,uGok,n.y*.5+.5)*g+uGun*d*mix(.75,1.,g);float s=vK<.5||vK>6.5?.05:vK>3.5&&vK<4.5?.16:.025;i+=s*pow(max(0.,dot(n,normalize(uL+vec3(0.,.35,1.)))),18.)*8.*uGun;
gl_FragColor=vec4(c*i,1.);}`,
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
function bedenKur(){const P=[],N=[],B=[],I=[],S=16;
 const boru=(L,ek)=>{const us=ek==='g'?.82:1,nr=L.map((r,k)=>{const a=L[Math.max(0,k-1)],b=L[Math.min(L.length-1,k+1)],dy=ek==='z'?b[2]-a[2]:b[0]-a[0],dr=(b[3]+b[4]-a[3]-a[4])/2;return[dr,dy]}),u1=x=>x<0?-Math.pow(-x,us):Math.pow(x,us);
  for(let k=0;k<L.length-1;k++){const t=P.length/3;for(const q of [k,k+1]){const r=L[q],[dr,dy]=nr[q];for(let s=0;s<=S;s++){const f=s/S*Math.PI*2,c=u1(Math.cos(f)),n=u1(Math.sin(f));let p,m;if(ek==='z'){p=[r[1]+c*r[3],r[0]+n*r[4],r[2]];m=[c/(r[3]+.01),n/(r[4]+.01),0];const u=Math.hypot(m[0],m[1])||1,z=dy>0?-dr/Math.max(dy,.004):0;m=norm([m[0]/u,m[1]/u,z])}else{p=[r[1]+c*r[3],r[0]+(r[9]||0)*n,r[2]+n*r[4]];m=[c/(r[3]+.01),0,n/(r[4]+.01)];const u=Math.hypot(m[0],m[2])||1,z=Math.abs(dy)>.002?Math.max(-3,Math.min(3,-dr/dy)):(dr<0?3:-3);m=norm([m[0]/u,z,m[2]/u])}
     P.push(...p);N.push(...m);B.push(r[5],r[6],r[7],L[k][8])}}
   for(let s=0;s<S;s++){const a=t+s,b=a+1,c=a+S+1,d=c+1;I.push(a,c,b,b,c,d)}}};
 /* şort beli, forma gövdesi (göğüs öne, bel içe, omuz geniş), boyun */
 boru([[.79,0,0,.09,.085,0,0,0,2],[.84,0,-.004,.165,.12,0,0,0,2],[.94,0,-.006,.168,.122,0,0,0,2],[1,0,0,.158,.112,0,0,0,2]],'g');
 boru([[.895,0,-.002,.176,.128,0,0,0,1],[.91,0,-.002,.182,.134,0,0,0,1],[.98,0,-.002,.17,.124,0,1,.3,1],[1.06,0,.002,.158,.115,0,1,.65,1],[1.14,0,.006,.163,.117,1,1,0,1],[1.22,0,.01,.178,.124,1,1,0,1],[1.31,0,.014,.19,.13,1,1,0,1],[1.38,0,.006,.188,.12,1,1,0,1],[1.43,0,-.004,.168,.102,1,1,0,1],[1.465,0,-.01,.13,.084,1,1,0,1],[1.492,0,-.008,.085,.07,1,1,0,1],[1.505,0,-.006,.064,.064,1,1,0,6],[1.52,0,-.004,.059,.06,1,1,0,6]],'g');
 boru([[1.46,0,-.01,.064,.062,1,1,0,0],[1.51,0,-.006,.054,.056,1,1,0,0],[1.55,0,0,.051,.056,1,2,.55,0],[1.6,0,.004,.05,.058,2,2,0,0]]);
 /* baş: yontulmuş küre. Çene, burun, kaş kemeri, göz çukuru */
 {const a=16,b=22,G=(x,s)=>Math.exp(-x*x/(2*s*s)),nk=(i,j)=>{const t=i/a*Math.PI,f=j/b*Math.PI*2,x=Math.sin(t)*Math.sin(f),y=Math.cos(t),z=Math.sin(t)*Math.cos(f),al=Math.max(0,-y),on=Math.max(0,z);let X=x*.077,Y=y*.128,Z=z*(z<0?.1:.094);X*=1-.3*Math.pow(al,1.6);if(z<0)Z*=1-.35*Math.pow(al,1.4);else{Z*=1-.1*al*al;Z+=.017*G(y+.8,.2)*on}
   Z+=on*(.021*G(y+.13,.13)*G(x,.13)+.006*G(y-.2,.09)*G(x,.5)-.007*(G(x-.38,.13)+G(x+.38,.13))*G(y-.05,.1)+.006*G(y+.48,.07)*G(x,.22));X+=(x>0?1:-1)*.012*G(Math.abs(x)-1,.06)*G(y,.2)*G(z+.05,.2);return[X,1.665+Y,Z+.004]};const t0=P.length/3;
  for(let i=0;i<=a;i++)for(let j=0;j<=b;j++){const p=nk(i,j),q=nk(Math.min(a,i+.5),j),w=nk(Math.max(0,i-.5),j),e=nk(i,j+.5),d=nk(i,j-.5);let n=cap([e[0]-d[0],e[1]-d[1],e[2]-d[2]],[w[0]-q[0],w[1]-q[1],w[2]-q[2]]);if(Math.hypot(n[0],n[1],n[2])<1e-9)n=[0,i?-1:1,0];P.push(...p);N.push(...norm(n));B.push(2,2,0,0)}
  for(let i=0;i<a;i++)for(let j=0;j<b;j++){const q=t0+i*(b+1)+j;I.push(q,q+b+1,q+1,q+1,q+b+1,q+b+2)}}
 for(const y of [1,-1]){const a=y>0?3:5,f=a+1,t=y>0?7:10,k=t+1,b=t+2,x=.205*y,X=.095*y;
  /* omuz ve kol ağzı bol yarım kollu, kol, el ile başparmak */
  boru([[1.485,.1*y,-.008,.03,.04,1,1,0,1],[1.472,.145*y,-.006,.052,.062,1,a,.3,1],[1.445,.18*y,-.003,.06,.07,1,a,.6,1],[1.4,.2*y,0,.062,.07,a,a,0,1],[1.33,x,0,.06,.066,a,a,0,1],[1.24,.208*y,0,.063,.069,a,a,0,1],[1.2,.21*y,0,.066,.072,a,a,0,6],[1.183,.21*y,0,.066,.072,a,a,0,6],[1.186,.21*y,0,.05,.054,a,a,0,6]]);
  boru([[1.26,x,0,.046,.05,a,a,0,0],[1.2,x,0,.044,.047,a,f,.15,0],[1.16,x,-.003,.039,.041,a,f,.5,0],[1.12,x,.002,.041,.043,a,f,.85,0],[1.07,x,.005,.041,.042,f,f,0,0],[1,x,.007,.034,.035,f,f,0,0],[.94,x,.008,.026,.028,f,f,0,0],[.915,x,.008,.024,.032,f,f,0,7],[.88,x,.011,.024,.043,f,f,0,7],[.845,x-.003*y,.013,.023,.043,f,f,0,7],[.81,x-.009*y,.015,.021,.037,f,f,0,7],[.775,x-.018*y,.016,.018,.03,f,f,0,7],[.765,x-.022*y,.016,.004,.008,f,f,0,7]]);
  boru([[.905,x-.006*y,.034,.012,.014,f,f,0,7],[.875,x-.014*y,.052,.012,.013,f,f,0,7],[.845,x-.02*y,.058,.01,.011,f,f,0,7],[.832,x-.022*y,.058,.003,.003,f,f,0,7]]);
  /* bol şort paçası, bacak, baldır, çorap */
  boru([[.955,.075*y,-.004,.082,.1,0,t,.35,2],[.88,.09*y,-.004,.094,.114,0,t,.75,2],[.78,.1*y,0,.1,.114,t,t,0,2],[.66,.104*y,.002,.107,.117,t,t,0,2],[.605,.106*y,.003,.112,.121,t,t,0,2],[.595,.106*y,.003,.112,.121,t,t,0,6],[.6,.104*y,.003,.088,.095,t,t,0,2]]);
  boru([[.72,X,.004,.078,.09,t,t,0,0],[.62,X,.008,.066,.077,t,t,0,0],[.55,X,.008,.056,.063,t,k,.2,0],[.505,X,.01,.054,.06,t,k,.5,0],[.46,X,.003,.051,.056,t,k,.85,0],[.42,X,-.004,.052,.058,k,k,0,0]]);
  boru([[.452,X,-.001,.054,.06,t,k,.9,6],[.425,X,-.004,.057,.063,k,k,0,6],[.415,X,-.005,.056,.063,k,k,0,3],[.36,X,-.013,.059,.068,k,k,0,3],[.3,X,-.014,.056,.064,k,k,0,3],[.22,X,-.008,.045,.05,k,k,0,3],[.14,X,-.003,.036,.041,k,k,0,3],[.095,X,-.002,.036,.043,k,b,.5,3],[.07,X,0,.036,.046,b,b,0,3]]);
  boru([[.072,X,-.088,.018,.022,b,b,0,4],[.066,X,-.078,.033,.05,b,b,0,4],[.066,X,-.04,.037,.06,b,b,0,4],[.062,X,.005,.036,.056,b,b,0,4],[.052,X+.003*y,.05,.041,.046,b,b,0,4],[.043,X+.004*y,.1,.046,.036,b,b,0,4],[.037,X+.001*y,.145,.041,.029,b,b,0,4],[.034,X-.003*y,.175,.028,.022,b,b,0,4],[.032,X-.004*y,.19,.004,.006,b,b,0,4]],'z')}
 return{P,N,B,I}}

/* ---- duruş: kemik açıları. İleri salınım artı ---- */
const kf=(t,L)=>{if(t<=L[0][0])return L[0][1];for(let i=1;i<L.length;i++)if(t<=L[i][0]){let k=(t-L[i-1][0])/(L[i][0]-L[i-1][0]);k=k*k*(3-2*k);return L[i-1][1]+(L[i][1]-L[i-1][1])*k}return L[L.length-1][1]};
/* sıra: 0 eğilme 1 yatma 2 bel 3 bel dönüş 4 baş 5 sol kol ileri 6 sol kol yana 7 sol dirsek 8-10 sağ kol 11 sol but 12 sol but yana 13 sol diz 14 sağ but 15 yana 16 sağ diz 17 yerden yükseklik 18 leğen dönüşü 19-20 bilek */
const AC=new Float32Array(21),AH=new Float32Array(21);
const td=(t,a,b)=>kf(t,[[0,0],[a,1],[b,1],[1,0]]);
const VUR={plase:1,vole:1,vur:1,pas:1,degaj:1,topuk:1,dispas:1,yanpas:1,uzunpas:1,falso:1,asirt:1};
const HAR={ /* süre, hedef açılar (t 0-1) */
 bayrak:[2.8,(t,o)=>{const k=td(t,.1,.9);o[8]=3.05*k;o[9]=.05;o[10]=.04;o[5]=.1;o[4]=-.05}],
 ileri:[1.5,(t,o,y,z)=>{const k=td(t,.15,.8),s=Math.sin(z*9);o[5]=o[8]=(1.35+.35*s)*k;o[6]=o[9]=.25*k;o[7]=o[10]=(.5-.4*s)*k;o[0]=.08*k}],
 sakin:[1.7,(t,o,y,z)=>{const k=td(t,.15,.8),s=Math.sin(z*6);o[5]=o[8]=(.95+.18*s)*k;o[6]=o[9]=.4*k;o[7]=o[10]=.35*k}],
 hadi:[1.5,(t,o,y,z)=>{const k=td(t,.12,.85),s=Math.sin(z*14);o[5]=o[8]=1.35*k;o[6]=o[9]=(.02+.2*s)*k;o[7]=o[10]=1.1*k;o[0]=.1*k}],
 kapat:[9,(t,o,y,z)=>{const s=Math.sin(z*4+y);o[0]=.3;o[2]=.08;o[4]=-.3;o[5]=.35+.1*s;o[8]=.35-.1*s;o[6]=o[9]=1.05;o[7]=o[10]=.45;o[11]=o[14]=.5;o[12]=o[15]=.24;o[13]=o[16]=.9}],
 /* ayağın dışıyla ve içiyle yana pas: gövde dönmeden verilir */
 dispas:[.5,(t,o)=>{const k=td(t,.35,.6);o[0]=.08;o[3]=-.22*k;o[14]=kf(t,[[0,0],[.3,-.3],[.58,.42],[1,.05]]);o[15]=kf(t,[[0,0],[.3,-.05],[.6,.62],[1,.05]]);o[16]=kf(t,[[0,.3],[.3,.95],[.58,.18],[1,.25]]);o[11]=.05;o[13]=.32;o[6]=.55*k+.1;o[9]=.35*k+.1;o[5]=.2*k;o[7]=o[10]=.55}],
 yanpas:[.52,(t,o)=>{const k=td(t,.3,.65);o[0]=.08;o[1]=.08*k;o[3]=kf(t,[[0,0],[.32,-.32],[.6,.38],[1,0]]);o[14]=kf(t,[[0,0],[.32,-.4],[.58,.5],[1,.05]]);o[15]=kf(t,[[0,0],[.32,.42],[.62,-.28],[1,0]]);o[16]=kf(t,[[0,.3],[.32,1],[.58,.12],[1,.25]]);o[11]=.08;o[13]=.34;o[6]=.7*k+.1;o[9]=.4*k+.1;o[8]=-.25*k;o[7]=o[10]=.5}],
 /* uzun aşırtma pas: gövde geriye yatar, bacak topun altından yukarı gider */
 uzunpas:[.9,(t,o)=>{o[0]=kf(t,[[0,.04],[.34,-.14],[.55,-.24],[.75,-.1],[1,.04]]);o[1]=.14*td(t,.3,.65);o[3]=kf(t,[[0,0],[.34,-.5],[.6,.38],[1,0]]);o[14]=kf(t,[[0,0],[.34,-.95],[.47,.3],[.68,1.28],[1,.1]]);o[15]=.24*td(t,.3,.6);o[16]=kf(t,[[0,.3],[.34,1.45],[.48,.2],[.68,.08],[1,.3]]);o[11]=.1;o[13]=.34;o[5]=kf(t,[[0,0],[.34,.6],[.65,-.2],[1,0]]);o[6]=1.05*td(t,.28,.7)+.1;o[8]=kf(t,[[0,0],[.34,-.75],[.65,.55],[1,0]]);o[9]=.6;o[7]=o[10]=.4;o[4]=.12}],
 /* falsolu plase ve aşırtma vuruş */
 falso:[.9,(t,o)=>{const k=td(t,.3,.65);o[0]=kf(t,[[0,.04],[.32,-.08],[.6,.06],[1,.04]]);o[1]=.26*k;o[3]=kf(t,[[0,0],[.32,-.5],[.62,.5],[1,0]]);o[14]=kf(t,[[0,0],[.32,-.75],[.47,.42],[.68,1],[1,.1]]);o[15]=kf(t,[[0,0],[.32,.55],[.48,.3],[.7,-.3],[1,0]]);o[16]=kf(t,[[0,.3],[.32,1.3],[.47,.22],[.7,.2],[1,.3]]);o[11]=.08;o[13]=.4;o[5]=.3*k;o[6]=1.25*k+.1;o[8]=kf(t,[[0,0],[.32,-.6],[.65,.4],[1,0]]);o[9]=.6;o[7]=o[10]=.35}],
 asirt:[.72,(t,o)=>{const k=td(t,.35,.65);o[0]=-.14*k;o[3]=kf(t,[[0,0],[.35,-.2],[.6,.15],[1,0]]);o[14]=kf(t,[[0,0],[.32,-.42],[.5,.45],[.66,.82],[1,.1]]);o[16]=kf(t,[[0,.3],[.32,1.05],[.5,.5],[.66,.42],[1,.25]]);o[11]=.1;o[13]=.42;o[6]=o[9]=.75*k+.1;o[7]=o[10]=.5;o[4]=.1}],
 /* kafaya dalış ve röveşata */
 dalkafa:[2.7,(t,o)=>{const S=t*2.7,k=kf(S,[[0,0],[.28,1],[3,1]]);o[0]=1.38*k;o[2]=kf(S,[[0,0],[.2,-.25],[.34,.1],[3,0]]);o[4]=-.72*k;o[5]=o[8]=kf(S,[[0,.3],[.25,1],[.5,2.2],[3,2]]);o[6]=o[9]=.5*k+.1;o[7]=o[10]=.5;o[11]=-.18*k;o[14]=.08*k;o[13]=.35*k;o[16]=.6*k;o[17]=kf(S,[[0,0],[.12,.05],[.28,.72],[.4,.55],[.62,0],[3,0]])}],
 rovesata:[2.8,(t,o)=>{const S=t*2.8;o[0]=kf(S,[[0,0],[.12,-.25],[.3,-1.25],[.5,-1.42],[3,-1.4]]);o[2]=kf(S,[[0,0],[.3,.3],[.6,.35],[3,.2]]);o[4]=.45*kf(S,[[0,0],[.25,1],[3,1]]);o[14]=kf(S,[[0,0],[.14,-.2],[.3,1.75],[.46,1.5],[.7,.75],[3,.5]]);o[16]=kf(S,[[0,.4],[.14,1.5],[.3,.08],[.5,.5],[3,.9]]);o[11]=kf(S,[[0,0],[.14,1.2],[.3,.35],[.6,.7],[3,.6]]);o[13]=kf(S,[[0,.3],[.14,1.5],[.3,.7],[.6,1.1],[3,1.2]]);o[5]=o[8]=-.35;o[6]=o[9]=1.15*kf(S,[[0,.2],[.25,1],[3,.8]]);o[7]=o[10]=.4;o[17]=kf(S,[[0,0],[.1,.05],[.3,.82],[.42,.62],[.66,0],[3,0]])}],
 /* savunmacı: uzanarak ayak koyma, çalımı yiyince dengesini arama */
 uzan:[.66,(t,o)=>{const k=td(t,.34,.6);o[0]=.2*k;o[2]=.16*k;o[3]=.25*k;o[4]=-.1*k;o[14]=1.12*k;o[15]=.24*k;o[16]=.1+.1*k;o[11]=-.42*k;o[12]=.14*k;o[13]=.2+1.05*k;o[5]=.45*k;o[6]=.95*k+.1;o[8]=-.5*k;o[9]=.85*k+.1;o[7]=o[10]=.4}],
 sendele:[.85,(t,o,y)=>{const k=td(t,.2,.5),s=Math.sin(t*11)*(y||1);o[0]=.34*k;o[1]=.24*s*k;o[2]=.14*k;o[3]=.32*s*k;o[4]=-.2*k;o[5]=(.55+.4*s)*k;o[8]=(.35-.4*s)*k;o[6]=1.1*k+.1;o[9]=.9*k+.1;o[7]=o[10]=.45;o[11]=(.42+.2*s)*k;o[14]=(.2-.35*s)*k;o[13]=.3+.55*k;o[16]=.3+.7*k;o[12]=.14*k;o[15]=.26*k}],
 /* topu alma: açılarak dönüş, uylukla indirme, sırtı rakibe dönük saklama */
 donus:[.6,(t,o)=>{const k=td(t,.3,.6);o[0]=.1;o[1]=-.13*k;o[3]=kf(t,[[0,0],[.3,.42],[.65,-.45],[1,0]]);o[14]=.32*k;o[15]=.52*k;o[16]=.5*k+.1;o[11]=.14*k;o[13]=.5;o[6]=.75*k+.1;o[9]=.55*k+.1;o[5]=-.15*k;o[8]=.3*k;o[7]=o[10]=.6;o[4]=.1*k}],
 uyluk:[.58,(t,o)=>{const k=td(t,.28,.55);o[0]=-.07*k;o[14]=1.22*k;o[15]=.12*k;o[16]=1.3*k;o[13]=.22;o[5]=o[8]=.15*k;o[6]=o[9]=.72*k+.1;o[7]=o[10]=.7;o[4]=.35*k}],
 sirt:[1.1,(t,o,y,z)=>{const k=td(t,.15,.82),s=Math.sin(z*6);o[0]=-.06*k;o[2]=.26*k;o[3]=.14*s*k;o[4]=.2*k;o[5]=o[8]=-.22*k;o[6]=o[9]=1*k+.1;o[7]=o[10]=.75*k+.2;o[11]=(.42+.06*s)*k;o[14]=(.42-.06*s)*k;o[12]=o[15]=.26*k;o[13]=o[16]=.8*k}],
 yorgun:[2.8,(t,o,y,z)=>{const k=td(t,.16,.86),s=Math.sin(z*4.2);o[0]=.12*k;o[2]=(.82+.03*s)*k;o[4]=(.18+.05*s)*k;o[5]=o[8]=.82*k;o[6]=o[9]=.16*k;o[7]=o[10]=.28*k;o[11]=o[14]=.34*k;o[12]=o[15]=.14*k;o[13]=o[16]=.55*k}],
 omuz:[.6,(t,o,y)=>{const k=td(t,.3,.6);o[1]=.34*k*(y||1);o[0]=.14*k;o[3]=.25*k*(y||1);o[6]=o[9]=.35*k;o[7]=o[10]=1.35*k;o[12]=o[15]=.22*k;o[13]=o[16]=.55*k;o[11]=o[14]=.28*k}],
 top:[1.5,(t,o)=>{const k=td(t,.15,.82);o[14]=.72*k;o[16]=.95*k;o[15]=.05;o[13]=.12;o[5]=o[8]=.12;o[6]=o[9]=.4*k;o[7]=o[10]=.5*k;o[4]=-.12*k;o[2]=-.05*k}],
 topuk:[.55,(t,o)=>{o[14]=kf(t,[[0,0],[.35,.5],[.6,-.55],[1,0]]);o[16]=kf(t,[[0,.2],[.35,.3],[.6,1],[1,.2]]);o[0]=.12;o[13]=.3;o[6]=o[9]=.5;o[7]=o[10]=.6;o[3]=.15}],
 yakala:[1.3,(t,o)=>{const k=td(t,.2,.55);o[5]=o[8]=2.9*k+.9*(1-k);o[6]=o[9]=.06;o[7]=o[10]=.3+.9*(1-k);o[14]=.95*k;o[16]=1.35*k;o[13]=.2;o[2]=-.12*k;o[17]=kf(t,[[0,0],[.3,.6],[.6,0],[1,0]])}],
 kapan:[1.8,(t,o,y)=>{const k=kf(t,[[0,1],[.68,1],[1,0]]);o[1]=1.3*k*(y||1);o[0]=.35*k;o[2]=.35*k;o[5]=o[8]=1.7*k;o[6]=o[9]=.1;o[7]=o[10]=.7*k;o[11]=o[14]=.75*k;o[13]=o[16]=1.25*k}],
 kart:[2.2,(t,o)=>{const k=td(t,.12,.86);o[8]=3*k;o[9]=.08;o[10]=.12;o[5]=.1;o[4]=-.05}],
 yat:[4.4,(t,o,y,z)=>{const k=td(t,.07,.76),s=Math.sin(z*3.1);o[0]=1.45*k;o[2]=-.15*k;o[4]=-.3*k;o[5]=1.5*k;o[8]=1.2*k;o[6]=o[9]=.45;o[7]=1.5*k;o[10]=1.7*k;o[11]=(.5+.15*s)*k;o[14]=.2*k;o[13]=(1.5+.2*s)*k;o[16]=.6*k}],
 plase:[.8,(t,o)=>{o[0]=.06;o[1]=.1;o[3]=kf(t,[[0,0],[.35,-.45],[.6,.4],[1,.05]]);o[14]=kf(t,[[0,0],[.35,-.6],[.5,.5],[.7,.85],[1,.1]]);o[15]=kf(t,[[0,0],[.35,.35],[.7,.25],[1,0]]);o[16]=kf(t,[[0,.3],[.35,1],[.5,.15],[1,.25]]);o[11]=.08;o[13]=.3;o[5]=kf(t,[[0,0],[.35,.5],[.7,-.3],[1,0]]);o[6]=.7;o[9]=.6;o[7]=o[10]=.45}],
 vole:[.8,(t,o)=>{const k=td(t,.4,.6);o[0]=-.32*k;o[1]=.34*k;o[3]=kf(t,[[0,0],[.3,-.5],[.6,.5],[1,0]]);o[14]=kf(t,[[0,0],[.28,-.4],[.45,1.15],[.62,1.5],[1,.1]]);o[15]=.35*k;o[16]=kf(t,[[0,.4],[.28,1.5],[.45,.1],[1,.3]]);o[11]=-.1;o[13]=.35;o[6]=o[9]=1.05*k;o[5]=.4*k;o[8]=-.4*k;o[7]=o[10]=.3;o[17]=.12*k}],
 kontrol:[.5,(t,o)=>{const k=td(t,.25,.55);o[0]=.1;o[14]=.62*k;o[15]=.28*k;o[16]=.55*k;o[11]=-.08;o[13]=.42;o[6]=o[9]=.5*k+.1;o[7]=o[10]=.6;o[4]=.3*k}],
 gogus:[.62,(t,o)=>{const k=td(t,.25,.5);o[0]=-.12*k;o[2]=-.42*k;o[4]=.35*k;o[5]=o[8]=.35*k;o[6]=o[9]=.95*k+.1;o[7]=o[10]=.95;o[13]=o[16]=.5*k;o[11]=o[14]=.2*k;o[17]=.06*k}],
 calim:[.78,(t,o)=>{const s=Math.sin(t*6.283),k=Math.sin(t*3.1416);o[0]=.2*k;o[1]=.2*s;o[3]=.5*s;o[14]=.55*k;o[15]=.5*k*(s>0?1:-.2);o[16]=.55;o[11]=.1;o[12]=.3*k*(s<0?1:.2);o[13]=.6;o[6]=.75*k;o[9]=.75*k;o[7]=o[10]=.7}],
 dus:[2.7,(t,o)=>{const k=td(t,.1,.62);o[0]=1.45*k;o[2]=-.2*k;o[4]=-.45*k;o[5]=1.9*k;o[8]=1.6*k;o[6]=o[9]=.35;o[7]=1.1*k;o[10]=.7*k;o[11]=.1;o[14]=.35*k;o[13]=.4*k;o[16]=.95*k}],
 itiraz:[1.7,(t,o)=>{const k=td(t,.15,.75);o[4]=-.12*k;o[5]=o[8]=.55*k;o[6]=o[9]=.85*k;o[7]=o[10]=1*k}],
 alkis:[1.8,(t,o,y,z)=>{const k=td(t,.12,.85),s=Math.sin(z*17);o[5]=o[8]=1.75*k;o[6]=o[9]=(.04+.16*s)*k;o[7]=o[10]=.75*k;o[4]=-.1}],
 el:[1.4,(t,o)=>{const k=td(t,.15,.75);o[8]=2.75*k;o[9]=.15;o[10]=.2;o[5]=.15}],
 isaret:[1.3,(t,o)=>{const k=td(t,.18,.7);o[8]=1.5*k;o[9]=.2*k;o[10]=.1;o[3]=.15*k}],
 bel:[2.6,(t,o)=>{const k=td(t,.12,.88);o[5]=o[8]=-.42*k;o[6]=o[9]=.72*k;o[7]=o[10]=1.5*k;o[4]=.08}],
 esne:[2.2,(t,o)=>{const k=td(t,.25,.75);o[0]=.06;o[2]=1.05*k;o[4]=-.2*k;o[5]=o[8]=.75*k;o[7]=o[10]=.2;o[13]=o[16]=.25*k}],
 degaj:[1,(t,o)=>{o[0]=kf(t,[[0,.1],[.4,-.22],[.65,.2],[1,.05]]);o[3]=kf(t,[[0,0],[.4,-.45],[.6,.35],[1,0]]);o[14]=kf(t,[[0,0],[.4,-1.05],[.52,.55],[.7,1.45],[1,.1]]);o[16]=kf(t,[[0,.3],[.4,1.5],[.53,.08],[1,.3]]);o[11]=.1;o[13]=.3;o[5]=kf(t,[[0,0],[.4,.9],[.7,-.4],[1,0]]);o[6]=.95;o[9]=.75;o[7]=o[10]=.35}],
 elat:[.85,(t,o)=>{o[0]=kf(t,[[0,0],[.4,-.15],[.65,.25],[1,.05]]);o[3]=kf(t,[[0,0],[.4,-.5],[.65,.4],[1,0]]);o[8]=kf(t,[[0,.4],[.4,3],[.62,1.7],[1,.2]]);o[10]=kf(t,[[0,1],[.4,.7],[.62,.1],[1,.3]]);o[9]=.2;o[5]=kf(t,[[0,.4],[.4,1.2],[1,0]]);o[6]=.4;o[11]=kf(t,[[0,0],[.5,.5],[1,.1]]);o[14]=-.25;o[13]=.25;o[16]=.4}],
 diz:[9,(t,o,y,z)=>{o[0]=-.3;o[2]=-.15;o[4]=-.2;o[11]=o[14]=.32;o[12]=o[15]=.2;o[13]=o[16]=2.25;const s=Math.sin(z*5+y);o[5]=o[8]=.9+.15*s;o[6]=o[9]=1.35;o[7]=o[10]=.35}],
 ucak:[9,(t,o,y,z)=>{const s=Math.sin(z*3.2+y);o[1]=.2*s;o[5]=o[8]=.1;o[6]=1.5-.25*s;o[9]=1.5+.25*s;o[7]=o[10]=.08;o[4]=-.1}],
 yumruk:[9,(t,o,y,z)=>{const s=Math.sin(z*7+y);o[8]=2.45+.45*s;o[9]=.15;o[10]=.5-.35*s;o[5]=.5;o[6]=.35;o[7]=1.7;o[2]=-.1;o[11]=.1;o[14]=.1;o[13]=o[16]=.25+.3*Math.max(0,-s);o[17]=.34*Math.max(0,s)}],
 vur:[.85,(t,o)=>{o[0]=kf(t,[[0,.05],[.3,-.08],[.6,.16],[1,.05]]);o[3]=kf(t,[[0,0],[.3,-.35],[.55,.3],[1,0]]);o[14]=kf(t,[[0,0],[.3,-.85],[.45,.55],[.65,1.15],[1,.1]]);o[16]=kf(t,[[0,.3],[.3,1.35],[.46,.12],[.7,.15],[1,.3]]);o[11]=.12;o[13]=.28;o[5]=kf(t,[[0,0],[.3,.7],[.6,-.3],[1,0]]);o[6]=.75;o[8]=kf(t,[[0,0],[.3,-.7],[.6,.5],[1,0]]);o[10]=.5;o[9]=.55;o[7]=.5}],
 pas:[.54,(t,o)=>{o[0]=.08;o[14]=kf(t,[[0,0],[.35,-.45],[.55,.55],[1,.05]]);o[16]=kf(t,[[0,.3],[.35,.8],[.55,.1],[1,.25]]);o[15]=.2;o[11]=.08;o[13]=.22;o[5]=kf(t,[[0,.1],[.35,.4],[1,0]]);o[6]=.4;o[8]=-.2;o[9]=.35;o[7]=o[10]=.5}],
 kafa:[.8,(t,o)=>{o[2]=kf(t,[[0,0],[.38,-.4],[.55,.45],[1,.05]]);o[4]=kf(t,[[0,0],[.38,-.35],[.55,.4],[1,0]]);o[5]=o[8]=kf(t,[[0,0],[.35,.9],[.6,-.2],[1,0]]);o[6]=o[9]=.7;o[7]=o[10]=1.1;o[11]=kf(t,[[0,.2],[.4,-.2],[1,.1]]);o[14]=kf(t,[[0,.2],[.4,-.35],[1,.1]]);o[13]=o[16]=kf(t,[[0,.7],[.4,.9],[.8,.2],[1,.4]]);o[17]=kf(t,[[0,0],[.45,.55],[.9,0],[1,0]])}],
 tac:[.9,(t,o)=>{o[5]=o[8]=kf(t,[[0,2.9],[.45,3.3],[.62,2.1],[1,1]]);o[6]=o[9]=-.12;o[7]=o[10]=kf(t,[[0,1],[.45,1.6],[.62,.2],[1,.3]]);o[2]=kf(t,[[0,0],[.45,-.35],[.65,.3],[1,.1]]);o[11]=.25;o[14]=-.2;o[13]=.15;o[16]=.3}],
 kay:[.95,(t,o)=>{const k=kf(t,[[0,0],[.25,1],[.7,1],[1,0]]);o[0]=-1.05*k;o[1]=.18*k;o[2]=.5*k;o[4]=.35*k;o[14]=.42*k;o[16]=.1;o[11]=.5*k;o[12]=.55*k;o[13]=2.5*k;o[5]=-.6*k;o[6]=.8*k;o[8]=-.2*k;o[9]=.9*k;o[17]=0}],
 ayak:[.45,(t,o)=>{const k=kf(t,[[0,0],[.4,1],[1,0]]);o[0]=.1;o[14]=.8*k;o[16]=.25;o[15]=.2*k;o[11]=-.1;o[13]=.4;o[6]=o[9]=.6*k;o[7]=o[10]=.6}],
 uc:[2.9,(t,o,y)=>{const S=t*2.9,sg=y<0?-1:1,h=Math.max(0,Math.min(1,Math.abs(y)-1)),k=kf(S,[[0,0],[.09,.06],[.3,1],[3,1]]),c=kf(S,[[0,0],[.08,1],[.2,0]]),r=sg>0,tek=h>.7?1:0;o[1]=sg*k*kf(S,[[0,1.2],[.3,1.66-.78*h],[.62,1.55],[3,1.5]]);o[2]=-.18*k*kf(S,[[0,1],[.4,1],[.7,0]]);o[17]=kf(S,[[0,0],[.1,.02],[.28,.1+.82*h],[.36,.1+.8*h],[.66,0],[3,0]]);
  const u=2.8*k+.7*(1-k),a=kf(S,[[0,1],[.6,1],[.95,.72],[3,.72]]);o[5]=u*a*(tek&&r?.55:1);o[8]=u*a*(tek&&!r?.55:1);o[6]=o[9]=.06+.3*(1-k);o[7]=o[10]=.18+.5*(1-k);o[4]=-.25*k;
  const in_=kf(S,[[0,0],[.45,0],[.7,1],[3,1]]),us=.75+.35*in_,uz=1.25+.45*in_;o[11]=(r?us:.05+.25*in_)*k+.5*c;o[14]=(r?.05+.25*in_:us)*k+.5*c;o[13]=(r?uz:.2+.35*in_)*k+1*c;o[16]=(r?.2+.35*in_:uz)*k+1*c;o[3]=sg*.3*k*(1-in_);o[12]=(r?.25:.05)*k;o[15]=(r?.05:.25)*k}],
 al:[1.7,(t,o)=>{const k=kf(t,[[0,0],[.17,1],[.5,1],[.85,0],[1,0]]);o[0]=.72*k;o[2]=.8*k;o[4]=-.45*k;o[5]=o[8]=1.05*k+.4*(1-k);o[6]=o[9]=-.1;o[7]=o[10]=.2*k+1.5*(1-k);o[11]=1.05*k;o[14]=.35*k;o[13]=1.35*k;o[16]=1.75*k}],
 ayakla:[1.05,(t,o,y)=>{const k=td(t,.2,.55),r=y>0;o[17]=0;o[1]=(r?-.2:.2)*k;o[0]=.15*k;o[r?15:12]=.92*k;o[r?12:15]=.3*k;o[r?16:13]=.1;o[r?13:16]=1.15*k;o[r?11:14]=.55*k;o[r?14:11]=.25*k;o[6]=o[9]=1.15*k+.2;o[5]=o[8]=.35;o[7]=o[10]=.25}],
 tasi:[9,(t,o)=>{o[5]=o[8]=.15;o[6]=o[9]=-.1;o[7]=o[10]=1.05}],
 tacb:[9,(t,o)=>{o[5]=o[8]=2.95;o[6]=o[9]=-.1;o[7]=o[10]=1.05;o[2]=-.12}],
 baraj:[9,(t,o,y,z)=>{const s=Math.sin(z*3+y);o[5]=o[8]=.42;o[6]=o[9]=-.3;o[7]=o[10]=.55;o[0]=.05;o[4]=.05*s;o[13]=o[16]=.12+.05*s;o[11]=o[14]=.06}],
 sicra:[.95,(t,o)=>{const c=kf(t,[[0,0],[.18,1],[.34,0],[.72,0],[.85,.7],[1,0]]);o[5]=o[8]=.45;o[6]=o[9]=-.28;o[7]=o[10]=.6;o[11]=o[14]=.55*c;o[13]=o[16]=1.1*c+.15;o[0]=.15*c;o[17]=kf(t,[[0,0],[.22,0],[.5,.5],[.78,0],[1,0]])}],
 tut:[1.2,(t,o)=>{const k=kf(t,[[0,0],[.15,1],[.7,1],[1,0]]);o[0]=.3*k;o[5]=o[8]=.62*k;o[6]=o[9]=-.12;o[7]=o[10]=.85*k;o[11]=o[14]=.5*k;o[13]=o[16]=.9*k}],
 hazir:[9,(t,o,y,z)=>{const s=Math.sin(z*5.2+y),c=Math.abs(Math.sin(z*5.2+y)),k=Math.max(0,s),l=Math.max(0,-s);o[0]=.38;o[1]=.07*s;o[2]=.12;o[3]=.05*s;o[4]=-.42;o[5]=.62+.1*k;o[8]=.62+.1*l;o[6]=.55+.08*c;o[9]=.55+.08*c;o[7]=o[10]=.62;o[11]=.62+.16*k;o[14]=.62+.16*l;o[12]=o[15]=.3;o[13]=1.02+.3*k;o[16]=1.02+.3*l;o[17]=.025*c}],
 /* yerden uçuşa: önce yana adım, sonra itiş; havada üst bacak çekili, alt bacak uzun; yere kayarak iner */
 hop:[.4,(t,o)=>{const c=kf(t,[[0,.4],[.25,1],[.55,0],[1,1]]);o[0]=.3;o[4]=-.3;o[5]=o[8]=.85;o[6]=o[9]=.6;o[7]=o[10]=.7;o[11]=o[14]=.35+.35*c;o[12]=o[15]=.26;o[13]=o[16]=.6+.65*c;o[17]=kf(t,[[0,0],[.25,0],[.55,.1],[.9,0],[1,0]])}],
 yay:[1.2,(t,o)=>{const k=td(t,.17,.6);o[0]=.16*k;o[2]=.12*k;o[4]=-.25*k;o[5]=o[8]=.55*k;o[6]=o[9]=1.3*k;o[7]=o[10]=.14;o[11]=o[14]=.5*k;o[12]=o[15]=.74*k;o[13]=o[16]=.62*k+.1;o[17]=kf(t,[[0,0],[.14,.12],[.28,0],[1,0]])}],
 yumrukla:[1,(t,o)=>{const k=td(t,.22,.62);o[2]=kf(t,[[0,0],[.25,-.2],[.42,.12],[1,0]]);o[4]=-.3*k;o[5]=o[8]=kf(t,[[0,.6],[.26,2.1],[.4,2.72],[.62,2.3],[1,.4]]);o[6]=o[9]=-.1;o[7]=o[10]=kf(t,[[0,1.5],[.26,1.75],[.4,.1],[.62,.3],[1,.8]]);o[14]=.85*k;o[16]=1.25*k;o[11]=-.1*k;o[13]=.25;o[17]=kf(t,[[0,0],[.14,0],[.4,.5],[.72,0],[1,0]])}],
 salla:[9,(t,o,y,z)=>{const s=Math.sin(z*6.5+y);o[0]=.16;o[5]=o[8]=.35;o[6]=o[9]=1.2+.38*s;o[7]=o[10]=.25;o[11]=o[14]=.32;o[12]=.2+.1*s;o[15]=.2-.1*s;o[13]=o[16]=.62+.12*s;o[1]=.07*s}],
 makas:[.82,(t,o)=>{const k=Math.sin(t*3.1416);o[0]=.22*k;o[1]=.16*Math.sin(t*6.283);o[3]=.35*Math.sin(t*6.283);o[14]=kf(t,[[0,0],[.3,.75],[.55,.35],[1,.1]]);o[15]=kf(t,[[0,0],[.2,-.3],[.5,.62],[1,.05]]);o[16]=kf(t,[[0,.3],[.3,.7],[.6,.35],[1,.3]]);o[11]=-.08;o[13]=.55;o[6]=.8*k;o[9]=.55*k;o[7]=o[10]=.6}],
 taban:[.6,(t,o)=>{const k=td(t,.3,.6);o[0]=.1;o[4]=.25*k;o[14]=.75*k;o[16]=.95*k;o[15]=.06;o[11]=-.06;o[13]=.35;o[6]=o[9]=.42*k+.08;o[7]=o[10]=.6}],
 kulak:[9,(t,o,y,z)=>{const s=Math.sin(z*2+y);o[8]=.5;o[9]=1.35;o[10]=2.35;o[5]=.1;o[6]=.75+.06*s;o[7]=.5;o[1]=.05*s;o[4]=-.05}],
 gok:[9,(t,o,y,z)=>{const s=Math.sin(z*2.4+y);o[5]=o[8]=2.75+.08*s;o[6]=o[9]=.28;o[7]=o[10]=.12;o[4]=-.42;o[2]=-.14}],
 sev:[9,(t,o,y,z)=>{const s=Math.sin(z*9+y*5);o[5]=o[8]=2.5+.25*s;o[6]=o[9]=.5;o[7]=o[10]=.35;o[2]=-.12;o[4]=-.15}],
 kucak:[9,(t,o,y,z)=>{const s=Math.sin(z*7+y*3);o[0]=.12;o[5]=o[8]=1.5;o[6]=o[9]=.35;o[7]=o[10]=.5+.2*s;o[13]=o[16]=.25+.2*Math.max(0,s);o[17]=.1*Math.max(0,s)}],
 uzul:[9,(t,o)=>{o[2]=.18;o[4]=.35;o[5]=o[8]=2.35;o[6]=o[9]=.55;o[7]=o[10]=2.2}]};
/* ---- adım: yere basan ayak yerde sabit kalır (iki kemikli çözüm), havadaki bacak insan koşusunun açılarını izler ---- */
const adim=v=>.62+.62*v-.022*v*v,YH=[0,.8,1.5,2.1,2.8,3.8,5,6.5,8.5],YN=48,YT=[];
(()=>{const U=.42,D=.41,ka=(a,b,k)=>a+(b-a)*k,sm=(a,b,x)=>{x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x)},dip=q=>Math.min(-.08*Math.cos(q)-.15*Math.sin(q),-.08*Math.cos(q)+.07*Math.sin(q));
 for(const v of YH){const r=sm(1.7,2.7,v),sp=sm(2.6,8,v),d=ka(.62,ka(.4,.215,sp),r),T=d*adim(v),xf=ka(Math.min(.33,.42*T),ka(.25,.3,sp),r),H=f=>ka(.872+.016*Math.cos(12.566*(f-d/2)),ka(.85,.868,sp)-ka(.034,.026,sp)*Math.cos(12.566*(f-d/2)),r);
  const bas=f=>{const t=f/d,y=Math.max(0,(t-.5)/.5),q=-ka(.3,.06,r)*Math.max(0,1-t/.16)+ka(.85,1,sp)*y*y,x=xf-T*t+.15*(1-Math.cos(q))+.08*Math.sin(Math.max(0,q)),h=H(f)+dip(q),L=Math.min(.826,Math.hypot(x,h)),a=Math.atan2(x,h),k=Math.PI-Math.acos((U*U+D*D-L*L)/(2*U*D)),b=a+Math.acos((U*U+L*L-D*D)/(2*U*L));return[b,k,q+b-k]};
  /* havadaki bacak: [zaman, kalça, diz, bilek] */
  const Y=[[.33,.2,1.15,.2],[.66,.55,.85,-.18],[.86,.54,.3,-.2]],J=[[.27,-.1,1.2,.38],[.55,.42,1.62,.05],[.82,.62,.8,-.15]],K=[[.25,-.12,1.62,.4],[.5,.72,2.12,.15],[.77,1.2,1.2,-.05]],e=.02,A=[];
  A.push([d-e,...bas(d-e)],[d,...bas(d)]);for(let i=0;i<3;i++){const p=Y[i].map((w,n)=>ka(w,ka(J[i][n],K[i][n],sp),r));A.push([d+(1-d)*p[0],p[1],p[2],p[3]])}A.push([1,...bas(0)],[1+e,...bas(e)]);
  const O=[];for(let i=0;i<YN;i++){const f=i/YN;if(f<=d){O.push(bas(f));continue}let j=1;while(f>A[j+1][0])j++;const a=A[j],b=A[j+1],w=b[0]-a[0],t=(f-a[0])/w,n=[];for(let c=1;c<4;c++){const m0=(b[c]-A[j-1][c])/(b[0]-A[j-1][0])*w,m1=(A[j+2][c]-a[c])/(A[j+2][0]-a[0])*w,t2=t*t,t3=t2*t;n.push((2*t3-3*t2+1)*a[c]+(t3-2*t2+t)*m0+(3*t2-2*t3)*b[c]+(t3-t2)*m1)}n[1]=Math.max(.04,n[1]);O.push(n)}
  const S=O.map((o,i)=>o.map((x,c)=>(O[(i+YN-1)%YN][c]+2*x+O[(i+1)%YN][c])/4)),alt=(i)=>{const [h,k,a]=S[i%YN],q=a+k-h;return H(i/YN)-U*Math.cos(h)-D*Math.cos(h-k)+dip(q)};
  const F=new Float32Array(YN*4);S.forEach((o,i)=>{F[i*4]=o[0];F[i*4+1]=o[1];F[i*4+2]=o[2];F[i*4+3]=Math.max(0,Math.min(alt(i),alt(i+YN/2)))});let m=0;for(let i=0;i<YN;i++)m+=F[i*4]/YN;YT.push({F,m})}})();
const YO=[0,0,0,0,0],yurOku=(v,f)=>{let i=0;while(i<YH.length-2&&v>YH[i+1])i++;const w=Math.max(0,Math.min(1,(v-YH[i])/(YH[i+1]-YH[i])));f=(f-Math.floor(f))*YN;const a=Math.floor(f)%YN,b=(a+1)%YN,t=f-Math.floor(f),A=YT[i].F,B=YT[i+1].F;for(let c=0;c<4;c++){const p=A[a*4+c]+(A[b*4+c]-A[a*4+c])*t,q=B[a*4+c]+(B[b*4+c]-B[a*4+c])*t;YO[c]=p+(q-p)*w}YO[4]=YT[i].m+(YT[i+1].m-YT[i].m)*w;return YO};
/* p: x z y h(yön) ph(adım) v(hız) a(hareket adı) at(geçen sn) ay(taraf) w(ağırlık) b(boy) */
let olc=1;const GR=Array.from({length:13},()=>new Float32Array(12)),MX=new Float32Array(12);
/* dördeyler: [x,y,z,w] art arda. QA duruş, QB karışan hareket */
const QA=new Float32Array(52),QD=new Float32Array(52),QB=new Float32Array(52),QC=new Float32Array(52),q0=new Float32Array(4),q1=new Float32Array(4),q2=new Float32Array(4);
const qCarp=(o,i,a,j,b,k)=>{const x=a[j],y=a[j+1],z=a[j+2],w=a[j+3],X=b[k],Y=b[k+1],Z=b[k+2],W=b[k+3];o[i]=w*X+x*W+y*Z-z*Y;o[i+1]=w*Y-x*Z+y*W+z*X;o[i+2]=w*Z+x*Y-y*X+z*W;o[i+3]=w*W-x*X-y*Y-z*Z};
/* Ry*Rx*Rz */
const qAci=(o,i,ax,ay,az)=>{const a=Math.sin(ax/2),A=Math.cos(ax/2),b=Math.sin(ay/2),B=Math.cos(ay/2),c=Math.sin(az/2),C=Math.cos(az/2),x=B*a,y=b*A,z=-b*a,w=B*A;o[i]=x*C+y*c;o[i+1]=y*C-x*c;o[i+2]=z*C+w*c;o[i+3]=w*C-z*c};
const qAra=(a,i,b,j,t)=>{if(t<=0)return;const s=a[i]*b[j]+a[i+1]*b[j+1]+a[i+2]*b[j+2]+a[i+3]*b[j+3]<0?-t:t,u=1-t;let l=0;for(let k=0;k<4;k++){a[i+k]=a[i+k]*u+b[j+k]*s;l+=a[i+k]*a[i+k]}l=1/Math.sqrt(l||1);for(let k=0;k<4;k++)a[i+k]*=l};
const kemik=(o,p,x,y,z,q,k)=>{const a=q[k],b=q[k+1],c=q[k+2],w=q[k+3],r0=1-2*(b*b+c*c),r1=2*(a*b-c*w),r2=2*(a*c+b*w),r3=2*(a*b+c*w),r4=1-2*(a*a+c*c),r5=2*(b*c-a*w),r6=2*(a*c-b*w),r7=2*(b*c+a*w),r8=1-2*(a*a+b*b);
 for(let i=0;i<3;i++){const A=p[i*4],B=p[i*4+1],C=p[i*4+2],D=p[i*4+3];o[i*4]=A*r0+B*r3+C*r6;o[i*4+1]=A*r1+B*r4+C*r7;o[i*4+2]=A*r2+B*r5+C*r8;o[i*4+3]=A*x+B*y+C*z+D}};
/* gerçek insan kayıtları (hareket.js) */
let KD=null;try{const b=atob(MKV.d);const u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);KD=new Int16Array(u.buffer)}catch(e){}
let kBos=0;const kare=(o,i)=>{for(let k=0;k<13;k++){const x=KD[i*40+k*3]/32767,y=KD[i*40+k*3+1]/32767,z=KD[i*40+k*3+2]/32767;o[k*4]=x;o[k*4+1]=y;o[k*4+2]=z;o[k*4+3]=Math.sqrt(Math.max(0,1-x*x-y*y-z*z))}return KD[i*40+39]/10000};
/* t saniye (döngüde 0-1 evre). ayn: sağ sol değişir */
const AYN=[0,1,2,5,6,3,4,10,11,12,7,8,9];
const klip=(o,ad,t,dn,ayn)=>{const K=MKV.k[ad],n=K[1];let f=dn?(t-Math.floor(t))*n:Math.max(0,Math.min(n-1,t*K[2]));const i=Math.floor(f)%n,j=dn?(i+1)%n:Math.min(n-1,i+1),w=f-Math.floor(f),a=kare(o,K[0]+i),b=kare(QC,K[0]+j);for(let k=0;k<13;k++)qAra(o,k*4,QC,k*4,w);kBos=a+(b-a)*w;if(ayn){QC.set(o);for(let k=0;k<13;k++){const s=AYN[k]*4;o[k*4]=QC[s];o[k*4+1]=-QC[s+1];o[k*4+2]=-QC[s+2];o[k*4+3]=QC[s+3]}}};
/* kayıt evresi 0: sol ayak sağın önüne geçerken. Tablodaki aynı an */
const evre=v=>{const x=f=>{const L=yurOku(v,f);return .42*Math.sin(L[0])+.41*Math.sin(L[0]-L[1])};let o=x(.5)-x(1);for(let i=1;i<=100;i++){const f=.5+i/100,y=x(f)-x(f+.5);if(o<0&&y>=0)return f-.01*y/(y-o||1);o=y}return .75},EV=[evre(1.3),evre(3.2),evre(3.6)];
/* hareket: [kayıt, kayıtta başlangıç gecikmesi, sıçrama katı] */
const KH={vur:['vur',-.03,1],plase:['plase',-.03,1],pas:['pas',-.02,1],vole:['vole',-.02,1],degaj:['vur',.15,1],kafa:['kafa',-.05,1.9]},KK={dus:1.15,yat:2.85,uc:1.35,dalkafa:1.15,rovesata:1.3};
/* açılardan dördeye */
/* sağ ayakla yapılan hareketin sol ayaklı hali */
const SOLAK={vur:1,plase:1,pas:1,vole:1,kontrol:1,taban:1,ayak:1,calim:1,makas:1,topuk:1,dispas:1,yanpas:1,uzunpas:1,falso:1,asirt:1,uzan:1,donus:1,uyluk:1,rovesata:1},ayna=o=>{QC.set(o);for(let k=0;k<13;k++){const s=AYN[k]*4;o[k*4]=QC[s];o[k*4+1]=-QC[s+1];o[k*4+2]=-QC[s+2];o[k*4+3]=QC[s+3]}};
const acidan=(o,Q)=>{qAci(Q,0,o[0],o[18],o[1]);qAci(Q,4,o[2],o[3],0);qAci(Q,8,o[4],-o[3]*.7,0);qAci(Q,12,-o[5],0,o[6]);qAci(Q,16,-o[7],0,0);qAci(Q,20,-o[8],0,-o[9]);qAci(Q,24,-o[10],0,0);qAci(Q,28,-o[11],0,o[12]);qAci(Q,32,o[13],0,0);qAci(Q,36,o[19],0,0);qAci(Q,40,-o[14],0,-o[15]);qAci(Q,44,o[16],0,0);qAci(Q,48,o[20],0,0)};
function durus(p,out,zaman){const v=Math.abs(p.v),A=Math.min(1,v/7.5),o=AC,vf=p.vf===undefined?1:p.vf,vs=p.vs||0,st=p.st||[1,1,0],g=Math.min(1,v/.7),jk=p.jk?1:0,yn=vf<-.2?-1:1,f=p.ph/6.283*yn+.6,af=Math.max(.35,Math.abs(vf));
 o.fill(0);const L=yurOku(v,f),m=L[4],l0=L[0],l1=L[1],l2=L[2],gp=L[3],R_=yurOku(v,f+.5),r0=R_[0],r1=R_[1],r2=R_[2],fk=(l0-r0)*.5;
 o[0]=.03+(.13+st[2])*A*Math.max(-.4,vf)+(p.li||0)*.026+.12*jk;o[1]=-(p.ly||0)*.034;o[2]=.05+.05*A+.05*jk;o[4]=-(o[0]+o[2])*.75;o[18]=-.2*g*fk*af;o[3]=(.34+.2*A)*g*fk*af-o[18];
 const e0=o[0],hl=m+(l0-m)*af,hr=m+(r0-m)*af,cm=.16*jk;o[11]=(hl+cm)*g+e0;o[14]=(hr+cm)*g+e0;o[13]=.06+(l1+1.9*cm-.06)*g;o[16]=.06+(r1+1.9*cm-.06)*g;o[19]=(l2-.9*cm)*g-.06*(1-g);o[20]=(r2-.9*cm)*g-.06*(1-g);if(jk&&g<1){const q=.3*(1-g);o[11]+=q;o[14]+=q;o[13]+=q*2;o[16]+=q*2;o[19]-=q;o[20]-=q}
 const kl=(v<2.2?.75:1.15)*g*st[1];o[5]=-kl*fk-.05*A;o[8]=kl*fk-.05*A;const db=.28+Math.min(1,Math.max(0,(v-1.4)/2))*1.15*st[1];o[7]=db+.38*A*(-fk)+.35*jk;o[10]=db+.38*A*fk+.35*jk;o[6]=o[9]=.1+.05*A+.35*jk;
 if(vs){const w=vs*yn*g*.85;o[12]+=w*(l0-m)+.06*Math.abs(vs);o[15]-=w*(r0-m)-.06*Math.abs(vs)}
 if(v<.9){const w=1-v/.9,n=Math.sin(zaman*1.4+p.no*1.7),n2=Math.sin(zaman*.45+p.no*2.3);o[1]+=.03*n2*w;o[2]+=.02*n*w;o[4]+=.03*n*w;o[5]+=(.06+.05*n)*w;o[8]+=(.06-.05*n)*w;o[7]+=.16*w;o[10]+=.16*w;o[12]+=(.07-.03*n2)*w;o[15]+=(.07+.03*n2)*w;o[13]+=.12*Math.max(0,n2)*w;o[11]+=.07*Math.max(0,n2)*w;o[16]+=.12*Math.max(0,-n2)*w;o[14]+=.07*Math.max(0,-n2)*w}
 o[12]-=.055*A;o[15]-=.055*A;o[17]=gp*g;acidan(o,QA);
 /* gövde, baş ve kollar gerçek koşudan; bacaklar yere basan tablodan */
 if(KD){const ez=(a,b,x)=>{x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x)};if(g>.02){const w1=ez(1.5,2.8,v),w2=ez(3.1,4.4,v),wm=g*(1-.6*ez(4.6,8,v))*(jk?.55:1)*(vf<0?.5:1);klip(QB,'yuru',f-EV[0],1);if(w1>0){klip(QD,'kos',f-EV[1],1);for(let k=0;k<28;k+=4)qAra(QB,k,QD,k,w1)}if(w2>0){klip(QD,'hizli',f-EV[2],1);for(let k=0;k<28;k+=4)qAra(QB,k,QD,k,w2)}
   qAci(q0,0,(p.li||0)*.026+.12*jk+.07*A*Math.max(-.4,vf),0,-(p.ly||0)*.034);qCarp(q1,0,q0,0,QB,0);
   q0.set(QA.subarray(0,4));qAra(QA,0,q1,0,wm);for(let k=4;k<28;k+=4)qAra(QA,k,QB,k,wm);
   /* leğen değişti: bacak yönleri aynı kalsın */
   q1[0]=-QA[0];q1[1]=-QA[1];q1[2]=-QA[2];q1[3]=QA[3];qCarp(q2,0,q1,0,q0,0);for(const k of [28,40]){q0.set(QA.subarray(k,k+4));qCarp(QA,k,q2,0,q0,0)}}
  const wd=(1-Math.min(1,v/.9))*(jk?.3:1);if(wd>.02){const T=4,u=(zaman*(.8+p.no%5*.08)+p.no*1.37)%(2*T);klip(QB,'dur',u<T?u:2*T-u,0,p.no%2);for(let k=0;k<52;k+=4)qAra(QA,k,QB,k,wd)}}
 /* yeni hareket, süren hareketin kaldığı duruştan başlar: araya dik duruş girmez */
 const esk=p.a&&p.oa&&p.at<.2&&HAR[p.oa];for(let tur=esk?0:1;tur<2;tur++){const [pa,pt,py]=tur?[p.a,p.at,p.ay]:[p.oa,p.oat+p.at*.3,p.oay];if(pa&&HAR[pa]){const H=HAR[pa],t=Math.min(1,pt/H[0]),kv=KD&&KH[pa],kk=KD&&KK[pa];let e=!tur?1:H[0]>5?Math.min(1,pt/.25):Math.min(1,pt/(VUR[pa]?.12:.16))*Math.min(1,(H[0]-pt)/.2);if(e>0){e=e*e*(3-2*e);let bs_=0;
   if(kv){klip(QB,kv[0],pt-kv[1],0,0);bs_=kBos*kv[2]}else{AH.fill(0);H[1](t,AH,py||0,zaman);AH[19]=AH[11]-AH[13]-AH[0];AH[20]=AH[14]-AH[16]-AH[0];AH[19]=AH[13]>.75?.45:Math.max(-.35,Math.min(.8,AH[19]));AH[20]=AH[16]>.75?.45:Math.max(-.35,Math.min(.8,AH[20]));bs_=AH[17];acidan(AH,QB);if(kk&&pt>kk){const w=Math.min(1,(pt-kk)/.35);klip(QD,'kalk',pt-kk,0,0);for(let k=0;k<52;k+=4)qAra(QB,k,QD,k,w*w*(3-2*w));bs_*=1-w}}
   if(p.sl&&SOLAK[pa])ayna(QB);
   const bacak=H[0]>5&&(pa==='sev'||pa==='uzul'||pa==='ucak'||pa==='kulak'||pa==='gok')?0:H[0]<5&&/^(itiraz|alkis|el|isaret|bel|gogus|elat|bayrak|ileri|sakin|hadi|yorgun)$/.test(pa)?e*(1-A):/^(tut|hazir|tasi|tacb|baraj|hop|salla)$/.test(pa)||pa==='kapat'||pa==='kucak'?e*(1-A):e;for(let k=0;k<13;k++)qAra(QA,k*4,QB,k*4,k>6?bacak:e);o[17]+=(bs_-o[17])*bacak}}}
 const b=p.b*olc,sh=Math.sin(p.h)*b,ch=Math.cos(p.h)*b;MX[0]=ch;MX[1]=0;MX[2]=sh;MX[3]=0;MX[4]=0;MX[5]=b;MX[6]=0;MX[7]=0;MX[8]=-sh;MX[9]=0;MX[10]=ch;MX[11]=0;
 const bs=p.a&&(VUR[p.a]||/^(uc|yat|dus|kay|kafa|kapan|yay|yumrukla|dalkafa|rovesata|sirt|yorgun)$/.test(p.a))?0:p.bs||0;if(bs){for(const [k,m] of [[4,.22],[8,.6]]){qAci(q0,0,0,bs*m,0);q1.set(QA.subarray(k,k+4));qCarp(QA,k,q0,0,q1,0)}}
 kemik(GR[0],MX,0,0,0,QA,0);for(let k=1;k<13;k++){const q=EB[k];kemik(GR[k],GR[q],EK[k][0]-EK[q][0],EK[k][1]-EK[q][1],EK[k][2]-EK[q][2],QA,k*4)}
 /* en alttaki nokta yere değsin */
 const uc=(g)=>{const u=g[7]-.08*g[5];return Math.min(u+.15*g[6],u-.07*g[6])};
 let y=Math.min(uc(GR[9]),uc(GR[12]),GR[8][7]-.05*b,GR[11][7]-.05*b,GR[0][7]-.13*b,GR[1][7]+Math.min(0,GR[1][5])*.4-.14*b,GR[4][7]-.05,GR[6][7]-.05,GR[2][7]-.05);const dy=o[17]*b+(p.y||0)-y;
 for(let k=0;k<13;k++){const g=GR[k],e=EK[k],q=k*12;for(let i=0;i<3;i++){const w=g[i*4+3]-(g[i*4]*e[0]+g[i*4+1]*e[1]+g[i*4+2]*e[2]);out[q+i*4]=g[i*4];out[q+i*4+1]=g[i*4+1];out[q+i*4+2]=g[i*4+2];out[q+i*4+3]=w+(i===0?p.x:i===1?dy:p.z)}}
 return dy}

/* iki elin ortası, dünyada: kaleci topu gerçekten elinde tutsun, uçuşu topa denk gelsin */
const EM=new Float32Array(156),el=(p,z,ky)=>{durus(p,EM,z||0);const o=[0,0,0];if(ky){const q=ky*12,x=ky===9?.1:-.1;for(let i=0;i<3;i++)o[i]=EM[q+i*4]*x+EM[q+i*4+1]*.06+EM[q+i*4+2]*.1+EM[q+i*4+3];return o}for(const [k,x] of [[4,.212],[6,-.212]]){const q=k*12;for(let i=0;i<3;i++)o[i]+=(EM[q+i*4]*x+EM[q+i*4+1]*.86+EM[q+i*4+2]*.09+EM[q+i*4+3])/2}return o};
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
 const f=[];for(const y of [1,-1]){const x=52.6*y,X=x+1.1*y,Z=x+2.1*y,k=7.44/.24;f.push([[X,2.4,-3.72],[X,2.4,3.72],[Z,0,3.72],[Z,0,-3.72],k,11],[[x,2.48,-3.72],[x,2.48,3.72],[X,2.4,3.72],[X,2.4,-3.72],k,4.5]);for(const z of [3.72,-3.72])f.push([[x,0,z],[Z,0,z],[X,2.4,z],[x,2.45,z],8,10])}const t0=KI.length;for(const [a,b,c,e,u,v] of f){const n=u>12?16:6,m=v>8?7:3,g=(p,q)=>[0,1,2].map(i=>(a[i]*(1-p)+b[i]*p)*(1-q)+(e[i]*(1-p)+c[i]*p)*q);for(let i=0;i<n;i++)for(let j=0;j<m;j++){const s=KP.length/3;for(const [p,q] of [[i/n,j/m],[(i+1)/n,j/m],[(i+1)/n,(j+1)/m],[i/n,(j+1)/m]]){KP.push(...g(p,q));KU.push(p*u,(1-q)*v)}KI.push(s,s+1,s+2,s,s+2,s+3)}}kp.push(['file',t0,KI.length-t0]);
 return{P,N,C,I,par,KP,KU,KI,kp}}
const topKur=()=>{const P=[],I=[],a=10,b=14;for(let i=0;i<=a;i++)for(let j=0;j<=b;j++){const t=i/a*Math.PI,f=j/b*Math.PI*2;P.push(Math.sin(t)*Math.cos(f),Math.cos(t),Math.sin(t)*Math.sin(f))}for(let i=0;i<a;i++)for(let j=0;j<b;j++){const q=i*(b+1)+j;I.push(q,q+b+1,q+1,q+1,q+b+1,q+b+2)}return{P,I}};

/* ---- çizici ---- */
function yap(tuval){const gl=tuval.getContext('webgl',{antialias:true,stencil:true,alpha:false,powerPreference:'high-performance'});if(!gl||!gl.getExtension('OES_standard_derivatives'))return null;
 const R={gl},hz=(tip,s)=>{const g=gl.createShader(tip);gl.shaderSource(g,(tip===gl.FRAGMENT_SHADER?'#extension GL_OES_standard_derivatives:enable\nprecision highp float;':'precision highp float;')+s);gl.compileShader(g);if(!gl.getShaderParameter(g,gl.COMPILE_STATUS)&&!gl.isContextLost())throw Error('uc '+gl.getShaderInfoLog(g));return g};
 const pr=(v,f)=>{const p=gl.createProgram();gl.attachShader(p,hz(gl.VERTEX_SHADER,VS[v]));gl.attachShader(p,hz(gl.FRAGMENT_SHADER,FS[f]));['aP','aN','aB','aC','aU'].forEach((a,i)=>gl.bindAttribLocation(p,[0,1,2,2,1][i],a));gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS)&&!gl.isContextLost())throw Error('uc '+gl.getProgramInfoLog(p));const u={},n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS)||0;for(let i=0;i<n;i++){const a=gl.getActiveUniform(p,i).name.replace('[0]','');u[a]=gl.getUniformLocation(p,a)}return{p,u}};
 const pB=pr('beden','beden'),pD=pr('duz','duz'),pK=pr('kap','kap'),pG=pr('gok','gok'),pC=pr('kap','cim'),pF=pr('ag','file'),pT=pr('top','top');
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
  const dz=f.L;if(R.mz===undefined||R.mz.length<dz.length*156)R.mz=new Float32Array(dz.length*156);olc=f.olc||1;dz.forEach((p,i)=>{durus(p,M3,f.z);R.mz.set(M3,i*156)});
  u=is(pB);bag(bA,bI);gl.uniform1f(u.uS,g?.34:.4);gl.uniform4f(u.uSa,.004,0,0,1);for(let i=0;i<dz.length;i++){gl.uniform4fv(u.uB,R.mz.subarray(i*156,i*156+156));gl.drawElements(gl.TRIANGLES,bn,gl.UNSIGNED_SHORT,0)}
  const T=f.top;if(T){u=is(pT);bag(tA,tI);gl.uniform1f(u.uS,g?.34:.4);gl.uniform3f(u.uO,T.x,T.y,T.z);gl.uniform1f(u.uR,.145*(f.olc||1)*(f.olc?1.12:1));gl.uniform4f(u.uD,T.d[0],T.d[1],T.d[2],T.a);gl.drawElements(gl.TRIANGLES,tn,gl.UNSIGNED_SHORT,0)}
  gl.disable(gl.STENCIL_TEST);gl.disable(gl.BLEND);gl.depthMask(true);
  /* kameranın arkasında kalan tribün çizilmez */
  const gor=[true,f.e[2]<40,f.e[0]>-56,f.e[0]<56];if(f.e[2]<-36)gor[0]=false;u=is(pD);bag(sA,sI);for(const q of sc.par){if(q[0].slice(0,2)==='tr'&&!gor[+q[0][2]])continue;gl.drawElements(gl.TRIANGLES,q[2],gl.UNSIGNED_SHORT,q[1]*2)}
  u=is(pK);bag(kA,kI);gl.uniform1i(u.uT,0);gl.uniform1f(u.uZ,f.z%1000);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,dk.ky);gl.uniform4f(u.uE,f.cos||0,0,g?.68:1.05,0);for(let y=0;y<4;y++)if(gor[y])kc('ky'+y);gl.bindTexture(gl.TEXTURE_2D,dk.pn);gl.uniform4f(u.uE,0,.012,1,0);for(let y=0;y<4;y++)if(y!==1||gor[1])kc('pn'+y);
  u=is(pB);bag(bA,bI);gl.uniform1f(u.uS,0);gl.uniform1i(u.uT,0);gl.bindTexture(gl.TEXTURE_2D,dk.no);for(let i=0;i<dz.length;i++){const p=dz[i];gl.uniform4fv(u.uB,R.mz.subarray(i*156,i*156+156));gl.uniform3fv(u.uC,p.rk);gl.uniform4fv(u.uDs,p.ds);gl.uniform4fv(u.uSa,p.rk.sc||[.006,0,0,1]);gl.uniform3f(u.uSr,p.rk[15],p.rk[16],p.rk[17]);gl.uniform4f(u.uNo,(p.no%8)/8,Math.floor(p.no/8)/4,1/8,1/4);gl.drawElements(gl.TRIANGLES,bn,gl.UNSIGNED_SHORT,0)}
  if(T){u=is(pT);bag(tA,tI);gl.uniform1f(u.uS,0);gl.uniform3f(u.uO,T.x,T.y,T.z);gl.uniform1f(u.uR,.145*(f.olc||1)*(f.olc?1.12:1));gl.uniform4f(u.uD,T.d[0],T.d[1],T.d[2],T.a);gl.drawElements(gl.TRIANGLES,tn,gl.UNSIGNED_SHORT,0)}
  gl.enable(gl.BLEND);gl.depthMask(false);u=is(pF);{const a=f.ag;gl.uniform4f(u.uAg,a?a[0]:0,a?a[1]:0,a?a[2]:0,a?a[3]:0);gl.uniform3f(u.uAy,a?a[4]:0,a?a[5]:0,a?a[6]:0)}bag(kA,kI);kc('file');gl.depthMask(true)};
 /* dünyadaki noktanın ekrandaki yeri (css pikseli) */
 R.yer=(x,y,z)=>{const V=R.V;if(!V)return null;const w=V[3]*x+V[7]*y+V[11]*z+V[15];if(w<=0)return null;return[((V[0]*x+V[4]*y+V[8]*z+V[12])/w*.5+.5)*R.w,(.5-(V[1]*x+V[5]*y+V[9]*z+V[13])/w*.5)*R.h]};
 return R}
return{yap,rnk,HAR,adim,el}})();
