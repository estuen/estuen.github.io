// KULÜBE üç boyutlu maç: yönetmen. Maç motorunun verdiği bilgiyi (top hangi takımda, hangi bölgede; pozisyonun adımları) sahada oynatır.
// Sonucu değiştirmez: kendi rastgele sayılarını Math.random'dan alır, rnd'ye dokunmaz (arkadaş linkleri buna bağlı).
// Kancalar: cizMac -> ucKur, guncelle -> ucGun, hkOyna -> ucOyna, hkBit -> HKA.h boşalınca oynatma biter.
const UC={mod:3,kam:0,tam:0,R:null,cv:null,S:0,P:[],H:null,raf:0};
try{UC.mod=+localStorage.getItem('kulube.gor')||3;UC.kam=+localStorage.getItem('kulube.kam')||0}catch(e){}
const UCKAM=['Yayın','Yakın','Arkadan'];
const ucVar=()=>UC.mod===3&&!UC.yok&&!!UC.R&&!!UC.cv&&document.body.contains(UC.cv);
const ucR=(a,b)=>a+Math.random()*(b-a),ucIs=q=>q?-1:1,ucU=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
/* atağı yapanın yönüne göre [en, boy] -> dünya */
const ucD=(q,x,y)=>({x:(y-50)*1.05*ucIs(q),z:(x-50)*.68*ucIs(q)});
function ucKayit(){try{localStorage.setItem('kulube.gor',UC.mod);localStorage.setItem('kulube.kam',UC.kam)}catch(e){}}

/* ---- kurulum ---- */
function ucKur(){const c=$('#cs');if(!c||!M)return;UC.H=null;UC.P=[];UC.B=null;UC.TR=null;if(UC.mod===3&&!UC.yok&&!UC.R){try{UC.cv=document.createElement('canvas');UC.cv.className='ucv';UC.R=UCM.yap(UC.cv);if(!UC.R)UC.yok=1;else UC.cv.addEventListener('webglcontextlost',e=>{e.preventDefault();UC.R=null;UC.cv=null;UC.don=(UC.don||0)+1;if(UC.don>2)UC.yok=1;if(M&&$('#cs'))ucKur()})}catch(e){console.warn(e);UC.yok=1;UC.R=null}}
 const uc=UC.mod===3&&!UC.yok&&!!UC.R;c.classList.toggle('uc',uc);const kn=$('.canli');if(kn)kn.classList.toggle('tam',!!UC.tam);for(const e of c.querySelectorAll('.ucd,.ucad,.ucs,.ucv'))e.remove();
 if(uc){c.insertAdjacentHTML('afterbegin','<div class="ucs"></div>');c.prepend(UC.cv);c.insertAdjacentHTML('beforeend','<div class="ucad" hidden></div>');ucSahne()}
 c.insertAdjacentHTML('beforeend',`<div class="ucd"><button class="ucge" data-a="hkgec">Geç</button>${UC.yok?'':`<button data-a="ucg">${uc?'2D':'3D'}</button>`}${uc?`<button data-a="uck">${UCKAM[UC.kam]}</button>`:''}<button data-a="uct" aria-pressed="${!!UC.tam}">${UC.tam?'Küçült':'Büyüt'}</button></div>`);if(uc){ucGun();ucDon()}}
const UCDS={FB:1,TS:1,BAR:1,FCB:0,INT:1,GS:2};
function ucSahne(){const R=ikiRenk(),u=(a,b)=>[1,3,5].reduce((s,i)=>s+Math.abs(parseInt(a.substr(i,2),16)-parseInt(b.substr(i,2),16)),0),kl=[];for(const i of [0,1]){const l=['#f0c419','#1fa65a','#ea6a2c','#7c46c8','#17b1c4','#e8538f'].filter(x=>!kl.includes(x));kl.push(l.sort((a,b)=>Math.min(u(b,R[0][0]),u(b,R[1][0]))-Math.min(u(a,R[0][0]),u(a,R[1][0])))[0])}
 UC.F=[0,1].map(i=>{const [a,b]=R[i],s=u(a,b)>150?b:parlak(a)>140?'#20242b':'#f2f2f2',t=tkB(i?M.d:M.h),d=a===t.r1&&UCDS[t.as||(i?M.d:M.h)]||0;return{a,b,s,d}});UC.kl=kl;
 const h=dsKarma(M.h+M.d+(M.c||'')),kp=tkB(M.h).kap||0;UC.K={ev:R[0],dep:R[1],ad:[tAd(M.h),tAd(M.d)],gece:(h>>>3)%4>0,kat:kp>=26000?2:1,no:[],ny:[ustYazi(R[0][0]),ustYazi(R[1][0]),ustYazi(kl[0]),ustYazi(kl[1])]};UC.nk='';UC.hz=0;ucEsle();UC.R.kur(UC.K);UC.hz=1;UC.E=null;ucYerles(M.dk?null:{x:0,z:0})}
