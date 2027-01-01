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
/* çizici: maç ve başlangıç ekranı aynı tuvali kullanır */
function ucAcR(){UC.cv=document.createElement('canvas');UC.cv.className='ucv';UC.R=UCM.yap(UC.cv);if(!UC.R)UC.yok=1;else UC.cv.addEventListener('webglcontextlost',e=>{e.preventDefault();UC.cv.remove();UC.R=null;UC.cv=null;UC.don=(UC.don||0)+1;if(UC.don>2)UC.yok=1;if(M&&$('#cs'))ucKur();else if(!G&&$('.acx'))cizAcilis()})}
function ucKur(){const c=$('#cs');if(!c||!M)return;UC.yan=[];UC.H=null;UC.P=[];UC.B=null;UC.TR=null;if(UC.mod===3&&!UC.yok&&!UC.R){try{ucAcR()}catch(e){console.warn(e);UC.yok=1;UC.R=null}}
 const uc=UC.mod===3&&!UC.yok&&!!UC.R;c.classList.toggle('uc',uc);const kn=$('.canli');if(kn)kn.classList.toggle('tam',!!UC.tam);for(const e of c.querySelectorAll('.ucd,.ucad,.ucs,.ucv'))e.remove();
 const kn_=$('.canli');if(kn_)kn_.classList.toggle('uc3',uc);
 if(uc){c.insertAdjacentHTML('afterbegin','<div class="ucs"></div>');c.prepend(UC.cv);c.insertAdjacentHTML('beforeend',`<div class="ucad" hidden></div><div class="ucsk"><b id="uct"></b><i style="background:${ikiRenk()[0][0]}"></i><span>${esc(ucKs(M.h))}</span><strong id="ucs"></strong><span>${esc(ucKs(M.d))}</span><i style="background:${ikiRenk()[1][0]}"></i></div><div class="ucbn" role="status" hidden></div>`);UC.oln=M.ol.length;UC.sn=0;UC.sdk=M.dk;ucSahne()}
 const D_=(a,ad,ik_,ek='')=>`<button data-a="${a}" aria-label="${ad}" ${ek}>${ik_}</button>`;
 c.insertAdjacentHTML('beforeend',`<div class="ucd">${D_('uct',UC.tam?'Küçült':'Büyüt',UCIK.buyut,`aria-pressed="${!!UC.tam}"`)}${uc?D_('uck','Kamerayı değiştir',UCIK.kamera)+(SES.yok?'':D_('ucss',SES.acik?'Sesi kapat':'Sesi aç',SES.acik?UCIK.ses:UCIK.sessiz)):''}${UC.yok?'':D_('ucg',uc?'İki boyutlu görünüm':'Üç boyutlu görünüm',uc?'2D':'3D')}</div>`);ucSkor();if(uc){ucGun();ucDon()}const h=HKA.h,sn=HKA.d;if(h){hkBit();hkOyna(h,hkMs[1],sn)}}
const UCIK={get buyut(){return ik('<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>')},get kamera(){return ik('<path d="M3 7h11v10H3zM14 11l7-4v10l-7-4"/>')},get ses(){return ik('<path d="M4 9v6h4l5 4V5L8 9zM16.500 9a4 4 0 0 1 0 6M19 6.500a8 8 0 0 1 0 11"/>')},get sessiz(){return ik('<path d="M4 9v6h4l5 4V5L8 9zM17 9.500l5 5M22 9.500l-5 5"/>')}};
/* tabeladaki kısa ad */
const ucKs=k=>{const t=tkB(k);return t.as||ARK[t.ad]||(t.yd||t.alt?t.ad.replace(/[^A-Za-zÇĞİÖŞÜçğıöşü]/g,'').slice(0,3).toLocaleUpperCase(t.yd?'en':'tr'):k)};
/* skor ve yayın saati */
function ucSkor(sk){const a=$('#ucs'),b=$('#uct');if(!a||!M)return;const oz_=HKO.a;if(oz_)sk=UC.H&&!UC.H.gt?oz_.o:oz_.s;const y=(sk||M.sk).join(' - ');if(a.textContent!==y)a.textContent=y;const n=Math.min(59,Math.floor(UC.sn||0)),d=Math.max(0,M.dk-1),z=x=>(x<10?'0':'')+x,t=oz_?oz_.dk+"'":M.bitti&&!UC.H?'MS':durdu&&!UC.H&&M.dk===45?'DEVRE':!M.dk?'00:00':M.dk>90&&!M.uzt?`90+${M.dk-90}`:`${z(d)}:${z(n)}`;if(b.textContent!==t)b.textContent=t}
/* alt yazı: kart, değişiklik, kamera adı */
function ucBan(y,r,sn){const e=$('.ucbn');if(!e)return;e.textContent=y;e.style.borderColor=r||'#fff';e.hidden=false;clearTimeout(UC.bz);UC.bz=setTimeout(()=>{e.hidden=true},(sn||2.8)*1000)}
const UCDS={FB:1,TS:1,BAR:1,FCB:0,INT:1,GS:2};
function ucSahne(){const R=ikiRenk(),u=(a,b)=>[1,3,5].reduce((s,i)=>s+Math.abs(parseInt(a.substr(i,2),16)-parseInt(b.substr(i,2),16)),0),kl=[];for(const i of [0,1]){const l=['#f0c419','#1fa65a','#ea6a2c','#7c46c8','#17b1c4','#e8538f'].filter(x=>!kl.includes(x));kl.push(l.sort((a,b)=>Math.min(u(b,R[0][0]),u(b,R[1][0]))-Math.min(u(a,R[0][0]),u(a,R[1][0])))[0])}
 UC.F=[0,1].map(i=>{const [a,b]=R[i],s=u(a,b)>150?b:parlak(a)>140?'#20242b':'#f2f2f2',t=tkB(i?M.d:M.h),d=a===t.r1&&UCDS[t.as||(i?M.d:M.h)]||0;return{a,b,s,d}});UC.kl=kl;
 const h=dsKarma(M.h+M.d+(M.c||'')),kp=tkB(M.h).kap||0;UC.K={ev:R[0],dep:R[1],ad:[tAd(M.h),tAd(M.d)],gece:(h>>>3)%4>0,kat:kp>=26000?2:1,no:[],ny:[ustYazi(R[0][0]),ustYazi(R[1][0]),ustYazi(kl[0]),ustYazi(kl[1])]};UC.nk='';UC.hz=0;ucEsle();UC.R.kur(UC.K);UC.hz=1;UC.E=null;ucYerles(M.dk?null:{x:0,z:0})}
/* sahadaki oyuncuları maçla eşler */
function ucEsle(){const L=[],rk=(a)=>{const f=new Float32Array(24);a.forEach((h,i)=>f.set(UCM.rnk(h),i*3));return f};
 M.s.forEach((s,q)=>s.xi.forEach(o=>{let p=UC.P.find(x=>x.q===q&&x.i===o.i);if(!p||p.id!==o.p.i){const e=p,F=UC.F[q],g=o.s==='GK',n=k=>karma(o.p,k),kr=g?UC.kl[q]:F.a;p={q,i:o.i,id:o.p.i,gk:g,x:e?e.x:0,z:e?e.z:33*(q?-1:1),y:0,h:0,ph:n(41)*6,v:0,vx:0,vz:0,tx:0,tz:0,a:'',at:0,ay:0,no:o.i+q*11,b:GRX(o.p).b,sl:g?0:n(40)<(/^L/.test(o.s)?.72:.2)?1:0,st:[.88+n(46)*.26,.8+n(47)*.45,n(48)*.1-.05],sv:['diz','ucak','yumruk','sev','kulak','gok'][Math.floor(n(49)*6)],ds:new Float32Array(4)};
   if(F.d&&!g)p.ds.set([...UCM.rnk(F.b),F.d]);const gx=GRX(o.p);p.rk=rk([gx.ten,kr,g?kr:F.s,g?kr:F.a,['#f4f4f4','#17181a','#e8452c','#d8f23a','#2f7fe0'][Math.floor(n(44)*5)],gx.sac,g?kr:F.b,g?'#f4f4f4':'#d6a27f']);p.rk.sc=gx.sc;if(!g)p.rk.set(p.rk.subarray(0,3),21)}
  p.o=o;p.s=s;L.push(p)}));
 let hk=UC.P.find(p=>p.q===2);if(!hk){hk={q:2,i:0,id:0,x:0,z:8,y:0,h:0,ph:0,v:0,vx:0,vz:0,tx:0,tz:8,a:'',at:0,ay:0,no:31,b:1.05,ds:new Float32Array(4),rk:rk(['#d6a27f',uzakRenk(),'#17181a','#17181a','#17181a','#2c1d15','#17181a','#d6a27f'])}}
 L.push(hk);for(const i of [1,2]){let y=UC.P.find(p=>p.q===2&&p.i===i);if(!y){y={...hk,i,x:i===1?20:-20,z:i===1?-35.3:35.3,tx:0,tz:0,vx:0,vz:0,a:'',at:0,sb:null,bk:null,hd:null,no:31+i,ph:i,ds:new Float32Array(4)}}L.push(y)}UC.P=L;const no=[];L.forEach(p=>{if(p.q<2)no[p.no]=String(p.o.p.no||'')});const nk=no.join();if(nk!==UC.nk){UC.nk=nk;UC.K.no=no;if(UC.hz)UC.R.no(UC.K)}}
const uzakRenk=()=>UC.F.some(f=>parlak(f.a)<60)?'#e9e23a':'#22262c';

/* ---- hedefler: hücumda boşa kaçma, destek, koşu; savunmada baskı, kademe, markaj ---- */
const ucBul=(q,i)=>UC.P.find(p=>p.q===q&&p.i===i)||UC.P.find(p=>p.q===q&&/ST|AM|RW|LW|CM/.test(p.o.s))||UC.P.find(p=>p.q===q&&!p.gk);
/* kaleci: iki direğe giden açının tam ortasında durur. Top uzaktaysa öne çıkar, yaklaşınca çizgisine iner; dar açıda yakın direği kapatır, kanattan orta beklerken ortaya çekilir */
const UCGO=[[0,.9],[7,1.5],[13,2.5],[20,3],[30,3.4],[42,6],[62,10.5]];
function ucGk(t,B){const u=Math.max(.4,(B.x*t+52.5)),z=B.z,d=Math.hypot(u,z);let o=UCGO[UCGO.length-1][1];for(let i=1;i<UCGO.length;i++)if(d<UCGO[i][0]){const a=UCGO[i-1],b=UCGO[i];o=a[1]+(b[1]-a[1])*(d-a[0])/(b[0]-a[0]);break}
 const A=s=>Math.atan2(s*3.66-z,u),a=(A(1)+A(-1))/2,dar=kis((Math.abs(z)/u-1.1)/1.6,0,1);o=Math.min(o*(1-.6*dar)+.2*dar,u*.55);let y=z+Math.tan(a)*(u-o);/* kanatta, ceza alanı dışında: arka direğe de yetişecek yer */if(Math.abs(z)>17&&u<26)y*=.55;return{x:-t*(52.5-Math.max(.45,o)),z:kis(y,-3.35,3.35)}}
function ucHedef(p,po,B){const t=ucIs(p.q),b=kis(50+t*B.x/1.05,4,96),k=bolYerG(p.s,p.o,po===p.q?'h':'s',b);let y=k[1],x=k[0];if(!p.s.B&&!p.gk)y=3+y*.68+(b-50)*.42;if(p.gk)return ucGk(t,B);
 const r={x:(y-50)*1.05*t,z:(x-50)*.68*t};if(po!==p.q)r.z+=(B.z-r.z)*.16;return r}
