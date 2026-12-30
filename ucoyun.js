// KULÜBE üç boyutlu maç: yönetmen. Maç motorunun verdiği bilgiyi (top hangi takımda, hangi bölgede; pozisyonun adımları) sahada oynatır.
// Sonucu değiştirmez: kendi rastgele sayılarını Math.random'dan alır, rnd'ye dokunmaz (arkadaş linkleri buna bağlı).
// Kancalar: cizMac -> ucKur, guncelle -> ucGun, hkOyna -> ucOyna, hkBit -> HKA.h boşalınca oynatma biter.
const UC={mod:3,kam:0,tam:0,R:null,cv:null,S:0,P:[],H:null,raf:0,yan:[]};
try{UC.mod=+localStorage.getItem('kulube.gor')||3;UC.kam=+localStorage.getItem('kulube.kam')||0}catch(e){}
const UCKAM=['Yayın kamerası','Yakın kamera','Taktik kamera','Kale arkası kamera'];
const ucVar=()=>UC.mod===3&&!UC.yok&&!!UC.R&&!!UC.cv&&document.body.contains(UC.cv);
/* sonra yapılacaklar; sahne değişince silinir */
const ucSn=(t,f)=>UC.yan.push([UC.S+t,f]),ucSec=(...l)=>l[Math.floor(Math.random()*l.length)];
/* ses: yön kameranın baktığı yere göre */
const ucSes=(ad,g,x,hz,b)=>{const k=UC.H||durdu||M&&M.bitti?1:[0,1,.75,.4][hiz];SES.cal(ad,g*k,x===undefined?0:kis((x-(UC.E?UC.E.h.x:0))/32,-.9,.9),hz,b)};
const ucEv=q=>q===0;
const ucR=(a,b)=>a+Math.random()*(b-a),ucIs=q=>q?-1:1,ucU=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
/* atağı yapanın yönüne göre [en, boy] -> dünya */
const ucD=(q,x,y)=>({x:(y-50)*1.05*ucIs(q),z:(x-50)*.68*ucIs(q)});
function ucKayit(){try{localStorage.setItem('kulube.gor',UC.mod);localStorage.setItem('kulube.kam',UC.kam)}catch(e){}}

/* ---- kurulum ---- */
function ucKur(){const c=$('#cs');if(!c||!M)return;UC.yan=[];UC.H=null;UC.P=[];UC.B=null;UC.TR=null;if(UC.mod===3&&!UC.yok&&!UC.R){try{UC.cv=document.createElement('canvas');UC.cv.className='ucv';UC.R=UCM.yap(UC.cv);if(!UC.R)UC.yok=1;else UC.cv.addEventListener('webglcontextlost',e=>{e.preventDefault();UC.R=null;UC.cv=null;UC.don=(UC.don||0)+1;if(UC.don>2)UC.yok=1;if(M&&$('#cs'))ucKur()})}catch(e){console.warn(e);UC.yok=1;UC.R=null}}
 const uc=UC.mod===3&&!UC.yok&&!!UC.R;c.classList.toggle('uc',uc);const kn=$('.canli');if(kn)kn.classList.toggle('tam',!!UC.tam);for(const e of c.querySelectorAll('.ucd,.ucad,.ucs,.ucv'))e.remove();
 const kn_=$('.canli');if(kn_)kn_.classList.toggle('uc3',uc);
 if(uc){c.insertAdjacentHTML('afterbegin','<div class="ucs"></div>');c.prepend(UC.cv);c.insertAdjacentHTML('beforeend',`<div class="ucad" hidden></div><div class="ucsk"><b id="uct"></b><i style="background:${ikiRenk()[0][0]}"></i><span>${esc(ucKs(M.h))}</span><strong id="ucs"></strong><span>${esc(ucKs(M.d))}</span><i style="background:${ikiRenk()[1][0]}"></i></div><div class="ucbn" role="status" hidden></div>`);UC.oln=M.ol.length;UC.sn=0;UC.sdk=M.dk;ucSahne()}
 const D_=(a,ad,ik_,ek='')=>`<button data-a="${a}" aria-label="${ad}" ${ek}>${ik_}</button>`;
 c.insertAdjacentHTML('beforeend',`<div class="ucd">${D_('uct',UC.tam?'Küçült':'Büyüt',UCIK.buyut,`aria-pressed="${!!UC.tam}"`)}${uc?D_('uck','Kamerayı değiştir',UCIK.kamera)+D_('ucss',SES.acik?'Sesi kapat':'Sesi aç',SES.acik?UCIK.ses:UCIK.sessiz):''}${UC.yok?'':D_('ucg',uc?'İki boyutlu görünüm':'Üç boyutlu görünüm',uc?'2D':'3D')}</div><button class="ucge" data-a="hkgec">Geç</button>`);ucSkor();if(uc){ucGun();ucDon()}}
const UCIK={get buyut(){return ik('<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>')},get kamera(){return ik('<path d="M3 7h11v10H3zM14 11l7-4v10l-7-4"/>')},get ses(){return ik('<path d="M4 9v6h4l5 4V5L8 9zM16.500 9a4 4 0 0 1 0 6M19 6.500a8 8 0 0 1 0 11"/>')},get sessiz(){return ik('<path d="M4 9v6h4l5 4V5L8 9zM17 9.500l5 5M22 9.500l-5 5"/>')}};
/* tabeladaki kısa ad */
const ucKs=k=>{const t=tkB(k);return t.as||ARK[t.ad]||(t.yd||t.alt?t.ad.replace(/[^A-Za-zÇĞİÖŞÜçğıöşü]/g,'').slice(0,3).toLocaleUpperCase(t.yd?'en':'tr'):k)};
/* skor ve yayın saati */
function ucSkor(sk){const a=$('#ucs'),b=$('#uct');if(!a||!M)return;const y=(sk||M.sk).join(' - ');if(a.textContent!==y)a.textContent=y;const n=Math.min(59,Math.floor(UC.sn||0)),d=Math.max(0,M.dk-1),z=x=>(x<10?'0':'')+x,t=M.bitti&&!UC.H?'MS':durdu&&!UC.H&&M.dk===45?'DEVRE':!M.dk?'00:00':M.dk>90&&!M.uzt?`90+${M.dk-90}`:`${z(d)}:${z(n)}`;if(b.textContent!==t)b.textContent=t}
/* alt yazı: kart, değişiklik, kamera adı */
function ucBan(y,r,sn){const e=$('.ucbn');if(!e)return;e.textContent=y;e.style.borderColor=r||'#fff';e.hidden=false;clearTimeout(UC.bz);UC.bz=setTimeout(()=>{e.hidden=true},(sn||2.8)*1000)}
const UCDS={FB:1,TS:1,BAR:1,FCB:0,INT:1,GS:2};
function ucSahne(){const R=ikiRenk(),u=(a,b)=>[1,3,5].reduce((s,i)=>s+Math.abs(parseInt(a.substr(i,2),16)-parseInt(b.substr(i,2),16)),0),kl=[];for(const i of [0,1]){const l=['#f0c419','#1fa65a','#ea6a2c','#7c46c8','#17b1c4','#e8538f'].filter(x=>!kl.includes(x));kl.push(l.sort((a,b)=>Math.min(u(b,R[0][0]),u(b,R[1][0]))-Math.min(u(a,R[0][0]),u(a,R[1][0])))[0])}
 UC.F=[0,1].map(i=>{const [a,b]=R[i],s=u(a,b)>150?b:parlak(a)>140?'#20242b':'#f2f2f2',t=tkB(i?M.d:M.h),d=a===t.r1&&UCDS[t.as||(i?M.d:M.h)]||0;return{a,b,s,d}});UC.kl=kl;
 const h=dsKarma(M.h+M.d+(M.c||'')),kp=tkB(M.h).kap||0;UC.K={ev:R[0],dep:R[1],ad:[tAd(M.h),tAd(M.d)],gece:(h>>>3)%4>0,kat:kp>=26000?2:1,no:[],ny:[ustYazi(R[0][0]),ustYazi(R[1][0]),ustYazi(kl[0]),ustYazi(kl[1])]};UC.nk='';UC.hz=0;ucEsle();UC.R.kur(UC.K);UC.hz=1;UC.E=null;ucYerles(M.dk?null:{x:0,z:0})}