/* sahadaki oyuncuları maçla eşler */
function ucEsle(){const L=[],rk=(a)=>{const f=new Float32Array(24);a.forEach((h,i)=>f.set(UCM.rnk(h),i*3));return f};
 M.s.forEach((s,q)=>s.xi.forEach(o=>{let p=UC.P.find(x=>x.q===q&&x.i===o.i);if(!p||p.id!==o.p.i){const e=p,F=UC.F[q],g=o.s==='GK',n=k=>karma(o.p,k),kr=g?UC.kl[q]:F.a;p={q,i:o.i,id:o.p.i,gk:g,x:e?e.x:0,z:e?e.z:33*(q?-1:1),y:0,h:0,ph:n(41)*6,v:0,vx:0,vz:0,tx:0,tz:0,a:'',at:0,ay:0,no:o.i+q*11,b:(g||o.s==='CB'?1.09:1.04)+n(42)*.05,ds:new Float32Array(4)};
   if(F.d&&!g)p.ds.set([...UCM.rnk(F.b),F.d]);p.rk=rk([['#d6a27f','#c99271','#dfb08d'][Math.floor(n(43)*3)],kr,g?kr:F.s,g?kr:F.a,['#f4f4f4','#17181a','#e8452c','#d8f23a','#2f7fe0'][Math.floor(n(44)*5)],['#1d1512','#2c1d15','#4a3120','#7a5530','#15110f'][Math.floor(n(45)*5)],g?kr:F.b,g?'#f4f4f4':'#d6a27f']);if(!g)p.rk.set(p.rk.subarray(0,3),21)}
  p.o=o;p.s=s;L.push(p)}));
 let hk=UC.P.find(p=>p.q===2);if(!hk){hk={q:2,i:0,id:0,x:0,z:8,y:0,h:0,ph:0,v:0,vx:0,vz:0,tx:0,tz:8,a:'',at:0,ay:0,no:31,b:1.05,ds:new Float32Array(4),rk:rk(['#d6a27f',uzakRenk(),'#17181a','#17181a','#17181a','#2c1d15','#17181a','#d6a27f'])}}
 L.push(hk);UC.P=L;const no=[];L.forEach(p=>{if(p.q<2)no[p.no]=String(p.o.p.no||'')});const nk=no.join();if(nk!==UC.nk){UC.nk=nk;UC.K.no=no;if(UC.hz)UC.R.no(UC.K)}}
const uzakRenk=()=>UC.F.some(f=>parlak(f.a)<60)?'#e9e23a':'#22262c';

/* ---- hedefler ---- */
const ucBul=(q,i)=>UC.P.find(p=>p.q===q&&p.i===i)||UC.P.find(p=>p.q===q&&!p.gk);
function ucHedef(p,po,B){const t=ucIs(p.q),b=kis(50+t*B.x/1.05,4,96),k=bolYerG(p.s,p.o,po===p.q?'h':'s',b);let y=k[1],x=k[0];if(!p.s.B&&!p.gk)y=3+y*.68+(b-50)*.42;if(p.gk){const g={x:-52.5*t,z:0},d=Math.max(1,ucU(g,B)),o=kis(d*.11,.9,UC.H?3.2:9);return{x:g.x+(B.x-g.x)/d*o,z:(B.z-g.z)/d*o*.9}}
 const r={x:(y-50)*1.05*t,z:(x-50)*.68*t};if(po!==p.q)r.z+=(B.z-r.z)*.16;return r}
function ucHed(){const B=UC.B,po=UC.po,L=UC.P,sv=L.filter(p=>p.q===1-po&&!p.gk),at=L.filter(p=>p.q===po&&!p.gk),t=ucIs(po),il=50+t*B.x/1.05,ow=B.own,H=UC.H;
 for(const p of L){if(p.q===2){const d={x:B.x-9*t,z:B.z>0?B.z-10:B.z+10};p.tx=kis(d.x,-44,44);p.tz=kis(d.z,-26,26);p.vm=6.4;continue}if(p.sb){p.tx=p.sb.x;p.tz=p.sb.z;p.vm=p.sb.v||7;continue}const h=ucHedef(p,po,B),n=UC.S*.35+p.no*2.1;p.tx=h.x+(p.gk?0:Math.sin(n)*1.3);p.tz=h.z+(p.gk?0:Math.cos(n*1.3)*1.3);p.vm=p.gk?5.5:7.4;
  if(H&&p.q===po&&!p.gk&&il>60){const y=50+t*p.tx/1.05;if(y>62){p.tx=ucIs(po)*(Math.max(y,Math.min(88,il+4))-50)*1.05;p.tz*=.72}}}
 /* ofsayt çizgisi: hücumcu, sondan ikinci savunmacının önüne geçmesin */
 const sx=L.filter(p=>p.q===1-po).map(p=>p.x*t).sort((a,b)=>b-a)[1]||40,cz=Math.max(sx,B.x*t,0)-.4;for(const p of at)if(p!==ow&&p.tx*t>cz&&!p.sb)p.tx=cz*t;
 /* adam adama yaklaş, topa baskı */
 for(const p of sv){if(p.sb)continue;let e=null,m=9;for(const a of at){const u=Math.hypot(a.x-p.tx,a.z-p.tz);if(u<m&&a!==ow){m=u;e=a}}if(e&&il>45){const gx=52.5*t-e.x,gz=-e.z,l=Math.hypot(gx,gz)||1;p.tx+=(e.x+gx/l*1.5-p.tx)*.5;p.tz+=(e.z+gz/l*1.5-p.tz)*.5}}
 const u=ow&&!ow.gk?ow:B,k=sv.filter(p=>!p.sb).sort((a,b)=>ucU(a,u)-ucU(b,u));[[1.7,8],[4.6,6.6]].forEach(([d,v],j)=>{const p=k[j];if(!p||il<(j?35:22))return;const gx=52.5*t-u.x,gz=-u.z*.8,l=Math.hypot(gx,gz)||1;p.tx=u.x+gx/l*d;p.tz=u.z+gz/l*d+(j?2.2:0);p.vm=v})}