/* oyuncuya özgü sabit pay (0-1): kimse kimseyle aynı çizgide, aynı anda hareket etmez */
const ucN=(p,k)=>{const x=Math.sin(p.no*12.9898+k*78.233+(p.id%97)*.37)*43758.5453;return x-Math.floor(x)};
/* topa göre derinlik: hücumda kim topun ne kadar önünde ya da arkasında durur (metre), en ileri nereye çıkar */
const UCDR={ST:[13,46],RW:[8,43],LW:[8,43],AM:[3,39],CM:[-6,32],DM:[-13,22],RB:[-8,34],LB:[-8,34],CB:[-24,6]};
function ucHed(){const B=UC.B,H=UC.H;if(H&&H.mk)H.mk();const S=UC.S,po=UC.po,L=UC.P,t=ucIs(po),od=B.own||B.al||B.av||B,ks=ucStil(po),dst=ucStil(1-po),il=50+t*B.x/1.05,at=[],sv=[],dz=UC.dz,kb=UC.kb>S,geri=kb&&dst.kay===0,tzz=dst.tuz&&!H&&il<(dst.tuz===6?64:48)?TZK[dst.tuz][3]:null,tzx=50-t*B.z/.68,tzb=M.s[1-po].smy?100-tzx:tzx,tzy=100-il,tzi=tzz&&tzb>tzz[0]-3&&tzb<tzz[1]+3&&tzy>tzz[2]-3&&tzy<tzz[3]+3,hemen=kb&&dst.kay===2||!!tzi;
 for(const p of L){p.jk=0;p.bl=0;p.fx=p.fz=0;if(p.q===2&&p.i){const y=p.i===1?1:-1,l=L.filter(o=>o.q<2&&ucIs(o.q)===-y).map(o=>o.x*y).sort((a,b)=>b-a)[1]||30;if(!(p.a==='bayrak'))p.tx=y*kis(Math.max(l,B.x*y,0),0,52);p.tz=-35.3*y;p.vm=8;p.jk=1;continue}if(p.q===2){if(p.sb){p.tx=p.sb.x;p.tz=p.sb.z;p.vm=p.sb.v||7;continue}const y=B.z>0?-1:1;let x=B.x-7*t,z=B.z+y*11;p.tx=kis(x,-46,46);p.tz=kis(z,-27,27);p.vm=ucU(p,B)>17?7:4.6;continue}
  const h=ucHedef(p,po,B);if(!p.gk){/* taktik takımın şeklini değiştirir: hat ve anlayış ileri geri, genişlik yana */
   if(p.q===po){h.z*=[.8,1,1.15][ks.gen];h.x+=t*(ks.ment-2)*1.8*kis((80-il)/20,0,1);if(ks.yon!==1)h.z+=(ks.yon?1:-1)*t*3.5}
   else{h.z*=[.78,1,1.16][dst.sgen];const r=/CB|RB|LB/.test(p.o.s)?1:/DM|CM/.test(p.o.s)?.75:.4,k=kis((78-il)/22,0,1);h.x-=t*k*(r*(dst.hat-1)*6.5+(dst.pres-1)*(1.2-r)*7);if(geri)h.x+=t*5*k}}p.hx=h.x;p.hz=h.z;if(p.sb){p.tx=p.sb.x;p.tz=p.sb.z;p.vm=p.sb.v||7;continue}
  if(p.gk){p.tx=h.x;p.tz=h.z;const u=Math.hypot(h.x-p.x,h.z-p.z);p.vm=u>5?6.4:u>1.6?4.6:2.8;p.jk=p.q!==po&&ucU(p,B)<34?1:0;continue}
  const n=S*(.3+.25*ucN(p,1))+p.no*2.1;h.x+=Math.sin(n)*1.8;h.z+=Math.cos(n*1.3)*2;
  if(dz){p.tx=p.x+(h.x-p.x)*.35;p.tz=p.z+(h.z-p.z)*.35;p.vm=1.7+ucN(p,2)*.8;continue}
  if(p===od&&B.own===p){if(H){const w=H.yon||{x:52*t,z:0},g=Math.hypot(w.x-p.x,w.z-p.z)||1,u=Math.min(g,4);p.tx=p.x+(w.x-p.x)/g*u;p.tz=p.z+(w.z-p.z)/g*u;/* önü boşsa topla hızlanır, rakip yaklaşınca yavaşlar */const r=L.reduce((m,r)=>r.q===1-po&&!r.gk&&(r.x-p.x)*t>-1?Math.min(m,ucU(r,p)):m,99);p.vm=p.x*t<22&&(w.x-p.x)*t>1?kis(2.6+r*.42,3.6,6.3):4}continue}
  if(p.q===po)at.push([p,h]);else sv.push([p,h])}
 if(dz)return;
 const sx=L.filter(p=>p.q===1-po).map(p=>p.x*t).sort((a,b)=>b-a)[1]||40,cz=Math.max(sx,B.x*t,0);
 /* ---- hücum ---- */
 at.sort((a,b)=>ucU(a[0],od)-ucU(b[0],od));
 if(S>(UC.ks||0)||UC.ks>S+6){UC.ks=S+ucR(1,2.6);const l=at.filter(([p])=>!(p.kos>S)&&!(p.din>S)&&p.x*t<cz+.5&&p.x*t>B.x*t-12&&(/ST|RW|LW|AM/.test(p.o.s)||Math.random()<.3&&/CM|RB|LB/.test(p.o.s)));if(l.length&&il>34){const p=ucSec(...l)[0];/* biri arkaya koşarken yanındaki topa gelir */const es=at.map(a=>a[0]).filter(r=>r!==p&&/ST|AM|RW|LW/.test(r.o.s)&&!(r.kos>S)&&!r.sb&&!r.hd&&ucU(r,p)<20).sort((a,b)=>ucU(a,p)-ucU(b,p))[0];if(es){const u=ucU(es,od)||1;if(u>9&&u<30)es.gv={x:es.x+(od.x-es.x)/u*5,z:es.z+(od.z-es.z)/u*5,T:S+1.5}}p.kos=S+ucR(1.5,2.5);p.kz=kis(p.z+ucR(-9,9)*(Math.abs(p.z)>18?.6:1),-31,31)}}
 /* kanatta top varken: santrfor ön direğe, ters kanat arka direğe, biri penaltı noktasına, biri yayın önüne; aynı yanın beki dışından biner */
 const KG=new Map();if(Math.abs(od.z)>13&&il>70&&!od.gk&&od.o&&!(H&&(H.kk||H.set))){const y=Math.sign(od.z),l=at.map(a=>a[0]).filter(p=>!p.gk),al=(f,x,z,v)=>{const e=l.filter(p=>!KG.has(p)&&f(p)).sort((a,b)=>Math.hypot(a.x-x*t,a.z-z)-Math.hypot(b.x-x*t,b.z-z))[0];if(e)KG.set(e,{x:x*t,z,v})},on=Math.min(cz-.3,46.5),gec=UC.S%7<3.5;al(p=>p.o.s==='ST',on,y*(gec?3:1),7.8);al(p=>(p.o.s==='RW'||p.o.s==='LW')&&p.z*y<8,on-1,-y*5.5,7.8);al(p=>/ST|AM|CM/.test(p.o.s),Math.min(on-3,41.5),-y*.5,7.2);al(p=>/AM|CM|DM/.test(p.o.s),33.5,y*3.5,6.4);if(/RW|LW|AM/.test(od.o.s))al(p=>/RB|LB/.test(p.o.s)&&p.z*y>6,Math.min(od.x*t+6,cz-.2),y*Math.min(32,Math.abs(od.z)+7),7.9)}
 let ds=0;for(const [p,h] of at){const KG_=KG.get(p);if(KG_&&!(p.kos>S)){p.tx=KG_.x;p.tz=KG_.z;p.vm=KG_.v;continue}const R=UCDR[p.o.s]||UCDR.CM,d=ucU(p,od);
  /* derinlik takımın dizilişinden, sıra dışı kalmayacak kadar topa göre */
  let u=h.x*t,yo=B.x*t+R[0]+(ucN(p,3)-.5)*7;u=u+(yo-u)*(il>45||H?.6:ks.kur?.15:.35);u=Math.min(u,R[1]+(H?3:0));let z=h.z;if(il>66&&/ST|AM|CM/.test(p.o.s))z*=.75;
  if(p.kos>S){p.tx=t*Math.min(p.x*t+9,Math.max(cz-.3,p.x*t-1));p.tz=p.kz;p.vm=8.4;p.gv=null;if(p.x*t>cz-.4&&!H)p.kos=0;if(!(p.kos>S))p.din=S+1.6;continue}
  if(ds<(il>72?3:2)&&d<26&&!(p.o.s==='CB'&&il>42)){ds++;
   if(!p.gv||S>p.gv.T||ucU(p.gv,od)>21||ucU(p.gv,od)<4.5){let en=null,m=-1e9;for(let j=0;j<9;j++){const a=j*.698+ucR(-.25,.25),r=ks.ks?ucR(9,14):ucR(11,18),x=od.x+Math.cos(a)*r*t,zz=od.z+Math.sin(a)*r;if(Math.abs(x)>49||Math.abs(zz)>32||x*t>cz-.5)continue;let b=8,k=8;for(const o of L){if(o.q===1-po)b=Math.min(b,Math.hypot(o.x-x,o.z-zz));else if(o.q===po&&o!==p&&o!==od)k=Math.min(k,Math.hypot(o.tx-x,o.tz-zz))}const v=b*1.3+Math.min(k,7)*1.1-Math.hypot(p.x-x,p.z-zz)*.45-Math.hypot(u*t-x,z-zz)*.22+Math.cos(a)*1.2;if(v>m){m=v;en={x,z:zz}}}p.gv=en?{...en,T:S+ucR(1,2.1)}:null}
   if(p.gv){p.tx=p.gv.x;p.tz=p.gv.z;p.vm=6.2;continue}}
  /* markajdan bir iki metre sıyrıl */
  let e=null,m=3;for(const o of L)if(o.q===1-po&&!o.gk){const g=Math.hypot(o.x-u*t,o.z-z);if(g<m){m=g;e=o}}if(e){const g=m||1;z+=(z-e.z)/g*1.6;u-=1.2}
  u=Math.min(u,cz-.5-ucN(p,4)*(p.o.s==='ST'?2.4:6));p.tx=u*t;p.tz=kis(z,-32,32);p.vm=p.din>S?3.6:Math.hypot(p.tx-p.x,p.tz-p.z)>9?7.6:5.4}
 /* ---- savunma ---- */
 const gx=52.5*t,kal=[...sv],al=(f)=>{let en=-1,m=1e9;kal.forEach(([p,h],i)=>{const v=f(p,h);if(v<m){m=v;en=i}});return en<0?null:kal.splice(en,1)[0][0]},yk=(o,g,yn)=>{const dx=gx-o.x,dzz=-o.z*.85,l=Math.hypot(dx,dzz)||1;return{x:o.x+dx/l*g-dzz/l*(yn||0),z:o.z+dzz/l*g+dx/l*(yn||0)}};
 const elde=od.gk&&B.el,bas=H||hemen||!tzz&&!geri&&il>[46,27,4][dst.pres];
 if(!elde||dst.pres===2){const p=al(p=>ucU(p,od)+(p.x*t>od.x*t-1?0:4)+(p===UC.d1?-2.5:0)+(p.yav>S?7:0));UC.d1=p;if(p){const d=ucU(p,od),w=yk({x:od.x+(od.vx||0)*.3,z:od.z+(od.vz||0)*.3},bas?d>4?.9:1.25:6);p.tx=w.x;p.tz=w.z;p.vm=p.yav>S?2.4:d>6?8.5:d>2.4?7:5.6;if(d<9){p.fx=(od.vx||0)*.85;p.fz=(od.vz||0)*.85}if(d<5)p.jk=1}
  const k=al(p=>ucU(p,yk(od,7)));if(k){const w=yk(od,bas?6:9,od.z>0?-2.4:2.4);k.tx=w.x;k.tz=w.z;k.vm=7.2;k.jk=1;k.fx=(od.vx||0)*.5;k.fz=(od.vz||0)*.5}
  /* topla kale arası boş kalmaz: en yakın iki kişi araya girer */
  if(H&&!H.kk&&!H.vt&&od.q===po&&ucKarsi(od,po)&&!ucOnu(od,po))for(const g of [3.5,7.5]){const e=yk(od,g),r=al(p=>p.sb||p.hd?1e6:ucU(p,e));if(r){r.tx=e.x;r.tz=e.z;r.vm=8.8;r.fx=(od.vx||0)*.6;r.fz=(od.vz||0)*.6}}
  /* önde basan ya da topu hemen isteyen takım kısa pas yollarını da kapatır */
  if(dst.pres===2&&il<72||hemen)for(let j=0;j<(hemen?2:1);j++){const e=at.map(a=>a[0]).filter(a=>a!==od&&!a.kpt).sort((a,b)=>ucU(a,od)-ucU(b,od))[0];if(!e)break;const p=al(p=>ucU(p,e));if(!p)break;e.kpt=1;const l=ucU(e,od)||1;p.tx=e.x+(od.x-e.x)/l*2.2;p.tz=e.z+(od.z-e.z)/l*2.2;p.vm=8.6;p.jk=0}for(const a of at)a[0].kpt=0}
 /* markaj: tehlikeli hücumcudan başlayarak en yakın boş savunmacı */
 const tehl=L.filter(a=>a.q===po&&!a.gk&&a!==od&&a.x*t>B.x*t-16&&50+t*a.x/1.05>34).sort((a,b)=>b.x*t-a.x*t);
 for(const a of tehl){let en=-1,m=17;kal.forEach(([p,h],i)=>{const v=Math.hypot(h.x-a.x,h.z-a.z)*.6+ucU(p,a)*.55+(p.mk===a?-2.5:0);if(v<m){m=v;en=i}});if(en<0)continue;const [p,h]=kal.splice(en,1)[0],y=kis((50+t*a.x/1.05-34)/42,0,1),w=yk(a,(4-2.7*y)*[1.45,1,.6][dst.mar]),g=kis((.3+.62*y)*[.72,1,1.12][dst.mar],0,1),bx=B.x-a.x,bz=B.z-a.z,l=Math.hypot(bx,bz)||1;p.mk=a;w.x+=bx/l*.7;w.z+=bz/l*.7;p.tx=h.x+(w.x-h.x)*g;p.tz=h.z+(w.z-h.z)*g;p.fx=a.vx*.6*g;p.fz=a.vz*.6*g;p.vm=a.v>5.5||p.x*t<a.x*t-1?8.3:6.4;p.jk=ucU(p,B)<32?1:0}
 for(const [p,h] of kal){p.mk=null;p.tx=h.x+(B.x-h.x)*.05;p.tz=h.z;p.vm=Math.hypot(p.tx-p.x,p.tz-p.z)>7?7.6:5.8;p.jk=ucU(p,B)<28?1:0}
 /* top kalecideyken kimse burnunun dibinde dikilmez: basan takım beş metreye kadar gelir, öbürleri ayarına göre geri çekilir */
 if(od.gk&&B.own===od){const R=[27,19,13][dst.pres];for(const [p] of sv){const m=dst.pres===2&&p===UC.d1?5:R,dx=(p.tx-od.x)*t,dzz=p.tz-od.z;if(Math.hypot(dx,dzz)<m||dx<0&&Math.abs(dzz)<m){p.tx=od.x+t*Math.sqrt(Math.max(4,m*m-dzz*dzz));p.vm=Math.max(p.vm||0,7);p.fx=p.fz=0}}}
 /* savunma hattı: dörtlü aynı çizgide durur; topa çıkan ayrılır, yanındaki bir adım arkasını kapatır, bekler topun uzağında içeri girer */
 if(!(H&&H.kk)){const D=sv.map(a=>a[0]).filter(p=>/CB|RB|LB/.test(p.o.s)&&p!==UC.d1&&!p.sb&&!p.hd),S_=D.filter(p=>p.o.s==='CB');if(D.length>2){const l=(S_.length?S_:D).map(p=>p.tx*t).sort((a,b)=>b-a),dn=sv.map(a=>a[0]).filter(p=>p.o.s==='CB'&&!p.hd).map(p=>p.tx*t).sort((a,b)=>b-a)[0]||0,c0=Math.max(l[l.length>>1],Math.min(l[0],l[l.length>>1]+1.5)),/* stoper geri kademeye girince hat onunla iner */c=Math.min(c0+5,Math.max(c0,dn-2));for(const p of D){if(!p.fx&&!p.fz||p.mk)p.bl=1;const bk=p.o.s!=='CB',uz=Math.abs(p.tz-B.z)>24;p.tx=t*(c+kis(p.tx*t-c,bk?-2.4:-.8,.8));if(bk&&uz)p.tz+=(B.z-p.tz)*.1}
   /* takım tek parça: orta saha savunmanın 8-15 metre önünde bir çizgi, forvetler en çok 30 metre önünde; topun uzağındakiler içeri kayar */
   const O=sv.map(a=>a[0]).filter(p=>!/CB|RB|LB/.test(p.o.s)&&!p.sb&&!p.hd&&p!==UC.d1&&!(p.fx||p.fz)),or=O.filter(p=>/DM|CM/.test(p.o.s)),yn=O.filter(p=>/RW|LW/.test(p.o.s)),on=O.filter(p=>/ST|AM/.test(p.o.s)),mx=or.length?kis(or.map(p=>p.tx*t).sort((a,b)=>a-b)[or.length>>1],c-15,c-8):c-11;
   for(const p of O)p.bl=1;for(const p of or)p.tx=t*(mx+kis(p.tx*t-mx,-2,p.o.s==='DM'?4:2));for(const p of yn)p.tx=t*kis(p.tx*t,mx-7,c-5);for(const p of on)p.tx=t*kis(p.tx*t,c-30,mx-3);
   for(const p of O.concat(D)){const u=p.tz-B.z;if(Math.abs(u)>30)p.tz=B.z+Math.sign(u)*(30+(Math.abs(u)-30)*.3)}}}
 /* aynı takımdan iki kişi aynı yere koşmaz */
 {const Y=L.filter(p=>p.q<2&&!p.gk),sbt=p=>p.sb||p.hd||p===od;for(let n=0;n<2;n++)for(let i=0;i<Y.length;i++)for(let j=i+1;j<Y.length;j++){const a=Y[i],b=Y[j];const sa=sbt(a),sb_=sbt(b);if(a.q!==b.q||sa&&sb_)continue;const dx=b.tx-a.tx,dzz=b.tz-a.tz,u=Math.hypot(dx,dzz),g=a.q===po&&a.tx*t<36&&b.tx*t<36&&il<84?10.5:5.5;if(u>=g)continue;const k=(g-u)*.5,ux=u>.3?dx/u:0,uz=u>.3?dzz/u:(a.no<b.no?1:-1),as=sa||a===UC.d1&&!sb_?0:sb_||b===UC.d1?2:1,bs=2-as,fx=/CB|RB|LB/.test(a.o.s)&&/CB|RB|LB/.test(b.o.s)?.15:.6;a.tx-=ux*k*as*fx;a.tz=kis(a.tz-uz*k*as,-32.5,32.5);b.tx+=ux*k*bs*fx;b.tz=kis(b.tz+uz*k*bs,-32.5,32.5)}}
 /* savunmanın arkasına kaçan oyuncu: savunma arkadan ve yandan yetişmeye çalışır, önüne ışınlanmaz */
 if(H&&H.kk){const s=H.ks||od,yk3=sv.map(a=>a[0]).sort((a,b)=>ucU(a,s)-ucU(b,s)).slice(0,3);for(const [p,h] of sv){p.fx=p.fz=0;p.jk=0;if(!yk3.includes(p)){/* öbürleri kendi kulvarında geri koşar */p.tx=t*Math.min(Math.max(p.x*t+5,s.x*t-4-ucN(p,7)*9),46);p.tz=p.z*.93+(h.z-p.z)*.15;p.vm=7}else if(p.x*t<s.x*t+2.5){const j=yk3.indexOf(p);p.tx=s.x+t*(1.5-j*1.6);p.tz=s.z+(p.z>s.z?1:-1)*(1.1+j*1.5);p.vm=7.7}else{p.tx=Math.min(p.x*t+4,47)*t;p.tz=p.z+(s.z-p.z)*.25;p.vm=6}}}
 for(const [p] of sv){if(p.x*t<B.x*t-2&&p!==UC.d1&&p.vm<8)p.vm=il>52||geri?8.1:6.6;p.tx=kis(p.tx,-49.5,49.5)}}
/* takımın oyun anlayışı: pas boyu, bekleme, ne kadar dikine oynadığı. Taktik ekranındaki ayarlardan gelir */
function ucStil(q){const t=M.s[q].tak,v=k=>yok(t[k],TAK0[k]),p=v('pas'),o=v('oyun'),ks=p===0||o===1&&p<2;return{ks,kur:v('kur'),tuz:v('tuz'),pres:v('pres'),id:ks?10:[11,15,24][p],en:ks?22:[22,30,46][p],bek:[[1.1,2.1],[.7,1.5],[.35,.9]][v('tempo')],il:o===1?.45:o===2?1.3:ks?.6:.85,sur:[3.6,4.8,5.8][v('tempo')],kan:o===3||v('gen')===2,uzun:p===2,cik:v('cik'),oyun:o,tempo:v('tempo'),hat:v('hat'),gen:v('gen'),sgen:v('sgen'),kay:v('kay'),kaz:v('kaz'),mar:v('mar'),mud:v('mud'),yon:v('yon'),ment:yok(t.ment,2)}}

/* ---- hareket ---- */
function ucYuru(p,dt){let ax,az,iv;const ox=p.vx,oz_=p.vz;if(p.hd&&p.hd.T>UC.S){const k=Math.max(p.hd.T-UC.S,dt),dx=p.hd.x-p.x,dz=p.hd.z-p.z,d=Math.hypot(dx,dz),s=Math.min(d/k,p.hd.v||10.5);ax=d>.02?dx/d*s:0;az=d>.02?dz/d*s:0;iv=26}else{if(p.hd)p.hd=null;/* hedef bir anda öbür yana atlamaz, oyuncu kavis çizer */const kt=Math.min(1,dt*(p===UC.d1||p===(UC.B&&UC.B.own)?9:4.5));if(p.hx_===undefined||Math.hypot(p.tx-p.hx_,p.tz-p.hz_)>14)p.hx_=p.tx,p.hz_=p.tz;else{p.hx_+=(p.tx-p.hx_)*kt;p.hz_+=(p.tz-p.hz_)*kt}const dx=p.hx_-p.x,dz=p.hz_-p.z,d=Math.hypot(dx,dz),s0=p.sb||p.fx||p.fz||p===(UC.B&&UC.B.own)?.35:p.dr?(p.bl?2:1.7):p.bl?.7:.5,s=d<s0?0:p.bl?Math.min(d>4?Math.max(p.vm,8):p.vm||7,.35+d*1.35):Math.min(p.vm||7,.35+d*1.15);p.dr=!s;ax=d>.02?dx/d*s:0;az=d>.02?dz/d*s:0;if(p.fx||p.fz){ax+=p.fx;az+=p.fz;const u=Math.hypot(ax,az),m=Math.max(p.vm||7,3);if(u>m){ax*=m/u;az*=m/u}}iv=p.v>5?7.5:9.5;/* yolundaki oyuncunun yanından geç */const ky=Math.min(1,dt*7);p.kX=(p.kX||0)+((p.kx||0)-(p.kX||0))*ky;p.kZ=(p.kZ||0)+((p.kz_||0)-(p.kZ||0))*ky;ax+=p.kX;az+=p.kZ}
 if(p.a==='uc'&&p.at>.45||(p.a==='al'||p.a==='ayakla')&&p.at>.4||p.a==='kay'&&p.at>.4||(p.a==='yay'||p.a==='kapan')&&p.at>.3||p.a==='diz'){ax=az=0;iv=p.a==='diz'?5:p.gk?20:9}if(p.a==='dus'||p.a==='yat'){ax=az=0;iv=6}if(p.a&&p.at<.55&&/^(vur|plase|vole|degaj)$/.test(p.a)){const u=Math.hypot(ax,az);if(u>2.6){ax*=2.6/u;az*=2.6/u}}
 if(p.gk&&!(UC.H&&UC.H.gt)&&Math.abs(p.x)>51.5){p.x=Math.sign(p.x)*51.5;if(p.vx*p.x>0)p.vx=0}const ex=ax-p.vx,ez=az-p.vz,e=Math.hypot(ex,ez),m=Math.min(e,iv*dt);if(e>.001){p.vx+=ex/e*m;p.vz+=ez/e*m}p.x+=p.vx*dt;p.z+=p.vz*dt;p.v=Math.hypot(p.vx,p.vz);p.ph+=p.v*dt*6.283/UCM.adim(p.v);
 let h=p.h;const kl=/^(uc|kay|tut|dus|yat|al|ayakla|yay|yumrukla|kapan)$/.test(p.a),B=UC.B,tb=B?Math.atan2(B.x-p.x,B.z-p.z):h;if(p.bk){h=Math.atan2(p.bk.x-p.x,p.bk.z-p.z)}else if(p.gk&&B&&B.own===p&&B.el){h=Math.atan2(-p.x,-p.z*.4)}else if(!kl){/* topa mı koşu yönüne mi bakacağı eşikte gidip gelmez */const es=p.jk?5:p.gk?4:1.3;p.yb=p.yb?p.v<es*1.12:p.v<es*.8;h=p.yb?tb:Math.atan2(p.vx,p.vz)}
 /* dönüş hızı sınırlı: koşarken geniş, dururken çabuk */
 if(kl&&!p.bk)p.hw=0;let f=h-p.h;f=Math.atan2(Math.sin(f),Math.cos(f));/* dönüş yavaş başlar, yavaş biter */const dw=kis(f*(p.bk?10:7),-(p.bk?13:p.v>5?4.6:p.v>1.5?5.2:6),p.bk?13:p.v>5?4.6:p.v>1.5?5.2:6),dv=dw-(p.hw||0),di=(p.bk?160:45)*dt;p.hw=(p.hw||0)+kis(dv,-di,di);p.h+=p.hw*dt;const s=Math.sin(p.h),c=Math.cos(p.h),k=Math.min(1,dt*8);
 if(p.v>.3){const g=Math.atan2(p.vx,p.vz)-p.h;p.vf=yok(p.vf,1)+(Math.cos(g)-yok(p.vf,1))*k;p.vs=(p.vs||0)+(Math.sin(g)-(p.vs||0))*k}
 /* gövde: hızlanınca öne, dönerken içe yatar; baş topu izler */
 const gx=(p.vx-ox)/dt,gz=(p.vz-oz_)/dt,k2=Math.min(1,dt*5);p.li=(p.li||0)+(kis(gx*s+gz*c,-9,9)-(p.li||0))*k2;p.ly=(p.ly||0)+(kis(gx*c-gz*s,-9,9)-(p.ly||0))*k2;let bs=tb-p.h;bs=Math.atan2(Math.sin(bs),Math.cos(bs));if(Math.abs(bs)>2.2)bs=0;p.bs=(p.bs||0)+(kis(bs,-1.15,1.15)-(p.bs||0))*Math.min(1,dt*7);
 if(p.a){p.at+=dt;if(p.at>UCM.HAR[p.a][0]&&UCM.HAR[p.a][0]<5)p.a=''}}