/* sahadaki oyuncuları maçla eşler */
function ucEsle(){const L=[],rk=(a)=>{const f=new Float32Array(24);a.forEach((h,i)=>f.set(UCM.rnk(h),i*3));return f};
 M.s.forEach((s,q)=>s.xi.forEach(o=>{let p=UC.P.find(x=>x.q===q&&x.i===o.i);if(!p||p.id!==o.p.i){const e=p,F=UC.F[q],g=o.s==='GK',n=k=>karma(o.p,k),kr=g?UC.kl[q]:F.a;p={q,i:o.i,id:o.p.i,gk:g,x:e?e.x:0,z:e?e.z:33*(q?-1:1),y:0,h:0,ph:n(41)*6,v:0,vx:0,vz:0,tx:0,tz:0,a:'',at:0,ay:0,no:o.i+q*11,b:(g||o.s==='CB'?1.09:1.04)+n(42)*.05,st:[.88+n(46)*.26,.8+n(47)*.45,n(48)*.1-.05],sv:['diz','ucak','yumruk','sev'][Math.floor(n(49)*4)],ds:new Float32Array(4)};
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
  if(H&&p===ow){const w=H.yon||{x:52*t,z:0},g=Math.hypot(w.x-p.x,w.z-p.z)||1,u=Math.min(g,3.5);p.tx=p.x+(w.x-p.x)/g*u;p.tz=p.z+(w.z-p.z)/g*u;p.vm=3.4;continue}if(H&&p.q===po&&!p.gk&&il>60){const y=50+t*p.tx/1.05;if(y>62){p.tx=ucIs(po)*(Math.max(y,Math.min(88,il+4))-50)*1.05;p.tz*=.72}}}
 /* ofsayt çizgisi: hücumcu, sondan ikinci savunmacının önüne geçmesin */
 const sx=L.filter(p=>p.q===1-po).map(p=>p.x*t).sort((a,b)=>b-a)[1]||40,cz=Math.max(sx,B.x*t,0)-.4;for(const p of at)if(p!==ow&&p.tx*t>cz&&!p.sb)p.tx=cz*t;
 /* adam adama yaklaş, topa baskı */
 for(const p of sv){if(p.sb)continue;let e=null,m=9;for(const a of at){const u=Math.hypot(a.x-p.tx,a.z-p.tz);if(u<m&&a!==ow){m=u;e=a}}if(e&&il>45){const gx=52.5*t-e.x,gz=-e.z,l=Math.hypot(gx,gz)||1;p.tx+=(e.x+gx/l*1.5-p.tx)*.5;p.tz+=(e.z+gz/l*1.5-p.tz)*.5}}
 const u=ow&&!ow.gk?ow:B,pr=ucStil(1-po).pres,k=sv.filter(p=>!p.sb).sort((a,b)=>ucU(a,u)-ucU(b,u));for(const p of sv)p.jk=0;[[[3.4,2.1,1.5][pr],[6.6,7.6,8.2][pr],[46,28,12][pr]],[[7,4.6,3.6][pr],6.6,[52,36,18][pr]],[4.4,6.6,pr===2?14:999]].forEach(([d,v,s0],j)=>{const p=k[j];if(!p||il<s0)return;const gx=52.5*t-u.x,gz=-u.z*.8,l=Math.hypot(gx,gz)||1;p.tx=u.x+gx/l*d+(j===2?-3*t:0);p.tz=u.z+gz/l*d+(j===1?2.2:j===2?-3.4:0);p.vm=v;if(!j&&ow&&ucU(p,ow)<7)p.jk=1})}
/* takımın oyun anlayışı: pas boyu, bekleme, ne kadar dikine oynadığı. Taktik ekranındaki ayarlardan gelir */
function ucStil(q){const t=M.s[q].tak,v=k=>yok(t[k],TAK0[k]),p=v('pas'),o=v('oyun'),ks=p===0||o===1&&p<2;return{ks,pres:v('pres'),id:ks?9.5:[10,14,24][p],en:ks?21:[21,29,46][p],bek:[[1.3,2.4],[.75,1.7],[.35,.95]][v('tempo')],il:o===1?.2:o===2?.9:ks?.32:.5,sur:[3.4,4.6,5.8][v('tempo')],kan:o===3||v('gen')===2,uzun:p===2,cik:v('cik')}}

/* ---- hareket ---- */
function ucYuru(p,dt){let ax,az,iv;if(p.hd&&p.hd.T>UC.S){const k=Math.max(p.hd.T-UC.S,dt),dx=p.hd.x-p.x,dz=p.hd.z-p.z,d=Math.hypot(dx,dz),s=Math.min(d/k,p.hd.v||10.5);ax=d>.02?dx/d*s:0;az=d>.02?dz/d*s:0;iv=34}else{if(p.hd)p.hd=null;const dx=p.tx-p.x,dz=p.tz-p.z,d=Math.hypot(dx,dz),s=d<.4?0:Math.min(p.vm||7,.4+d*1.05);ax=d>.02?dx/d*s:0;az=d>.02?dz/d*s:0;iv=11}
 if(p.a==='uc'&&p.at>.45||p.a==='kay'&&p.at>.4||p.a==='diz'){ax=az=0;iv=p.a==='diz'?5:9}if(p.a==='dus'){ax=az=0;iv=7}
 const ex=ax-p.vx,ez=az-p.vz,e=Math.hypot(ex,ez),m=Math.min(e,iv*dt);if(e>.001){p.vx+=ex/e*m;p.vz+=ez/e*m}p.x+=p.vx*dt;p.z+=p.vz*dt;p.v=Math.hypot(p.vx,p.vz);p.ph+=p.v*dt*6.283/(1.25+.37*p.v);
 let h=p.h;const kl=p.a==='uc'||p.a==='kay'||p.a==='tut';if(p.bk){h=Math.atan2(p.bk.x-p.x,p.bk.z-p.z)}else if(!kl){if(p.jk&&UC.B&&p.v<5.6)h=Math.atan2(UC.B.x-p.x,UC.B.z-p.z);else if(p.v>(p.gk?4:1.3))h=Math.atan2(p.vx,p.vz);else if(UC.B)h=Math.atan2(UC.B.x-p.x,UC.B.z-p.z)}
 let f=h-p.h;f=Math.atan2(Math.sin(f),Math.cos(f));p.h+=f*Math.min(1,dt*(p.v>1.3?11:6));if(p.v>.4){const g=Math.atan2(p.vx,p.vz)-p.h,k=Math.min(1,dt*9);p.vf=yok(p.vf,1)+(Math.cos(g)-yok(p.vf,1))*k;p.vs=(p.vs||0)+(Math.sin(g)-(p.vs||0))*k}if(p.a){p.at+=dt;if(p.at>UCM.HAR[p.a][0]&&UCM.HAR[p.a][0]<5)p.a=''}}
const ucHar=(p,a,ay)=>{if(!p)return;p.a=a;p.at=0;p.ay=ay||0};
function ucYerles(b,po){UC.yan=[];UC.zx=null;const B=UC.B={x:0,y:.145,z:0,d:[1,0,0],a:0,own:null,fl:null},p0=po===undefined?(M.top===undefined||!M.dk?0:M.top):po;if(b){B.x=b.x;B.z=b.z}else{B.x=(M.bolge-50)*1.05*.8;B.z=ucR(-18,18)}UC.po=p0;UC.dev=0;UC.ps=0;for(const p of UC.P){p.hd=p.sb=p.bk=null;p.a='';p.jk=0;p.vf=1;p.vs=0;p.y=p.vx=p.vz=p.v=0}ucHed();
 for(const p of UC.P){if(b&&!b.x&&!b.z&&p.q<2&&!p.gk){const t=ucIs(p.q),k=bolYerG(p.s,p.o,'h',50);p.x=-t*Math.max(1.2,Math.abs(Math.min(0,(k[1]-50)*1.05*.8-7)));p.z=(k[0]-50)*.68*t;if(Math.hypot(p.x,p.z)<9.6&&p.q!==p0)p.x=-t*9.8}else{p.x=p.tx;p.z=p.tz}p.h=Math.atan2(B.x-p.x,B.z-p.z)}
 if(b&&!b.x&&!b.z){const p=UC.P.filter(p=>p.q===p0&&!p.gk).sort((a,c)=>ucU(a,B)-ucU(c,B))[0];if(p){p.x=-.5*ucIs(p0);p.z=.2;p.h=Math.atan2(-p.x,-p.z)}}
 UC.E=null;const s=$('.ucs');if(s){s.classList.remove('ac');void s.offsetWidth;s.classList.add('ac')}}

/* ---- top: yalnız yanındaki oyuncu alabilir; uzaktaysa koşup yetişir ---- */
function ucUc(x,y,z,f,h,al){const B=UC.B;B.own=null;B.av=null;B.el=0;B.al=al||null;B.fl={x0:B.x,y0:B.y,z0:B.z,x1:x,y1:y,z1:z,t0:UC.S,t1:UC.S+f,h:h||0}}
function ucAl(p,hr){const B=UC.B;B.fl=null;B.al=null;if(ucU(p,B)<1.35&&B.y<1.9){B.own=p;B.av=null;UC.po=p.q;UC.ps=UC.S+ucR(...ucStil(p.q).bek);if(hr&&!p.a&&!p.gk)ucHar(p,B.y>.8?'gogus':hr);if(hr)ucSes('pas',.18,p.x,.8);return 1}B.own=null;B.av=p;return 0}
function ucTop(dt){const B=UC.B,x=B.x,z=B.z;if(B.fl){const f=B.fl,k=Math.min(1,(UC.S-f.t0)/(f.t1-f.t0)),q=f.h?k:k*(1.18-.18*k);B.x=f.x0+(f.x1-f.x0)*q;B.z=f.z0+(f.z1-f.z0)*q;B.y=f.y0+(f.y1-f.y0)*k+4*f.h*k*(1-k);if(k>=1){B.vx=(f.x1-f.x0)/(f.t1-f.t0);B.vz=(f.z1-f.z0)/(f.t1-f.t0);B.fl=null;if(B.al)ucAl(B.al,Math.hypot(B.vx,B.vz)>9?'kontrol':'')}}
 else if(B.own){const p=B.own,s=Math.sin(p.h),c=Math.cos(p.h),u=B.el?.36:.5+.04*p.v+(.1+.025*p.v)*Math.max(0,Math.sin(p.ph)),yn=B.el?0:-.1,k=Math.min(1,dt*(B.el?14:11));B.x+=(p.x+s*u+c*yn-B.x)*k;B.z+=(p.z+c*u-s*yn-B.z)*k;B.y+=((B.el?1.12:.145)-B.y)*k}
 else{if(B.y>.15){B.vy=(B.vy||0)-9.8*dt;B.y+=B.vy*dt;if(B.y<.145){B.y=.145;B.vy=B.vy<-1.2?-B.vy*.5:0}}else B.vy=0;const v=Math.hypot(B.vx||0,B.vz||0);if(v>.05&&!B.dur){const k=Math.max(0,1-dt*1.9);B.vx*=k;B.vz*=k;B.x+=B.vx*dt*.35;B.z+=B.vz*dt*.35}
  if(B.av){const p=B.av,d=ucU(p,B);p.bk=null;if(d<.95&&B.y<1.5)ucAl(p,'');else p.hd={x:B.x,z:B.z,T:UC.S+Math.max(.07,d/8.6)}}}
 const dx=B.x-x,dz=B.z-z,d=Math.hypot(dx,dz);if(d>.002){B.d=[dz/d,0,-dx/d];B.a+=d/.2}}
/* vuruş sesi ve hareketi */
const ucVur=(p,w,uzun,g)=>{p.bk=w;ucHar(p,uzun?(p.gk?'degaj':'vur'):'pas');ucSn(.42,()=>{if(p.bk===w)p.bk=null})};

/* ---- pozisyon dışı akış: top M.top takımında, takımın pas anlayışına göre dolaşır ---- */
function ucAkis(dt){const B=UC.B;if(durdu||M.bitti||!M.dk)return;const S=UC.S,L=UC.P,st0=ucStil(UC.po),hd=kis((M.bolge-50)*1.05,-41,41);UC.zx=UC.zx===null||UC.zx===undefined?B.x:UC.zx+(hd-UC.zx)*Math.min(1,dt*(.16+.5*st0.il));if(B.fl||UC.bk>S)return;
 if(!B.own){if(!B.av){const p=L.filter(p=>p.q<2&&(p.gk?Math.abs(B.x)>38:1)).sort((a,b)=>ucU(a,B)+(a.q===M.top?0:3)-ucU(b,B)-(b.q===M.top?0:3))[0];if(p)ucAl(p,'')}return}
 const w=B.own,s=ucStil(w.q),t=ucIs(w.q),zx=UC.zx;
 const pas=p=>{const d=ucU(w,p),yk=d>27&&!s.ks||d>36||s.uzun&&d>21,f=Math.max(.34,d/(yk?17:14.5+d*.12)),x=kis(p.x+p.vx*f*.85,-51,51),z=kis(p.z+p.vz*f*.85,-33,33),h={x,z},elle=w.gk&&B.el&&d<32;ucVur(w,h,yk);if(elle)ucHar(w,'elat');UC.bk=S+(elle?.45:yk?.25:.2);ucSn(elle?.42:yk?.24:.19,()=>{if(B.own!==w)return;p.hd={x,z,T:UC.S+f};ucUc(x,yk&&Math.random()<.4?1.2:.145,z,f,elle?1.4:yk?kis(d*.13,2,6):0,p);if(!elle)ucSes(yk?'vurus':'pas',yk?.45:.4,w.x,ucR(.92,1.1));if(d>9&&Math.random()<.3)ucSn(f+.3,()=>{if(!w.a)ucHar(w,Math.random()<.5?'isaret':'el')})})};
 /* top öbür takıma geçti: en yakın adam basar, kapar ya da araya girer */
 if(M.top!==w.q&&S>UC.dev){const e=L.filter(p=>p.q===M.top&&!p.gk).sort((a,b)=>ucU(a,w)-ucU(b,w))[0];if(!e)return;const d=ucU(e,w);if(UC.dv!==e){UC.dv=e;UC.dt=S}if(d<1.5){const ky=Math.random()<.35;ucHar(e,ky?'kay':'ayak');ucSes(ky?'kay':'pas',.5,e.x);const v=w;if(ky&&Math.random()<.5)ucHar(v,'dus');UC.dev=S+ucR(3.4,5);UC.dv=null;B.own=null;B.vx=e.vx*.6;B.vz=e.vz*.6;ucAl(e,'');return}
  if(d>9||S>UC.dt+2){pas(e);UC.dev=S+ucR(3.4,5);UC.dv=null}else e.hd={x:w.x+w.vx*.2,z:w.z+w.vz*.2,T:S+Math.max(.1,d/8.3)};}
 if(S>UC.ps){let en=null,m=-1e9;for(const p of L){if(p.q!==w.q||p===w)continue;const d=ucU(p,w);if(d<4.5||d>s.en+(w.gk?s.ks?6:16:0)||p.gk&&(Math.random()<.93||w.x*t>-20))continue;let b=9;for(const r of L)if(r.q===1-w.q)b=Math.min(b,ucU(r,p));const v=-Math.abs(p.x-zx)*s.il-Math.abs(d-s.id)*(s.ks?.75:.45)+b*1.7+(s.kan&&Math.abs(p.z)>20?4:0)+(p===UC.sonp?s.ks?1:-3:0)+ucR(0,9);if(v>m){m=v;en=p}}if(en){UC.sonp=w;pas(en)}else UC.ps=S+.5}
 else{const g=Math.sign(zx-w.x)||1,yk=L.some(p=>p.q===1-w.q&&ucU(p,w)<2.6);w.tx=kis(w.x+(w.gk?0:g*5),-49,49);w.tz=kis(w.z+(w.z>28?-3:w.z<-28?3:yk?(w.no%2?4:-4):0),-32,32);w.vm=w.gk?1:s.sur;if(yk&&!w.a&&Math.random()<dt*.7)ucHar(w,'calim')}}
/* boş zaman hareketleri */
function ucBos(dt){const B=UC.B;for(const p of UC.P){if(p.a||p.hd||p===B.own)continue;const d=ucU(p,B);if(p.gk&&d<34&&UC.po!==p.q&&p.v<2.4){ucHar(p,'hazir');continue}if(p.v<.5&&d>22&&Math.random()<dt*.05)ucHar(p,ucSec('bel','esne','alkis','isaret'));else if(p.q===UC.po&&d<26&&d>7&&p.v>1&&Math.random()<dt*.045)ucHar(p,'el')}for(const p of UC.P)if(p.a==='hazir'&&(ucU(p,B)>38||p.v>3.4||UC.po===p.q))p.a=''}

/* ---- pozisyonu oynat: adımlar bir betik gibi sırayla yürür, her adım bir öncekini bekler ---- */
function ucOyna(h,ms,son){const c=$('#cs');HKA.h=h;HKA.d=son;c.classList.add('hko');$('#gl').hidden=true;for(const e of c.querySelectorAll('.hky'))e.remove();c.insertAdjacentHTML('beforeend',`<div class="hky" role="status" style="--r:${ikiRenk()[h.i][0]}"></div>`);const bn=$('.ucbn');if(bn)bn.hidden=true;ucEsle();UC.H={h,k:kis(900/ms,1,2),q:h.i,bas:UC.S,canli:!durdu,yz:c.querySelector('.hky')};UC.KY=[];UC.TR=null;if(UC.H.canli&&h.a[h.a.length-1][4]==='GOL!'){const s=M.sk.slice();s[h.i]=Math.max(0,s[h.i]-1);ucSkor(s)}
 UC.H.g=ucPlan(h);ucDon()}
const ucKos=(p,w,v)=>{p.sb={x:w.x,z:w.z,v:v||7.4}};
/* p'den c'ye, w noktasına pas. c oraya yetişecek gibi olmadan top çıkmaz */
function* ucPas(p,c,w,o){const B=UC.B,H=UC.H;ucKos(c,w,7.9);H.yon=w;if(!o.ilk){yield[()=>B.own===p,3];if(B.own!==p){ucUc(p.x,.145,p.z,.35,0,p);yield[()=>B.own===p,1.5]}yield o.bek}
 const d=()=>Math.hypot(w.x-B.x,w.z-B.z),f=Math.max(.36,d()/(o.tac?13:o.orta?17.5:15+d()*.1));yield[()=>ucU(c,w)/8<=f*(o.al===0?1:1.2),2.6];
 const on=o.tac?.5:o.orta?.25:.2;ucVur(p,w,o.orta);if(o.tac)ucHar(p,'tac');yield on;p.sb=null;c.hd={x:w.x,z:w.z,T:UC.S+f+.02};const g=Math.max(d(),1),y1=o.y1||.145;if(o.tac)B.y=2.2;ucUc(w.x,y1,w.z,f,o.tac?1.6:o.orta?kis(g*.14,1.6,6.2):0,o.al===0?null:c);ucSes(o.orta?'vurus':'pas',o.tac?.05:o.orta?.6:.45,p.x,ucR(.92,1.08));if(o.once)ucSn(Math.max(0,f-o.once[0]),o.once[1]);if(o.sonra)ucSn(.1,o.sonra);yield[()=>!B.fl,f+.4];if(c.sb)c.sb=null}
function* ucPlan(h){const q=h.i,H=UC.H,sg=ucIs(q),son=h.a[h.a.length-1][4],sy=h.a[h.a.length-1][1],kesti=sy>=0&&/kesti$/.test(son),ilk=h.a[0][4],S1=ucStil(q),kl=UC.P.find(p=>p.q===1-q&&p.gk),B0=ucD(q,h.a[0][2],h.a[0][3]);
 H.tur=/GOL!$/.test(son)?'gol':/kurtardı$/.test(son)?'kurt':/^Direk/.test(son)?'direk':/^Top dış/.test(son)?'dis':kesti?'kesti':'blok';
 const pen=/penaltı/.test(ilk),fr=/topun başında/.test(ilk),kor=/^(Korner|Kısa korner|Serbest vuruş)/.test(ilk)&&!fr,tac=/uzun taç/.test(ilk),duran=pen||fr||kor||tac;
 /* adımlar; kısa oynayan takımda uzun aralara bir arkadaş daha girer */
 const A=[];h.a.forEach((a,j)=>{const o=h.a[j-1],w=ucD(q,a[2],a[3]),p=a[1]<0?null:ucBul(a[0]?1-q:q,a[1]);if(o&&p&&!duran&&o[0]===a[0]&&o[1]!==a[1]&&!/ortala|uzun|taç|arkasına|arkaya|ters|perde|çevir/.test(o[4]+(/havada|ters/.test(a[4])?a[4]:''))){const g=ucD(q,o[2],o[3]),d=Math.hypot(w.x-g.x,w.z-g.z),n=d>(S1.ks?20:33)?S1.ks&&d>38?2:1:0,kl_=h.a.map(x=>x[1]);for(let k=1;k<=n;k++){const m={x:g.x+(w.x-g.x)*k/(n+1),z:g.z+(w.z-g.z)*k/(n+1)+(k%2?4:-4)},y=UC.P.filter(r=>r.q===p.q&&!r.gk&&!kl_.includes(r.i)&&!A.some(x=>x.p===r)).map(r=>{const e=ucHedef(r,r.q,m);return[r,Math.hypot(e.x-m.x,e.z-m.z),e]}).sort((u,v)=>u[1]-v[1])[0];if(y&&y[1]<17)A.push({t:a[0],p:y[0],w:{x:(m.x+y[2].x)/2,z:(m.z+y[2].z)/2},y:'',ara:1})}}A.push({t:a[0],p,w,y:a[4]})});
 const n=A.length,vur=n-2,W=j=>A[j].w,yz=j=>{if(A[j].y)H.yz.textContent=A[j].y};let kul=A[0].p;
 /* oyun sürerken gelen pozisyon kesintisiz bağlanır: top önce ilk oyuncuya oynanır */
 const B1=UC.B,bagla=H.canli&&!duran&&B1&&!B1.dis&&!UC.gs&&Math.hypot(B1.x-B0.x,B1.z-B0.z)<44&&Math.abs(B1.x)<51&&Math.abs(B1.z)<33.5;UC.gs=0;
 if(bagla){for(const p of UC.P)p.sb=null;const w0=W(0);H.yon=w0;if(B1.own&&B1.own!==kul){const d=ucU(B1.own,w0);if(d>3)yield* ucPas(B1.own,kul,w0,{bek:.15,orta:d>(ucStil(B1.own.q).ks?32:25)});else{ucAl(kul,'');yield[()=>B1.own===kul,3]}}else if(!B1.own){yield[()=>!B1.fl,2];ucAl(kul,'');yield[()=>B1.own===kul,4]}if(B1.own!==kul){ucAl(kul,'');yield[()=>B1.own===kul,3]}yz(0);yield .1}
 else ucYerles({x:B0.x||.01,z:B0.z},A[0].t?1-q:q);
 const B=UC.B,koy=(p,x,y)=>{if(!p)return;const w=ucD(q,x,y);p.x=w.x;p.z=w.z;p.sb={x:w.x,z:w.z};p.h=Math.atan2(B.x-p.x,B.z-p.z)};
 if(pen||fr){const s=A[vur].p,v=pen?ucD(q,50,89.5):W(vur);B.x=v.x;B.z=v.z;B.dur=1;const yn=Math.hypot(sg*52.5-v.x,v.z),ux=(sg*52.5-v.x)/yn,uz=-v.z/yn;s.x=v.x-ux*4.2+uz*1.2;s.z=v.z-uz*4.2-ux*1.2;s.sb={x:s.x,z:s.z};s.h=Math.atan2(v.x-s.x,v.z-s.z);
  UC.P.filter(p=>p.q<2&&!p.gk&&p!==s).forEach((p,i)=>{if(pen){const x=22+(i<10?i*2:(i-10)*2+1)*2.9;koy(p,x,x>38&&x<62?79.5:82-(i%3))}else{const d=UC.P.filter(r=>r.q===p.q&&!r.gk&&r!==s).indexOf(p);if(p.q!==q){if(d<4){p.x=v.x+ux*9.3-uz*(d-1.5)*.62;p.z=v.z+uz*9.3+ux*(d-1.5)*.62;p.sb={x:p.x,z:p.z};p.h=Math.atan2(v.x-p.x,v.z-p.z)}else koy(p,30+(d-4)*8,87)}else if(d<4)koy(p,32+d*11,85)}});
  if(kl){kl.x=sg*52;kl.z=pen?0:Math.sign(v.z||1)*.8;kl.sb={x:kl.x,z:kl.z}}yz(0);yield .7;ucSes('duduk',.45,0);yield 1.1;s.sb=null;s.hd={x:v.x-ux*.5,z:v.z-uz*.5,T:UC.S+.8};yield .57;return yield* ucSut(s,0,v)}
 if(kor){const D=[[44,91],[50,88.5],[56,91],[47,85],[54,85.5]],S_=[[45,95],[50,94.4],[55,95],[47.5,90.5],[53,90],[42,89],[51,86]],s=A[vur].p,at=UC.P.filter(p=>p.q===q&&!p.gk&&p!==kul).sort((a,b)=>(b===s)-(a===s)||kfG(b.o.p)-kfG(a.o.p)),sv=UC.P.filter(p=>p.q===1-q&&!p.gk).sort((a,b)=>kfG(b.o.p)-kfG(a.o.p));at.forEach((p,i)=>{if(i<5)koy(p,...D[i]);else if(i<7)koy(p,40+(i-5)*20,76)});sv.forEach((p,i)=>{if(i<7)koy(p,...S_[i]);else if(i<8)koy(p,50,79)});if(s!==kul)koy(s,kis(100-h.a[h.a.length-2][2],36,64),84)}
 if(!bagla&&kul){const t=W(0),d=kor?.75:.5,yn=Math.hypot(sg*42-t.x,t.z)||1;kul.x=t.x-(sg*42-t.x)/yn*d;kul.z=t.z+t.z/yn*d;kul.h=Math.atan2(t.x-kul.x,t.z-kul.z);if(kor||tac)kul.sb={x:kul.x,z:kul.z};B.own=kul;if(tac)B.el=1;yz(0);yield kor||tac?1.2:.5;if(kor){B.own=kul}}
 const m=kesti?n-1:n-2;let ilkv=0,kf_=0;
 for(let j=1;j<=m;j++){const p=kul,c=A[j].p,w=W(j),d=Math.hypot(w.x-B.x,w.z-B.z),bit=j===vur&&!kesti,kafa=bit&&/kafayı/.test(A[j].y),yz0=A[j-1].y,s2=A[j+1]&&A[j+1].p;ilkv=kf_=0;
  /* bir sonraki arkadaş koşusuna erken başlar */
  if(s2&&j+1<=m&&s2!==c&&s2!==p)ucKos(s2,W(j+1),5.2);
  if(c===p){yz(j);p.sb=null;H.yon=w;const T=Math.max(.35,d/6);p.hd={x:w.x,z:w.z,T:UC.S+T};if(/geçti|ilerledi/.test(A[j].y))ucSn(T*.35,()=>ucHar(p,'calim'));yield[()=>ucU(p,w)<1.2,T+.4]}
  else if(A[j].t!==A[j-1].t&&d<9){const son_=j===m;yield[()=>{if(UC.S>(H.kv||0)){H.kv=UC.S+.1;c.sb=null;c.hd={x:B.x,z:B.z,T:UC.S+Math.max(.06,ucU(c,B)/8.6)}}return ucU(c,B)<1.25},3];const ky=son_&&Math.random()<.5;ucHar(c,ky?'kay':'ayak');ucSes(ky?'kay':'pas',.5,c.x);if(p&&Math.random()<(ky?.6:.2))ucHar(p,'dus');B.own=null;B.vx=c.vx*.5;B.vz=c.vz*.5;ucAl(c,'');yz(j);yield[()=>B.own===c,2.5]}
  else{const orta=/ortaladı|uzun oynadı|uzun taç attı|savunmanın arkasına|arkaya attı|ters kanada|perde/.test(yz0)||/havada|ters tarafa/.test(A[j].y)||d>(S1.ks?38:30),tc=j===1&&tac;ilkv=bit&&(kafa||/içeri çevir|geriye|dokunuş|indirdi|duvar/.test(yz0))?1:0;kf_=kafa;const vl=ilkv&&!kafa;if(kor&&j===1)B.dur=1;
   yield* ucPas(p,c,w,{bek:kor&&j===1?0:A[j].ara||S1.ks?ucR(.16,.42)*(S1.bek[0]<.5?.7:1):ucR(.3,.6),orta,tac:tc,al:ilkv?0:1,y1:kafa?2.15:/havada kazandı/.test(A[j].y)?1.75:vl&&orta?.7:0,once:ilkv?[kafa?.3:.24,()=>{c.bk={x:sg*52.5,z:0};ucHar(c,kafa?'kafa':orta?'vole':'plase')}]:/havada kazandı/.test(A[j].y)?[.3,()=>{ucHar(c,'kafa');ucSes('kafa',.4,c.x)}]:null,sonra:()=>{if(p.bk)p.bk=null}});if(!ilkv||A[j].y)yz(j)}
  kul=c}
 if(kesti){ucSes('ah',ucEv(q)?.4:.12,0);yield 1.4;return}
 yield* ucSut(kul,ilkv?kf_?2:1:0,null)}
/* vuruş ve sonucu. bic 0 kontrol edip vurur, 1 gelişine, 2 kafa; v yalnız duran topta */
function* ucSut(s,bic,v){const H=UC.H,h=H.h,q=H.q,sg=ucIs(q),B=UC.B,tur=H.tur,sn=h.a[h.a.length-1],kl=UC.P.find(p=>p.q===1-q&&p.gk),yn=Math.sign((sn[2]-50)*sg)||1,gx=52.5*sg,ev=ucEv(q),kf=bic===2;
 let E={x:gx,y:ucR(.3,2),z:yn*ucR(1.7,3.2)};if(tur==='direk')E=Math.random()<.35?{x:gx,y:2.5,z:yn*ucR(.5,3)}:{x:gx,y:ucR(.4,2),z:yn*3.72};else if(tur==='dis')E=Math.random()<.45?{x:gx,y:ucR(3,4.6),z:yn*ucR(.5,4)}:{x:gx,y:ucR(.3,2.2),z:yn*ucR(4.6,6.8)};else if(tur==='kurt'){E.x=gx-sg*.7;E.z=yn*ucR(.3,3.1)}
 H.yon={x:gx,z:0};
 if(!bic&&!v){yield[()=>B.own===s,3.5];if(B.own!==s){ucUc(s.x,.145,s.z,.35,0,s);yield[()=>B.own===s,1.5]}yield ucR(.12,.32)}
 let b=null;if(tur==='blok'){b=UC.P.filter(p=>p.q===1-q&&!p.gk).sort((a,c)=>ucU(a,B)-ucU(c,B))[0];if(b){const g=Math.hypot(gx-B.x,B.z)||1,w={x:B.x+(gx-B.x)/g*2.4,z:B.z-B.z/g*2.4};b.sb=null;b.hd={x:w.x,z:w.z,T:UC.S+.5}}}
 const d0=Math.hypot(E.x-B.x,E.z-B.z);if(!bic){s.bk={x:E.x,z:E.z};ucHar(s,d0<15&&Math.random()<.55?'plase':'vur');if(b)ucSn(.12,()=>ucHar(b,'kay'));yield .24}
 const x0=B.x,z0=B.z,d=Math.hypot(E.x-x0,E.z-z0);let f=Math.max(.34,d/(kf?14:bic?23:25)),ap=kf?.15:v&&d>16?1.5:Math.max(0,(d-16)*.035);if(tur==='blok'){const g=b?Math.min(3,ucU(b,B)+.1):2.4;E={x:x0+(E.x-x0)/d*g,z:z0+(E.z-z0)/d*g,y:.5};f=.15;ap=0}
 B.dur=0;H.vt=UC.S;H.vz=UC.KY.length?UC.KY[Math.max(0,UC.KY.length-60)].b[2]:0;ucUc(E.x,E.y,E.z,f,ap,null);ucSes(kf?'kafa':'vurus',1,x0,kf?1:ucR(.9,1.05));if(h.a.length>1)H.yz.textContent=h.a[h.a.length-2][4];ucSn(.35,()=>{s.bk=null;s.sb=null});
 if(kl&&tur!=='blok'){const gec=tur==='gol'?.16:tur==='kurt'?Math.max(.05,f-.34):.12,ters=tur==='gol'&&Math.random()<.4;ucSn(gec,()=>{const dz=E.z-kl.z,a=ters?-Math.sign(dz||1):Math.sign(dz||1),m=Math.abs(dz);if(tur==='kurt'&&m<.9){ucHar(kl,'tut');kl.sb=null;kl.hd={x:E.x,z:E.z,T:UC.S+.25};H.tt=1;return}kl.h=Math.atan2(B.x-kl.x,B.z-kl.z);const lx=-a*Math.sin(kl.h);kl.sb=null;kl.hd={x:kl.x,z:kl.z+a*Math.max(.2,ters?1.6:m-(tur==='gol'?2.6:1.75)),T:UC.S+.32};ucHar(kl,'uc',lx>0?-1:1)})}
 yield f;H.yz.textContent=sn[4];const oo=g=>ucSes('oo',ev?g:g*.35,0,ucR(.95,1.05)),at=UC.P.filter(p=>p.q===q&&!p.gk&&p!==s).sort((a,c)=>ucU(a,s)-ucU(c,s)),sv=UC.P.filter(p=>p.q===1-q&&!p.gk);
 if(tur==='gol'){ucUc(gx+sg*1.55,Math.max(.3,E.y*.75),E.z*.97,.09,0);H.gt=UC.S;UC.cos=1;UC.gs=1;ucSn(.1,()=>ucUc(gx+sg*1.2,.145,E.z*.95,.5,.15));ucSes('file',.7,gx);if(ev){ucSes('gol',1,0);ucSn(3.2,()=>ucSes('alkis',.6,0))}else{ucSes('gol',.3,.5,1.06);ucSes('ah',.55,-.2,.95,.15)}
  const g=$('#gl');H.gc=s;if(g){g.hidden=false;ucSn(1.3,()=>{g.hidden=true})}ucSkor();if(H.canli)$('#sk').textContent=M.sk[0]+' - '+M.sk[1];H.yz.textContent=`GOL! ${kisa(s.o.p)}`;if(kl){kl.sb={x:kl.x,z:kl.z,v:1};ucSn(1.8,()=>ucHar(kl,'uzul'))}
  const k={x:sg*45,z:Math.sign(s.z||yn)*26};ucKos(s,k,7.6);ucSn(.3,()=>ucHar(s,s.sv==='ucak'?'ucak':'sev'));ucSn(s.sv==='diz'?1.9:2.3,()=>{if(s.sv!=='ucak')ucHar(s,s.sv);if(s.sv==='yumruk')s.sb={x:s.x,z:s.z}});at.slice(0,6).forEach((p,i)=>{ucKos(p,{x:k.x-sg*(1.6+i*.7),z:k.z-Math.sign(k.z)*(1+i%3*1.1)},7.3);ucSn(.3+i*.08,()=>ucHar(p,ucSec('sev','kucak','sev','yumruk')))});sv.forEach((p,i)=>{p.sb={x:p.x,z:p.z,v:2};if(i%3===0)ucSn(.5+i*.05,()=>ucHar(p,'uzul'));else if(i%3===1)ucSn(.7,()=>ucHar(p,'itiraz'))});yield 3.9;return}
 if(tur==='kurt'){ucSes('tut',.9,gx);oo(.7);ucSn(.8,()=>ucSes('alkis',ev?.3:.5,0));if(H.tt){B.own=kl;B.el=1;B.fl=null}else{ucUc(gx-sg*ucR(4,8),.145,E.z+yn*ucR(8,13),.8,.7)}ucSn(.5,()=>ucHar(s,'uzul'));if(at[0])ucSn(.7,()=>ucHar(at[0],'alkis'))}
 else if(tur==='direk'){ucSes('direk',.9,gx);oo(1);ucUc(gx-sg*ucR(8,13),.145,E.z-yn*ucR(3,8),.95,1.2);ucSn(.3,()=>ucHar(s,'uzul'))}
 else if(tur==='dis'){oo(.85);const u=Math.hypot(E.x-x0,E.z-z0)||1,ux=(E.x-x0)/u,uz=(E.z-z0)/u;ucUc(E.x+ux*4,Math.max(.145,E.y-.6),E.z+uz*4,.2,0);ucSn(.21,()=>ucUc(E.x+ux*4-sg*.8,.145,E.z+uz*4,.4,.2));ucHar(s,'uzul');if(at[0])ucSn(.6,()=>ucHar(at[0],'itiraz'));B.dis=1}
 else{ucSes('kay',.6,E.x);ucUc(E.x-sg*ucR(1,5),.145,E.z+(Math.random()<.5?-1:1)*8,.8,1);if(at[0])ucSn(.5,()=>ucHar(s,'itiraz'))}
 yield 1.6}
/* betiği yürütür: sayı bekleme süresi, [koşul, en çok süre] ise koşul */
function ucYur(dt){const H=UC.H;for(let k=0;k<30&&UC.H===H&&!UC.TR&&!H.son;k++){const b=H.bek;if(b){b.s-=dt;if(b.f?!b.f()&&b.s>0:b.s>0)return;H.bek=null;dt=b.f||b.s>0?0:-b.s}let r;try{r=H.g.next()}catch(e){console.warn(e);r={done:1}}if(r.done){H.son=1;return ucBit()}H.bek=typeof r.value==='number'?{s:r.value}:{f:r.value[0],s:r.value[1]}}}
/* pozisyon bitti: golse önce tekrarı, sonra kaldığı yer */
function ucBit(){const H=UC.H;if(!H)return;if(H.tur==='gol'&&!H.tk&&H.k<1.2&&UC.KY.length>20){H.tk=1;const s=ucIs(H.q),b=H.gt;UC.TR={a:Math.max(UC.KY[0].S,(H.vt||b)-1.3),b:b+.9,s:0,k:.45,cam:Math.abs(H.vz||0)<14?ucSec(0,1,2):0,sg:s,yn:UC.B.z>0?-1:1};UC.TR.s=UC.TR.a;H.yz.textContent='Tekrar: '+H.h.a[H.h.a.length-2][4];const g=$('#gl');if(g)g.hidden=true;const e=$('.ucs');if(e){e.classList.remove('ac');void e.offsetWidth;e.classList.add('ac')}return}
 const d=HKA.h===H.h;ucTemiz();if(d)hkGec()}
/* oynatma bitince ya da kesilince sahayı normale döndür */
function ucTemiz(){const H=UC.H;UC.H=null;UC.TR=null;UC.KY=[];const g=$('#gl');if(g)g.hidden=true;if(!H)return;const rk=1-H.q,gk=UC.P.find(p=>p.q===rk&&p.gk),B=UC.B;UC.gs=0;ucSkor();
 if(!H.son){if(B&&(B.dis||H.gt||Math.abs(B.x)>52))ucYerles(null);else for(const p of UC.P)p.sb=p.bk=null;return}
 if(H.tur==='gol'){ucYerles({x:0,z:0},rk);UC.bk=UC.S+.9;ucSes('duduk',.4,0,1,.3)}
 else if(H.tur==='dis'&&gk){const t=ucIs(H.q);ucYerles({x:t*46.8,z:ucSec(-6,6)},rk);gk.x=B0x(UC.B.x+t*.6);gk.z=UC.B.z;gk.h=-t*1.57;UC.B.own=gk;UC.ps=UC.S+1;UC.dev=UC.S+6}
 else{for(const p of UC.P)p.sb=p.bk=null;UC.po=rk;UC.dev=UC.S+4;if(!B.own&&!B.fl&&!B.av){const p=UC.P.filter(p=>p.q===rk&&!p.gk).sort((a,b)=>ucU(a,B)-ucU(b,B))[0];if(p)ucAl(p,'')}}}
const B0x=x=>kis(x,-52,52);

/* ---- kamera ---- */
function ucKam(dt){const R=UC.R,H=UC.H,gs=H&&H.gt&&!UC.TR&&UC.S>H.gt+.7&&H.gc,B=gs?{x:H.gc.x,z:H.gc.z}:UC.B,a=R.w/R.h,T=UC.TR,sg=ucIs(H?H.q:UC.po);let e,h,g=41+kis((R.w-340)/520,0,1)*19,hz=2.1;UC.olc=T||gs?1:[1.13,1.03,1.25,1][UC.kam]||1;
 if(T){e=T.cam===1?{x:T.sg*35,y:2.4,z:B.z>0?23:-23}:T.cam===2?{x:T.sg*21,y:6.5,z:(H.vz||0)*.4+T.yn*5}:{x:T.sg*57,y:4.6,z:T.yn*7};h=T.cam===1?{x:B.x*.8+T.sg*8.4,y:1,z:B.z*.8}:T.cam===2?{x:T.sg*50,y:.8,z:B.z*.5}:{x:T.sg*45,y:1,z:B.z*.4};g=[19,20,23][T.cam];hz=5}
 else if(gs){h={x:B.x,y:.9,z:B.z};e={x:B.x-sg*3,y:6.5,z:B.z+(B.z>12?-24:26)};g=17;hz=3}
 else if(UC.kam===3){h={x:B.x+sg*13,y:.4,z:B.z*.7};e={x:kis(B.x-sg*27,-68,68),y:15,z:B.z*.6};g*=.95}
 else if(UC.kam===2){h={x:B.x*.45,y:0,z:0};e={x:B.x*.45,y:58,z:47};g=Math.max(74,g*1.35)}
 else if(UC.kam===1){h={x:B.x*.97,y:.8,z:B.z*.9-1};e={x:B.x*.93,y:10.5,z:B.z+31};g*=.6}
 else{const y=H?Math.min(1,Math.max(0,(Math.abs(B.x)-20)/22)):0;h={x:kis(B.x*.9+sg*4*(H?1:.6),-40,40),y:0,z:B.z*.42-1};e={x:h.x*.8,y:27-y*3,z:68-y*4};g*=1-.2*y}
 if(a<1&&!T&&!gs){const q=1-a;if(UC.kam)h.z+=q*(UC.kam===2?0:9),e.y+=q*6,g*=1+q*.15;else h.z-=q*7,e.y+=q*52,e.z-=q*30,g*=1-q*.12}
 const E=UC.E;if(!E||T&&!E.t||!T&&E.t)UC.E={e,h,g,t:!!T};else{const k=1-Math.exp(-dt*hz);for(const x of ['x','y','z']){E.e[x]+=(e[x]-E.e[x])*k;E.h[x]+=(h[x]-E.h[x])*k*1}E.g+=(g-E.g)*k}
 const C=UC.E,d=Math.hypot(C.e.x-C.h.x,C.e.y-C.h.y,C.e.z-C.h.z);return{e:[C.e.x,C.e.y,C.e.z],h:[C.h.x,C.h.y,C.h.z],fy:kis(2*Math.atan(C.g/2/d/Math.min(a,1.9)),.12,1.25)}}

/* ---- döngü ---- */
const ucDon=()=>{UC.uy=0;if(!UC.raf&&ucVar()){UC.ts=0;UC.raf=requestAnimationFrame(ucTik)}};
function ucAdim(dt){const H=UC.H;UC.S+=dt;const S=UC.S;if(UC.yan.length){const y=UC.yan.filter(x=>x[0]<=S);if(y.length){UC.yan=UC.yan.filter(x=>x[0]>S);y.forEach(x=>x[1]())}}if(H){ucYur(dt);if(UC.H!==H||UC.TR)return}
 if(S>(UC.hs||0)||UC.hs>S+1){UC.hs=S+.1;ucHed()}
 const dr=durdu&&!UC.H;if(!UC.H)ucAkis(dt);if(!dr)ucBos(dt);for(const p of UC.P){if(dr&&!p.hd){p.tx=p.x+p.vx*.1;p.tz=p.z+p.vz*.1}ucYuru(p,dt)}
 const L=UC.P;for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){const a=L[i],b=L[j],dx=b.x-a.x,dz=b.z-a.z,d=dx*dx+dz*dz;if(d<.5&&d>1e-6){const u=Math.sqrt(d),k=(.71-u)*.5*Math.min(1,dt*8)/u;if(!a.hd){a.x-=dx*k;a.z-=dz*k}if(!b.hd){b.x+=dx*k;b.z+=dz*k}}}
 ucTop(dt)}
function ucTik(ts){UC.raf=0;if(!ucVar()||!M){SES.sus();return}const r=UC.ts?Math.min(.25,(ts-UC.ts)/1000):.016;UC.ts=ts;if(UC.H&&HKA.h!==UC.H.h)ucTemiz();
 /* yavaş telefonda görüntü inceltilir */
 if(r<.2){UC.fps=(UC.fps||r)*.95+r*.05;if(++UC.sy>70&&UC.fps>.027&&UC.R.piksel>.5){UC.R.piksel=Math.max(.5,UC.R.piksel-.2);UC.sy=0}}
 const c=UC.cv;UC.R.boy(c.clientWidth||300,c.clientHeight||170);const H=UC.H,T=UC.TR;let k=H?H.k:[0,1,1.3,2.1][hiz]||1;let L=UC.P,B=UC.B;
 if(T){T.s+=r*T.k;let i=UC.KY.findIndex(x=>x.S>=T.s);if(T.s>=T.b||i<0){UC.TR=null;ucBit();if(UC.H===H&&H)UC.H=null;L=UC.P;B=UC.B}else{const o=UC.KY[Math.max(0,i-1)],n=UC.KY[i],w=n.S>o.S?kis((T.s-o.S)/(n.S-o.S),0,1):1,m=(a,b)=>a+(b-a)*w;L=UC.P.map((p,j)=>{const a=o.p[j]||n.p[j],b=n.p[j]||a;if(!a)return p;let dh=b[2]-a[2];dh=Math.atan2(Math.sin(dh),Math.cos(dh));return{no:p.no,b:p.b,rk:p.rk,ds:p.ds,x:m(a[0],b[0]),z:m(a[1],b[1]),y:0,h:a[2]+dh*w,ph:m(a[3],b[3]),v:m(a[4],b[4]),a:b[5],at:b[5]===a[5]&&b[6]>a[6]?m(a[6],b[6]):b[6],ay:b[7],vf:b[8],vs:b[9],jk:b[10],st:p.st}});const a=o.b,b=n.b;B={x:m(a[0],b[0]),y:m(a[1],b[1]),z:m(a[2],b[2]),d:b[3],a:m(a[4],b[4])};UC.Bg=B}}
 else{let q=r*k;while(q>0&&!UC.TR){const s=Math.min(q,.034);ucAdim(s);q-=s}B=UC.B;if(UC.H){UC.KY.push({S:UC.S,p:UC.P.map(p=>[p.x,p.z,p.h,p.ph,p.v,p.a,p.at,p.ay,p.vf,p.vs,p.jk]),b:[B.x,B.y,B.z,B.d,B.a]});if(UC.KY.length>900)UC.KY.splice(0,300)}}
 UC.zm=(UC.zm||0)+r*(T?T.k:1);const by=UC.B;if(UC.TR)UC.B=B;const C=ucKam(r);UC.B=by;UC.cos=UC.H&&UC.H.gt?1:Math.max(.06,(UC.cos||0)-r*.5);UC.R.ciz({...C,L:T?L.filter(p=>p.no!==31):L,top:B,z:UC.zm,cos:UC.cos*.55,olc:UC.olc});ucOrtam(r);ucEt(L);
 const durgun=durdu&&!UC.H||M.bitti&&!UC.H;UC.uy=durgun?(UC.uy||0)+r:0;if(!UC.raf&&(UC.uy<1.6||M.bitti&&UC.uy<6))UC.raf=requestAnimationFrame(ucTik)}
/* topu olanın adı */
function ucEt(L){const e=$('.ucad');if(!e)return;const p=!UC.TR&&(UC.B.own||UC.B.al||UC.son),g=p&&p.q<2&&UC.B&&UC.P.includes(p)&&!(UC.H&&UC.H.gt)&&(!M.bitti||UC.H)&&UC.R.yer(p.x,2.2*p.b*(UC.olc||1),p.z);if(!g||g[0]<20||g[0]>UC.R.w-20||g[1]<14){e.hidden=true;return}UC.son=p;e.hidden=false;const a=kisa(p.o.p);if(e.textContent!==a){e.textContent=a;const R=UC.F[p.q];e.style.background=R.a;e.style.color=ustYazi(R.a)}e.style.transform=`translate(-50%,-100%) translate(${g[0].toFixed(1)}px,${g[1].toFixed(1)}px)`}
/* tribün sesi: top kaleye yaklaştıkça yükselir; arada tezahürat */
function ucOrtam(r){const B=UC.B,H=UC.H,dg=durdu&&!H;if(!dg&&!M.bitti){if(H)UC.sn=Math.min(59,UC.sn+r);else UC.sn=Math.min(59,UC.sn+r*60/[0,1.5,.76,.24][hiz]);ucSkor(H&&H.canli&&H.tur==='gol'&&!H.gt?M.sk.map((x,i)=>i===H.q?Math.max(0,x-1):x):null)}
 const y=B?Math.max(0,(Math.abs(B.x)-22)/30):0;SES.ortam(UC.uy>1?0:dg?.2:H&&H.gt?.62:.27+.2*y*(H?1.3:1));UC.tz=(UC.tz===undefined?ucR(9,18):UC.tz)-r;if(UC.tz<0){UC.tz=ucR(24,46);if(!dg&&!M.bitti&&!(H&&H.gt))ucSes(ucSec('ezgi','ezgi2','ritim'),ucR(.28,.45),ucR(-14,14))}}
/* maç ekranı her yenilendiğinde */
function ucGun(){if(!ucVar()||!M)return;ucEsle();if(!UC.B)ucYerles(M.dk?null:{x:0,z:0});if(M.dk!==UC.sdk){if(!UC.sdk&&M.dk)ucSes('duduk',.55,0);UC.sdk=M.dk;UC.sn=0}
 const y=M.ol.slice(UC.oln||0);UC.oln=M.ol.length;if(y.length<9)for(const o of y){const R=o.i>=0?ikiRenk()[o.i][0]:'#fff';if(o.tip==='sari'||o.tip==='kirmizi'){ucSes('duduk',.5,0);ucBan(o.yazi,o.tip==='sari'?'#ffd60a':'#ff3b30');const hk=UC.P.find(p=>p.q===2);if(hk)ucHar(hk,'el')}else if(o.tip==='deg'||o.tip==='sakat'||o.tip==='plan')ucBan(o.yazi,R);else if(o.tip==='devre'){ucSes('duduk2',.6,0);ucBan(o.yazi)}else if(o.tip==='son'){ucSes('duduk3',.6,0);ucSes('alkis',.6,0,1,1.4)}}
 if(M.bitti&&!UC.H&&!UC.bt){UC.bt=1;const f=M.pen?M.pen[0]-M.pen[1]:M.sk[0]-M.sk[1];for(const p of UC.P)if(p.q<2&&f)ucHar(p,(f>0)===(p.q===0)?ucSec('sev','alkis','yumruk'):p.no%2?'uzul':'bel')}if(!M.bitti)UC.bt=0;ucSkor();ucDon()}
Object.assign(EE,{ucg(){UC.mod=UC.mod===3?2:3;ucKayit();const h=HKA.h;if(h)hkGec();ucKur();if(M)guncelle()},uck(){UC.kam=(UC.kam+1)%4;ucKayit();UC.E=null;ucBan(UCKAM[UC.kam],'#fff',1.3);ucDon()},ucss(){const a=SES.degis(),b=$('[data-a=ucss]');if(b){b.innerHTML=a?UCIK.ses:UCIK.sessiz;b.setAttribute('aria-label',a?'Sesi kapat':'Sesi aç')}ucDon()},uct(){UC.tam=UC.tam?0:1;$('.canli').classList.toggle('tam',!!UC.tam);const b=$('[data-a=uct]');if(b){b.setAttribute('aria-label',UC.tam?'Küçült':'Büyüt');b.setAttribute('aria-pressed',!!UC.tam)}ucDon()}});
addEventListener('resize',()=>ucDon());