/* ---- hareket ---- */
function ucYuru(p,dt){let ax,az,iv;if(p.hd&&p.hd.T>UC.S){const k=Math.max(p.hd.T-UC.S,dt),dx=p.hd.x-p.x,dz=p.hd.z-p.z,d=Math.hypot(dx,dz),s=Math.min(d/k,p.hd.v||10.5);ax=d>.02?dx/d*s:0;az=d>.02?dz/d*s:0;iv=34}else{if(p.hd)p.hd=null;const dx=p.tx-p.x,dz=p.tz-p.z,d=Math.hypot(dx,dz),s=d<.4?0:Math.min(p.vm||7,.4+d*1.05);ax=d>.02?dx/d*s:0;az=d>.02?dz/d*s:0;iv=11}
 if(p.a==='uc'&&p.at>.45||p.a==='kay'&&p.at>.4){ax=az=0;iv=9}
 const ex=ax-p.vx,ez=az-p.vz,e=Math.hypot(ex,ez),m=Math.min(e,iv*dt);if(e>.001){p.vx+=ex/e*m;p.vz+=ez/e*m}p.x+=p.vx*dt;p.z+=p.vz*dt;p.v=Math.hypot(p.vx,p.vz);p.ph+=p.v*dt*6.283/(1.25+.37*p.v);
 let h=p.h;const kl=p.a==='uc'||p.a==='kay'||p.a==='tut';if(p.bk){h=Math.atan2(p.bk.x-p.x,p.bk.z-p.z)}else if(!kl){if(p.v>(p.gk?4:1.3))h=Math.atan2(p.vx,p.vz);else if(UC.B)h=Math.atan2(UC.B.x-p.x,UC.B.z-p.z)}
 let f=h-p.h;f=Math.atan2(Math.sin(f),Math.cos(f));p.h+=f*Math.min(1,dt*(p.v>1.3?11:6));if(p.a){p.at+=dt;if(p.at>UCM.HAR[p.a][0]&&UCM.HAR[p.a][0]<5)p.a=''}}
const ucHar=(p,a,ay)=>{if(!p)return;p.a=a;p.at=0;p.ay=ay||0};
function ucYerles(b,po){const B=UC.B={x:0,y:.145,z:0,d:[1,0,0],a:0,own:null,fl:null},p0=po===undefined?(M.top===undefined||!M.dk?0:M.top):po;if(b){B.x=b.x;B.z=b.z}else{B.x=(M.bolge-50)*1.05*.8;B.z=ucR(-18,18)}UC.po=p0;UC.dev=0;UC.ps=0;for(const p of UC.P){p.hd=p.sb=p.bk=null;p.a='';p.y=p.vx=p.vz=p.v=0}ucHed();
 for(const p of UC.P){if(b&&!b.x&&!b.z&&p.q<2&&!p.gk){const t=ucIs(p.q),k=bolYerG(p.s,p.o,'h',50);p.x=-t*Math.max(1.2,Math.abs(Math.min(0,(k[1]-50)*1.05*.8-7)));p.z=(k[0]-50)*.68*t;if(Math.hypot(p.x,p.z)<9.6&&p.q!==p0)p.x=-t*9.8}else{p.x=p.tx;p.z=p.tz}p.h=Math.atan2(B.x-p.x,B.z-p.z)}
 if(b&&!b.x&&!b.z){const p=UC.P.filter(p=>p.q===p0&&!p.gk).sort((a,c)=>ucU(a,B)-ucU(c,B))[0];if(p){p.x=-.5*ucIs(p0);p.z=.2;p.h=Math.atan2(-p.x,-p.z)}}
 UC.E=null;const s=$('.ucs');if(s){s.classList.remove('ac');void s.offsetWidth;s.classList.add('ac')}}

/* ---- top ---- */
function ucUc(x,y,z,f,h,al){const B=UC.B;B.own=null;B.al=al||null;B.fl={x0:B.x,y0:B.y,z0:B.z,x1:x,y1:y,z1:z,t0:UC.S,t1:UC.S+f,h:h||0}}
function ucTop(dt){const B=UC.B,x=B.x,z=B.z;if(B.fl){const f=B.fl,k=Math.min(1,(UC.S-f.t0)/(f.t1-f.t0));B.x=f.x0+(f.x1-f.x0)*k;B.z=f.z0+(f.z1-f.z0)*k;B.y=f.y0+(f.y1-f.y0)*k+4*f.h*k*(1-k);if(f.sek){const q=k*3;B.y+=Math.abs(Math.sin(q*3.1416))*.7*(1-k)}if(k>=1){B.fl=null;if(B.al){B.own=B.al;UC.po=B.al.q;UC.ps=UC.S+ucR(.6,1.7);B.al=null}}}
 else if(B.own){const p=B.own,s=Math.sin(p.h),c=Math.cos(p.h),u=B.el?.36:.52+.035*p.v+.1*Math.sin(p.ph*2)*Math.min(1,p.v/5),yn=B.el?0:-.1,k=Math.min(1,dt*13);B.x+=(p.x+s*u+c*yn-B.x)*k;B.z+=(p.z+c*u-s*yn-B.z)*k;B.y+=((B.el?1.12:.145)-B.y)*k}
 const dx=B.x-x,dz=B.z-z,d=Math.hypot(dx,dz);if(d>.002){B.d=[dz/d,0,-dx/d];B.a+=d/.2}}