const ucHar=(p,a,ay)=>{if(!p)return;const h0=p.a&&UCM.HAR[p.a];if(h0&&p.at>.1&&p.at<h0[0]-.12){p.oa=p.a;p.oat=p.at;p.oay=p.ay}else if(!(p.a&&p.oa&&p.at<=.1))p.oa='';p.a=a;p.at=0;p.ay=ay||0};
function ucYerles(b,po){UC.yan=[];UC.G=null;UC.dz=0;UC.krt=null;UC.yari=0;UC.d1=null;UC.ag=null;const ort=b&&!b.x&&!b.z;const B=UC.B={x:0,y:.145,z:0,d:[1,0,0],a:0,own:null,fl:null},p0=po===undefined?(M.top===undefined||!M.dk?0:M.top):po;if(b){B.x=b.x;B.z=b.z}else{B.x=(M.bolge-50)*1.05*.8;B.z=ucR(-18,18)}UC.po=p0;UC.ps=0;UC.bk=0;for(const p of UC.P){p.hd=p.sb=p.bk=null;p.a='';p.jk=0;p.vf=1;p.vs=0;p.li=p.ly=p.bs=0;p.yav=0;p.din=0;p.dy=p.mk=null;p.y=p.vx=p.vz=p.v=0}ucSahip(p0,ort?ucR(11,16):0);UC.sant=ort?1:0;ucHed();
 for(const p of UC.P){if(b&&!b.x&&!b.z&&p.q<2&&!p.gk){const t=ucIs(p.q),k=bolYerG(p.s,p.o,'h',50);p.x=-t*Math.max(1.2,Math.abs(Math.min(0,(k[1]-50)*1.05*.8-7)));p.z=(k[0]-50)*.68*t;if(Math.hypot(p.x,p.z)<9.6&&p.q!==p0)p.x=-t*9.8}else{p.x=p.tx;p.z=p.tz}p.h=Math.atan2(B.x-p.x,B.z-p.z)}
 if(b&&!b.x&&!b.z){const p=UC.P.filter(p=>p.q===p0&&!p.gk).sort((a,c)=>ucU(a,B)-ucU(c,B))[0];if(p){p.x=-.5*ucIs(p0);p.z=.2;p.h=Math.atan2(-p.x,-p.z)}}
 UC.E=null;const s=$('.ucs');if(s){s.classList.remove('ac');void s.offsetWidth;s.classList.add('ac')}}

/* ---- top: yalnız yanındaki oyuncu alabilir; uzaktaysa koşup yetişir ---- */
/* topun yönünü ya da hızını değiştirebilecek bir şey var mı: oyuncu, direk, file, pano */
const ucTmz=(B,o)=>{const ax=Math.abs(B.x);if(!o&&ax>52&&Math.abs(B.z)<4.6||!o&&(ax>55.3||Math.abs(B.z)>37.3))return 1;for(const p of UC.P)if(p.q<2&&Math.hypot(p.x-B.x,p.z-B.z)<(p.gk&&/^(uc|al|ayakla|yay|tut|yumrukla)$/.test(p.a)?2.2:B.y>1.3?.95:1.05)&&B.y<2.95)return 1;return 0};
/* uçuşu yarıda kalan top o anki gerçek hızıyla devam eder */
function ucDv(){const B=UC.B;B.vx=B.hx||0;B.vz=B.hz||0;if(B.fl){const f0=B.fl,k=kis((UC.S-f0.t0)/(f0.t1-f0.t0),0,1);B.vy=(f0.y1-f0.y0+4*f0.h*(1-2*k))/(f0.t1-f0.t0);B.fl=null}}
function ucUc(x,y,z,f,h,al,e){const B=UC.B,hx=B.hx||0,hz_=B.hz||0,v=Math.hypot(hx,hz_);B.bk=null;
 /* top hareketliyken yanında kimse yoksa yeni vuruş bekler: top kendi yolunda gider, en yakındaki oyuncu yetişince vurur */
 if(UC.H&&!B.own&&!B.ic&&!ucTmz(B)){const dx=x-B.x,dz=z-B.z,d=Math.hypot(dx,dz)||1,w=d/f;if((dx*hx+dz*hz_)/(d*v||1)<.94||v<2||w>v*1.35){ucDv();B.bk={a:[x,y,z,f,h,al,e],T:UC.S+3};UC.tsz=(UC.tsz||0)+1;return}}
 B.ic=0;B.own=null;B.av=null;B.el=0;B.al=al||null;B.fl={x0:B.x,y0:B.y,z0:B.z,x1:x,y1:y,z1:z,t0:UC.S,t1:UC.S+f,h:h||0,e:e||0}}
function ucAl(p,hr){const B=UC.B;if(B.fl)ucDv();B.al=null;if(ucU(p,B)<1.1&&B.y<1.9){B.own=p;B.av=null;if(p.q!==UC.po)ucSahip(p.q);p.dy=null;p.kos=0;UC.ps=UC.S+ucR(...ucStil(p.q).bek);if(hr&&!p.a&&!p.gk)ucHar(p,B.y>.8?'gogus':hr==='kontrol'&&p.v<2.6&&Math.random()<.45?'taban':hr);if(hr)ucSes('pas',.18,p.x,.8);return 1}B.own=null;B.av=p;return 0}
/* kalenin içi: top fileye gömülür, file esner, top yavaşlayıp düşer. UC.ag = {p yer, a esneme, v hız} */
function ucAg(dt){const B=UC.B,s=B.ic;B.vy-=9.8*dt;B.x+=B.vx*dt;B.y+=B.vy*dt;B.z+=B.vz*dt;const yz=Math.sign(B.z)||1,p=[Math.max(0,B.x*s-(54.55-Math.min(B.y,2.4)*.417)),Math.max(0,B.y-2.3),Math.max(0,B.z*yz-3.58)],it=(v,g,y)=>g>0?v-(170*g*y+(v*y>0?15:24)*v)*dt:v;
 B.vx=it(B.vx,p[0],s);B.vy=it(B.vy,p[1],1);B.vz=it(B.vz,p[2],yz);const m=p[0]+p[1]+p[2];if(m>0)UC.ag={p:[B.x,B.y,B.z],a:[p[0]*s,p[1],p[2]*yz],v:[0,0,0]};
 if(B.y<.145){B.y=.145;B.vy=B.vy<-1.4?-B.vy*.4:0}if(B.y<.16){const k=Math.max(0,1-dt*2.4);B.vx*=k;B.vz*=k}if(B.x*s<52.8&&B.vx*s<0){B.x=52.8*s;B.vx*=-.2}}
function ucTop(dt){const A=UC.ag;if(A){let m=0;for(let i=0;i<3;i++){A.v[i]+=(-210*A.a[i]-7*A.v[i])*dt;A.a[i]+=A.v[i]*dt;m+=Math.abs(A.a[i])+Math.abs(A.v[i])*.1}if(m<.01)UC.ag=null}ucTopY(dt)}
function ucTopY(dt){const B=UC.B,x=B.x,z=B.z;if(B.bk){if(B.own)B.bk=null;else if(ucTmz(B,1)){const a=B.bk.a;B.bk=null;ucUc(...a)}else if(UC.S>B.bk.T)B.bk=null;else{const p=UC.P.filter(p=>p.q<2&&!p.gk&&!/^(dus|yat)$/.test(p.a)).sort((a,b)=>ucU(a,B)-ucU(b,B))[0];if(p)p.hd={x:B.x+B.vx*.25,z:B.z+B.vz*.25,T:UC.S+Math.max(.1,ucU(p,B)/9)}}}
 if(B.fl){const f=B.fl,k=Math.min(1,(UC.S-f.t0)/(f.t1-f.t0)),q=f.h?k:k*(1.18-.18*k);B.x=f.x0+(f.x1-f.x0)*q;B.z=f.z0+(f.z1-f.z0)*q;B.y=f.y0+(f.y1-f.y0)*k+4*f.h*k*(1-k);const dx=f.x1-f.x0,dz=f.z1-f.z0,l=Math.hypot(dx,dz)||1,T=f.t1-f.t0||.01;if(f.e){/* falso */const c=4*f.e*q*(1-q)/l;B.x-=dz*c;B.z+=dx*c}if(k>=1){const c=4*f.e/l;B.vx=(dx+dz*c)/T;B.vz=(dz-dx*c)/T;B.vy=(f.y1-f.y0-4*f.h)/T;if(B.y<.2&&B.vy<-2.5&&!B.al){B.y=.16;B.vy*=-.42}B.fl=null;if(B.al)ucAl(B.al,Math.hypot(B.vx,B.vz)>9?'kontrol':'')}}
 else if(B.own){const p=B.own,s=Math.sin(p.h),c=Math.cos(p.h),k=Math.min(1,dt*(B.el?20:11));if(B.el){/* top gerçekten ellerin arasında durur */const o=UCM.el(p,UC.zm||0);B.x+=(o[0]-B.x)*k;B.z+=(o[2]-B.z)*k;B.y+=(Math.max(.145,o[1])-B.y)*k}else{const u=.5+.04*p.v+(.1+.025*p.v)*Math.max(0,Math.sin(p.ph)),yn=-.1;B.x+=(p.x+s*u+c*yn-B.x)*k;B.z+=(p.z+c*u-s*yn-B.z)*k;B.y+=(.145-B.y)*k}}
 else if(B.ic)for(let j=0;j<3;j++)ucAg(dt/3)
 else{const hv=B.y>.16||(B.vy||0)>.3;if(hv){B.vy=(B.vy||0)-9.8*dt;B.y+=B.vy*dt;if(B.y<.145){B.y=.145;B.vy=B.vy<-1.2?-B.vy*.52:0;B.vx*=.8;B.vz*=.8}}else B.vy=0;const v=Math.hypot(B.vx||0,B.vz||0);if(v>.05&&!B.dur){/* havada hızını korur, çimde sürtünmeyle durur */const k=Math.max(0,1-dt*(hv?.18:1.15+3.2/(v+1)));B.vx*=k;B.vz*=k;B.x+=B.vx*dt;B.z+=B.vz*dt;const ax=Math.abs(B.x),az=Math.abs(B.z),sx=Math.sign(B.x),sz=Math.sign(B.z);
   if(ax>52.5&&ax<54.7&&B.y<2.4&&az<3.95&&Math.abs(z)>=3.95){/* yan ağ */B.z=3.95*sz;B.vz*=-.06;B.vx*=.25}
   if(B.y<1.12&&ax>56.8&&Math.abs(x)<=56.8){/* pano */B.x=56.8*sx;B.vx*=-.3;B.vz*=.6}if(B.y<1.12&&az>38&&Math.abs(z)<=38){B.z=38*sz;B.vz*=-.3;B.vx*=.6}
   if(ax>60||az>43){/* tribün */B.vx*=.2;B.vz*=.2;if(ax>60)B.x=60*sx;if(az>43)B.z=43*sz;if(B.y<2)B.y=2}}
  if(B.av){const p=B.av,d=ucU(p,B);p.bk=null;if(d<.95&&B.y<1.5)ucAl(p,'');else p.hd={x:B.x,z:B.z,T:UC.S+Math.max(.07,d/8.6)}}}
 /* gol değilse top kale çizgisinin içine giremez */
 const H=UC.H;if(!(H&&(H.gt||H.kc||/^(gol|dis|direk)$/.test(H.tur)))&&Math.abs(B.x)>51.95&&Math.abs(B.z)<4.3&&B.y<2.75){B.x=Math.sign(B.x)*51.95;if(!B.fl)B.vx=0}
 let dx=B.x-x,dz=B.z-z,d=Math.hypot(dx,dz);if(B.own&&d>20*dt){/* ele ya da ayağa bir anda atlamaz */const k=20*dt/d;dx*=k;dz*=k;d*=k;B.x=x+dx;B.z=z+dz}B.hx=dx/dt;B.hz=dz/dt;if(d>.002){B.d=[dz/d,0,-dx/d];B.a+=d/.2}}
/* vuruş sesi ve hareketi */
const ucVur=(p,w,uzun,g)=>{p.bk=w;ucHar(p,uzun?(p.gk?'degaj':'vur'):'pas');ucSn(.42,()=>{if(p.bk===w)p.bk=null})};

/* ---- topun el değiştirmesi ---- */
function ucSahip(q,s){UC.po=q;UC.t0=UC.S;const a=M.s[q].is.top,b=M.s[1-q].is.top,o=a+b>6?kis(a/(a+b),.3,.7):.5;UC.sure=s||ucR(6,13)*(.3+1.4*o);UC.gv_=null;const dg=UC.eq!==q;UC.eq=q;for(const p of UC.P){p.kos=0;p.gv=null}if(!dg||!UC.B||UC.H)return;UC.kb=UC.S+4.5;
 /* topu kazanan: hızlı çıkan takımda üç kişi birden boşluğa koşar; topu tutan takım önce sakinleşir */
 const k=ucStil(q),t=ucIs(q);UC.hc=0;if(k.kaz===2||k.oyun===2){UC.hc=UC.S+5;UC.P.filter(p=>p.q===q&&/ST|RW|LW|AM/.test(p.o.s)).sort((a,b)=>b.x*t-a.x*t).slice(0,3).forEach((p,i)=>{p.kos=UC.S+3;p.kz=kis(p.z*1.1+(i-1)*3,-30,30)});const c=UC.P.find(p=>p.q===q&&p.o.s==='DM')||UC.P.find(p=>p.q===q&&p.o.s==='CB');if(c&&!c.a)ucHar(c,'ileri')}
 else if(k.kaz===0){UC.tut=UC.S+3.5;const c=UC.P.find(p=>p.q===q&&p.o.s==='CB'&&p!==UC.B.own);if(c&&!c.a)ucHar(c,'sakin')}else UC.tut=0;
 const r=ucStil(1-q);if(r.kay===2){const c=UC.P.filter(p=>p.q===1-q&&!p.gk&&!p.a).sort((a,b)=>ucU(a,UC.B)-ucU(b,UC.B))[2];if(c)ucHar(c,'ileri')}}
/* top çalma: basan topu ayırır, top ona yuvarlanır */
function ucCal(e,w,kay){const B=UC.B;ucHar(e,kay?'kay':'ayak');ucSes(kay?'kay':'pas',.5,e.x);if(kay&&Math.random()<.5)ucHar(w,'dus');w.yav=UC.S+.9;const dg=ucU(e,B)<1.35&&B.y<1.9;B.own=null;if(dg){B.fl=null;B.vx=e.vx*.8+ucR(-2,2);B.vz=e.vz*.8+ucR(-2,2)}e.sb=null;ucAl(e,'')}
/* küçük hareketler: oyun sürerken pas istemek, yön göstermek; durunca soluklanmak */
function ucBos(dt){const B=UC.B,UCT=[ucStil(0),ucStil(1)];for(const p of UC.P){if(p.a||p.hd||p===B.own||p.q===2)continue;const d=ucU(p,B),T=UCT[p.q];if(p.gk){if(d<36&&UC.po!==p.q&&p.v<3)ucHar(p,'hazir');continue}if(UC.dz){if(p.v<.8&&Math.random()<dt*.12)ucHar(p,ucSec('bel','esne','isaret'));continue}if(p.q===UC.po&&d<24&&d>7&&Math.random()<dt*.05)ucHar(p,Math.random()<.6?'el':'isaret');else if(p.q!==UC.po){if(p===UC.d1&&d<4.6&&d>1.8&&p.v<3.2)ucHar(p,'kapat');else if(d>14&&p.v<3.4&&Math.random()<dt*(p.o.s==='CB'?.09:.02))ucHar(p,T.hat===2||T.pres===2?ucSec('ileri','ileri','hadi'):T.pres===0?ucSec('sakin','isaret'):'isaret')}
  else if(d>16&&p.v<2.6&&/CB|DM|CM/.test(p.o.s)&&Math.random()<dt*.04)ucHar(p,T.tempo===0||T.kaz===0?'sakin':T.tempo===2||T.ment>2?ucSec('ileri','hadi'):'isaret')}for(const p of UC.P)if(p.a==='kapat'&&(p!==UC.d1||ucU(p,B)>5.4||p.v>4.2||UC.po===p.q))p.a='';for(const p of UC.P)if(p.a==='hazir'&&(ucU(p,B)>38||p.v>3.4||UC.po===p.q))p.a=''}

/* ---- faul, kart, sakatlık, penaltının oluşu ---- */
/* v topla gider, f arkadan ya da yandan yetişip indirir. o:{kart,pen,sak,yazi,yon} */
function* ucFaulS(v,f,o){const B=UC.B,O=UC.H||UC.G||{},t=ucIs(v.q);let kv=0;if(UC.H)UC.H.yon=o.yon||{x:52*t,z:v.z*.5};v.sb=null;f.sb=null;f.yav=0;
 yield[()=>{if(UC.S>kv){kv=UC.S+.08;const y=o.yon||{x:52*t,z:v.z*.5},g=Math.hypot(y.x-v.x,y.z-v.z)||1;v.tx=v.x+(y.x-v.x)/g*4;v.tz=v.z+(y.z-v.z)/g*4;v.vm=5.4;f.hd={x:v.x+v.vx*.22,z:v.z+v.vz*.22,T:UC.S+Math.max(.07,ucU(f,v)/8.8)}}return ucU(f,v)<1.5&&(!o.x||v.x*t>o.x)},o.sn||3.5];
 f.hd=null;f.h=Math.atan2(v.x-f.x,v.z-f.z);ucHar(f,'kay');f.vx+=Math.sin(f.h)*2;f.vz+=Math.cos(f.h)*2;ucSes('kay',.7,f.x);yield .16;ucHar(v,o.sak||o.kart||o.pen?'yat':'dus');v.vx*=1.1;v.vz*=1.1;B.own=null;B.av=null;B.fl=null;B.bos=1;B.vx=v.vx*.9;B.vz=v.vz*.9+ucR(-2,2);const n={x:v.x+v.vx*.25,z:v.z+v.vz*.25};
 ucSes('ah',ucEv(v.q)?.5:.15,0);yield .3;ucSes('duduk',.6,0);UC.dz=1;if(UC.H)UC.H.yz.textContent=o.sak?`${kisa(v.o.p)} yerde kaldı`:`${kisa(f.o.p)} faul yaptı`;const hk=UC.P.find(p=>p.q===2),yn=n.z>0?-1:1;if(hk){hk.a='';hk.sb={x:n.x-t*1.5,z:n.z+yn*2.6,v:8};ucHar(hk,'el')}
 const ark=UC.P.filter(p=>p.q===v.q&&p!==v&&!p.gk).sort((a,b)=>ucU(a,n)-ucU(b,n)),kar=UC.P.filter(p=>p.q===f.q&&p!==f&&!p.gk).sort((a,b)=>ucU(a,n)-ucU(b,n));f.sb={x:f.x,z:f.z,v:1};if(ark[0]){ark[0].sb={x:n.x-t*1.6,z:n.z-yn*1.4,v:5}}
 if(o.kart||o.pen){ark.slice(1,3).forEach((p,i)=>{p.sb={x:n.x-t*(3.4+i),z:n.z+yn*(1+i*2),v:5};ucSn(1+i*.3,()=>ucHar(p,'itiraz'))})}
 yield .9;ucHar(f,'itiraz');if(!o.kart&&!o.pen&&!o.sak){yield .5}else{yield[()=>!hk||ucU(hk,hk.sb)<1.2,3]}
 if(o.pen){if(hk){hk.bk={x:t*41.5,z:0};ucHar(hk,'isaret')}ucSes('duduk',.7,0,1.03);O.pn=1;if(UC.H)UC.H.yz.textContent='PENALTI!';ucSes(ucEv(v.q)?'gol':'ah',.5,0);kar.slice(0,3).forEach((p,i)=>{p.sb={x:(hk?hk.x:n.x)+t*(1.7-i*.6),z:(hk?hk.z:n.z)+(i-1)*1.5,v:6};ucSn(.7+i*.25,()=>ucHar(p,'itiraz'))});yield 2.4}
 if(o.kart){f.bk=hk;if(hk){hk.bk=f;f.sb={x:hk.x+(f.x-hk.x)*.6,z:hk.z+(f.z-hk.z)*.6,v:2.4};yield .8;ucHar(hk,'kart')}UC.son=f;UC.krt={r:o.kart,S:UC.S+.2,b:UC.S+2.1};if(UC.H)UC.H.yz.textContent=o.yazi;yield 2.1;UC.krt=null;ucHar(f,ucSec('itiraz','uzul'));if(o.kart==='kirmizi'){f.bk=null;f.sb={x:f.x,z:-37,v:3.2};yield 2.4}else yield .5}
 else if(o.sak){if(UC.H)UC.H.yz.textContent=o.yazi;yield 2}
 if(!o.pen)yield .3}
