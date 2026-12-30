// KULÜBE maç sesleri: dosya yok, hepsi açılışta hesaplanır (tribün, tezahürat, düdük, vuruş, direk, file).
// Telefon ses çalmaya ancak bir dokunuştan sonra izin verir; ilk dokunuşta kurulur. SES.cal(ad, güç, yön), SES.ortam(0-1).
const SES=(()=>{const H=24000,D={};let cx=null,ana=null,ort=null,kur=0,acik=1,son={},hdf=0;try{acik=localStorage.getItem('kulube.ses')==='0'?0:1}catch(e){}
const R=(a,b)=>a+Math.random()*(b-a),bos=s=>new Float32Array(Math.ceil(s*H));
/* insan sesine benzer kısa ses: darbe dizisi iki rezonanstan geçer */
function insan(o,t,sur,f0,F,g,zarf,hs){let i=Math.max(0,Math.floor(t*H)),n=Math.min(o.length-i,Math.floor(sur*H)),fz=Math.random(),y1=0,y2=0,z1=0,z2=0;const r1=.965,r2=.955,a1=2*r1*Math.cos(6.2832*F[0]/H),a2=2*r2*Math.cos(6.2832*F[1]/H),vb=R(4,6.5),vf=R(0,6);for(let k=0;k<n;k++){const u=k/n,s=k/H;fz+=f0(u)*(1+.012*Math.sin(vb*6.2832*s+vf))/H;if(fz>=1)fz-=1;const x=(fz<.12?1-fz*8:-.02)+(Math.random()-.5)*hs,a=x+a1*y1-r1*r1*y2;y2=y1;y1=a;const b=x+a2*z1-r2*r2*z2;z2=z1;z1=b;o[i+k]+=(a*.05+b*.085)*g*zarf(u)}}
const UN={a:[720,1180],o:[430,780],u:[340,680],e:[520,1750],ae:[640,1500]},zf=(a,b)=>u=>u<a?u/a:u>b?(1-u)/(1-b):1;
/* pembe gürültüden uğultu */
function ugultu(o,g){let a=0,b=0,c=0;for(let i=0;i<o.length;i++){const w=Math.random()*2-1;a=.997*a+.03*w;b=.96*b+.09*w;c=.72*c+.2*w;o[i]+=(a*.35+b*.8+c*.35)*g}}
function esit(o,rms){let s=0,m=0,d=0,p=0,q=0;for(let i=0;i<o.length;i++){const x=o[i]-.45*q;q=o[i];d=x-p+.985*d;p=x;o[i]=d;s+=d*d}s=Math.sqrt(s/o.length)||1;const k=rms/s;for(let i=0;i<o.length;i++){const x=o[i]*k;o[i]=x/(1+Math.abs(x)*.35);m=Math.max(m,Math.abs(o[i]))}if(m>.98)for(let i=0;i<o.length;i++)o[i]*=.98/m;return o}
const alkis=(o,t,s,n,g)=>{for(let k=0;k<n;k++){const i=Math.floor((t+Math.random()*s)*H),b=R(.6,1.4)*g,f=R(900,2200),L=Math.floor(R(.012,.03)*H);let y=0,z=0;const r=.86,c=2*r*Math.cos(6.2832*f/H);for(let j=0;j<L*3&&i+j<o.length;j++){const x=(Math.random()*2-1)*Math.exp(-j/L*2.2),q=x+c*y-r*r*z;z=y;y=q;o[i+j]+=q*b*.25}}};
const YAP={
*ortam(){const s=11,o=bos(s+1);ugultu(o,1.5);for(let k=0;k<230;k++){const f=R(105,250),v=UN[['a','o','ae','e','u'][k%5]],d=R(.25,1.1);insan(o,R(0,s),d,u=>f*(1+.12*Math.sin(u*3)),v,R(.15,.7),zf(.2,.6),.5);if(k%8===7)yield}const n=Math.floor(s*H),b=o.length-n;for(let i=0;i<b;i++){const k=i/b;o[i]=o[i]*Math.sqrt(k)+o[n+i]*Math.sqrt(1-k)}return esit(o.subarray(0,n),.16)},
*gol(){const o=bos(5.4);for(let k=0;k<200;k++){const f=R(150,390),t=R(0,.35)+(k>130?R(.4,2.4):0),v=k%4?UN.a:UN.e;insan(o,t,Math.min(5.2-t,R(1.4,3.6)),u=>f*(1+.22*Math.min(1,u*5)-.2*u),v,R(.5,1),zf(.06,.45),.7);if(k%4===3)yield}yield;const g=bos(5.4);ugultu(g,6);for(let i=0;i<g.length;i++){const u=i/g.length;o[i]+=g[i]*Math.min(1,u*14)*Math.pow(1-u,1.1)*1.6}alkis(o,.8,4.2,260,.7);return sonu(esit(o,.3),1.2)},
*oo(){const o=bos(1.9);for(let k=0;k<130;k++){const f=R(140,330);insan(o,R(0,.14),R(.9,1.6),u=>f*(1.16-.34*u),k%3?UN.o:UN.a,R(.4,1),zf(.1,.35),.45);if(k%5===4)yield}return sonu(esit(o,.22),.5)},
*ah(){const o=bos(2);for(let k=0;k<80;k++){const f=R(110,230);insan(o,R(0,.25),R(.9,1.6),u=>f*(1.05-.3*u),k%2?UN.a:UN.o,R(.4,1),zf(.15,.3),.6);if(k%5===4)yield}return sonu(esit(o,.15),.6)},
alkis(){const o=bos(3);alkis(o,0,1.2,240,1);alkis(o,.8,1.6,190,.7);return sonu(esit(o,.13),1.3)},
/* iki özgün tribün ezgisi ve ritimli alkış */
*ezgi(){return yield* koro([[0,.5],[0,.5],[5,.5],[4,.5],[2,1],[-3,1],[0,.5],[2,.5],[4,.5],[2,.5],[0,2]],150,.36,2)},
*ezgi2(){return yield* koro([[0,.75],[3,.25],[5,1],[5,.5],[3,.5],[0,1],[-2,.75],[0,.25],[3,1],[0,2]],140,.4,2)},
*ritim(){const o=bos(7);for(let b=0;b<3;b++){for(const [t,g] of [[0,1],[.5,1],[1,.9],[1.25,.9],[1.5,1.1]]){yield;for(let k=0;k<34;k++)alkis(o,b*2.25+t*.86+Math.abs(R(-.03,.05)),.012,1,g)}}return esit(o,.12)},
duduk(){return dud([[0,.42]])},duduk2(){return dud([[0,.3],[.42,.62]])},duduk3(){return dud([[0,.3],[.42,.3],[.84,1.15]])},
vurus(){const o=bos(.2);for(let i=0;i<o.length;i++){const t=i/H;o[i]=Math.sin(6.2832*(70*t+38*(1-Math.exp(-t*42))/12))*Math.exp(-t*30)*.8+(Math.random()*2-1)*Math.exp(-t*260)*.4}return o},
pas(){const o=bos(.12);let y=0;for(let i=0;i<o.length;i++){const t=i/H;y=.7*y+.3*(Math.random()*2-1);o[i]=Math.sin(6.2832*(105*t+1.6*(1-Math.exp(-t*60))))*Math.exp(-t*48)*.6+y*Math.exp(-t*150)*.8}return o},
kafa(){const o=bos(.12);for(let i=0;i<o.length;i++){const t=i/H;o[i]=(Math.sin(6.2832*230*t)*.6+Math.sin(6.2832*410*t)*.25)*Math.exp(-t*60)+(Math.random()*2-1)*Math.exp(-t*300)*.25}return o},
kay(){const o=bos(.5);let y=0;for(let i=0;i<o.length;i++){const t=i/H,u=t/.5;y=.82*y+.18*(Math.random()*2-1);o[i]=y*Math.sin(Math.PI*Math.min(1,u*1.1))*Math.exp(-u*2)*1.4}return o},
tut(){const o=bos(.22);let y=0;for(let i=0;i<o.length;i++){const t=i/H;y=.6*y+.4*(Math.random()*2-1);o[i]=y*Math.exp(-t*70)*1.1+Math.sin(6.2832*95*t)*Math.exp(-t*34)*.6}return o},
direk(){const o=bos(1.1);for(let i=0;i<o.length;i++){const t=i/H;o[i]=(Math.sin(6.2832*392*t)*.5*Math.exp(-t*6)+Math.sin(6.2832*1043*t)*.42*Math.exp(-t*8)+Math.sin(6.2832*1987*t)*.22*Math.exp(-t*14)+Math.sin(6.2832*3120*t)*.12*Math.exp(-t*22))+(Math.random()*2-1)*Math.exp(-t*240)*.4}return o},
file(){const o=bos(.5);let y=0,p=0;for(let i=0;i<o.length;i++){const t=i/H,w=Math.random()*2-1;y=w-p*.86;p=w;o[i]=y*Math.min(1,t*40)*Math.exp(-t*9)*.42*(1+.5*Math.sin(t*180))}return o}};
const sonu=(o,s)=>{const n=Math.floor(s*H);for(let i=0;i<n;i++)o[o.length-1-i]*=i/n;return o};
function* koro(N,hz,g,tk){const v=60/hz*1.0,L=N.reduce((s,n)=>s+n[1],0)*v,o=bos(L*tk+.8);for(let r=0;r<tk;r++){let t=r*L;for(const [n,s] of N){for(let k=0;k<26;k++){const f=(k%5?146.8:220)*Math.pow(2,n/12)*R(.985,1.015);insan(o,t+Math.abs(R(-.05,.07)),s*v*R(.86,1.02),u=>f*(1-.04*Math.max(0,.08-u)*12),k%3?UN.o:UN.a,R(.4,1)*g,zf(.12,.75),.35);if(k%6===5)yield}t+=s*v}for(let b=0;b*v<L-.01;b+=2){const i=Math.floor((r*L+b*v)*H);for(let j=0;j<H*.25&&i+j<o.length;j++){const q=j/H;o[i+j]+=Math.sin(6.2832*(58*q+1.2*(1-Math.exp(-q*30))))*Math.exp(-q*16)*2.2*g}}}return sonu(esit(o,.15),.6)}
function dud(L){const s=L[L.length-1],o=bos(s[0]+s[1]+.15);for(const [t,d] of L){const a=Math.floor(t*H);let f=0,g=0;for(let i=0;i<d*H;i++){const q=i/H,z=Math.min(1,q*60)*Math.min(1,(d-q)*28),b=.5+.5*Math.sin(6.2832*37*q),k=2740+70*b;f+=k/H;g+=(k*1.063)/H;o[a+i]+=(Math.sin(6.2832*f)*.5+Math.sin(6.2832*g)*.32+(Math.random()-.5)*.16)*z*(.45+.55*b)}}return o}
const koy=(ad,o)=>{const b=cx.createBuffer(1,o.length,H);b.getChannelData(0).set(o);return D[ad]=b};
function hazirla(){const L=['vurus','pas','duduk','ortam','kafa','kay','tut','direk','file','oo','ah','alkis','gol','duduk2','duduk3','ritim','ezgi','ezgi2'];let ad='',g=null;/* her seferinde en çok 7 ms çalışır, görüntü takılmaz */
 const bir=()=>{if(!cx)return;const t=performance.now();try{while(performance.now()-t<7){if(!g){ad=L.shift();if(!ad)return;const x=YAP[ad]();if(x.next)g=x;else{koy(ad,x);continue}}const n=g.next();if(n.done){koy(ad,n.value);g=null;if(ad==='ortam')ortKur()}}}catch(e){console.warn(e);g=null}setTimeout(bir,14)};setTimeout(bir,30)}
/* ortam sesi: aynı kayıt iki kulağa farklı yerden çalınır */
function ortKur(){ort=cx.createGain();ort.gain.value=0;ort.connect(ana);const lp=ort.lp=cx.createBiquadFilter();lp.type='lowpass';lp.frequency.value=1500;lp.connect(ort);[-.8,.8].forEach((p,i)=>{const s=cx.createBufferSource();s.buffer=D.ortam;s.loop=true;s.playbackRate.value=i?.97:1;const q=yon(p);s.connect(q);q.connect(lp);s.start(0,i*4.3)});ayarla(hdf)}
const yon=p=>{if(cx.createStereoPanner){const n=cx.createStereoPanner();n.pan.value=Math.max(-1,Math.min(1,p||0));return n}return cx.createGain()};
function ayarla(v){hdf=v;if(!ort)return;const t=cx.currentTime;ort.gain.cancelScheduledValues(t);ort.gain.setTargetAtTime(v,t,v>ort.gain.value?.35:.9);ort.lp.frequency.setTargetAtTime(1100+v*2600,t,.4)}
const S={get acik(){return acik},YAP,H,
 /* dokunuşta çağrılır */
 ac(){if(!acik)return;if(!cx){const A=window.AudioContext||window.webkitAudioContext;if(!A)return;try{cx=new A()}catch(e){return}ana=cx.createGain();ana.gain.value=.85;const k=cx.createDynamicsCompressor();k.threshold.value=-14;k.ratio.value=5;ana.connect(k);k.connect(cx.destination)}if(cx.state!=='running')cx.resume().catch(()=>{});if(!kur){kur=1;hazirla()}},
 cal(ad,g,p,hz,bek,yn){if(!acik||!cx)return;if(cx.state!=='running'||!D[ad]){/* ses daha hazır değilse düdük ve gol birazdan yeniden denenir */if((yn||0)<4&&/^(duduk|gol)/.test(ad))setTimeout(()=>S.cal(ad,g,p,hz,bek,(yn||0)+1),220);return}const t=cx.currentTime;if(t-(son[ad]||-9)<.05)return;son[ad]=t;const s=cx.createBufferSource(),v=cx.createGain(),q=yon(p);s.buffer=D[ad];s.playbackRate.value=hz||1;v.gain.value=g===undefined?1:g;s.connect(v);v.connect(q);q.connect(ana);s.start(t+(bek||0));return s},
 ortam(v){if(cx&&Math.abs(v-hdf)>.012)ayarla(v)},
 degis(){acik=acik?0:1;try{localStorage.setItem('kulube.ses',acik)}catch(e){}if(acik)S.ac();else if(cx)cx.suspend();return acik},
 sus(){if(cx)ayarla(0)}};
document.addEventListener('visibilitychange',()=>{if(!cx||!acik)return;if(document.hidden)cx.suspend();else if(typeof M!=='undefined'&&M)cx.resume().catch(()=>{})});
return S})();
addEventListener('click',()=>{if(typeof M!=='undefined'&&M&&typeof ucVar==='function'&&ucVar())SES.ac()});