/* ---- pozisyon dışı akış: top M.top takımında, M.bolge çevresinde dolaşır ---- */
function ucAkis(){const B=UC.B;if(durdu||M.bitti||!M.dk||B.fl)return;const S=UC.S,zx=kis((M.bolge-50)*1.05,-40,40);if(!B.own){const p=UC.P.filter(p=>p.q===M.top&&!p.gk).sort((a,b)=>ucU(a,B)-ucU(b,B))[0];if(!p)return;if(ucU(p,B)<1.1){B.own=p;B.el=0;UC.po=p.q;UC.ps=S+ucR(.3,1)}else{p.hd={x:B.x,z:B.z,T:S+Math.max(.15,ucU(p,B)/7)}}return}
 const w=B.own;UC.po=w.q;const pas=(p,al)=>{const d=ucU(w,p),yk=d>25,f=Math.max(.35,d/(yk?17:15)),x=kis(p.x+p.vx*f*.8,-51,51),z=kis(p.z+p.vz*f*.8,-33,33);ucHar(w,yk?'vur':'pas');B.el=0;p.hd={x,z,T:S+f};ucUc(x,.145,z,f,yk?d*.13:0,p);UC.ps=S+f+ucR(.6,1.6)};
 if(M.top!==w.q&&S>UC.dev){const e=UC.P.filter(p=>p.q===M.top&&!p.gk).sort((a,b)=>ucU(a,w)-ucU(b,w))[0];if(!e)return;const d=ucU(e,w);if(d<1.9){ucHar(e,'ayak');B.own=e;UC.po=e.q;UC.dev=S+2.6;UC.ps=S+ucR(.7,1.4)}else if(d>7||S>UC.dev+1.8){pas(e);UC.dev=S+2.8}else{e.hd={x:w.x,z:w.z,T:S+Math.max(.1,d/8.5)}}return}
 if(S>UC.ps){let en=null,m=-1e9;for(const p of UC.P){if(p.q!==w.q||p===w)continue;const d=ucU(p,w);if(d<5||d>38||p.gk&&Math.random()<.9)continue;let b=9;for(const r of UC.P)if(r.q===1-w.q)b=Math.min(b,ucU(r,p));const v=-Math.abs(p.x-zx)*.5-Math.abs(d-15)*.35+b*1.5+ucR(0,11);if(v>m){m=v;en=p}}if(en)pas(en);else UC.ps=S+.6}
 else{const t=Math.sign(zx-w.x)||1;w.tx=kis(w.x+t*(w.gk?0:5),-49,49);w.tz=kis(w.z+(w.z>28?-3:w.z<-28?3:0),-32,32);w.vm=w.gk?1:4.8}}

/* ---- pozisyonu oynat ---- */
function ucOyna(h,ms,son){const c=$('#cs');HKA.h=h;HKA.d=son;c.classList.add('hko');$('#gl').hidden=true;for(const e of c.querySelectorAll('.hky'))e.remove();c.insertAdjacentHTML('beforeend',`<div class="hky" role="status" style="--r:${ikiRenk()[h.i][0]}"></div>`);ucEsle();const canli=!durdu;UC.H={h,k:kis(900/ms,1,2.2),L:[],bas:UC.S,canli,yz:c.querySelector('.hky')};UC.KY=[];UC.TR=null;
 try{ucPlan(h)}catch(e){console.warn(e);UC.H=null;return hkGec()}UC.H.L.sort((a,b)=>a[0]-b[0]);ucDon()}