/* sahnenin izini temizle */
function ucFaulB(){UC.dz=0;UC.krt=null;UC.of=null;for(const p of UC.P){p.sb=null;p.bk=null}if(UC.B)UC.B.bos=0}
/* kart ya da sakatlık olayından sahne */
function ucKartH(y){const o=y.find(o=>o.p&&o.sah&&(o.tip==='kirmizi'||o.tip==='sakat'));if(!o||!UC.P.some(p=>p.q===o.i&&p.id===o.p&&!p.gk))return null;return{h:{i:o.tip==='sakat'?o.i:1-o.i,o,a:[[0,-1,50,50,''],[0,-1,50,50,o.yazi]]}}}
function* ucKartO(h){const H=UC.H,o=h.o,sak=o.tip==='sakat',B0=UC.B;H.tur='kart';UC.gst=o;const X=UC.P.find(p=>p.q===o.i&&p.id===o.p);if(!X)return;const q=h.i,E=UC.P.filter(p=>p.q!==X.q&&p.q<2&&!p.gk);UC.G=null;ucFaulB();
 let f=sak?null:X,v=sak?X:null;
 /* oyundaki yere yakınsa kesintisiz, değilse yayın o noktaya geçer */
 const yakin=B0&&!B0.fl&&B0.own&&!B0.own.gk&&Math.abs(B0.x)<44&&ucU(X,B0)<17;if(yakin){if(B0.own.q!==q)yield* ucKap(q);if(!sak)v=UC.B.own&&UC.B.own.q===q?UC.B.own:null;else if(UC.B.own!==X){const w=UC.B.own;if(w&&w.q===q&&w!==X)yield* ucPas(w,X,{x:X.x,z:X.z},{bek:.2})}}
 if(!v||UC.B.own!==v){const t=ucIs(q),c={x:kis(X.hx===undefined?X.x:X.hx,-34,34),z:kis(X.hz===undefined?X.z:X.hz,-26,26)};ucYerles(c,q);if(!sak)v=[...E].sort((a,b)=>ucU(a,c)-ucU(b,c))[0];v.x=c.x-t*.5;v.z=c.z;v.h=Math.atan2(t,0);UC.B.own=v;const g=sak?[...E].sort((a,b)=>ucU(a,c)-ucU(b,c))[0]:X;g.x=c.x+t*ucSec(-3.5,4);g.z=c.z+ucSec(-4,4)}
 if(sak)f=[...E].sort((a,b)=>ucU(a,v)-ucU(b,v))[0];H.q=q;H.ku=v;
 yield* ucFaulS(v,f,{kart:sak?'':o.tip,sak,yazi:o.yazi})}
/* topu q takımına kazandır (pozisyon başlarken) */
function* ucKap(q){const B=UC.B;yield[()=>!B.fl,2];const w=B.own;if(!w){const p=UC.P.filter(p=>p.q===q&&!p.gk).sort((a,b)=>ucU(a,B)-ucU(b,B))[0];ucAl(p,'');yield[()=>B.own===p,3];return}if(w.q===q)return;if(w.gk)return;const e=UC.P.filter(p=>p.q===q&&!p.gk).sort((a,b)=>ucU(a,w)-ucU(b,w))[0];let kv=0;yield[()=>{if(UC.S>kv){kv=UC.S+.09;e.sb=null;e.hd={x:w.x+w.vx*.25,z:w.z+w.vz*.25,T:UC.S+Math.max(.07,ucU(e,w)/8.8)}}return ucU(e,w)<1.45},3.5];ucCal(e,w,Math.random()<.35);ucSahip(q);yield[()=>B.own===e,2.5]}
/* kornerin oluşu: orta savunmadan sekip dışarı gider */
function* ucKorO(q,K){const H=UC.H,t=ucIs(q),yn=Math.sign(K.z||1),B1=UC.B,kn=UC.P.filter(p=>p.q===q&&!p.gk).sort((a,b)=>Math.hypot(a.hx-t*36,a.hz-yn*25)-Math.hypot(b.hx-t*36,b.hz-yn*25)).slice(0,3),v=ucSec(...kn);
 ucYerles({x:t*35,z:yn*25},q);const B=UC.B;v.x=t*34.4;v.z=yn*25;v.h=t*1.57;B.own=v;H.yon={x:t*46,z:yn*22};H.yz.textContent=`${kisa(v.o.p)} ortalıyor`;yield .75;const w={x:t*45.5,z:yn*ucR(1,5)},d=UC.P.filter(p=>p.q===1-q&&!p.gk).sort((a,b)=>ucU(a,w)-ucU(b,w))[0];if(ucU(d,w)>5){const k=(ucU(d,w)-4.5)/ucU(d,w);d.x+=(w.x-d.x)*k;d.z+=(w.z-d.z)*k}ucVur(v,w,1);ucSn(.3,()=>{d.hd={x:w.x,z:w.z,T:UC.S+.95}});yield .24;ucUc(w.x,2.05,w.z,1,2.4,null);ucSes('vurus',.5,v.x);ucSn(.72,()=>{d.hd={x:w.x,z:w.z,T:UC.S+.28};d.bk={x:t*30,z:yn*20};ucHar(d,'kafa')});yield 1;ucSes('kafa',.6,w.x);ucUc(t*56,.3,yn*ucR(9,15),.75,1.6,null);ucSes('oo',.5,0);H.yz.textContent='Savunma kornere attı';ucSn(.4,()=>{d.bk=null;ucHar(v,'alkis')});yield 1.25}
/* penaltının ya da serbest vuruşun oluşu */
function* ucOlus(q,s,pen,V){const H=UC.H,t=ucIs(q),l=UC.P.filter(p=>p.q===q&&!p.gk&&(pen?/ST|RW|LW|AM/:/RW|LW|AM|CM|ST/).test(p.o.s)),v=ucSec(...(l.filter(p=>p!==s).length?l.filter(p=>p!==s):l.length?l:[s])),yn=pen?ucSec(-1,1)*ucR(5,12):V.z,x0=pen?31:V.x*t-10,B1=UC.B;
 if(!(H.canli&&B1&&!B1.dis&&!B1.fl&&B1.own&&B1.own.q===q&&!B1.own.gk&&Math.abs(B1.x*t-x0)<20)){ucYerles({x:t*(x0-3),z:yn*1.25},q);v.x=t*(x0-3.5);v.z=yn*1.25;v.h=Math.atan2(t,0);UC.B.own=v;yield .25}else if(B1.own!==v){yield* ucPas(B1.own,v,{x:t*x0,z:yn*1.15},{bek:.15})}
 H.yz.textContent=pen?`${kisa(v.o.p)} ceza sahasına giriyor`:`${kisa(v.o.p)} topla ilerliyor`;
 const f=UC.P.filter(p=>p.q===1-q&&!p.gk).sort((a,b)=>ucU(a,v)-ucU(b,v)+(/CB|RB|LB|DM/.test(a.o.s)?0:pen?14:3)-(/CB|RB|LB|DM/.test(b.o.s)?0:pen?14:3))[0];if(ucU(f,v)<5)f.yav=0;
 yield* ucFaulS(v,f,{pen,x:pen?39.5:V.x*t-1.5,sn:4.5,yon:pen?{x:t*46,z:yn*.7}:{x:V.x+t*3,z:V.z}});if(!pen){H.yz.textContent='Tehlikeli yerden serbest vuruş';yield .6}ucFaulB()}

/* ---- pozisyonu oynat: adımlar bir betik gibi sırayla yürür, her adım bir öncekini bekler ---- */
function ucOyna(h,ms,son){const c=$('#cs');HKA.h=h;HKA.d=son;c.classList.add('hko');$('#gl').hidden=true;for(const e of c.querySelectorAll('.hky'))e.remove();c.insertAdjacentHTML('beforeend',`<div class="hky" role="status" style="--r:${ikiRenk()[h.i][0]}"></div>`);const bn=$('.ucbn');if(bn)bn.hidden=true;if(!h.o)ucEsle();/* atılan oyuncu sahne bitene kadar sahada kalır */UC.H={h,k:kis(900/ms,1,2),q:h.i,bas:UC.S,canli:!durdu,yz:c.querySelector('.hky')};UC.KY=[];UC.TR=null;if(UC.H.canli&&h.a[h.a.length-1][4]==='GOL!'){const s=M.sk.slice();s[h.i]=Math.max(0,s[h.i]-1);ucSkor(s)}
 UC.H.g=ucPlan(h);ucDon()}
const ucKos=(p,w,v)=>{p.sb={x:w.x,z:w.z,v:v||7.4}};
/* p'den c'ye, w noktasına pas. c oraya yetişecek gibi olmadan top çıkmaz */
/* baskı yapan rakip hamle yapar, yetişemez */
const ucGec=(p,g,kay)=>{for(const r of UC.P)if(r.q===1-p.q&&!r.gk&&!r.a&&!(r.yav>UC.S)&&ucU(r,p)<g){r.yav=UC.S+(kay?1.3:.7);ucHar(r,kay||Math.random()<.25?'kay':'ayak');return}};
const ucCzg=(q,B)=>{const t=ucIs(q);return Math.max(UC.P.filter(p=>p.q===1-q).map(p=>p.x*t).sort((a,b)=>b-a)[1]||40,B.x*t,0)};
/* oyuncu ile iki direk arasındaki üçgende kaç savunmacı var */
const ucOnu=(p,q)=>{const t=ucIs(q),x=p.x*t,l=52.5-x;let n=0;for(const r of UC.P){if(r.q!==1-q||r.gk)continue;const d=r.x*t-x;if(d<.3||d>l)continue;const k=d/l;if(Math.abs(r.z-p.z*(1-k))<3.66*k+1.5)n++}return n};
/* kaleyi görüyor mu: yakın ve açısı dar değil */
const ucKarsi=(p,q)=>{const u=52.5-p.x*ucIs(q),z=p.z;return u>0&&Math.hypot(u,z)<32&&Math.abs(Math.atan2(3.66-z,u)-Math.atan2(-3.66-z,u))>.24};
/* en yakın iki savunmacı topla kale arasına girer */
const ucKapa=p=>{const t=ucIs(p.q);[3,6].forEach(g=>{const u=Math.hypot(52.5-p.x*t,p.z)||1,e={x:p.x+t*(52.5-p.x*t)/u*g,z:p.z-p.z/u*g},r=UC.P.filter(r=>r.q===1-p.q&&!r.gk&&!/^(dus|yat|kay)$/.test(r.a)&&!(r.kp>UC.S)).sort((a,b)=>ucU(a,e)-ucU(b,e))[0];if(r){r.kp=UC.S+.05;r.sb=null;r.hd={x:e.x,z:e.z,T:UC.S+Math.max(.12,ucU(r,e)/8.8),v:9}}})};
function* ucPas(p,c,w,o){const B=UC.B,H=UC.H,tt=ucIs(c.q),sr=!o.tac&&!o.srb&&p.q===c.q,pay=o.erken?1.5:0,yer=()=>{if(!sr)return w;const l=ucCzg(c.q,B)-.4+pay;return w.x*tt>l?{x:l*tt,z:w.z}:w};let kv=0;const tz=()=>{if(sr&&UC.S>kv){kv=UC.S+.08;const y=yer();ucKos(c,y,7.9);if(c.hd&&c.hd.x*tt>y.x*tt)c.hd=null}return 1};ucKos(c,yer(),7.9);H.yon=p.q!==c.q||p.gk||w.x*tt>p.x*tt-1?w:{x:Math.min(p.x*tt+3,46)*tt,z:p.z+(w.z-p.z)*.35};if(sr&&!p.gk&&w.x*tt<p.x*tt-1&&ucKarsi(p,p.q))H.yon={x:p.x+tt*.6,z:p.z+(w.z-p.z)*.2};if(!o.ilk){yield[()=>B.own===p,3];if(B.own!==p){ucUc(p.x,.145,p.z,.35,0,p);yield[()=>B.own===p,1.5]}yield o.bek}
 /* kaleyi gören oyuncu topu geriye vermez: arkadaşı yanına gelir, top yana ya da ileri çıkar */
 let tK=0;if(sr&&!p.gk&&ucKarsi(p,p.q)&&w.x*tt<p.x*tt+.3){const dz=w.z-p.z,y=Math.abs(dz)<5.5?(dz||-p.z||1)>0?5.5:-5.5:dz;w={x:tt*Math.min(p.x*tt+.4,46.5),z:kis(p.z+y,-30,30)};tK=UC.S+.9;ucKos(c,w,8.6);H.yon={x:p.x+tt*.6,z:p.z-Math.sign(y)*.8}}
 let kT=0;const ort=()=>{if(!tK||UC.S>tK)return 1;if(UC.S>kT){kT=UC.S+.1;ucKapa(p)}return ucOnu(p,p.q)>0};
 const d=()=>Math.hypot(w.x-B.x,w.z-B.z),f=Math.max(.36,d()/(o.tac?13:o.orta?17.5:15+d()*.1));yield[()=>tz()&&ort()&&(!pay||c.x*tt>=ucCzg(c.q,B)+.5)&&(ucU(c,w)/8<=f*(o.al===0?1:1.2)||ucU(c,yer())<1&&(!sr||c.x*tt<=ucCzg(c.q,B)+.3+pay)),p.gk?1:tK?1.1:p.x*tt>24?1.6:2.6];if(sr&&c.x*tt>ucCzg(c.q,B)+.3+pay)yield[()=>tz()&&c.x*tt<=ucCzg(c.q,B)+.3+pay,tK?.5:1];const f2=Math.max(f,kis(ucU(c,w)/8.8,0,f+.9));
 const on=o.tac?.5:o.orta?.25:.2;ucVur(p,w,o.orta);if(o.tac)ucHar(p,'tac');else ucGec(p,2.4,0);yield on;if(o.cik)o.cik();p.sb=null;if(sr&&!p.gk&&p.o.s!=='CB'&&Math.random()<.55&&Math.abs(p.x)<44)ucSn(.25,()=>{if(UC.H===H&&!p.sb&&!p.hd){p.kos=UC.S+1.7;p.kz=kis(p.z+(w.z>p.z?-1:1)*ucR(1,5),-31,31)}});c.hd={x:w.x,z:w.z,T:UC.S+f2+.02};const g=Math.max(d(),1),y1=o.y1||.145;if(o.tac)B.y=2.2;ucUc(w.x,y1,w.z,f2,o.tac?1.6:o.orta?kis(g*.14,1.6,6.2):0,o.al===0?null:c);ucSes(o.orta?'vurus':'pas',o.tac?.05:o.orta?.6:.45,p.x,ucR(.92,1.08));if(o.once)ucSn(Math.max(0,f2-o.once[0]),o.once[1]);if(o.sonra)ucSn(.1,o.sonra);yield[()=>!B.fl,f2+.4];if(c.sb)c.sb=null}
/* ofsayt: savunma çizgiyi öne alır, koşan erken çıkar, yan hakem bayrak kaldırır; çizgi sahada gösterilir */
function* ucOfsP(h){const H=UC.H,q=h.i,t=ucIs(q),a=h.a,n=a.length,p=ucBul(q,a[n-3][1]);let k=ucBul(q,a[n-2][1]);H.tur='ofs';if(!p||!k)return;if(k===p)k=UC.P.find(r=>r.q===q&&!r.gk&&r!==p);const w=ucD(q,a[n-3][2],a[n-3][3]),h2=ucD(q,a[n-2][2],a[n-2][3]);let B=UC.B;UC.gs=0;H.yon=h2;
 if(H.canli&&B&&!B.dis&&!B.fl&&B.own&&!B.own.gk&&Math.abs(B.x-w.x)<24){if(B.own.q!==q)yield* ucKap(q);if(B.own&&B.own!==p&&B.own.q===q)yield* ucPas(B.own,p,w,{bek:.2})}
 if(UC.B.own!==p){ucYerles({x:w.x||.01,z:w.z},q);B=UC.B;p.x=w.x-t*.5;p.z=w.z;p.h=Math.atan2(t,0);B.own=p;yield .35}
 B=UC.B;p.sb={x:p.x+t*3,z:p.z,v:3};H.yz.textContent=`${kisa(p.o.p)} başını kaldırdı`;const D=UC.P.filter(r=>r.q===1-q&&!r.gk).sort((x,y)=>y.x*t-x.x*t).slice(0,4),ln=()=>ucCzg(q,B),l0=kis(ln(),Math.max(B.x*t+7,4),40);
 /* savunma birlikte bir adım öne çıkar */
 k.sb={x:t*(l0-1.5),z:h2.z,v:7.5};D.forEach(r=>{r.sb={x:t*l0,z:kis(r.z,-26,26),v:7.5}});yield[()=>ucU(k,k.sb)<1.6&&D.every(r=>Math.abs(r.x*t-l0)<1.2),2.6];
 D.forEach((r,i)=>{r.sb={x:t*(l0-2.2),z:r.z,v:6};if(i<1)ucHar(r,'ileri')});k.sb={x:t*(l0+9),z:h2.z,v:8.6};yield[()=>k.x*t>ln()+1,1.6];if(k.x*t<ln()+.7)k.x=t*(ln()+.9);
 const hf={x:t*Math.min(ln()+15,46),z:h2.z*.9};H.yz.textContent=a[n-3][4];ucVur(p,hf,1);yield .22;/* pasın çıktığı an: çizgi burada ölçülür */
 const cz=ln(),of={x:t*cz,kx:k.x,kz:k.z,q};k.sb={x:hf.x,z:hf.z,v:8.6};const g=Math.hypot(hf.x-B.x,hf.z-B.z),f=Math.max(.7,g/19);ucUc(hf.x,.145,hf.z,f,kis(g*.12,1,4),null);ucSes('vurus',.5,p.x);
 const y=UC.P.find(r=>r.q===2&&r.i===(t>0?1:2));yield Math.min(.55,f);D.slice(0,3).forEach((r,i)=>ucSn(i*.12,()=>{r.sb={x:r.x,z:r.z};ucHar(r,'el')}));if(y){y.x=of.x;ucHar(y,'bayrak')}
 yield .45;ucSes('duduk',.6,0);ucSes(ucEv(q)?'ah':'alkis',.35,0);UC.dz=1;B.dur=1;UC.of={...of,S:UC.S,b:UC.S+2.6};H.yz.textContent=`Ofsayt! ${kisa(k.o.p)} erken çıktı`;k.sb={x:k.x+k.vx*.4,z:k.z,v:2};const hk=UC.P.find(r=>r.q===2);if(hk)ucHar(hk,'el');yield .7;ucHar(k,ucSec('itiraz','uzul'));yield 2.1;UC.of=null;B.dur=0}
function* ucPlan(h){UC.G=null;ucFaulB();if(h.o)return yield* ucKartO(h);if(h.of)return yield* ucOfsP(h);const q=h.i,H=UC.H,sg=ucIs(q),son=h.a[h.a.length-1][4],sy=h.a[h.a.length-1][1],kesti=sy>=0&&/kesti$/.test(son),ilk=h.a[0][4],S1=ucStil(q),kl=UC.P.find(p=>p.q===1-q&&p.gk),B0=ucD(q,h.a[0][2],h.a[0][3]);
 H.vr=h.vr;if(h.vr)H.tk=1;H.tur=h.vr||/GOL!$/.test(son)?'gol':/kurtardı$/.test(son)?'kurt':/^Direk/.test(son)?'direk':/^Top dış/.test(son)?'dis':kesti?'kesti':'blok';
 const pen=/penaltı/.test(ilk),fr=/topun başında/.test(ilk),kor=/^(Korner|Kısa korner|Serbest vuruş)/.test(ilk)&&!fr,tac=/uzun taç/.test(ilk),duran=pen||fr||kor||tac;
 /* adımlar; kısa oynayan takımda uzun aralara bir arkadaş daha girer */
 const sN=h.st?h.st.n:99,A=[];h.a.forEach((a,j)=>{const o=j>sN?0:h.a[j-1],w=ucD(q,a[2],a[3]),p=a[1]<0?null:ucBul(a[0]?1-q:q,a[1]);if(o&&p&&!duran&&o[0]===a[0]&&o[1]!==a[1]&&!/ortala|uzun|taç|arkasına|arkaya|ters|perde|çevir/.test(o[4]+(/havada|ters/.test(a[4])?a[4]:''))){const g=ucD(q,o[2],o[3]),d=Math.hypot(w.x-g.x,w.z-g.z),n=d>(S1.ks?20:33)?S1.ks&&d>38?2:1:0,kl_=h.a.map(x=>x[1]);for(let k=1;k<=n;k++){const m={x:g.x+(w.x-g.x)*k/(n+1),z:g.z+(w.z-g.z)*k/(n+1)+(k%2?4:-4)},y=UC.P.filter(r=>r.q===p.q&&!r.gk&&!kl_.includes(r.i)&&!A.some(x=>x.p===r)&&!(r.o.s==='CB'&&m.x*ucIs(r.q)>2)).map(r=>{const e=ucHedef(r,r.q,m);return[r,Math.hypot(e.x-m.x,e.z-m.z),e]}).sort((u,v)=>u[1]-v[1])[0];if(y&&y[1]<17)A.push({t:a[0],p:y[0],w:{x:(m.x+y[2].x)/2,z:(m.z+y[2].z)/2},y:'',ara:1})}}A.push({t:a[0],p,w,y:a[4],sk:a[5],j0:j})});
 if(tac)A[0].w.z=Math.sign(A[0].w.z||1)*34.15;/* taç çizginin dışından atılır */const ivk=A.findIndex(x=>/^[kdb]$/.test(x.sk||''));
 /* pas ve vuruş yazıları top ayaktan çıkınca görünür */const W=j=>A[j].w,yg=j=>/(verdi|attı|ortaladı|çevirdi|bıraktı|oynadı|vurdu|başlattı)$/.test(A[j].y),yz=(j,z)=>{if(A[j].y&&(z||duran||!yg(j)))H.yz.textContent=A[j].y},gs=UC.gs;UC.gs=0;
 if(pen||fr)yield* ucOlus(q,A[A.length-2].p,pen,W(A.length-2));else if(kor&&H.canli){if(/^Serbest/.test(ilk))yield* ucOlus(q,A[0].p,0,W(0));else yield* ucKorO(q,W(0))}
 const n=A.length,vur=ivk>0?ivk-1:n-2;let kul=A[0].p,bas=0;
 /* top kapılacaksa rakip önce bir pas yapar, baskı görünür */
 if(A[0].t&&kul&&!kul.gk&&!duran){const w=W(0),u=ucIs(1-q),y0={x:kis(w.x-u*8,-50,50),z:kis(w.z+(w.z>0?-10:10),-31,31)};ucYerles({x:y0.x||.01,z:y0.z},1-q);const e=UC.P.filter(p=>p.q===1-q&&!p.gk&&p!==kul).sort((a,b)=>ucU(a,y0)-ucU(b,y0))[0];e.x=y0.x-u*.5;e.z=y0.z;e.h=Math.atan2(u,0);UC.B.own=e;kul.x=w.x-u*2;kul.z=w.z;bas=1;yield .4;yield* ucPas(e,kul,w,{bek:.25});yz(0)}
 else ucYerles({x:(W(0)||B0).x||.01,z:(W(0)||B0).z},A[0].t?1-q:q);
 const B=UC.B,koy=(p,x,y)=>{if(!p)return;const w=ucD(q,x,y);p.x=w.x;p.z=w.z;p.sb={x:w.x,z:w.z};p.h=Math.atan2(B.x-p.x,B.z-p.z)};
 if(pen||fr){const s=A[vur].p,v=pen?ucD(q,50,89.5):W(vur);B.x=v.x;B.z=v.z;B.dur=1;const yn=Math.hypot(sg*52.5-v.x,v.z),ux=(sg*52.5-v.x)/yn,uz=-v.z/yn;s.x=v.x-ux*4.2+uz*1.2;s.z=v.z-uz*4.2-ux*1.2;s.sb={x:s.x,z:s.z};s.h=Math.atan2(v.x-s.x,v.z-s.z);
  if(pen)UC.P.filter(p=>p.q<2&&!p.gk&&p!==s).forEach((p,i)=>{const x=22+(i<10?i*2:(i-10)*2+1)*2.9;koy(p,x+(ucN(p,5)-.5)*2.4,(x>38&&x<62?79.6:83)-ucN(p,6)*(x>38&&x<62?5:9))});
  else ucFrD(q,s,v,koy);
  if(kl){kl.x=sg*(pen?52:51.4);kl.z=pen?0:-(H.nz||1)*.9;kl.sb={x:kl.x,z:kl.z};if(pen)ucSn(.3,()=>{if(UC.H===H&&!H.vt)ucHar(kl,'salla')})}yz(0);UC.son=s;yield .7;ucSes('duduk',.45,0);yield 1.1;s.sb=null;s.hd={x:v.x-ux*.5,z:v.z-uz*.5,T:UC.S+.8};yield .57;return yield* ucSut(s,0,v)}
 if(kor)ucKorD(q,A[vur].p,kul,W(0),W(vur),/^Serbest/.test(ilk),koy);
 if(!bas&&kul){const t=W(0),d=kor?.75:.5,u=A[0].t?-sg:sg,yn=Math.hypot(u*42-t.x,t.z)||1;kul.x=t.x-(u*42-t.x)/yn*d;kul.z=t.z+t.z/yn*d;kul.h=Math.atan2(t.x-kul.x,t.z-kul.z);if(kor||tac)kul.sb={x:kul.x,z:kul.z};B.own=kul;if(tac)B.el=1;if(kul.gk){/* kaleci bekletmez: uzun oynayacaksa top elinde, kısa oynayacaksa arkadaşı yerinde */if(/uzun oynadı/.test(ilk))B.el=1;const c=A[1]&&A[1].p,w=A[1]&&A[1].w;ucHed();for(const p of UC.P)if(p.q===1-kul.q&&!p.gk){p.x=p.tx;p.z=p.tz}if(c&&c.q===kul.q&&c!==kul&&!B.el){c.x=w.x-u*3;c.z=w.z*.94;c.h=Math.atan2(B.x-c.x,B.z-c.z)}}yz(0);yield kor||tac?1.2:kul.gk?.3:.5;if(kor){B.own=kul}}
 const m=kesti&&ivk<0?n-1:vur;let ilkv=0,kf_=0;
 for(let j=1;j<=m;j++){if(h.st&&A[j].j0<sN)ucSetH(h.st,A,A.findIndex(x=>x.j0===sN),vur,[kul,A[j].p]);if(h.st&&A[j].j0===sN){[ilkv,kf_]=yield* ucSetO(h.st,kul,A,j,vur,yz);kul=A[vur].p;break}const p=kul,c=A[j].p;let w=W(j);if(c&&c.q===q&&!duran&&!kesti){/* topun önünde koşan oyuncu geri çağrılmaz, yere göre ileri oynanır */const l=Math.min(ucCzg(q,B)-.3,45);if(c===p){if(w.x*sg<B.x*sg+1)w={x:sg*Math.min(B.x*sg+2.5,46),z:B.z+(w.z-B.z)*.4}}else if(c.x*sg>w.x*sg+2&&l>w.x*sg)w={x:sg*Math.min(c.x*sg-.3,l),z:(w.z+c.z)/2}}const d=Math.hypot(w.x-B.x,w.z-B.z),bit=j===vur&&!kesti,kafa=bit&&/kafayı/.test(A[j].y),yz0=A[j-1].y,s2=A[j+1]&&A[j+1].p;ilkv=kf_=0;
  if(A[j].sk==='h'){/* ikinci top: savunma kafayla uzaklaştırır, seken topa herkes koşar */const nx=A[j+1];yield* ucPas(p,c,w,{bek:.3,orta:1,al:0,y1:2.1,once:[.3,()=>{c.bk={x:W(j+1).x,z:W(j+1).z};ucHar(c,'kafa');const r=UC.P.filter(r=>r.q===q&&!r.gk&&r!==nx.p).sort((a,b)=>ucU(a,w)-ucU(b,w))[0];if(r&&ucU(r,w)<7){r.hd={x:w.x-sg*.9,z:w.z+.5,T:UC.S+.3};ucHar(r,'kafa')}}],sonra:()=>yz(j-1,1)});yz(j);c.bk=null;ucSes('kafa',.6,c.x);yield* ucSek2(nx.p,W(j+1),1.9,0);yz(j+1);kul=nx.p;j++;continue}
  /* bir sonraki arkadaş koşusuna erken başlar */
  if(s2&&j+1<=m&&s2!==c&&s2!==p){const u=W(j+1),l=s2.q===q&&!duran?ucCzg(q,B)-1.5:99;ucKos(s2,u.x*sg>l?{x:l*sg,z:u.z}:u,B.x*sg>14?7.4:5.6)}
  if(c===p){yz(j);p.sb=null;H.yon=w;if(H.kk&&kl)kl.sb={x:sg*ucR(46.2,48.5),z:w.z*.35,v:6};const T=Math.max(.35,d/(H.kk?7.3:6));p.hd={x:w.x,z:w.z,T:UC.S+T};if(/geçti|ilerledi/.test(A[j].y))ucSn(T*.35,()=>{ucHar(p,Math.random()<.5?'makas':'calim');ucGec(p,3.2,Math.random()<.5)});yield[()=>ucU(p,w)<1.2,T+.4]}
  else if(A[j].t!==A[j-1].t&&d<9){const son_=j===m;if(p&&B.own===p&&!p.gk)H.yon={x:B.x+ucIs(p.q)*10,z:B.z*.9};if(ucU(c,B)>11&&B.own&&!B.own.gk){yield* ucKap(c.q);if(B.own&&B.own!==c&&B.own.q===c.q){yz(j);yield* ucPas(B.own,c,{x:c.x+c.vx*.5,z:c.z+c.vz*.5},{bek:.3});kul=c;continue}}yield[()=>{if(UC.S>(H.kv||0)){H.kv=UC.S+.1;c.sb=null;c.hd={x:B.x,z:B.z,T:UC.S+Math.max(.06,ucU(c,B)/8.6)}}return ucU(c,B)<1.25},3];const ky=son_&&Math.random()<.5;ucHar(c,ky?'kay':'ayak');ucSes(ky?'kay':'pas',.5,c.x);if(p&&Math.random()<(ky?.6:.2))ucHar(p,'dus');c.yav=0;if(p)p.yav=UC.S+.9;{const dg=ucU(c,B)<1.35&&B.y<1.9;B.own=null;if(dg){B.fl=null;B.vx=c.vx*.5;B.vz=c.vz*.5}}ucAl(c,'');H.yon={x:c.x+ucIs(c.q)*8,z:c.z*.9};yz(j);yield[()=>B.own===c,2.5]}
  else{const orta=/ortaladı|uzun oynadı|uzun taç attı|savunmanın arkasına|arkaya attı|ters kanada|perde/.test(yz0)||/havada|ters tarafa/.test(A[j].y)||d>(S1.ks?38:30),tc=j===1&&tac;ilkv=bit&&(kafa||/içeri çevir|geriye|dokunuş|indirdi|duvar/.test(yz0))?1:0;kf_=kafa;const vl=ilkv&&!kafa,uzak=kesti&&kor&&j===m&&j===1,ark=h.k==='ark'&&/arkasına sarktı$/.test(A[j].y);if(kor&&j===1)B.dur=1;let D4=null;if(ark){const lx=Math.max(w.x*sg-12,Math.min(B.x*sg+6,30));D4=UC.P.filter(r=>r.q===1-q&&!r.gk).sort((a,b)=>b.x*sg-a.x*sg).slice(0,4);D4.forEach((r,i)=>{if(r.x*sg>lx)r.sb={x:sg*(lx-ucR(0,.7)),z:kis(r.z,-24,24),v:7.4}})}
   yield* ucPas(p,c,w,{erken:ark&&h.vr,cik:ark?()=>{D4.forEach(r=>{r.sb=null});if(H.vr){const l=ucCzg(q,B);if(c.x*sg<l+.6)c.x=sg*(l+.75);H.of={x:sg*l,kx:c.x,kz:c.z,q,b:{x:B.x,z:B.z},c,p:UC.P.map(r=>[r,r.x,r.z,r.h])}}H.kk=1;H.ks=c}:null,srb:kor&&j===1,bek:kor&&j===1?0:A[j].ara||S1.ks?ucR(.16,.42)*(S1.bek[0]<.5?.7:1):ucR(.3,.6),orta,tac:tc,al:ilkv||uzak?0:1,y1:kafa||uzak?2.15:/havada kazandı/.test(A[j].y)?1.75:vl&&orta?.7:0,once:ilkv?[kafa?.3:.24,()=>{c.bk={x:sg*52.5,z:0};ucHar(c,kafa?'kafa':orta?'vole':'plase')}]:uzak?[.3,()=>{c.bk={x:sg*25,z:c.z};ucHar(c,'kafa');ucSn(.6,()=>{c.bk=null})}]:/havada kazandı/.test(A[j].y)?[.3,()=>{ucHar(c,'kafa');ucSes('kafa',.4,c.x)}]:null,sonra:()=>{if(p.bk)p.bk=null;if(yg(j-1))yz(j-1,1);if(kor&&j===1&&H.ort)H.ort(w,c)}});if(!ilkv||A[j].y)yz(j);if(uzak&&c.q!==q){ucSes('kafa',.6,c.x);ucUc(sg*ucR(22,30),.145,kis(B.z+ucSec(-1,1)*ucR(8,18),-29,29),1.15,2.6,null);H.vt=UC.S}}
  kul=c}
 if(ivk>0){const g=A[ivk+1];yield* ucSek(kul,ilkv?kf_?2:1:0,A[ivk],g.p,W(ivk+1),g.t);if(g.t){/* savunma dönen topu ileri vurur */const d=g.p;H.yz.textContent=g.y;ucUc(sg*ucR(6,20),.145,kis(B.z+ucSec(-1,1)*ucR(8,20),-30,30),1.3,ucR(2.4,4.2),null);ucSes('vurus',.8,d.x);ucSes('alkis',ucEv(1-q)?.4:.15,0);ucSn(.35,()=>{d.bk=null});ucSn(.4,()=>{if(UC.H===H)ucCik(q)});yield 2;return}return yield* ucSut(g.p,1,null)}
 if(kesti){ucSes('ah',ucEv(q)?.4:.12,0);if(kor)ucSn(.35,()=>ucCik(q));yield kor?2:1.4;return}
 yield* ucSut(kul,ilkv?kf_?2:1:0,null)}