function ucPlan(h){const q=h.i,A=h.a,n=A.length,H=UC.H,t0=UC.S,de=(t,f)=>H.L.push([t0+t,f]),W=j=>ucD(q,A[j][2],A[j][3]),K=j=>ucBul(A[j][0]?1-q:q,A[j][1]),yz=(t,j)=>de(t,()=>{H.yz.textContent=A[j][4]}),sg=ucIs(q),son=A[n-1][4],kesti=A[n-1][1]>=0&&/kesti$/.test(son),tur=/GOL!$/.test(son)?'gol':/kurtardı$/.test(son)?'kurt':/^Direk/.test(son)?'direk':/^Top dış/.test(son)?'dis':kesti?'kesti':'blok',ilk=A[0][4],B0=W(0),kl=UC.P.find(p=>p.q===1-q&&p.gk);
 const pen=/penaltı/.test(ilk),fr=/topun başında/.test(ilk),kor=/^(Korner|Kısa korner|Serbest vuruş)/.test(ilk)&&!fr,tac=/uzun taç/.test(ilk);H.tur=tur;H.q=q;
 ucYerles({x:B0.x||.01,z:B0.z},A[0][0]?1-q:q);const B=UC.B,koy=(p,x,y,s)=>{if(!p)return;const w=ucD(q,x,y);p.x=w.x;p.z=w.z;if(s!==0)p.sb={x:w.x,z:w.z};p.h=Math.atan2(B.x-p.x,B.z-p.z)};
 let T=.7,kul=K(0);const vur=n-2,V=kesti?null:W(vur);
 if(pen||fr){const s=K(vur),v=pen?ucD(q,50,89.5):W(vur);B.x=v.x;B.z=v.z;const yn=Math.hypot(sg*52.5-v.x,v.z),ux=(sg*52.5-v.x)/yn,uz=-v.z/yn;s.x=v.x-ux*4.2+uz*1.2;s.z=v.z-uz*4.2-ux*1.2;s.sb={x:s.x,z:s.z};s.h=Math.atan2(v.x-s.x,v.z-s.z);UC.P.filter(p=>p.q<2&&!p.gk&&p!==s).forEach((p,i)=>{if(pen){const x=22+(i<10?i*2:(i-10)*2+1)*2.9;koy(p,x,x>38&&x<62?79.5:82-(i%3))}else if(p.q!==q){const d=UC.P.filter(r=>r.q!==q&&r.q<2&&!r.gk).indexOf(p);if(d<4){p.x=v.x+ux*9.3-uz*(d-1.5)*.62;p.z=v.z+uz*9.3+ux*(d-1.5)*.62;p.sb={x:p.x,z:p.z};p.h=Math.atan2(v.x-p.x,v.z-p.z)}else koy(p,30+(d-4)*8,87)}else{const d=UC.P.filter(r=>r.q===q&&!r.gk&&r!==s).indexOf(p);if(d<4)koy(p,32+d*11,85)}});
  if(kl){kl.x=sg*52;kl.z=pen?0:-Math.sign(v.z||1)*-.8;kl.sb={x:kl.x,z:kl.z}}yz(.1,0);H.dur=1;T=1.7;de(T-.75,()=>{s.sb=null;s.hd={x:v.x-ux*.55,z:v.z-uz*.55,T:t0+T}});return ucSut(T,s,v,0)}
 if(kor){const D=[[44,91],[50,88.5],[56,91],[47,85],[54,85.5]],S_=[[45,95],[50,94.4],[55,95],[47.5,90.5],[53,90],[42,89],[51,86]],at=UC.P.filter(p=>p.q===q&&!p.gk&&p!==kul).sort((a,b)=>kfG(b.o.p)-kfG(a.o.p)),sv=UC.P.filter(p=>p.q===1-q&&!p.gk).sort((a,b)=>kfG(b.o.p)-kfG(a.o.p)),s=K(vur);at.sort((a,b)=>(b===s)-(a===s));at.forEach((p,i)=>{if(i<5)koy(p,D[i][0],D[i][1]);else if(i<7)koy(p,40+(i-5)*20,76)});sv.forEach((p,i)=>{if(i<7)koy(p,S_[i][0],S_[i][1]);else if(i<8)koy(p,50,79)});if(s!==kul)koy(s,kis(100-A[vur][2],36,64),84);T=1.1}
 if(kul){const t=ucD(q,A[0][2],A[0][3]),d=kor?.75:.5,yn=Math.hypot(sg*42-t.x,t.z)||1;kul.x=t.x-(sg*42-t.x)/yn*d;kul.z=t.z+t.z/yn*d;kul.h=Math.atan2(t.x-kul.x,t.z-kul.z);if(kor||tac)kul.sb={x:kul.x,z:kul.z};if(!kor){B.own=kul;if(tac)B.el=1}}
 yz(.1,0);let on=T,kf_=0;const m=kesti?n-1:n-2;
 for(let j=1;j<=m;j++){const p=kul,c=K(j),w=W(j),o=W(j-1),d=Math.hypot(w.x-o.x,w.z-o.z),yazi=A[j-1][4],bitis=j===vur&&!kesti,kafa=bitis&&/kafayı/.test(A[j][4]);let Ty;
  if(c===p){Ty=T+Math.max(.35,d/6.4);const T_=T;de(T_,()=>{p.sb=null;p.hd={x:w.x,z:w.z,T:t0+Ty}});yz(Ty-.1,j)}
  else if(A[j][0]!==A[j-1][0]&&d<6){Ty=T+.75;const T_=T;de(Math.max(0,T_-.6),()=>{c.sb=null;c.hd={x:w.x,z:w.z,T:t0+Ty-.05}});de(Ty-.28,()=>ucHar(c,j===m?'kay':'ayak'));de(Ty,()=>{B.own=c;B.el=0;UC.po=c.q});yz(Ty,j)}
  else{const orta=/ortaladı|uzun oynadı|uzun taç attı|savunmanın arkasına|arkaya attı|ters kanada|perde/.test(yazi)||d>30,at_=j===1&&tac,hold=j===1&&kor?0:bitis&&/içeri çevir|geriye|dokunuş|indirdi|duvar/.test(yazi)?.18:ucR(.35,.6),Tp=T+hold,f=Math.max(.38,d/(at_?13:orta?17.5:16.5)),y1=kafa?2.15:/havada kazandı/.test(A[j][4])?1.9:.145;Ty=Tp+f;kf_=kafa;
   de(Math.max(0,T-1),()=>{c.sb=null;c.hd={x:w.x,z:w.z,T:t0+Ty}});de(Math.max(.02,Tp-(at_?.5:.24)),()=>{p.bk=w;ucHar(p,at_?'tac':orta?'vur':'pas')});de(Tp,()=>{B.el=0;if(at_)B.y=2.2;ucUc(w.x,y1,w.z,f,at_?1.6:orta?kis(d*.14,1.6,6.5):0,bitis&&(kafa||hold<.2)?null:c);p.bk=null;p.sb=null});if(y1===1.9)de(Ty-.34,()=>ucHar(c,'kafa'));yz(Ty-.12,j)}
  on=T;T=Ty;kul=c}
 if(kesti){de(T+1.5,()=>ucBit());}else{const s=kul;ucSut(kf_?T:T+(on+.9>T&&A[vur-1]&&A[vur-1][1]!==A[vur][1]?.12:.4),s,V,kf_)}
}
/* vuruş ve sonucu. T: vuruş anı, s vuran, v yer, kf kafa */
function ucSut(T,s,v,kf){const H=UC.H,h=H.h,q=H.q,t0=H.bas,de=(t,f)=>H.L.push([t0+t,f]),sg=ucIs(q),B=UC.B,tur=H.tur,kl=UC.P.find(p=>p.q===1-q&&p.gk),yn=Math.sign((h.a[h.a.length-1][2]-50)*ucIs(q))||1,son=h.a[h.a.length-1][4],gx=52.5*sg;
 let E={x:gx,y:ucR(.3,2),z:yn*ucR(1.7,3.2)};if(tur==='direk')E=Math.random()<.35?{x:gx,y:2.5,z:yn*ucR(.5,3)}:{x:gx,y:ucR(.4,2),z:yn*3.72};else if(tur==='dis')E=Math.random()<.45?{x:gx,y:ucR(3,4.6),z:yn*ucR(.5,4)}:{x:gx,y:ucR(.3,2.2),z:yn*ucR(4.6,6.8)};else if(tur==='kurt'){E.x=gx-sg*.7;E.z=yn*ucR(.3,3.1)}
 const d=Math.hypot(E.x-v.x,E.z-v.z),fr=/topun başında/.test(h.a[0][4]);let f=Math.max(.36,d/(kf?14:25)),ap=kf?.15:fr?1.5:Math.max(0,(d-16)*.035);if(tur==='blok'){const u=Math.min(3.2,d*.4);E={x:v.x+(E.x-v.x)/d*u,z:v.z+(E.z-v.z)/d*u,y:.5};f=.16;ap=0;const b=UC.P.filter(p=>p.q===1-q&&!p.gk).sort((a,b)=>ucU(a,E)-ucU(b,E))[0];if(b){de(Math.max(0,T-1.1),()=>{b.sb=null;b.hd={x:E.x,z:E.z,T:t0+T+.05};b.bk=null});de(T-.12,()=>ucHar(b,'kay'))}}
 de(T-(kf?.36:.25),()=>{s.bk={x:E.x,z:E.z};ucHar(s,kf?'kafa':'vur')});de(T,()=>{H.vt=UC.S;H.vz=UC.KY.length?UC.KY[Math.max(0,UC.KY.length-60)].b[2]:0;ucUc(E.x,E.y,E.z,f,ap,null);if(h.a.length>1)H.yz.textContent=h.a[h.a.length-2][4]});de(T+.35,()=>{s.bk=null;s.sb=null});
 if(kl&&tur!=='blok'){const gec=tur==='gol'?.16:tur==='kurt'?Math.max(.05,f-.34):.12,ters=tur==='gol'&&Math.random()<.4;de(T+gec,()=>{const dz=E.z-kl.z,a=ters?-Math.sign(dz||1):Math.sign(dz||1),m=Math.abs(dz);if(tur==='kurt'&&m<.9){ucHar(kl,'tut');kl.sb=null;kl.hd={x:E.x,z:E.z,T:UC.S+.25};H.tt=1;return}kl.h=Math.atan2(B.x-kl.x,B.z-kl.z);const lx=-a*Math.sin(kl.h);kl.sb=null;kl.hd={x:kl.x,z:kl.z+a*Math.max(.2,(ters?1.6:m-(tur==='gol'?2.6:1.75))),T:UC.S+.32};ucHar(kl,'uc',lx>0?-1:1)})}
 de(T+f,()=>{H.yz.textContent=son;const R=UC.S;if(tur==='gol'){ucUc(gx+sg*1.55,Math.max(.3,E.y*.75),E.z*.97,.09,0);H.gt=R;UC.cos=1;H.L.push([R+.1,()=>{ucUc(gx+sg*1.2,.145,E.z*.95,.5,.15)}]);const g=$('#gl');H.gc=s;if(g){g.hidden=false;H.L.push([R+1.3,()=>{g.hidden=true}])}if(kl){kl.sb={x:kl.x,z:kl.z,v:1};H.L.push([R+1.8,()=>ucHar(kl,'uzul')])}if(H.canli)$('#sk').textContent=M.sk[0]+' - '+M.sk[1];const k={x:sg*46,z:Math.sign(s.z||yn)*27},l=UC.P.filter(p=>p.q===q&&!p.gk&&p!==s).sort((a,b)=>ucU(a,s)-ucU(b,s));s.sb={x:k.x,z:k.z,v:7.6};H.L.push([R+.35,()=>ucHar(s,'sev')]);l.slice(0,6).forEach((p,i)=>{p.sb={x:k.x-sg*(1.6+i*.7),z:k.z-Math.sign(k.z)*(1+i%3*1.1),v:7.3};H.L.push([R+.3+i*.08,()=>ucHar(p,i<3?'sev':'kucak')])});UC.P.filter(p=>p.q===1-q&&!p.gk).forEach((p,i)=>{p.sb={x:p.x,z:p.z,v:2};if(i%3===0)H.L.push([R+.5+i*.05,()=>ucHar(p,'uzul')])})}
   else if(tur==='kurt'){if(H.tt){B.own=kl;B.el=1}else{const o=Math.random()<.6;ucUc(o?gx+sg*3.5:gx-sg*7,.145,E.z+yn*(o?5:9),.75,.7)}H.kim=kl}
   else if(tur==='direk')ucUc(gx-sg*ucR(8,13),.145,E.z+yn*-ucR(3,8),.95,1.2);
   else if(tur==='dis')ucUc(gx+sg*4,Math.max(.145,E.y-.6),E.z+(E.z-v.z)/d*4,.2,0),H.L.push([R+.2,()=>ucUc(B.x-sg*.8,.145,B.z,.4,.2)]),ucHar(s,'uzul');
   else{const a=ucR(-1,1)>0?1:-1;ucUc(E.x-sg*ucR(1,5),.145,E.z+a*8,.8,1)}});
 de(T+f+(tur==='gol'?3.1:1.6),()=>ucBit())}