/* set gelmeden: topla işi olmayan set oyuncuları atak kurulurken yerlerine yaklaşır */
function ucSetH(st,A,j,vur,mes){if(j<0||!A[j+1])return;const q=UC.H.q,sg=ucIs(q),cz=ucCzg(q,UC.B)-.8,Z=[A[st.u?j:j+1].p,A[st.u?j+1:j].p,A[vur].p];Z.forEach((p,i)=>{if(mes.includes(p)||p.gk||p.hd)return;const w=ucD(q,st.P[i][0],st.P[i][1]);ucKos(p,{x:sg*Math.min(w.x*sg,Math.max(cz,UC.B.x*sg)),z:w.z},6.8)})}
/* hücum seti: üç oyuncu set ekranındaki yerlerini alır, sonra çizilen koşular ve paslar sırayla oynanır. st:{k kalıp, u ikinci adam topa değer mi, P başlangıç, L bitiş} */
function* ucSetO(st,p0,A,j,vur,yz){const H=UC.H,B=UC.B,q=H.q,sg=ucIs(q),W=a=>ucD(q,a[0],a[1]),P=st.P.map(W),L=st.L.map(W),K=A[st.u?j:j+1].p,R=A[st.u?j+1:j].p,X=A[vur].p,kafa=/kafayı/.test(A[vur].y),cz=()=>ucCzg(q,B)-.5,ic=w=>({x:sg*Math.min(w.x*sg,Math.max(cz(),B.x*sg)),z:w.z});
 /* yerleşme */
 if(R!==p0)ucKos(R,ic(P[1]),7.2);if(X!==p0)ucKos(X,ic(P[2]),7.2);H.set=st.k;
 if(p0!==K)yield* ucPas(p0,K,P[0],{bek:.3,orta:Math.hypot(P[0].x-B.x,P[0].z-B.z)>34});else{H.yon=P[0];K.sb=null;yield[()=>{K.hd=ucU(K,P[0])>1.3?{x:P[0].x,z:P[0].z,T:UC.S+Math.max(.1,ucU(K,P[0])/6)}:null;return ucU(K,P[0])<1.4},2.2]}
 H.yon={x:P[0].x+sg*1.5,z:P[0].z};if(R!==K)ucKos(R,ic(P[1]),7.6);if(X!==K)ucKos(X,ic(P[2]),7.6);if(!K.a)ucHar(K,'taban');yield[()=>ucU(R,ic(P[1]))<2.2&&ucU(X,ic(P[2]))<2.2,1.9];yield .25;if(Math.random()<.6)ucHar(X,'el');
 const bit=(o)=>({bek:.12,al:0,once:[kafa?.3:.24,()=>{X.bk={x:sg*52.5,z:0};ucHar(X,kafa?'kafa':'plase')}],y1:kafa?2.15:0,...o});
 if(st.u){/* koşu başlar, top koşu yoluna çıkar; pası veren de ileri gider; bitiren ikinci pastan önce hareketlenir */
  ucKos(R,L[1],8.3);const uzk=Math.hypot(L[1].x-B.x,L[1].z-B.z);ucSn(st.k==='ucu'||st.k==='duv'?.15:.5,()=>{if(UC.H===H)ucKos(X,ic({x:P[2].x+(L[2].x-P[2].x)*.45,z:P[2].z+(L[2].z-P[2].z)*.45}),6.6)});
  yield* ucPas(K,R,L[1],{bek:st.k==='bin'||st.k==='cev'?.45:.15,orta:st.k==='don'||uzk>32,erken:0,sonra:()=>{K.bk=null;yz(j,1);ucKos(K,ic(L[0]),7.4)}});
  yield* ucPas(R,X,L[2],bit({orta:kafa||st.k==='bin'||st.k==='don',bek:st.k==='duv'||st.k==='ucu'?.02:.2,sonra:()=>{R.bk=null;yz(j+1,1)}}));if(!B.fl&&kafa===false)yz(vur);return[1,kafa]}
 /* perde: öndeki oyuncu savunmacısını götürür, açılan yere öbürü girer */
 const d=UC.P.filter(r=>r.q===1-q&&!r.gk).sort((a,b)=>ucU(a,R)-ucU(b,R))[0];ucKos(R,L[1],7.4);if(d)ucKos(d,{x:L[1].x+sg*1.3,z:L[1].z},6.9);yz(j,1);yield[()=>ucU(R,L[1])<3.2,1.5];ucKos(X,ic(L[2]),8.3);yield .3;
 const g=Math.hypot(L[2].x-B.x,L[2].z-B.z),ge=st.k==='uza'&&!kafa;yield* ucPas(K,X,L[2],ge||kafa?bit({orta:kafa,sonra:()=>{K.bk=null;yz(j+1,1);if(d)d.sb=null}}):{bek:.1,orta:g>24,sonra:()=>{K.bk=null;yz(j+1,1);if(d)d.sb=null}});R.sb=null;return[ge||kafa?1:0,kafa]}
/* boşta seken top: top w'ye düşer, p ona koşar, yakındaki rakipler de kovalar. vr 1 ise p gelişine vurmaya hazırlanır */
function* ucSek2(p,w0,h_,vr){const B=UC.B,sg=ucIs(p.q);let w={x:w0.x,z:w0.z};const u=ucU(p,w),T0=kis(Math.hypot(w.x-B.x,w.z-B.z)/11,.6,1.15),g=8.4*T0+.4;if(u>g){/* yetişemeyeceği yere düşmez */const k=(u-g)/u;w={x:w.x+(p.x-w.x)*k,z:w.z+(p.z-w.z)*k}}/* çarpan top geldiğinden hızlı dönmez */{const d=Math.hypot(w.x-B.x,w.z-B.z),e=Math.max(12,Math.hypot(B.hx||0,B.hz||0)*.85)*T0;if(d>e)w={x:B.x+(w.x-B.x)*e/d,z:B.z+(w.z-B.z)*e/d}}p.sb=null;p.yav=0;if(!/^(dus|yat)$/.test(p.a))p.a='';p.hd={x:w.x-sg*.35,z:w.z,T:UC.S+T0};UC.P.filter(r=>r.q===1-p.q&&!r.gk&&!/^(dus|yat|kafa)$/.test(r.a)).sort((a,b)=>ucU(a,w)-ucU(b,w)).slice(0,2).forEach((r,i)=>{r.sb=null;r.hd={x:w.x+sg*(1.5+i*.7),z:w.z+(i?-1:1)*.9,T:UC.S+T0+.15,v:7.4};ucSn(T0+.15,()=>{r.yav=UC.S+.6})});
 ucUc(w.x,vr?.3:.145,w.z,T0,h_,null);if(vr)ucSn(Math.max(0,T0-.24),()=>{p.bk=vr>1?{x:p.x+sg*20,z:p.z*1.6}:{x:sg*52.5,z:0};ucHar(p,vr<2&&Math.random()<.5?'plase':'vur')});yield T0;if(!vr){ucAl(p,'');yield[()=>B.own===p,2]}}
/* ilk şut gol olmaz, top seker: kaleci çeler, direk ya da savunma */
function* ucSek(s,bic,a,y,w,uz){const H=UC.H,B=UC.B,q=H.q,sg=ucIs(q),gx=52.5*sg,kl=UC.P.find(p=>p.q===1-q&&p.gk),yn=Math.sign(w.z-B.z)||1,ucs=H.h.a;let k=null;if(a.sk==='b'){k=ucEng(1-q,B.x,B.z,gx,yn*1.5);k.p.sb=null;k.p.hd={x:k.x,z:k.z,T:UC.S+(bic?.1:.5)+k.g/24};ucSn(bic?0:.3,()=>ucHar(k.p,'kay'))}if(!bic){yield[()=>B.own===s,3];yield ucR(.1,.25);s.bk={x:gx,z:yn*2};ucHar(s,'vur');yield .24}else if(!ucTmz(B)){let kv=0;yield[()=>{if(UC.S>kv){kv=UC.S+.06;s.sb=null;s.hd={x:B.x+(B.hx||0)*.15,z:B.z+(B.hz||0)*.15,T:UC.S+Math.max(.07,ucU(s,B)/10),v:10}}return ucU(s,B)<1},1.2]}
 const ix=ucs.findIndex(x=>/^[kdb]$/.test(x[5]||''));if(ix>0)H.yz.textContent=ucs[ix-1][4];H.kk=0;H.mk=null;const x0=B.x,z0=B.z;let E={x:gx,y:ucR(.5,1.9),z:yn*3.72},f;
 if(a.sk==='k'&&kl){const kh=Math.atan2(x0-kl.x,z0-kl.z),f0=Math.max(.36,Math.hypot(kl.x-x0,kl.z-z0)/24),at=Math.min(.32,f0-.05),[o,ay]=ucElS(kl,kh,'uc',at,1+ucR(0,.5),yn);E={x:sg*Math.min((kl.x+o[0])*sg,51.6),y:kis(o[1],.16,2.2),z:kis(kl.z+o[2],-3.4,3.4)};f=Math.max(.36,Math.hypot(E.x-x0,E.z-z0)/24);kl.sb={x:kl.x,z:kl.z};ucSn(Math.max(0,f-at),()=>{kl.h=kh;kl.sb=null;kl.hd={x:E.x-o[0],z:E.z-o[2],T:UC.S+at};ucHar(kl,'uc',ay)})}
 else if(a.sk==='b'){const r=ucPr(k.p,x0,z0,gx,yn*1.5);E={x:r.x,y:.45,z:r.z};f=Math.max(.1,r.g/(bic===2?15:24),(ucU(k.p,E)-.3)/11);k.p.hd={x:E.x+sg*.25,z:E.z,T:UC.S+f,v:12}}
 else{f=Math.max(.36,Math.hypot(gx-x0,E.z-z0)/25);if(kl)ucSn(.12,()=>{kl.h=Math.atan2(x0-kl.x,z0-kl.z);const [,ay]=ucElS(kl,kl.h,'uc',.3,1.4,yn);kl.sb=null;kl.hd={x:kl.x,z:kl.z+yn*.8,T:UC.S+.32};ucHar(kl,'uc',ay)})}
 B.dur=0;if(!H.vt)H.vt=UC.S;ucUc(E.x,E.y,E.z,f,bic===2?.15:0,null);ucSes(bic===2?'kafa':'vurus',1,x0);ucSn(.3,()=>{s.bk=null;s.sb=null});ucKos(y,{x:w.x+(uz?1:-1)*sg*1.5,z:w.z},6.5);yield f;H.yz.textContent=a.y;ucSes(a.sk==='k'?'tut':a.sk==='d'?'direk':'kay',.9,E.x);ucSes('oo',ucEv(q)?.7:.25,0);H.yer=a.sk!=='b';H.vt=0;yield* ucSek2(y,w,a.sk==='d'?1:.8,uz?2:1);H.vt=0}
/* şutun önüne yatan savunmacı: şut yolunda en kolay yetişen */
function ucEng(q,x0,z0,gx,gz){const l=Math.hypot(gx-x0,gz-z0)||1;let en=null;for(const p of UC.P)if(p.q===q&&!p.gk)for(let g=2;g<=Math.min(9,l-1.5);g+=.7){const x=x0+(gx-x0)/l*g,z=z0+(gz-z0)/l*g,v=Math.hypot(p.x-x,p.z-z)-g*.22;if(!en||v<en.v)en={p,x,z,g,v}}return en||{p:UC.P.find(p=>p.q===q&&!p.gk),x:x0+(gx-x0)/l*2,z:z0+(gz-z0)/l*2,g:2}}
/* vuruş anında: top savunmacının gerçekten bulunduğu yere çarpar */
const ucPr=(p,x0,z0,gx,gz)=>{const l=Math.hypot(gx-x0,gz-z0)||1,ux=(gx-x0)/l,uz=(gz-z0)/l,g=kis((p.x+p.vx*.15-x0)*ux+(p.z+p.vz*.15-z0)*uz,1.3,Math.max(1.5,l-1)),x=x0+ux*g,z=z0+uz*g,d=Math.hypot(p.x-x,p.z-z),k=d>.9?Math.min(1,.7/d):0;/* uzanan ayağa doğru hafif kayar */return{x:x+(p.x-x)*k,z:z+(p.z-z)*k,g}};
/* VAR: yayın pasın çıktığı ana döner, çizgi çekilir, gol iptal olur */
function* ucVr(s){const H=UC.H,o=H.of,B=UC.B,q=H.q;H.yz.textContent='VAR golü inceliyor';for(const p of UC.P)p.sb={x:p.x,z:p.z,v:1.5};const hk=UC.P.find(p=>p.q===2);if(hk)ucHar(hk,'bel');yield 1.5;
 if(o){UC.yan=[];H.gc=null;B.ic=0;B.fl=null;B.own=null;B.vx=B.vz=B.vy=0;B.x=o.b.x;B.z=o.b.z;B.y=.145;B.dur=1;UC.ag=null;for(const [p,x,z,g] of o.p)if(UC.P.includes(p)){p.x=x;p.z=z;p.h=p.hw=0;p.h=g;p.vx=p.vz=p.v=0;p.a='';p.hd=p.bk=null;p.sb={x,z};p.hx_=undefined}UC.E=null;const e=$('.ucs');if(e){e.classList.remove('ac');void e.offsetWidth;e.classList.add('ac')}H.dn=1;UC.of={...o,S:UC.S,b:UC.S+3.4};yield 1.6}
 H.vi=1;H.gt=0;ucSkor();H.yz.textContent=`Ofsayt, ${kisa(s.o.p)} golü sayılmadı`;ucSes('duduk',.6,0);ucSes(ucEv(q)?'ah':'alkis',.5,0);yield 2.1;UC.of=null;B.dur=0;H.tur='vr'}
/* duran topta herkesin işi belli: adamını tutan onunla kale arasında kalır */
const ucMrk=(H,E)=>{H.mk=()=>{const x=52.5*ucIs(H.q);for(const [d,a,g] of E){if(d.a==='kafa'||d.a==='dus')continue;const px=a.x+a.vx*.22,pz=a.z+a.vz*.22,l=Math.hypot(x-px,pz)||1;d.sb={x:px+(x-px)/l*g,z:pz-pz/l*g,v:Math.max(3,Math.min(8.6,a.v+3))}}}};
/* tehlike geçince savunma birlikte öne çıkar */
function ucCik(q){const H=UC.H,t=ucIs(q);if(H)H.mk=null;const l=UC.P.filter(p=>p.q===1-q&&!p.gk);l.forEach(p=>{p.sb={x:Math.min(p.x*t,36)*t-t*ucR(0,3),z:p.z*1.05,v:6.6}});const c=l.find(p=>p.o.s==='CB'&&!p.a);if(c)ucHar(c,'ileri')}
/* korner ve kanattan serbest vuruş: üç uzun alanda, beş kişi adam adama, biri direkte, biri ceza yayında ya da ileride */
function ucKorD(q,s,kul,K,W,sv_,koy){const H=UC.H,k0=Math.sign((K.z||1)*ucIs(q)),X=x=>50+k0*x,st=ucStil(1-q),bo=l=>l.sort((a,b)=>kfG(b.o.p)-kfG(a.o.p)),at=bo(UC.P.filter(p=>p.q===q&&!p.gk&&p!==kul)),sv=bo(UC.P.filter(p=>p.q===1-q&&!p.gk));if(at.includes(s)){at.splice(at.indexOf(s),1);at.unshift(s)}
 const y0=sv_?-3.4:0,D=[[1,88],[5.5,86.6],[-4.5,87.6],[1.5,84.8],[-8.5,85.6]],kos=[[2,91],[6,94.6],[-6.5,94],[1,92],[-8,90.5]];at.forEach((p,i)=>{if(i<5)koy(p,X(D[i][0]+ucR(-.6,.6)),D[i][1]+y0+ucR(-.5,.5));else if(i<7)koy(p,40+(i-5)*20,77)});
 const alan=sv.slice(0,3),ad=sv.slice(3,8),kln=sv.slice(8),dr=kln.sort((a,b)=>/RB|LB/.test(b.o.s)-/RB|LB/.test(a.o.s))[0],on=kln[1];[[5.4,95],[0,94.7],[-5.8,95]].forEach((g,i)=>koy(alan[i],X(g[0]),g[1]+(sv_?-7:0)));koy(dr,X(sv_?3:5.2),sv_?92:99.1);if(st.oyun===2||st.kaz===2)koy(on,50,54);else koy(on,50,83.5);
 const E=ad.map((d,i)=>[d,at[i],[1.35,1.05,.85][st.mar]]).filter(e=>e[0]&&e[1]);for(const [d,a,g] of E){const x=52.5*ucIs(q),l=Math.hypot(x-a.x,a.z)||1;d.x=a.x+(x-a.x)/l*g;d.z=a.z-a.z/l*g;d.h=Math.atan2(UC.B.x-d.x,UC.B.z-d.z)}ucMrk(H,E);
 /* beklerken itişme */
 E.slice(0,3).forEach(([d,a],i)=>ucSn(.35+i*.4,()=>{if(UC.H===H&&!d.a&&!a.a){ucHar(d,'omuz',1);if(i%2)ucHar(a,'el')}}));
 /* top gelirken: hücumcular koşar, alandakiler topa çıkar, topa en yakın savunmacı da sıçrar */
 H.ort=(w,c)=>{const T=UC.B.fl?UC.B.fl.t1-UC.S:1,x=52.5*ucIs(q),l=Math.hypot(x-w.x,w.z)||1;at.slice(0,5).forEach((p,i)=>{if(p!==c&&p!==s){const g=ucD(q,X(kos[i][0]),kos[i][1]);ucSn(.12*i,()=>ucKos(p,g,7.4))}});
  const yk=[...alan,...ad].filter(p=>p!==c).sort((a,b)=>Math.hypot(a.x-w.x,a.z-w.z)-Math.hypot(b.x-w.x,b.z-w.z)),z=yk.slice(0,2);z.forEach((p,i)=>{E.splice(0,E.length,...E.filter(e=>e[0]!==p));p.hd={x:w.x+(x-w.x)/l*(.95+i*.5),z:w.z-w.z/l*.95+(i?-.95:.35)*(w.z>0?1:-1),T:UC.S+T,v:7.6};ucSn(Math.max(0,T-.28+i*.05),()=>{if(ucU(p,w)<2.6&&UC.H===H)ucHar(p,i&&Math.random()<.5?'sicra':'kafa')})});
  alan.forEach(p=>{if(!z.includes(p)&&p!==c)p.sb={x:p.x+(w.x-p.x)*.3,z:p.z+(w.z-p.z)*.3,v:5.5}});const a2=at.slice(1,5).filter(p=>p!==c)[0];if(a2)ucSn(Math.max(0,T-.25),()=>{if(ucU(a2,w)<4)ucHar(a2,'kafa')})}}
/* doğrudan serbest vuruş: baraj yakın direği, kaleci öteki köşeyi kapatır; geri kalanlar adamını tutar */
function ucFrD(q,s,v,koy){const H=UC.H,sg=ucIs(q),nz=H.nz=Math.sign(v.z)||ucSec(-1,1),hx=sg*52.5-v.x,hz=nz*1.9-v.z,l=Math.hypot(hx,hz),ux=hx/l,uz=hz/l,n=l<21?5:l<27?4:3,dl=UC.P.filter(p=>p.q===1-q&&!p.gk).sort((a,b)=>kfG(b.o.p)-kfG(a.o.p)),al_=UC.P.filter(p=>p.q===q&&!p.gk&&p!==s).sort((a,b)=>kfG(b.o.p)-kfG(a.o.p)),bj=H.bj=dl.slice(0,n);
 bj.forEach((p,d)=>{p.x=v.x+ux*9.3-uz*(d-(n-1)/2)*.62;p.z=v.z+uz*9.3+ux*(d-(n-1)/2)*.62;p.sb={x:p.x,z:p.z};p.h=Math.atan2(v.x-p.x,v.z-p.z);ucHar(p,'baraj',d*1.3)});
 const y=kis(50+(v.x*sg+9.3)/1.05,78,87.5),xs=[34,44,57,67].map(x=>x+(nz*sg>0?-4:4)),E=[];al_.forEach((p,d)=>{if(d<4)koy(p,xs[d],y-ucR(0,.8));else if(d===4)koy(p,50+(50+v.z/.68*sg>50?8:-8),kis(50+(v.x*sg-3)/1.05,60,80))});
 dl.slice(n).forEach((p,d)=>{if(d<4){const a=al_[d],x=52.5*sg,g=Math.hypot(x-a.x,a.z)||1;p.x=a.x+(x-a.x)/g*1.1;p.z=a.z-a.z/g*1.1;p.h=Math.atan2(v.x-p.x,v.z-p.z);E.push([p,a,1.1])}else koy(p,50+(d-4)*8,y-6)});ucMrk(H,E);
 H.kac=()=>{al_.slice(0,4).forEach((p,i)=>{const g=ucD(q,xs[i]+(50-xs[i])*.35,93);ucKos(p,g,7.2)});ucSn(.95,()=>{if(UC.H===H)bj.forEach(p=>{p.sb=null})})}}
/* kalecinin elinin (ky verilirse ayağının) kalecinin durduğu yere göre konumu; uçuşun topa denk gelmesi için */
const ucElY=(k,h,a,at,ay,ky)=>UCM.el({...k,oa:'',x:0,z:0,h,a,at,ay,v:0,vf:1,vs:0,li:0,ly:0,bs:0,jk:0,y:0},0,ky);
/* yana göre doğru taraf: a = topun gittiği taraf (z) */
const ucElS=(k,h,hr,at,g,a)=>{const u=ucElY(k,h,hr,at,g),v=ucElY(k,h,hr,at,-g);return u[2]*a>=v[2]*a?[u,g]:[v,-g]};
/* vuruş ve sonucu. bic 0 kontrol edip vurur, 1 gelişine, 2 kafa; v yalnız duran topta */
function* ucSut(s,bic,v){const H=UC.H,h=H.h,q=H.q,sg=ucIs(q),B=UC.B,tur=H.tur,sn=h.a[h.a.length-1],kl=UC.P.find(p=>p.q===1-q&&p.gk),yn=Math.sign((sn[2]-50)*sg)||1,gx=52.5*sg,ev=ucEv(q),kf=bic===2;
 let E={x:gx,y:ucR(.3,2),z:yn*ucR(1.7,3.2)};if(tur==='direk')E=Math.random()<.35?{x:gx,y:2.5,z:yn*ucR(.5,3)}:{x:gx,y:ucR(.4,2),z:yn*3.72};else if(tur==='dis')E=Math.random()<.45?{x:gx,y:ucR(3.3,4.8),z:yn*ucR(.5,4)}:{x:gx,y:ucR(.3,2.2),z:yn*ucR(4.6,6.8)};
 H.yon={x:gx,z:0};
 if(!bic&&!v){yield[()=>B.own===s,3.5];if(B.own!==s){ucUc(s.x,.145,s.z,.35,0,s);yield[()=>B.own===s,1.5]}yield ucR(.12,.32)}
 if(bic&&!ucTmz(B)){let kv=0;yield[()=>{if(UC.S>kv){kv=UC.S+.06;s.sb=null;s.hd={x:B.x+(B.hx||0)*.15,z:B.z+(B.hz||0)*.15,T:UC.S+Math.max(.07,ucU(s,B)/10),v:10}}return ucU(s,B)<1},1.2]}
 let b=null;if(tur==='blok'){if(v&&H.bj)b=H.bj[1];else{H.eng=ucEng(1-q,B.x,B.z,gx,0);b=H.eng.p;b.sb=null;b.hd={x:H.eng.x,z:H.eng.z,T:UC.S+.24+H.eng.g/25}}}
 const d0=Math.hypot(E.x-B.x,E.z-B.z);if(kl&&!H.yer&&!/^(uc|al|ayakla|yay)$/.test(kl.a)){kl.sb={x:kl.x+kl.vx*.1,z:kl.z+kl.vz*.1,v:2};ucHar(kl,'hop')}if(!bic){s.bk={x:E.x,z:E.z};ucHar(s,d0<15&&Math.random()<.55?'plase':'vur');if(b&&!(v&&H.bj))ucSn(.12,()=>ucHar(b,'kay'));yield .24}
 const x0=B.x,z0=B.z,yr=sn_=>Math.max(.36,sn_/(kf?14:bic?23:25));let K=null,egr=0;
 if(kl&&/^(kurt|gol)$/.test(tur)){const kh=Math.atan2(x0-kl.x,z0-kl.z),dg=Math.hypot(kl.x-x0,kl.z-z0),f0=yr(dg);
  if(tur==='kurt'){/* önce kurtarış seçilir, şut kalecinin eline (ya da ayağına) göre gelir: top hep ellerle buluşur */
   const r=Math.random(),yak=dg<11&&!kf,tp=v?'uc':yak?(r<.24?'ayakla':r<.48?'yay':r<.58?'al':r<.66?'tut':'uc'):r<.13?'al':r<.25?'tut':r<.4&&f0>.5?'yumrukla':'uc';let a=yn,o,at,ay=0;
   if(tp==='uc'){at=Math.min(.32,f0-.05);const hh=v?ucR(.55,1):ucSec(ucR(0,.2),ucR(.3,.6),ucR(.8,1));if(a*kl.z>1)a=-a;[o,ay]=ucElS(kl,kh,'uc',at,1+hh,a);const sp=Math.max(0,3.45-Math.abs(kl.z+o[2]));E.z=kis(kl.z+o[2]+a*Math.min(sp,ucR(.1,1)),-3.5,3.5);K={tp,at,ay,o,a,hh,sr:hh<.7&&Math.random()<(hh<.25?.5:.35)}}
   else if(tp==='ayakla'){at=.24;const l=[9,12].map(k=>[1,-1].map(g=>[ucElY(kl,kh,tp,at,g,k),g])).reduce((p,c)=>p.concat(c)).sort((p,c)=>c[0][2]*a-p[0][2]*a)[0];o=l[0];ay=l[1];E.z=kl.z+o[2]+a*ucR(0,.35);K={tp,at,ay,o,a}}
   else if(tp==='yay'){/* açılıp büyür: top göğsüne, koluna ya da bacağına çarpar */at=.26;const l=[0,0,9,12].map(k=>ucElY(kl,kh,tp,at,0,k)).filter(u=>u[2]*a>=-.25);o=l[Math.floor(Math.random()*l.length)]||ucElY(kl,kh,tp,at,0);E.z=kl.z+o[2];K={tp,at,ay:0,o,a}}
   else if(tp==='yumrukla'){at=.4;o=ucElY(kl,kh,tp,at,0);E.z=kl.z+o[2]+a*ucR(0,.7);K={tp,at,ay:0,o,a}}
   else{at=.3;o=ucElY(kl,kh,tp,at,0);E.z=kl.z+o[2]+a*ucR(0,.55);K={tp,at,ay:0,o,a,sr:1}}
   E.x=sg*Math.min((kl.x+K.o[0])*sg,51.7);E.y=kis(K.o[1],.16,2.4);kl.sb={x:kl.x,z:kl.z}}
  else{/* gol: köşe, yakın direk, çatal, yerden; kaleci ya az farkla yetişemez ya ters kalır ya da bakakalır */
   let y=yn;if(Math.abs(y*2.9-kl.z)<2.3)y=-y;const r=Math.random();E.y=kf?ucR(.3,1.9):r<.4?ucR(.16,.45):r<.68?ucR(.7,1.5):ucR(1.75,2.25);E.z=y*ucR(E.y>1.7?2.5:2.8,3.42);const g=Math.random(),a=y;
   if(g<.18&&E.y>1.6||g<.08)K={tp:'bak',a};else{const ters=!v&&g>.76,at=Math.min(.3,f0-.05),[o,ay]=ucElS(kl,kh,'uc',at,1+kis((E.y-.3)/1.8,0,1),ters?-a:a);K={tp:'uc',at,ay,o,a,ters}}}}
 const d=Math.hypot(E.x-x0,E.z-z0);let f=yr(d),ap=kf?.15:v&&d>16?1.5:Math.max(0,(d-16)*.035);
 if(v&&H.bj&&d>13){/* topun barajı aşması gerekir */const k=9.3/d;ap=kis((2.85-(.145+(E.y-.145)*k))/(4*k*(1-k)),.8,3.2);f=Math.max(f,d/19)}
 if(!kf&&tur!=='blok'&&d>13)egr=(v?ucR(.7,1.7):Math.random()<.65?ucR(.25,1.1):0)*(tur==='dis'?-1:1)*(Math.sign(E.z)||1)*sg;egr=kis(egr,-d*.032,d*.032);
 if(tur==='blok'){const pr=H.eng&&ucPr(b,x0,z0,gx,0),g=v&&H.bj?9.05:pr?pr.g:2.4;if(pr)E={x:pr.x,y:.5,z:pr.z};E=v&&H.bj&&b?{x:b.x-(b.x-x0)/9.3*.25,z:b.z-(b.z-z0)/9.3*.25,y:1.45}:E;f=v&&H.bj?.42:Math.max(.12,g/(kf?15:25),pr?(ucU(b,E)-.3)/11:0);ap=0;if(pr){b.sb=null;b.hd={x:E.x+sg*.25,z:E.z,T:UC.S+f,v:12}}}
 if(H.kk&&tur==='gol'&&kl&&!bic&&(gx-kl.x)*sg>3.5&&Math.random()<.3){/* kaleci öne çıktı: üstünden aşırtma */K={tp:'bak',a:yn};E.y=ucR(.5,1.3);f=Math.max(.75,d/14);ap=kis(d*.2,1.9,2.9);egr=0}
 H.kk=0;if(H.yer)K=null;
 B.dur=0;H.vt=UC.S;H.vz=UC.KY.length?UC.KY[Math.max(0,UC.KY.length-60)].b[2]:0;ucUc(E.x,E.y,E.z,f,ap,null,egr);ucSes(kf?'kafa':'vurus',1,x0,kf?1:ucR(.9,1.05));if(h.a.length>1)H.yz.textContent=h.a[h.a.length-2][4];ucSn(.35,()=>{s.bk=null;s.sb=null});if(!v&&tur!=='blok')for(const r of UC.P.filter(r=>r.q===1-q&&!r.gk&&!r.a&&ucU(r,s)<4.5&&(gx-r.x)*sg<(gx-s.x)*sg).slice(0,2))if(Math.random()<.7){r.yav=UC.S+1.2;ucHar(r,'kay')}
 if(v&&H.bj){H.bj.forEach((p,i)=>ucSn(ucR(0,.08),()=>ucHar(p,'sicra')));H.kac()}
 if(H.mk&&!v)ucSn(.6,()=>{H.mk=null});
 if(K){const at=K.at||.3,gec=Math.max(.02,f-at);if(K.tp==='bak')ucSn(Math.min(.2,f*.5),()=>{kl.sb={x:kl.x,z:kl.z+K.a*.6,v:2.5};kl.bk={x:gx+sg,z:E.z};ucSn(.9,()=>{kl.bk=null})});
  else ucSn(tur==='gol'?Math.max(.02,gec+(K.ters?-.08:.05)):gec,()=>{kl.h=Math.atan2(x0-kl.x,z0-kl.z);kl.sb=null;kl.bk=null;const T=UC.S+Math.max(.06,tur==='gol'?at:H.vt+f-UC.S);let x=E.x-K.o[0],z=E.z-K.o[2];if(tur==='gol'){x=kl.x;z=K.ters?kl.z-K.a*.5:kl.z+K.a*kis((E.z-K.a*ucR(.42,.75)-K.o[2]-kl.z)*K.a,0,1.25)}kl.hd={x:sg*Math.min(x*sg,51.5),z,T};ucHar(kl,K.tp,K.ay)})}
 else if(kl&&!H.yer&&(tur==='dis'||tur==='direk'))ucSn(.12,()=>{const a=Math.sign(E.z-kl.z)||1;if(Math.random()<.35){kl.sb={x:kl.x,z:kl.z+a*1.2,v:3};return}kl.h=Math.atan2(x0-kl.x,z0-kl.z);const [,ay]=ucElS(kl,kl.h,'uc',.3,1+kis((E.y-.3)/1.8,0,1),a);kl.sb=null;kl.hd={x:kl.x,z:kis(kl.z+a*.7,-2,2),T:UC.S+.32};ucHar(kl,'uc',ay)});
 yield f;H.yz.textContent=sn[4];const oo=g=>ucSes('oo',ev?g:g*.35,0,ucR(.95,1.05)),at=UC.P.filter(p=>p.q===q&&!p.gk&&p!==s).sort((a,c)=>ucU(a,s)-ucU(c,s)),sv=UC.P.filter(p=>p.q===1-q&&!p.gk);
 if(tur==='gol'){B.ic=sg;B.vy=kis(B.vy,-6,5);B.x=Math.max(B.x*sg,52.5)*sg;H.gt=UC.S;h.gr=1;UC.cos=1;UC.gs=1;ucSn(.08,()=>ucSes('file',.7,gx));if(ev){ucSes('gol',1,0);ucSn(3.2,()=>ucSes('alkis',.6,0))}else{ucSes('gol',.3,.5,1.06);ucSes('ah',.55,-.2,.95,.15)}
  const g=$('#gl');H.gc=s;if(g){g.hidden=false;ucSn(1.3,()=>{g.hidden=true})}if(!H.vr)ucSkor();if(H.canli&&!H.vr)$('#sk').textContent=M.sk[0]+' - '+M.sk[1];H.yz.textContent=`GOL! ${kisa(s.o.p)}`;if(kl){kl.sb={x:kl.x,z:kl.z,v:1};ucSn(1.8,()=>ucHar(kl,'uzul'))}
  const k={x:sg*45,z:Math.sign(s.z||yn)*26};ucKos(s,k,7.6);ucSn(.3,()=>ucHar(s,s.sv==='ucak'?'ucak':'sev'));ucSn(s.sv==='diz'?1.9:2.3,()=>{if(s.sv!=='ucak')ucHar(s,s.sv);if(s.sv==='yumruk')s.sb={x:s.x,z:s.z}});at.slice(0,6).forEach((p,i)=>{ucKos(p,{x:k.x-sg*(1.6+i*.7),z:k.z-Math.sign(k.z)*(1+i%3*1.1)},7.3);ucSn(.3+i*.08,()=>ucHar(p,ucSec('sev','kucak','sev','yumruk')))});sv.forEach((p,i)=>{p.sb={x:p.x,z:p.z,v:2};if(i%3===0)ucSn(.5+i*.05,()=>ucHar(p,'uzul'));else if(i%3===1)ucSn(.7,()=>ucHar(p,'itiraz'))});if(H.vr){yield 2.7;return yield* ucVr(s)}yield 3.9;return}
 if(tur==='kurt'){ucSes('tut',.9,gx);oo(.7);ucSn(.8,()=>ucSes('alkis',ev?.3:.5,0));H.mk=null;if(K&&K.sr){H.tt=1;B.own=kl;B.el=1;B.fl=null;if(K.tp==='uc')/* uçarak tuttu: topun üstüne kapanır, sonra kalkar */ucSn(.5,()=>{if(B.own===kl&&kl.a==='uc')ucHar(kl,'kapan',Math.sign(K.ay)||1)})}else if(K&&K.tp==='yumrukla')ucUc(E.x-sg*ucR(10,17),.145,E.z+(Math.random()<.5?-1:1)*ucR(4,12),1.15,1.9);else if(K&&K.tp==='uc'&&K.hh>.75&&Math.random()<.55){/* parmak ucuyla üstten kornere */H.kc=Math.sign(E.z)||1;ucUc(gx+sg*3.4,3.3,E.z+K.a*1.2,.42,.75);ucSn(.43,()=>ucUc(gx+sg*4.6,.145,E.z+K.a*2,.6,.4))}else{const a=K?K.a:yn;ucUc(E.x-sg*ucR(3,8),.145,E.z+a*ucR(7,12),.85,K&&K.tp==='ayakla'?.5:1.1)}if(H.bj||at.length&&H.ort)ucSn(.9,()=>{if(UC.H===H)ucCik(q)});ucSn(.5,()=>ucHar(s,'uzul'));if(at[0])ucSn(.7,()=>ucHar(at[0],'alkis'))}
 else if(tur==='direk'){ucSes('direk',.9,gx);oo(1);ucUc(gx-sg*ucR(8,13),.145,E.z-yn*ucR(3,8),.95,1.2);ucSn(.3,()=>ucHar(s,'uzul'))}
 else if(tur==='dis'){oo(.85);/* top hiçbir şeye değmeden kendi yolunda gider: yan ağa, panoya ya da tribüne */if(E.y>2.9)B.vy=Math.max(B.vy,-.5);ucHar(s,'uzul');if(at[0])ucSn(.6,()=>ucHar(at[0],'itiraz'));B.dis=1}
 else{ucSes('kay',.6,E.x);ucUc(E.x-sg*ucR(1,5),.145,E.z+(Math.random()<.5?-1:1)*8,.8,1);if(at[0])ucSn(.5,()=>ucHar(s,'itiraz'))}
 /* topu tutan kaleci ayağa kalkar, öne çıkar ve oyuna sokar */
 if(H.tt&&kl){const u=-sg,st=ucStil(1-q);ucSn(.35,()=>{if(UC.H===H)ucSahip(1-q)});yield .7;yield[()=>!kl.a||kl.a==='tasi',1.6];if(B.own!==kl)return;kl.hd=null;kl.sb={x:kl.x+u*7,z:kl.z*.6,v:4.6};yield .75;const uz=st.cik>1||st.kaz===2,L=UC.P.filter(p=>p.q===1-q&&!p.gk&&!p.a),c=L.map(p=>{const m=Math.min(9,...UC.P.filter(r=>r.q===q).map(r=>ucU(r,p))),d=ucU(p,kl);return[p,uz?-(p.x*u)*.6-m:Math.abs(d-19)-m*2]}).sort((a,b)=>a[1]-b[1])[0];if(!c)return;const p=c[0],w={x:p.x+p.vx*.4,z:p.z+p.vz*.4},f=Math.max(.5,ucU(w,kl)/(uz?19:15));ucVur(kl,w,uz);H.yz.textContent=uz?`${kisa(kl.o.p)} uzun oynadı`:`${kisa(kl.o.p)} oyunu başlattı`;yield uz?.25:.2;p.sb=null;p.hd={x:w.x,z:w.z,T:UC.S+f};ucUc(w.x,.145,w.z,f,uz?5:.5,p);ucSes(uz?'vurus':'pas',.5,kl.x);kl.sb=null;yield Math.min(f,1.1);return}
 yield 1.6}
/* betiği yürütür: sayı bekleme süresi, [koşul, en çok süre] ise koşul */
function ucYur(H,dt){const bu=()=>UC.H===H||UC.G===H;for(let k=0;k<30&&bu()&&!UC.TR&&!H.son;k++){const b=H.bek;if(b){b.s-=dt;if(b.f?!b.f()&&b.s>0:b.s>0)return;H.bek=null;dt=b.f||b.s>0?0:-b.s}let r;try{r=H.g.next()}catch(e){console.warn(e);r={done:1}}if(r.done){H.son=1;if(UC.G===H){UC.G=null;ucFaulB();return}return ucBit()}H.bek=typeof r.value==='number'?{s:r.value}:{f:r.value[0],s:r.value[1]}}}
/* pozisyon bitti: golse önce tekrarı, sonra kaldığı yer */
function ucBit(){const H=UC.H;if(!H)return;if(H.tur==='gol'&&!H.tk&&H.k<1.2&&UC.KY.length>20){H.tk=1;const s=ucIs(H.q),b=H.gt;UC.TR={a:Math.max(UC.KY[0].S,(H.vt||b)-1.3),b:b+.9,s:0,k:.45,cam:Math.abs(H.vz||0)<14?ucSec(0,1,2):0,sg:s,yn:UC.B.z>0?-1:1};UC.TR.s=UC.TR.a;H.yz.textContent='Tekrar: '+H.h.a[H.h.a.length-2][4];const g=$('#gl');if(g)g.hidden=true;const e=$('.ucs');if(e){e.classList.remove('ac');void e.offsetWidth;e.classList.add('ac')}return}
 const d=HKA.h===H.h;ucTemiz();if(d)hkGec()}