/* pozisyon bitti: golse önce tekrarı, sonra kaldığı yer */
function ucBit(){const H=UC.H;if(!H)return;if(H.tur==='gol'&&!H.tk&&H.k<1.2&&UC.KY.length>20){H.tk=1;const s=ucIs(H.q),b=H.gt;UC.TR={a:Math.max(UC.KY[0].S,(H.vt||b)-1.3),b:b+.9,s:0,k:.45,cam:Math.abs(H.vz||0)<14&&Math.random()<.5?1:0,sg:s,yn:UC.B.z>0?-1:1};UC.TR.s=UC.TR.a;H.yz.textContent='Tekrar: '+H.h.a[H.h.a.length-2][4];const g=$('#gl');if(g)g.hidden=true;const e=$('.ucs');if(e){e.classList.remove('ac');void e.offsetWidth;e.classList.add('ac')}return}
 const d=HKA.h===H.h;ucTemiz();if(d)hkGec()}
/* oynatma bitince ya da kesilince sahayı normale döndür */
function ucTemiz(){const H=UC.H;UC.H=null;UC.TR=null;UC.KY=[];const g=$('#gl');if(g)g.hidden=true;if(!H)return;const rk=1-H.q;if(H.tur==='gol')ucYerles({x:0,z:0},rk);else if(!H.L.length){for(const p of UC.P)p.sb=p.bk=p.hd=null;UC.po=rk;UC.dev=UC.S+1.5}else ucYerles(null)}

/* ---- kamera ---- */
function ucKam(dt){const R=UC.R,H=UC.H,gs=H&&H.gt&&!UC.TR&&UC.S>H.gt+.7&&H.gc,B=gs?{x:H.gc.x,z:H.gc.z}:UC.B,a=R.w/R.h,T=UC.TR,sg=ucIs(H?H.q:UC.po);let e,h,g=26+kis((R.w-340)/620,0,1)*15,hz=2.6;
 if(T){e=T.cam?{x:T.sg*35,y:2.4,z:B.z>0?23:-23}:{x:T.sg*57,y:4.6,z:T.yn*7};h=T.cam?{x:B.x*.8+T.sg*8.4,y:1,z:B.z*.8}:{x:T.sg*45,y:1,z:B.z*.4};g=T.cam?19:18;hz=5}
 else if(UC.kam===2){h={x:B.x+sg*9,y:.6,z:B.z*.8};e={x:kis(B.x-sg*19,-66,66),y:9.5,z:B.z*.72};g*=.8}
 else if(UC.kam===1){h={x:B.x*.97,y:.9,z:B.z*.9-1.5};e={x:B.x*.93,y:7.5,z:Math.min(36.3,B.z+21)};g*=.62}
 else{const y=H?Math.min(1,Math.max(0,(Math.abs(B.x)-18)/22)):0;h={x:kis(B.x*.96+(gs?0:sg*6*y),-46,46),y:.6,z:B.z*.62-1};e={x:h.x*.84,y:17-y*3,z:50-y*5};g*=gs?.52:1-.26*y;if(gs)e.y=11}
 if(a<1&&!T){const q=1-a;h.z+=q*13;e.y+=q*(UC.kam?7:16);g*=1+q*.25}
 const E=UC.E;if(!E||T&&!E.t||!T&&E.t)UC.E={e,h,g,t:!!T};else{const k=1-Math.exp(-dt*hz);for(const x of ['x','y','z']){E.e[x]+=(e[x]-E.e[x])*k;E.h[x]+=(h[x]-E.h[x])*k*1}E.g+=(g-E.g)*k}
 const C=UC.E,d=Math.hypot(C.e.x-C.h.x,C.e.y-C.h.y,C.e.z-C.h.z);return{e:[C.e.x,C.e.y,C.e.z],h:[C.h.x,C.h.y,C.h.z],fy:kis(2*Math.atan(C.g/2/d/Math.min(a,1.9)),.12,1.25)}}

/* ---- döngü ---- */
const ucDon=()=>{UC.uy=0;if(!UC.raf&&ucVar()){UC.ts=0;UC.raf=requestAnimationFrame(ucTik)}};
function ucAdim(dt){const B=UC.B,H=UC.H;UC.S+=dt;const S=UC.S;if(H){while(H.L.length&&H.L[0][0]<=S&&UC.H===H&&!UC.TR){const x=H.L.shift();x[1]();H.L.sort((a,b)=>a[0]-b[0])}if(UC.H!==H||UC.TR)return}
 if(S>(UC.hs||0)||UC.hs>S+1){UC.hs=S+.1;const w=B.own&&!H?[B.own,B.own.tx,B.own.tz,B.own.vm]:0;ucHed();if(w&&!durdu&&!w[0].gk){w[0].tx=w[1];w[0].tz=w[2];w[0].vm=w[3]}}
 if(!H)ucAkis();const dr=durdu&&!H;for(const p of UC.P){if(dr&&!p.hd){p.tx=p.x+p.vx*.1;p.tz=p.z+p.vz*.1}ucYuru(p,dt)}
 const L=UC.P;for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){const a=L[i],b=L[j],dx=b.x-a.x,dz=b.z-a.z,d=dx*dx+dz*dz;if(d<.5&&d>1e-6){const u=Math.sqrt(d),k=(.71-u)*.5*Math.min(1,dt*8)/u;if(!a.hd){a.x-=dx*k;a.z-=dz*k}if(!b.hd){b.x+=dx*k;b.z+=dz*k}}}
 ucTop(dt)}