/* oynatma bitince ya da kesilince sahayı normale döndür */
function ucTemiz(){const H=UC.H;UC.H=null;UC.TR=null;UC.KY=[];const g=$('#gl');if(g)g.hidden=true;if(!H)return;ucFaulB();const rk=1-H.q,gk=UC.P.find(p=>p.q===rk&&p.gk),B=UC.B;UC.gs=0;ucSkor();const yk=(q)=>{ucSahip(q);if(B&&!B.own&&!B.fl&&!B.av){const p=UC.P.filter(p=>p.q===q&&!p.gk&&p.a!=='yat').sort((a,b)=>ucU(a,B)-ucU(b,B))[0];if(p)ucAl(p,'')}};
 if(H.tur==='kart')return yk(H.q);
 if(!H.son){if(B&&(B.dis||H.gt||Math.abs(B.x)>52))ucYerles(null);return}
 if(H.kc&&H.tur==='kurt'){ucYerles({x:ucIs(H.q)*43,z:H.kc*27},H.q);return}
 if(H.tur==='vr'){const o=H.of;ucYerles(o?{x:o.x,z:o.kz}:{x:ucIs(H.q)*36,z:1},rk);return}
 if(H.tur==='gol'){ucYerles({x:0,z:0},rk);UC.bk=UC.S+.9;ucSes('duduk',.4,0,1,.3)}
 else if(H.tur==='dis'&&gk){const t=ucIs(H.q);ucYerles({x:t*46.8,z:ucSec(-6,6)},rk);gk.x=B0x(UC.B.x+t*.6);gk.z=UC.B.z;gk.h=-t*1.57;UC.B.own=gk;UC.ps=UC.S+1;ucHed();for(const p of UC.P)if(p.q===H.q&&!p.gk){p.x=p.tx;p.z=p.tz}}
 else yk(rk)}
const B0x=x=>kis(x,-52,52);

/* ---- kamera ---- */
function ucKam(dt){const R=UC.R,H=UC.H,gs=H&&H.gt&&!UC.TR&&UC.S>H.gt+.7&&H.gc,of=!UC.TR&&UC.of,B=gs?{x:H.gc.x,z:H.gc.z}:of?{x:(of.x+of.kx)/2,z:of.kz*.6-6}:UC.B,a=R.w/R.h,T=UC.TR,sg=ucIs(H?H.q:UC.po);let e,h,g=41+kis((R.w-340)/520,0,1)*19,hz=2.1;UC.olc=T||gs?1:[1.13,1.03,1.25,1][UC.kam]||1;
 if(T){e=T.cam===1?{x:T.sg*35,y:2.4,z:B.z>0?23:-23}:T.cam===2?{x:T.sg*21,y:6.5,z:(H.vz||0)*.4+T.yn*5}:{x:T.sg*57,y:4.6,z:T.yn*7};h=T.cam===1?{x:B.x*.8+T.sg*8.4,y:1,z:B.z*.8}:T.cam===2?{x:T.sg*50,y:.8,z:B.z*.5}:{x:T.sg*45,y:1,z:B.z*.4};g=[19,20,23][T.cam];hz=5}
 else if(gs){h={x:B.x,y:.9,z:B.z};e={x:B.x-sg*3,y:6.5,z:B.z+(B.z>12?-24:26)};g=17;hz=3}
 else if(UC.dz&&H&&!UC.kam&&!of){const c=UC.krt?UC.P.find(p=>p.q===2)||B:B;h={x:c.x,y:.9,z:c.z};e={x:c.x,y:9,z:c.z+(c.z>16?-27:27)};g=UC.krt?15:21;hz=3}
 else if(UC.kam===3){h={x:B.x+sg*13,y:.4,z:B.z*.7};e={x:kis(B.x-sg*27,-68,68),y:15,z:B.z*.6};g*=.95}
 else if(UC.kam===2){h={x:B.x*.45,y:0,z:0};e={x:B.x*.45,y:58,z:47};g=Math.max(74,g*1.35)}
 else if(UC.kam===1){h={x:B.x*.97,y:.8,z:B.z*.9-1};e={x:B.x*.93,y:10.5,z:B.z+31};g*=.6}
 else{const y=H?Math.min(1,Math.max(0,(Math.abs(B.x)-20)/22)):0;h={x:kis(B.x*.9+sg*4*(H?1:.6),-40,40),y:0,z:B.z*.42-1};e={x:h.x*.8,y:27-y*3,z:68-y*4};g*=1-.2*y;if(of){h={x:B.x,y:0,z:B.z};e={x:B.x*.97,y:29,z:B.z+44};g*=.72;hz=3.4}}
 if(a<1&&!T&&!gs){const q=1-a;if(UC.kam)h.z+=q*(UC.kam===2?0:9),e.y+=q*6,g*=1+q*.15;else h.z-=q*7,e.y+=q*52,e.z-=q*30,g*=1-q*.12}
 const E=UC.E;if(!E||T&&!E.t||!T&&E.t)UC.E={e,h,g,t:!!T};else{const k=1-Math.exp(-dt*hz);for(const x of ['x','y','z']){E.e[x]+=(e[x]-E.e[x])*k;E.h[x]+=(h[x]-E.h[x])*k*1}E.g+=(g-E.g)*k}
 const C=UC.E,d=Math.hypot(C.e.x-C.h.x,C.e.y-C.h.y,C.e.z-C.h.z);return{e:[C.e.x,C.e.y,C.e.z],h:[C.h.x,C.h.y,C.h.z],fy:kis(2*Math.atan(C.g/2/d/Math.min(a,1.9)),.12,1.25)}}

/* ---- çarpışmadan kaçınma: birbirine yaklaşan iki oyuncu yarım saniye sonrasına bakıp yana açılır ---- */
function ucKac(){const L=UC.P,own=UC.B&&UC.B.own;for(const p of L)p.kx=p.kz_=0;for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){const a=L[i],b=L[j],dx=b.x-a.x,dz=b.z-a.z;if(dx>4||dx<-4||dz>4||dz<-4)continue;const wx=b.vx-a.vx,wz=b.vz-a.vz,w=wx*wx+wz*wz,t=w>.2?kis(-(dx*wx+dz*wz)/w,0,.55):0,ex=dx+wx*t,ez=dz+wz*t,e=Math.hypot(ex,ez),r=a.q===b.q?1.5:1.05;if(e>=r)continue;let nx=ex/(e||1),nz=ez/(e||1);if(e<.25){/* tam karşı karşıya: ikisi de kendi sağına */const u=Math.sqrt(w)||1;nx=-wz/u;nz=wx/u}const g=(r-e)/r*4.2;if(a!==own&&!a.hd){a.kx-=nx*g;a.kz_-=nz*g}if(b!==own&&!b.hd){b.kx+=nx*g;b.kz_+=nz*g}}}

/* ---- döngü ---- */
const ucAgC=()=>UC.ag?[...UC.ag.p,1,...UC.ag.a]:0;
const ucDon=()=>{UC.uy=0;if(!UC.raf&&ucVar()){UC.ts=0;UC.raf=requestAnimationFrame(ucTik)}};
function ucAdim(dt){const H=UC.H;UC.S+=dt;const S=UC.S;if(UC.yan.length){const y=UC.yan.filter(x=>x[0]<=S);if(y.length){UC.yan=UC.yan.filter(x=>x[0]>S);y.forEach(x=>x[1]())}}if(H){ucYur(H,dt);if(UC.H!==H||UC.TR)return}
 if(S>(UC.hs||0)||UC.hs>S+1){UC.hs=S+.1;ucHed()}
 const dr=durdu&&!UC.H;if(!dr)ucBos(dt);ucKac();for(const p of UC.P){const et=UC.B.own===p&&UC.B.el;if(et&&!p.a)ucHar(p,p.gk?'tasi':'tacb');else if(!et&&(p.a==='tasi'||p.a==='tacb')||p.a==='baraj'&&!UC.H)p.a='';if(dr&&!p.hd){p.tx=p.x+p.vx*.1;p.tz=p.z+p.vz*.1}ucYuru(p,dt)}
 const L=UC.P;for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){const a=L[i],b=L[j],dx=b.x-a.x,dz=b.z-a.z,d=dx*dx+dz*dz;if(d<.68&&d>1e-6){const u=Math.sqrt(d),k=(.825-u)*.5*Math.min(1,dt*8)/u;if(!a.hd){a.x-=dx*k;a.z-=dz*k}if(!b.hd){b.x+=dx*k;b.z+=dz*k}}}
 ucTop(dt)}
function ucTik(ts){UC.raf=0;if(!ucVar()||!M){SES.sus();return}const r=UC.ts?Math.min(.25,(ts-UC.ts)/1000):.016;UC.ts=ts;if(UC.H&&HKA.h!==UC.H.h)ucTemiz();
 /* yavaş telefonda görüntü inceltilir */
 if(r<.2){UC.fps=(UC.fps||r)*.95+r*.05;if(++UC.sy>70&&UC.fps>.027&&UC.R.piksel>.5){UC.R.piksel=Math.max(.5,UC.R.piksel-.2);UC.sy=0}}
 const c=UC.cv;UC.R.boy(c.clientWidth||300,c.clientHeight||170);const H=UC.H,T=UC.TR,dn=!!H&&H.canli&&hkDon();let k=dn?0:H?H.k:[0,1,1.3,2.1][hiz]||1;let L=UC.P,B=UC.B;
 if(T){T.s+=dn?0:r*T.k;let i=UC.KY.findIndex(x=>x.S>=T.s);if(T.s>=T.b||i<0){UC.TR=null;ucBit();if(UC.H===H&&H)UC.H=null;L=UC.P;B=UC.B}else{const o=UC.KY[Math.max(0,i-1)],n=UC.KY[i],w=n.S>o.S?kis((T.s-o.S)/(n.S-o.S),0,1):1,m=(a,b)=>a+(b-a)*w;L=UC.P.map((p,j)=>{const a=o.p[j]||n.p[j],b=n.p[j]||a;if(!a)return p;let dh=b[2]-a[2];dh=Math.atan2(Math.sin(dh),Math.cos(dh));return{no:p.no,sl:p.sl,b:p.b,rk:p.rk,ds:p.ds,x:m(a[0],b[0]),z:m(a[1],b[1]),y:0,h:a[2]+dh*w,ph:m(a[3],b[3]),v:m(a[4],b[4]),a:b[5],at:b[5]===a[5]&&b[6]>a[6]?m(a[6],b[6]):b[6],ay:b[7],vf:b[8],vs:b[9],jk:b[10],li:b[11],ly:b[12],bs:b[13],oa:b[14],oat:b[15],oay:b[16],st:p.st}});const a=o.b,b=n.b;B={x:m(a[0],b[0]),y:m(a[1],b[1]),z:m(a[2],b[2]),d:b[3],a:m(a[4],b[4]),ag:b[5]};UC.Bg=B}}
 else{let q=r*k;while(q>0&&!UC.TR){const s=Math.min(q,.034);ucAdim(s);q-=s}B=UC.B;if(UC.H&&!dn){UC.KY.push({S:UC.S,p:UC.P.map(p=>[p.x,p.z,p.h,p.ph,p.v,p.a,p.at,p.ay,p.vf,p.vs,p.jk,p.li,p.ly,p.bs,p.oa,p.oat,p.oay]),b:[B.x,B.y,B.z,B.d,B.a,ucAgC()]});if(UC.KY.length>900)UC.KY.splice(0,300)}}
 UC.zm=(UC.zm||0)+r*(T?T.k:1);const by=UC.B;if(UC.TR)UC.B=B;const C=ucKam(r);UC.B=by;UC.cos=UC.H&&UC.H.gt?1:Math.max(.06,(UC.cos||0)-r*.5);UC.R.ciz({...C,ag:T?B.ag:ucAgC(),L:T?L.filter(p=>p.no<30):L,top:B,z:UC.zm,cos:UC.cos*.55,olc:UC.olc});ucOrtam(r);ucEt(L);ucKrt();ucBay();
 const durgun=dn||!UC.H;UC.uy=durgun?(UC.uy||0)+r:0;if(!UC.raf&&(UC.uy<1.6||dn&&!durdu||M.bitti&&UC.uy<6))UC.raf=requestAnimationFrame(ucTik)}
/* hakemin elindeki kart */
function ucKrt(){let e=$('.uckt');const k=UC.krt,hk=UC.P.find(p=>p.q===2),v=k&&hk&&UC.S>k.S&&UC.S<k.b;if(!v){if(e)e.remove();return}if(!e){UC.cv.insertAdjacentHTML('afterend','<div class="uckt"></div>');e=$('.uckt')}const c=Math.cos(hk.h),s=Math.sin(hk.h),o=UC.olc||1,x=hk.x-c*.24*o+s*.1,z=hk.z+s*.24*o+c*.1,a=UC.R.yer(x,2.17*o,z),b=UC.R.yer(x,1.17*o,z);if(!a||!b)return;const g=Math.max(7,Math.abs(b[1]-a[1])*.24);e.style.cssText=`left:${a[0].toFixed(1)}px;top:${a[1].toFixed(1)}px;width:${(g*.72).toFixed(1)}px;height:${g.toFixed(1)}px;background:${k.r==='sari'?'#ffd60a':'#f0281e'}`}
/* yan hakemin bayrağı ve ofsayt çizgisi */
function ucBay(){const y=UC.TR?null:UC.P.find(p=>p.q===2&&p.i&&p.a==='bayrak'&&p.at>.2&&p.at<2.6);let e=$('.ucby');if(!y){if(e)e.remove()}else{if(!e){UC.cv.insertAdjacentHTML('afterend','<div class="ucby"></div>');e=$('.ucby')}const o=UC.olc||1,c=Math.cos(y.h),s=Math.sin(y.h),x=y.x-c*.22*o,z=y.z+s*.22*o,a=UC.R.yer(x,2.12*o,z),b=UC.R.yer(x,1.12*o,z);if(a&&b){const g=Math.max(9,Math.abs(b[1]-a[1])*.55);e.style.cssText=`left:${a[0].toFixed(1)}px;top:${a[1].toFixed(1)}px;width:${g.toFixed(1)}px;height:${g.toFixed(1)}px`}}
 const o=UC.of,v=o&&!UC.TR&&UC.S<o.b;let c=$('.ucof');if(!v){if(c)c.remove();return}if(!c){UC.cv.insertAdjacentHTML('afterend','<svg class="ucof" aria-hidden="true"><polygon/><polygon/></svg>');c=$('.ucof')}
 const ser=(x,g)=>{const u=[],w=[];for(let z=-34;z<=34;z+=8.5){const a=UC.R.yer(x-g,.02,z),b=UC.R.yer(x+g,.02,z);if(a&&b){u.push(a);w.unshift(b)}}return u.concat(w).map(q=>q[0].toFixed(1)+','+q[1].toFixed(1)).join(' ')},k=c.children;k[0].setAttribute('points',ser(o.x,.09));k[1].setAttribute('points',ser(o.kx,.09))}
/* topu olanın adı */
function ucEt(L){const e=$('.ucad');if(!e)return;const p=!UC.TR&&(UC.B.own||UC.B.al||UC.son),g=p&&p.q<2&&UC.B&&UC.P.includes(p)&&!(UC.H&&UC.H.gt)&&(!M.bitti||UC.H)&&UC.R.yer(p.x,(p.a==='yat'||p.a==='dus'?.9:2.2)*p.b*(UC.olc||1),p.z);if(!g||g[0]<20||g[0]>UC.R.w-20||g[1]<14){e.hidden=true;return}UC.son=p;e.hidden=false;const a=kisa(p.o.p);if(e.textContent!==a){e.textContent=a;const R=UC.F[p.q];e.style.background=R.a;e.style.color=ustYazi(R.a)}e.style.transform=`translate(-50%,-100%) translate(${g[0].toFixed(1)}px,${g[1].toFixed(1)}px)`}
/* tribün sesi: top kaleye yaklaştıkça yükselir; arada tezahürat */
function ucOrtam(r){const B=UC.B,H=UC.H,dg=durdu&&!H;if(!dg&&!M.bitti){if(H)UC.sn=Math.min(59,UC.sn+r);else UC.sn=Math.min(59,UC.sn+r*60/[0,1.5,.76,.24][hiz]);ucSkor(H&&H.vr?M.sk.map((x,i)=>x+(i===H.q&&H.gt&&!H.vi?1:0)):H&&H.canli&&H.tur==='gol'&&!H.gt?M.sk.map((x,i)=>i===H.q?Math.max(0,x-1):x):null)}
 const y=B?Math.max(0,(Math.abs(B.x)-22)/30):0;SES.ortam(UC.uy>1?0:dg?.2:H&&H.gt?.62:.27+.2*y*(H?1.3:1));UC.tz=(UC.tz===undefined?ucR(9,18):UC.tz)-r;if(UC.tz<0){UC.tz=ucR(24,46);if(!dg&&!M.bitti&&!(H&&H.gt))ucSes(ucSec('ezgi','ezgi2','ritim'),ucR(.28,.45),ucR(-14,14))}}
/* maç ekranı her yenilendiğinde */
function ucGun(){if(!ucVar()||!M)return;ucEsle();if(!UC.B)ucYerles(M.dk?null:{x:0,z:0});if(M.dk!==UC.sdk){if(!UC.sdk&&M.dk)ucSes('duduk',.55,0);UC.sdk=M.dk;UC.sn=0}
 const y=M.ol.slice(UC.oln||0);UC.oln=M.ol.length;
 if(y.length<9)for(const o of y){if(o===UC.gst)continue;const R=o.i>=0?ikiRenk()[o.i][0]:'#fff';if(o.tip==='gol'){if(!o.h||!o.h.gr){ucBan(`GOL! ${o.dk}' ${(o.yazi||'').replace(/^GOL!\s*/,'').slice(0,70)}`,R,4);ucSes(ucEv(o.i)?'gol':'ah',.6,0)}}else if(o.tip==='ofsayt'){if(hiz>1){ucSes('duduk',.4,0);ucBan(o.yazi,R,1.8)}}else if(o.tip==='sari'||o.tip==='kirmizi'){ucSes('duduk',.5,0);ucBan(o.yazi,o.tip==='sari'?'#ffd60a':'#ff3b30');const hk=UC.P.find(p=>p.q===2);if(hk)ucHar(hk,'el')}else if(o.tip==='deg'||o.tip==='sakat'||o.tip==='plan')ucBan(o.yazi,R);else if(o.tip==='devre'){UC.yari=1;ucSes('duduk2',.6,0);ucBan(o.yazi)}else if(o.tip==='son'){ucSes('duduk3',.6,0);ucSes('alkis',.6,0,1,1.4)}}
 if(M.bitti&&!UC.H&&!UC.bt){UC.G=null;ucFaulB();UC.bt=1;const f=M.pen?M.pen[0]-M.pen[1]:M.sk[0]-M.sk[1];for(const p of UC.P)if(p.q<2&&f)ucHar(p,(f>0)===(p.q===0)?ucSec('sev','alkis','yumruk'):p.no%2?'uzul':'bel')}if(!M.bitti)UC.bt=0;ucSkor();ucDon()}
Object.assign(EE,{ucg(){UC.mod=UC.mod===3?2:3;ucKayit();ucKur();if(M&&!HKA.h)guncelle()},uck(){UC.kam=(UC.kam+1)%4;ucKayit();UC.E=null;ucBan(UCKAM[UC.kam],'#fff',1.3);ucDon()},ucss(){const a=SES.degis(),b=$('[data-a=ucss]');if(b){b.innerHTML=a?UCIK.ses:UCIK.sessiz;b.setAttribute('aria-label',a?'Sesi kapat':'Sesi aç')}ucDon()},uct(){UC.tam=UC.tam?0:1;$('.canli').classList.toggle('tam',!!UC.tam);const b=$('[data-a=uct]');if(b){b.setAttribute('aria-label',UC.tam?'Küçült':'Büyüt');b.setAttribute('aria-pressed',!!UC.tam)}ucDon()}});
addEventListener('resize',()=>ucDon());