function ucTik(ts){UC.raf=0;if(!ucVar()||!M)return;const r=UC.ts?Math.min(.25,(ts-UC.ts)/1000):.016;UC.ts=ts;if(UC.H&&HKA.h!==UC.H.h)ucTemiz();
 /* yavaş telefonda görüntü inceltilir */
 if(r<.2){UC.fps=(UC.fps||r)*.95+r*.05;if(++UC.sy>70&&UC.fps>.027&&UC.R.piksel>.5){UC.R.piksel=Math.max(.5,UC.R.piksel-.2);UC.sy=0}}
 const c=UC.cv;UC.R.boy(c.clientWidth||300,c.clientHeight||170);const H=UC.H,T=UC.TR;let k=H?H.k:[0,1,1.7,2.8][hiz]||1;let L=UC.P,B=UC.B;
 if(T){T.s+=r*T.k;let i=UC.KY.findIndex(x=>x.S>=T.s);if(T.s>=T.b||i<0){UC.TR=null;ucBit();if(UC.H===H&&H)UC.H=null;L=UC.P;B=UC.B}else{const o=UC.KY[Math.max(0,i-1)],n=UC.KY[i],w=n.S>o.S?kis((T.s-o.S)/(n.S-o.S),0,1):1,m=(a,b)=>a+(b-a)*w;L=UC.P.map((p,j)=>{const a=o.p[j]||n.p[j],b=n.p[j]||a;if(!a)return p;let dh=b[2]-a[2];dh=Math.atan2(Math.sin(dh),Math.cos(dh));return{no:p.no,b:p.b,rk:p.rk,ds:p.ds,x:m(a[0],b[0]),z:m(a[1],b[1]),y:0,h:a[2]+dh*w,ph:m(a[3],b[3]),v:m(a[4],b[4]),a:b[5],at:b[5]===a[5]&&b[6]>a[6]?m(a[6],b[6]):b[6],ay:b[7]}});const a=o.b,b=n.b;B={x:m(a[0],b[0]),y:m(a[1],b[1]),z:m(a[2],b[2]),d:b[3],a:m(a[4],b[4])};UC.Bg=B}}
 else{let q=r*k;while(q>0&&!UC.TR){const s=Math.min(q,.034);ucAdim(s);q-=s}B=UC.B;if(UC.H){UC.KY.push({S:UC.S,p:UC.P.map(p=>[p.x,p.z,p.h,p.ph,p.v,p.a,p.at,p.ay]),b:[B.x,B.y,B.z,B.d,B.a]});if(UC.KY.length>900)UC.KY.splice(0,300)}}
 UC.zm=(UC.zm||0)+r*(T?T.k:1);const by=UC.B;if(UC.TR)UC.B=B;const C=ucKam(r);UC.B=by;UC.cos=UC.H&&UC.H.gt?1:Math.max(.06,(UC.cos||0)-r*.5);UC.R.ciz({...C,L:T?L.filter(p=>p.no!==31):L,top:B,z:UC.zm,cos:UC.cos*.55});ucEt(L);
 const durgun=durdu&&!UC.H||M.bitti&&!UC.H;UC.uy=durgun?(UC.uy||0)+r:0;if(!UC.raf&&(UC.uy<1.6||M.bitti&&UC.uy<6))UC.raf=requestAnimationFrame(ucTik)}
/* topu olanın adı */
function ucEt(L){const e=$('.ucad');if(!e)return;const p=!UC.TR&&(UC.B.own||UC.B.al||UC.son),g=p&&p.q<2&&UC.P.includes(p)&&!(UC.H&&UC.H.gt)&&(!M.bitti||UC.H)&&UC.R.yer(p.x,2.35*p.b/1.05,p.z);if(!g||g[0]<20||g[0]>UC.R.w-20||g[1]<14){e.hidden=true;return}UC.son=p;e.hidden=false;const a=kisa(p.o.p);if(e.textContent!==a){e.textContent=a;const R=UC.F[p.q];e.style.background=R.a;e.style.color=ustYazi(R.a)}e.style.transform=`translate(-50%,-100%) translate(${g[0].toFixed(1)}px,${g[1].toFixed(1)}px)`}
/* maç ekranı her yenilendiğinde */
function ucGun(){if(!ucVar()||!M)return;ucEsle();if(!UC.B)ucYerles(M.dk?null:{x:0,z:0});if(M.bitti&&!UC.H&&!UC.bt){UC.bt=1;const f=M.pen?M.pen[0]-M.pen[1]:M.sk[0]-M.sk[1];for(const p of UC.P)if(p.q<2&&f)ucHar(p,(f>0)===(p.q===0)?'sev':p.no%2?'uzul':'')}if(!M.bitti)UC.bt=0;ucDon()}
Object.assign(EE,{ucg(){UC.mod=UC.mod===3?2:3;ucKayit();const h=HKA.h;if(h)hkGec();ucKur();if(M)guncelle()},uck(){UC.kam=(UC.kam+1)%3;ucKayit();UC.E=null;const b=$('[data-a=uck]');if(b)b.textContent=UCKAM[UC.kam];ucDon()},uct(){UC.tam=UC.tam?0:1;$('.canli').classList.toggle('tam',!!UC.tam);const b=$('[data-a=uct]');if(b){b.textContent=UC.tam?'Küçült':'Büyüt';b.setAttribute('aria-pressed',!!UC.tam)}ucDon()}});
addEventListener('resize',()=>ucDon());
