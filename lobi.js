// KULÜBE canlı oda: kodla katıl, sırayla draft yap, karşılıklı aynı anda oyna. Bağlantı ag.js, takım paketi ve maç kurulumu arkadas.js.
// Odayı bir kişi yönetir (LB.yon): saat, sıra, maç dakikaları onda işler, bütün durum (LB.D) herkese yayılır. Yöneten düşerse çevrimiçi biri kaldığı yerden devralır (LB.e artar).
// LB.D bölümleri: a ayar{b,n,s,h,f} o oyuncular[{u,a,k,g}] f{f:'bek|dr|haz|mac|bit',id,w tur,bt süre sonu,sm şampiyon} q{S sıra,tur[{ad,m,bay}],y} p seçimler[[sıra,oyuncu]] z hazır{u:1} t paketler r sonuçlar m canlı maçlar
// Canlı maç iki tarafta aynı tohumla adım adım oynanır; m.n izin verilen adım, m.c komutlar [adım, taraf, tür, değer]. Komut iki cihazda aynı adımda işler, sonuç aynı kalır.
const LBS='kulube.lobi',LBA={b:400,n:16,s:30,h:1500,f:'L'},LBH=[[1000,'Hızlı'],[1500,'Normal'],[2300,'Sakin']],LBKR='ABCDEFGHJKLMNPRSTUVYZ23456789';
let LB=null;const lbS={},lbNow=()=>Date.now(),lbSur=()=>typeof CVS==='string'?CVS:'';
const lbI=u=>LB&&LB.D.o?LB.D.o.findIndex(x=>x.u===u):-1,lbBen=()=>lbI(LB.u),lbF=()=>LB&&LB.D.f?LB.D.f.f:'',lbVar_=u=>u===LB.u||(LB.uy[u]&&lbNow()-LB.uy[u].son<11000),lbAd=i=>i>=0&&LB.D.o[i]?LB.D.o[i].a:'?';
const lbKal=bt=>Math.max(0,bt-(LB.yon?0:LB.off)-lbNow()),lbSn=ms=>{const s=Math.ceil(ms/1000);return s>59?Math.floor(s/60)+':'+String(s%60).padStart(2,'0'):s+' sn'};
function lbOku(){try{const d=JSON.parse(localStorage.getItem(LBS));if(d&&d.kod&&lbNow()-d.z<432e5)return d}catch(e){}return null}
function lbKaydet(){if(!LB||!LB.D.f)return;const g=G&&G.dst&&G.dst.lb;try{localStorage.setItem(LBS,JSON.stringify({kod:LB.kod,z:lbNow(),e:LB.e,V:LB.V,D:LB.D,yon:LB.yon,is:LB.is,xk:LB.xk,tak:g?G.tak:LB.tak,takt:g?G.takt:LB.takt}))}catch(e){}LB.ks=lbNow()}

/* ---- odaya giriş ---- */
function lbGir(kod,yeni){const d=G.dst,es=!yeni&&lbOku(),k=es&&es.kod===kod?es:null;
 LB={kod,u:d.u,ad:d.ad,k:UI.lbf||d.k||'GS',e:yeni?1:k?k.e:0,V:k?k.V:{},D:k?k.D:{},yon:0,uy:{},off:0,sh:lbNow(),kr:new Set,bk:[],is:k&&k.is||[],xk:k&&k.xk,tak:k&&k.tak,takt:k&&k.takt||[],yp:new Set,ilk:lbNow(),hb:0,ib:0,al:{}};
 if(yeni){LB.yon=1;LB.D={a:{...LBA,b:d.b||400},o:[{u:LB.u,a:LB.ad,k:LB.k}],f:{f:'bek',id:dsKim(),w:0,bt:0},q:{S:[],tur:[]},p:[],z:{},t:[],r:[],m:[]};for(const s in LB.D)LB.V[s]=1}
 lbDst();LB.ag=AGB.ac(kod,lbGel,(n,e)=>{if(!LB)return;LB.net=n;if(n>0&&!e){LB.sh=Math.max(LB.sh,lbNow()-4000);if(LB.yon)lbHep();LB.ib=0}lbTaze()});LB.t=setInterval(lbDon,200);lbUyanik();lbSenk();UI.ek='dtur';UI.dt='';ciz();scrollTo(0,0)}
/* oyunun içinde kendi oda takımımız: linkli takıma dokunmaz */
function lbDst(){const d=G.dst.lb?G.dst.d0:G.dst;dsKaydet();G.dst={lb:1,d0:d,v:1,u:LB.u,ad:LB.ad,k:LB.k,b:(LB.D.a||LBA).b,o:[],tak:LB.tak,takt:LB.takt,oda:[],trn:[],kup:d.kup};dsKur()}
function lbCik(sil){if(!LB)return;const d=G.dst&&G.dst.d0;lbKaydet();if(sil)try{localStorage.removeItem(LBS)}catch(e){}else if(LB.yon&&LB.ag)LB.ag.yolla({t:'d',u:LB.u,e:LB.e});const a=LB.ag;clearInterval(LB.t);LB=null;for(const k in lbS)delete lbS[k];setTimeout(()=>a&&a.kapa(),400);if(lbKl){try{lbKl.release()}catch(e){}lbKl=null}if(M&&M.lb){M=null;hkBit();hiz=2}kapat();if(d){G.dst=d;dsKur()}UI.ek='dtur'}
/* odayı bitir: yöneten herkes için kapatır, öbürleri yalnız kendisi ayrılır */
function lbKapat(){if(LB.yon)LB.ag.yolla({t:'x',u:LB.u,e:LB.e});else if(lbBen()>=0)lbGon('ayr',0);lbCik(1);UI.lbsl=0}
const lbSilC=()=>`<button class="dg tam" style="margin-top:16px" data-a="lbsil">${UI.lbsl?'Emin misin? Tekrar bas':LB.yon?'Odayı kapat ve sil':'Odadan ayrıl'}</button>`;
let lbKl=null;function lbUyanik(){try{if(LB&&navigator.wakeLock&&!document.hidden)navigator.wakeLock.request('screen').then(k=>{lbKl=k},()=>{})}catch(e){}}
document.addEventListener('visibilitychange',()=>{if(!LB)return;if(document.hidden){LB.gz=lbNow();lbKaydet();if(LB.yon){LB.ag.yolla({t:'d',u:LB.u,e:LB.e});LB.uyku=1}}else{const u=lbNow()-(LB.gz||0);LB.uyku=0;LB.dur=lbNow()+2500;LB.sh=Math.max(LB.sh,lbNow()-3000);LB.ag.uyan(u>4000);LB.ib=0;lbUyanik()}});
addEventListener('pagehide',()=>{if(LB){lbKaydet();if(LB.yon)LB.ag.yolla({t:'d',u:LB.u,e:LB.e})}});

/* ---- mesajlar ---- */
const lbYay=()=>{if(!LB.kr.size)return;const d={};for(const s of LB.kr)d[s]=[LB.V[s],LB.D[s]];LB.kr.clear();LB.ag.yolla({t:'s',u:LB.u,e:LB.e,z:lbNow(),d})};
function lbHep(){for(const s in LB.D)LB.kr.add(s);LB.hb=0}
function lbYaz(...l){for(const s of l){LB.V[s]=(LB.V[s]||0)+1;LB.kr.add(s)}LB.dg=LB.snk=1}
const lbTop=V=>Object.values(V).reduce((a,x)=>a+x,0);
function lbGel(m){if(!LB)return;m=dsBak(m,-4);const u=m.u,s=lbNow();if(typeof u!=='string'||u===LB.u||!/^\w{4,12}$/.test(u))return;
 const y=LB.uy[u]||(LB.uy[u]={}),yeni=!y.son||s-y.son>11000;y.son=s;
 if(m.t==='i'){y.e=m.e;y.sv=m.sv;if(yeni){LB.dg=1;if(LB.yon)LB.hb=0}return}
 if(m.t==='x'){if(m.e>=LB.e&&!LB.yon&&(u===LB.hu||!LB.hu)){lbCik(1);ciz();scrollTo(0,0);bildir('Oda kapatıldı.')}return}
 if(m.t==='d'){y.son=0;if(u===LB.hu&&!LB.yon&&m.e===LB.e)LB.sh=0;LB.dg=1;return}
 if(m.t==='h'||m.t==='s'){if(!(m.e>=1))return;if(m.e<LB.e){if(LB.yon)LB.hb=0;return}
  if(m.e>LB.e){LB.e=m.e;LB.V={};lbYonBirak()}else if(LB.yon){if(u<LB.u)lbYonBirak();else{LB.hb=0;return}}else if(LB.hu&&LB.hu!==u&&s-LB.sh<6000&&u>LB.hu)return;
  LB.hu=u;LB.sh=s;LB.off=m.z-s;const ds=[];
  if(m.t==='s')for(const k in m.d)if('aofqpztrm'.includes(k)&&k.length===1&&m.d[k][0]>(LB.V[k]||0)){if(!lbUy(k,m.d[k][1]))continue;LB.V[k]=m.d[k][0];LB.D[k]=m.d[k][1];ds.push(k)}
  if(m.t==='h'){const e=Object.keys(m.V).filter(k=>m.V[k]>(LB.V[k]||0));if(e.length&&s-(LB.ist||0)>900){LB.ist=s;LB.ag.yolla({t:'k',u:LB.u,s:e})}}
  if(ds.length){LB.dg=1;lbSenk(ds)}return}
 if(m.t==='k'&&LB.yon){for(const k of m.s||[])if(LB.D[k]!==undefined)LB.kr.add(k);return}
 if(m.t==='c'&&LB.yon&&!LB.uyku&&typeof m.i==='string'){if(LB.dur>s)return;const a=u+m.i;let c=LB.yc&&LB.yc[a];if(c===undefined){c=lbIs(u,m.y,m.v)||'';LB.yc=LB.yc||{};LB.yc[a]=c;const k=Object.keys(LB.yc);if(k.length>500)for(const q of k.slice(0,250))delete LB.yc[q]}LB.ag.yolla({t:'r',u:LB.u,h:u,i:m.i,m:c});return}
 if(m.t==='r'&&m.h===LB.u){const i=LB.bk.findIndex(b=>b.i===m.i);if(i>=0){LB.bk.splice(i,1);if(m.m===LBE)lbEski();else if(m.m)bildir(m.m);LB.dg=1}}}
/* gelen bölüm biçimce doğru mu */
function lbUy(k,v){const say=x=>Number.isInteger(x),A=Array.isArray(v);if('oprtm'.includes(k)?!A:!v||typeof v!=='object'||A)return 0;
 if(k==='a')return v.b>=50&&v.b<=5000&&say(v.n)&&v.n>=14&&v.n<=20&&v.s>=5&&v.h>=300&&['L','E'].includes(v.f);
 if(k==='o'){if(v.length>8||v.some(x=>!/^\w{4,12}$/.test(x.u)||!dsTem(x.a)||!lbKulV(x.k)))return 0;for(const x of v)x.a=dsTem(x.a);return 1}
 if(k==='f')return['bek','dr','haz','mac','bit'].includes(v.f)&&/^\w{4,12}$/.test(v.id)&&typeof v.bt==='number';
 if(k==='p')return v.every(x=>say(x[0])&&G.oy[x[1]]);
 if(k==='q')return Array.isArray(v.S)&&Array.isArray(v.tur)&&v.S.every(say)&&v.tur.every(t=>Array.isArray(t.m)&&t.m.every(m=>say(m[0])&&say(m[1])));
 if(k==='t'){try{for(const T of v)if(T){const j=JSON.stringify(T);if(!LB.yp.has(j)){dsDenet(T);LB.yp.add(j)}}return 1}catch(e){console.warn(e);return 0}}
 if(k==='m')return v.length<=4&&v.every(x=>say(x.j)&&say(x.n)&&x.n<200&&Array.isArray(x.c)&&Array.isArray(x.sk));
 if(k==='r')return v.every(x=>say(x.a)&&say(x.b)&&Array.isArray(x.sk)&&Array.isArray(x.gol));
 return 1}
const lbKulV=k=>typeof k==='string'&&LSIRA.some(u=>onLig(u).includes(k));
/* yönetene istek; cevap gelene kadar tekrar gönderilir */
function lbGon(y,v){if(!LB)return;if(LB.yon){const c=lbIs(LB.u,y,v);if(c)bildir(c);lbYay();if(LB.snk){LB.snk=0;lbSenk()}lbTaze();return}const i=dsKim();LB.bk.push({i,y,v,z:lbNow(),n:0});LB.ag.yolla({t:'c',u:LB.u,i,y,v})}
function lbYonBirak(){if(LB.yon){LB.yon=0;for(const k in lbS)delete lbS[k];LB.dg=1}}
function lbDevral(){const o=LB.off;LB.yon=1;LB.e++;LB.off=0;LB.hu=LB.u;const n=lbNow(),f=LB.D.f;f.bt=Math.max(n+5000,f.bt-o);for(const m of LB.D.m||[]){m.bt=Math.max(n+1500,(m.bt||0)-o)}for(const s in LB.D)LB.V[s]=(LB.V[s]||0)+1;lbHep();LB.dg=1}

/* ---- yönetenin işleri ---- */
const lbAlan=()=>{const s={};for(const [i,p] of LB.D.p||[])s[p]=i;return s},lbKad=i=>(LB.D.p||[]).filter(x=>x[0]===i).map(x=>G.oy[x[1]]),lbPara=i=>LB.D.a.b-topla(lbKad(i),p=>p.fy);
/* draft sırası: her turda tersine döner */
const lbSira=n=>{const S=LB.D.q.S,k=S.length,t=Math.floor(n/k),i=n%k;return S[t%2?k-1-i:i]};
/* bu oyuncu neden seçilemez; en ucuz oyuncularla kadroyu tamamlayacak para hep kalır */
let lbUc=null;function lbUcuz(){const n=LB.D.p.length+LB.D.f.id;if(lbUc&&lbUc.n===n)return lbUc;const a=lbAlan(),l=Object.values(G.oy).filter(p=>a[p.i]===undefined).sort((x,y)=>x.fy-y.fy),z=l[Math.min(l.length-1,LB.D.o.length*LB.D.a.n)].fy,kl=l.filter(p=>p.pos[0]==='GK');return lbUc={n,a,z,k:kl[Math.min(kl.length-1,LB.D.o.length)].fy}}
function lbNeden(i,p){const A=LB.D.a,U=lbUcuz(),l=lbKad(i),k=A.n-l.length;if(!p)return'Oyuncu bulunamadı.';if(U.a[p.i]!==undefined)return`${lbAd(U.a[p.i])} aldı.`;if(k<1)return'Kadron dolu.';const kl=p.pos[0]==='GK'||l.some(q=>q.pos[0]==='GK');if(!kl&&k<2)return'Son hakkın, kaleci seçmelisin.';const rz=kl?(k-1)*U.z:U.k+(k-2)*U.z,q=lbPara(i)-rz;return p.fy>q+.001?`Bütçen yetmiyor. Kalan yerleri de doldurman gerek, en çok ${para(Math.max(0,q))} verebilirsin.`:''}
/* kadronun açık mevkileri */
function lbAcik(l){const h=D['4-2-3-1'].map(x=>x[0]);for(const p of l){let j=h.indexOf(p.pos[0]);if(j<0)j=h.findIndex(m=>p.pos.includes(m));if(j>=0)h.splice(j,1)}return h}
function lbOtoSec(i){const l=lbKad(i),k=LB.D.a.n-l.length,h=lbAcik(l),U=lbUcuz(),B=Object.values(G.oy).filter(p=>U.a[p.i]===undefined).sort((a,b)=>b.ca-a.ca),py=lbPara(i)-k*U.z;let e=null;
 const yd=['CB','CM','ST','GK','LW','RB','AM','LB','RW','DM'].filter(m=>l.filter(p=>p.pos[0]===m).length<2),w=h.length+Math.max(0,k-h.length)*.3;for(const m of new Set(h.length?h:yd)){const c=B.filter(p=>p.pos[0]===m&&p.fy<=Math.max(U.z*1.5,py/w*(h.length?1.5:.45))&&!lbNeden(i,p));if(!c[0])continue;const s=c[0].ca-(c[LB.D.o.length+2]||{ca:c[0].ca-6}).ca+Math.random()*.6;if(!e||s>e[0])e=[s,c[0]]}
 return e?e[1]:B.find(p=>!lbNeden(i,p))}
/* takımını göndermeyenin hazır kadrosu */
function lbPak(i){const o=LB.D.o[i],l=lbKad(i);let e=null;for(const d of['4-2-3-1','4-3-3','4-4-2','3-5-2'])if(D[d]){const c=[],x=Array(11).fill(null),k=new Set;let s=0;D[d].forEach((y,j)=>l.forEach(p=>c.push([p.ca*alisk(p,y[0]),j,p])));c.sort((a,b)=>b[0]-a[0]);for(const [v,j,p] of c)if(!x[j]&&!k.has(p.i)){x[j]=p;k.add(p.i);s+=v}if(!e||s>e[0]+3)e=[s,d,x]}
 const x=e[2].map(p=>p.i);return{u:o.u,a:o.a,k:o.k,b:LB.D.a.b,o:x.concat(l.map(p=>p.i).filter(q=>!x.includes(q))),t:{d:e[1]},p:[]}}
const lbTurAd=n=>n===4?'Çeyrek final':n===2?'Yarı final':'Final';
function lbFik(){const d=LB.D,n=d.o.length,S=d.q.S,q=[...S],o=[];if(d.a.f==='L'){if(n%2)q.push(-1);const N=q.length,dv=n===2?3:n<=4?2:1;let w=0;for(let z=0;z<dv;z++)for(let i=0;i<N-1;i++){const m=[];for(let j=0;j<N/2;j++){const a=q[j],b=q[N-1-j];if(a>=0&&b>=0)m.push((z+(j?0:i))%2?[b,a]:[a,b])}o.push({ad:n===2?`${w+1}. maç`:`${w+1}. hafta`,m});w++;q.splice(1,0,q.pop())}d.q={S,tur:o}}
 else{const B=n>4?8:n>2?4:2,by=B-n,y=[];for(let i=0;i<B/2;i++)y.push([q.shift(),null]);for(let i=by;i<B/2;i++)y[i][1]=q.shift();if(B===8&&by===2)[y[1],y[2]]=[y[2],y[1]];d.q={S,y,tur:[lbTurE(y)]}}}
const lbTurE=y=>({ad:lbTurAd(y.length),m:y.filter(x=>x[1]!==null),bay:y.filter(x=>x[1]===null).map(x=>x[0])});
const LBE='Oyun sürümünüz farklı. Eski olan kendini yeniliyor, bekleyin.';
/* odaya sürüm yüzünden giremeyen: eskiyse kendini yeniler, yeniyse karşının yenilenmesini bekleyip tekrar dener */
function lbEski(){const l=LB;cvGun({don:{y:'kat',kod:l.kod,f:l.k},izin:()=>LB===l&&lbBen()<0}).then(r=>{if(r===1||LB!==l)return;bildir('Odayı kuranın oyunu eski, yenilenmesi bekleniyor. Olmazsa uygulamayı kapatıp açsın.');setTimeout(()=>{if(LB===l)l.gi=0},7000)})}
/* güncelleme yenilemesinden sonra kaldığı odaya döner */
function lbGeri(){let o=null;try{o=JSON.parse(sessionStorage.getItem('kulube.don'));sessionStorage.removeItem('kulube.don')}catch(e){}if(!o||G)return 0;dsGir();ciz();if(o.y==='don'&&lbOku())E.lbdon();else if(o.y==='kat'&&lbKulV(o.f)&&G.dst.ad){UI.lbf=o.f;lbGir(o.kod,0)}return 1}
function lbIs(u,y,v){const d=LB.D,F=d.f,i=lbI(u),s=lbNow();
 if(y==='gir'){const a=dsTem(v&&v.a),k=v&&v.k;if(!a||!lbKulV(k))return'Bilgilerin eksik.';if(v.vs!==lbSur()){if(u!==LB.u&&F.f==='bek')cvGun({don:{y:'don',kod:LB.kod,f:LB.k},izin:()=>LB&&lbF()==='bek'});return LBE}if(i>=0){if(d.o[i].g){delete d.o[i].g;lbYaz('o')}return''}if(F.f!=='bek')return'Oyun başlamış. İzleyici olarak girdin.';if(d.o.length>=8)return'Oda dolu.';if(d.o.some(x=>x.k===k))return'Bu formayı başkası aldı, başka bir forma seç.';d.o.push({u,a:d.o.some(x=>x.a===a)?a.slice(0,15)+' '+(d.o.length+1):a,k});lbYaz('o');return''}
 if(i<0)return'';
 if(y==='ayr'){if(F.f==='bek')d.o.splice(i,1);else d.o[i].g=1;lbYaz('o');return''}
 if(y==='sec'){if(F.f!=='dr'||lbSira(d.p.length)!==i)return'Sıra sende değil.';const p=G.oy[v],n=lbNeden(i,p);if(n)return n;lbAl(i,p.i);return''}
 if(y==='hzr'){if(F.f!=='haz')return'';try{const T=dsDenet(v),l=new Set(lbKad(i).map(p=>p.i));if(T.o.length!==l.size||T.o.some(q=>!l.has(q)))return'Kadron uyuşmuyor, sayfayı yenile.';T.u=u;T.a=d.o[i].a;T.k=d.o[i].k;T.b=d.a.b;d.t=d.o.map((_,q)=>q===i?T:d.t[q]||null);if(!d.z[u]){d.z[u]=1;lbYaz('z')}lbYaz('t')}catch(e){console.warn(e);return'Taktiğin okunamadı, başka bir diziliş dene.'}return''}
 if(y==='hz0'){if(F.f==='haz'&&d.z[u]){delete d.z[u];lbYaz('z')}return''}
 if(F.f!=='mac'||!Array.isArray(v))return'';const m=d.m.find(x=>x.j===v[0]),q=m?m.a===i?0:m.b===i?1:-1:-1;if(q<0||m.d==='x'&&y!=='tmm')return'';
 if(y==='tmm'){if(v[1]===m.n)m.h[q]=1;return''}if(y==='dev'){if(m.d==='h'||m.d==='b'){m.h[q]=1;lbYaz('m')}return''}
 if(y==='emr'){const x=lbEmT(v[1],v[2]);if(x===undefined||m.c.length>150)return'Bu değişiklik yapılamadı.';m.c.push([m.n,q,v[1],x]);lbOyn(lbSim(m),m);lbYaz('m')}return''}
/* maç komutu denetimi */
function lbEmT(t,x){const n=Number.isInteger;if(t==='mt')return Array.isArray(x)&&typeof x[0]==='string'&&(x[0] in TAK0)&&takUy(x[0],x[1])?[x[0],x[1]]:undefined;if(t==='h')return typeof x==='string'&&(HML[x]||x.slice(0,2)==='p:')?x:undefined;
 if(t==='d')return Array.isArray(x)&&x.length<6&&x.every(q=>Array.isArray(q)&&n(q[0])&&n(q[1]))?x:undefined;if(t==='y')return Array.isArray(x)&&n(x[0])&&n(x[1])?[x[0],x[1]]:undefined;if(t==='z')return Array.isArray(x)&&(x[0]==='h'&&D[x[1]]||x[0]==='s'&&(!x[1]||DS[x[1]]))?[x[0],x[1]]:undefined;
 if(t==='o')return Array.isArray(x)&&x.length<=12?x.filter(g=>g&&['tut','yuk','kur'].includes(g.t)&&n(g.a)).map(g=>({t:g.t,a:g.a,b:n(g.b)?g.b:0})):undefined}
function lbAl(i,p){const d=LB.D;d.p.push([i,p]);if(d.p.length>=d.o.length*d.a.n){d.f.f='haz';d.f.w=0;d.f.bt=0;d.z={};d.t=[];lbFik();lbYaz('q','z','t')}else d.f.bt=lbNow()+d.a.s*1000+800;lbYaz('p','f')}
function lbBasla(){const d=LB.D,n=d.o.length,S=d.o.map((_,i)=>i);if(n<2)return bildir('Başlamak için en az iki kişi gerekli.');for(let i=n-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[S[i],S[j]]=[S[j],S[i]]}
 d.f={f:'dr',id:dsKim(),w:0,bt:lbNow()+d.a.s*1000+6000};d.q={S,tur:[]};d.p=[];d.z={};d.t=[];d.r=[];d.m=[];lbYaz('f','q','p','z','t','r','m')}
function lbTur(){const d=LB.D,T=d.q.tur[d.f.w];d.t=d.o.map((_,i)=>d.t[i]||lbPak(i));for(const k in lbS)delete lbS[k];d.m=T.m.map(([a,b],i)=>({j:d.r.length+i,a,b,e:d.a.f==='E'?1:0,n:0,sk:[0,0],dk:0,c:[],d:'b',bt:lbNow()+15000,h:[0,0],ot:[0,0]}));d.f.f='mac';d.z={};lbYaz('t','m','f','z')}
function lbTurBit(){const d=LB.D,F=d.f;for(const m of d.m)d.r.push(m.s);d.m=[];const L=d.r;F.w++;F.bt=0;
 if(d.a.f==='E'){const y=d.q.y.map(([a,b])=>{if(b===null)return a;const r=L.find(x=>x.tur===F.w-1&&x.a===a&&x.b===b);return r.g?b:a});if(y.length===1){F.f='bit';F.sm=y[0]}else{const z=[];for(let i=0;i<y.length;i+=2)z.push([y[i],y[i+1]]);d.q.y=z;d.q.tur.push(lbTurE(z));F.f='haz'}}
 else if(F.w>=d.q.tur.length){F.f='bit';F.sm=dsPuan({t:d.o},{L},()=>1)[0].i}else F.f='haz';d.z={};lbYaz('r','m','q','f','z')}

/* ---- maçın adım adım oynanışı: yönetende de izleyende de aynı kod ---- */
const lbK=()=>({id:LB.D.f.id,t:LB.D.t});
function lbMacK(m){const x=dsMac(lbK(),m);x.lb=1;x.j=m.j;x.nn=0;x.cn=0;return x}
const lbSim=m=>lbS[m.j]||(lbS[m.j]=(x=>{lbYur(x,m,m.n);return x})(lbMacK(m)));
/* sırası gelen komutları işle */
function lbOyn(x,m){let n=0;while(x.cn<m.c.length&&m.c[x.cn][0]<=x.nn){const [,q,t,v]=m.c[x.cn++];try{lbUyg(x,q,t,v)}catch(e){console.warn('komut',e)}n++}return n}
function lbYur(x,m,n){lbOyn(x,m);while(x.nn<n&&!x.bitti){dakika(x);x.nn++;lbOyn(x,m)}}
const lbTal=(k,i)=>{const e={kur:['Kurulum',KRM],tuz:['Pres tuzağı',TZK],tyn:['Tuzak tarafı',TYN],tet:['Tuzak zamanı',TET]}[k];if(e)return`${e[0]}: ${k==='kur'||k==='tuz'?e[1][i][0]:e[1][i]}`;for(const f in TAL)for(const t of TAL[f])if(t[0]===k)return`${t[1]}: ${t[2][i]}`;return k==='ment'?MENT[i]:k==='oyun'?OYUN[i]:k};
function lbUyg(x,q,t,v){const s=x.s[q],r=x.s[1-q];let y='';if(t==='a'){s.oto=v;return}
 if(t==='mt'){if(s.tak[v[0]]===v[1])return;s.tak[v[0]]=v[1];if(s.takB)delete s.takB[v[0]];gucHesap(x);y=lbTal(v[0],v[1])}else if(t==='h'){if(!hamle(x,s,v))return;y=krA(v)}else if(t==='d'){for(const [c,g] of v)degistir(x,q,c,g)}
 else if(t==='y'){const a=s.xi.find(z=>z.p.i===v[0]),b=s.xi.find(z=>z.p.i===v[1]);if(!a||!b||a===b||a.s==='GK'||b.s==='GK')return;yerDeg(a,b);gucHesap(x);y=`${kisa(a.p)} ile ${kisa(b.p)} yer değiştirdi`}
 else if(t==='z'){if(!s.xi.every(z=>z.xy))return;macDiz(x,s,v[0],v[1]);y=v[0]==='h'?`diziliş ${v[1]}`:`savunma dizilişi ${v[1]||'aynı'}`}
 else if(t==='o'){const e=s.ozg||[];s.ozg=v.filter(g=>s.xi.some(z=>z.p.i===g.a)&&(g.t==='kur'||r.xi.some(z=>z.p.i===g.b)));s.ozgB=null;gucHesap(x);const g=s.ozg.find(g=>!e.some(h=>h.t===g.t&&h.a===g.a&&h.b===g.b));if(!g)return;const ad=i=>kisa(x.s.flatMap(z=>z.xi).find(z=>z.p.i===i).p);y=g.t==='tut'?`${ad(g.a)}, ${ad(g.b)} için markajda`:g.t==='yuk'?`${ad(g.a)}, ${ad(g.b)} üstüne gidiyor`:`oyun ${ad(g.a)} üzerinden`}
 if(y)olay(x,'plan',q,`${tAd(s.k)}: ${y}.`)}
const lbSah=y=>y.some(o=>o.sah);
function lbMacDon(m,s){const x=lbSim(m),P=[m.a,m.b],on=P.map(i=>!LB.D.o[i].g&&lbVar_(LB.D.o[i].u));if(m.d==='x')return;
 /* bağlantısı kopan takımın değişikliklerini yardımcısı yapar */
 for(const q of[0,1]){if(on[q])m.ot[q]=0;else if(!m.ot[q])m.ot[q]=s;const o=!on[q]&&s-m.ot[q]>20000?1:0;if(!!x.s[q].oto!==!!o){m.c.push([m.n,q,'a',o]);lbOyn(x,m);lbYaz('m')}}
 const hz=on.every((v,q)=>!v||m.h[q]);if(m.d==='b'||m.d==='h'||m.d==='s'){if(s>=m.bt||hz&&on.some(v=>v)||m.d!=='b'&&!on.some(v=>v)){m.d='o';m.bt=s+(hz?250:0);m.h=[0,0];lbYaz('m')}return}
 if(s<m.bt)return;const n=x.ol.length;lbYur(x,m,m.n+1);m.n=x.nn;m.sk=[...x.sk];m.dk=x.dk;const y=x.ol.slice(n);m.h=[0,0];
 if(x.bitti){m.d='x';m.bt=s+(lbSah(y)?44000:5000);m.s={j:m.j,a:m.a,b:m.b,tur:LB.D.f.w,sk:[...x.sk],g:x.pen?+(x.pen[0]<x.pen[1]):x.sk[0]===x.sk[1]?-1:+(x.sk[0]<x.sk[1]),gol:x.ol.filter(o=>o.tip==='gol').map(o=>[o.i,o.p%1e6,o.dk]),is:x.s.map(q=>[q.is.top,q.is.sut,+q.is.xg.toFixed(2)]),...(x.pen?{pen:x.pen}:{}),...(x.uzt?{uzt:1}:{})}}
 else if(y.some(o=>o.tip==='devre')){m.d='h';m.bt=s+(x.uzt?25000:45000)+(lbSah(y)?22000:0)}else if(lbSah(y)){m.d='s';m.bt=s+44000}else m.bt=s+LB.D.a.h;lbYaz('m')}
function lbYonet(s){const d=LB.D,F=d.f;
 if(F.f==='dr'){const i=lbSira(d.p.length),o=d.o[i],k=F.bt-s,yok_=o.g||!lbVar_(o.u);if(k<-1500||yok_&&d.a.s*1000+800-k>4000&&k<d.a.s*1000-3000){const p=lbOtoSec(i);if(p)lbAl(i,p.i)}}
 else if(F.f==='haz'){const w=d.o.filter(o=>!o.g&&!d.z[o.u]&&(lbVar_(o.u)||s-((LB.uy[o.u]||{}).son||LB.ilk)<30000));if(!w.length)lbTur()}
 else if(F.f==='mac'){for(const m of d.m)lbMacDon(m,s);if(d.m.every(m=>m.d==='x'&&(s>=m.bt||[m.a,m.b].every((i,q)=>m.h[q]||d.o[i].g||!lbVar_(d.o[i].u)))))lbTurBit()}}

/* ---- saat: bağlantı, yönetim, izlenen maç ---- */
function lbDon(){if(!LB)return;const s=lbNow(),n=LB.net>0;
 if(n&&s-LB.ib>4000){LB.ib=s;LB.ag.yolla({t:'i',u:LB.u,e:LB.e,sv:lbTop(LB.V)});const g=Object.values(LB.uy).filter(y=>s-y.son<11000).length;if(g!==LB.gs){LB.gs=g;LB.dg=1}}
 if(LB.yon&&n&&!LB.uyku&&!(LB.dur>s)){lbYonet(s);lbYay();if(LB.snk){LB.snk=0;lbSenk()}if(s-LB.hb>2500){LB.hb=s;LB.ag.yolla({t:'h',u:LB.u,e:LB.e,z:s,V:LB.V})}}
 if(!LB.yon&&n){for(const b of LB.bk)if(s-b.z>1800){b.z=s;if(++b.n>12){LB.bk=LB.bk.filter(x=>x!==b);bildir('Bağlantı zayıf, tekrar dene.')}else LB.ag.yolla({t:'c',u:LB.u,i:b.i,y:b.y,v:b.v})}
  if(LB.D.f&&LB.D.o&&s-LB.sh>10000&&!document.hidden&&!(LB.dur>s)&&s-LB.ilk>7000){const b=lbBen(),ben_=[LB.e,lbTop(LB.V)],o=Object.keys(LB.uy).filter(u=>s-LB.uy[u].son<9000&&lbI(u)>=0&&!LB.D.o[lbI(u)].g);if(b>=0&&!o.some(u=>{const y=LB.uy[u],f=(y.sv||0)-ben_[1],e=(y.e||0)-ben_[0]||(Math.abs(f)>40?f:0);return e>0||!e&&lbI(u)<b}))lbDevral()}
  if(LB.D.f&&LB.V.f&&lbBen()<0&&lbF()==='bek'&&LB.gi!==LB.D.f.id&&LB.ad){LB.gi=LB.D.f.id;lbGon('gir',{a:LB.ad,k:LB.k,vs:lbSur()})}}
 lbDraftB(s);lbHazB(s);lbMacG(s);lbSaat();if(LB.dg){LB.dg=0;lbTaze()}if(s-(LB.ks||0)>4000)lbKaydet()}
/* süre biterken istek listemden seç */
function lbDraftB(s){if(lbF()!=='dr')return;const n=LB.D.p.length,i=lbBen();if(i<0||lbSira(n)!==i||LB.ss===LB.D.f.id+n||lbKal(LB.D.f.bt)>1300)return;LB.ss=LB.D.f.id+n;const p=LB.is.map(x=>G.oy[x]).find(q=>q&&!lbNeden(i,q))||lbOtoSec(i);if(p)lbGon('sec',p.i)}
/* hazır dedikten sonra değişen taktik kendiliğinden gider */
function lbHazB(s){if(lbF()!=='haz'||s-(LB.hs||0)<1500||!LB.D.z[LB.u]||LB.bk.length)return;LB.hs=s;if(dsEksik())return;const j=JSON.stringify(dsPaket(4));if(LB.hp&&LB.hp!==j){LB.hp=j;lbGon('hzr',JSON.parse(j))}}
/* yeni gelen durumu oyuna işle */
function lbSenk(ds){const d=LB.D,F=d.f;if(!F||!G||!G.dst||!G.dst.lb)return;const i=lbBen();if(d.a)G.dst.b=d.a.b;
 if(i>=0&&d.o[i].k!==G.dst.k){LB.k=G.dst.k=d.o[i].k;dsKur()}if(d.p){const l=i<0?[]:lbKad(i).map(p=>p.i),v=new Set(l);for(const p of dsBen())if(!v.has(p.i))p.t='';for(const x of l)G.oy[x].t=G.kulup;G.dst.o=l;LB.al=lbAlan();LB.is=LB.is.filter(x=>LB.al[x]===undefined)}
 if(F.f==='haz'&&i>=0&&LB.xk!==F.id&&d.p.length===d.o.length*d.a.n){LB.xk=F.id;LB.hp='';const T=lbPak(i);G.tak={...TAK0,d:T.t.d,ment:2,tempo:1,pres:1,oyun:0,idman:0,xi:T.o.slice(0,11)}}
 if(F.f==='bit'&&F.sm!=null&&LB.kup!==F.id){LB.kup=F.id;const D0=G.dst.d0;if(D0.sonK!==F.id&&d.o[F.sm]){D0.sonK=F.id;const a=d.o[F.sm].a;D0.kup[a]=(D0.kup[a]||0)+1;try{localStorage.setItem(DSK,JSON.stringify(D0))}catch(e){}}}
 const fz=F.id+F.f+F.w;if(LB.fz!==fz){const ilk=!LB.fz;LB.fz=fz;if(F.f==='mac'&&d.t.length&&d.m.length){const m=d.m.find(m=>m.a===i||m.b===i);if(m&&!(M&&M.lb&&M.j===m.j&&M.fi===F.id)&&!(m.d==='x'&&ilk))return lbMacAc(m)}if(!(M&&M.lb)){kapat();UI.ek='dtur';ciz();if(!ilk)scrollTo(0,0)}}
 if(F.f==='mac'&&M&&M.lb&&M.bitti&&LB.D.m.some(m=>m.j!==M.j&&(m.a===i||m.b===i)))lbMacAc(d.m.find(m=>m.a===i||m.b===i));
 if(F.f==='dr'){const n=d.p.length;if(LB.sn!==n){LB.sn=n;if(lbSira(n)===i){bildir('Sıra sende, oyuncunu seç!');try{SES.ac();SES.cal('duduk2',.35);navigator.vibrate&&navigator.vibrate(120)}catch(e){}}}}}

/* ---- izlenen canlı maç ---- */
function lbMacAc(m){const i=lbBen();clearTimeout(zaman);kapat();if(HKA.h)hkBit();try{M=lbMacK(m)}catch(e){console.warn(e);M=null;return}M.fi=LB.D.f.id;M.bi=m.a===i?0:m.b===i?1:-1;digerleri=[];UI.msekme='anlatim';UI.mts='h';durdu=true;hiz=1;LB.ms=0;LB.tm=-1;LB.ksx='';if(m.n>0)lbYur(M,m,Math.max(0,m.n-1));cizMac();scrollTo(0,0)}
function lbMacG(s){if(!M||!M.lb)return;const k=LB.mm,m=lbF()==='mac'&&LB.D.f.id===M.fi&&LB.D.m.find(x=>x.j===M.j)||(k&&k.j===M.j&&k.fi===M.fi&&k.d==='x'?k:null);if(!m){if(!M.bitti){M=null;hkBit();hiz=2;ciz()}else lbKum();return}m.fi=M.fi;
 LB.mm=m;if(HKA.h){if(m.n-M.nn>3)hkGec();return lbKum()}
 if(M.nn<m.n&&!M.bitti){if(s<LB.ms)return;const k=m.n-M.nn;if(k>4)lbYur(M,m,m.n-1);durdu=false;const n=M.ol.length;lbYur(M,m,M.nn+1);const y=M.ol.slice(n),g=y.some(o=>o.tip==='gol'),h=hkBul(y)||(ucVar()?ucKartH(y):null),f=M,d=()=>{if(M!==f||!LB)return;LB.ms=lbNow()+(m.n-M.nn>1?250:0);guncelle(g)};lbDuy(y);if(g&&!$('#pencere').hidden)bildir(y.find(o=>o.tip==='gol').yazi);if(!h)return d();hkOyna(h.h,hkMs[1],d);return kumCiz()}
 const c=M.cn<m.c.length?M.ol.length:-1;if(c>=0&&lbOyn(M,m)){lbDuy(M.ol.slice(c));guncelle();const w=$('#pencere');if(!w.hidden&&w.querySelector('[data-a^="mts:"]'))ayniY(mtakAc)}
 const dr=(m.d==='h'||m.d==='b')&&!M.bitti;if(dr!==durdu&&!M.bitti){durdu=dr;guncelle()}
 if((m.d==='s'||m.d==='x')&&LB.tm!==m.n&&M.bi>=0){LB.tm=m.n;lbGon('tmm',[m.j,m.n])}lbKum()}
/* değişiklikler iki tarafa da kısa bilgi olarak düşer */
function lbDuy(y){const o=y.filter(o=>o.i>=0&&(o.tip==='plan'||o.tip==='deg')).pop();if(o)bildir((o.tip==='deg'?tAd(M.s[o.i].k)+': ':'')+o.yazi)}
function lbEmir(t,x){const m=LB&&LB.mm;if(!m||!M||M.bi<0||M.bitti)return;lbGon('emr',[M.j,t,x])}
function lbKum(){const k=$('#kum');if(!k||!LB)return;const m=LB.mm,b=M.bi,D_=(a,i,ad,c='',n='')=>`<button class="dg ${c}" data-a="${a}">${IKON[i]}<span>${ad}</span>${n===''?'':`<i aria-label="${n} hakkın var">${n}</i>`}</button>`;let h;
 if(M.bitti)h=HKA.h?'<button class="dg ana" data-a="hkgec">Pozisyonu geç</button>':'<button class="dg ana" data-a="macson">Odaya dön</button>';
 else{const dr=m&&(m.d==='h'||m.d==='b')&&!HKA.h,hz=dr&&b>=0&&m.h[b],bs=HKA.h?D_('hkgec','bit','Geç'):dr?b<0?`<div class="lbd">Ara <b class="lb-ms"></b></div>`:hz?`<div class="lbd">Rakip bekleniyor <b class="lb-ms"></b></div>`:D_('lbdev','oyn',`Hazırım <b class="lb-ms"></b>`,'ana'):m&&m.d==='s'?'<div class="lbd">Rakip pozisyonu izliyor</div>':'<div class="lbd"><b>CANLI</b></div>';
  h=bs+(b>=0?D_('mdeg','transfer','Değiştir','',5-M.s[b].deg)+D_('mtak','taktik','Taktik'):D_('lbciz','kis','Oda'))}
 if(k._h!==h){k._h=h;k.innerHTML=h}const e=k.querySelector('.lb-ms');if(e&&m){const y=lbSn(lbKal(m.bt));if(e.textContent!==y)e.textContent=y}}
const lbDig=()=>`<table>${(LB&&LB.D.m||[]).map(m=>`<tr><td style="text-align:right;width:38%">${esc(lbAd(m.a))}</td><td style="text-align:center"><b>${m.sk[0]} - ${m.sk[1]}</b><br><span class="mv">${m.d==='x'?'Bitti':m.d==='h'?'Ara':m.dk+"'"}</span></td><td class="sl" style="width:38%">${esc(lbAd(m.b))}</td></tr>`).join('')}</table>`;

/* ---- ekranlar ---- */
const lbKod=k=>k.slice(0,3)+' '+k.slice(3),lbDav=()=>DS_AD+'#l='+LB.kod;
/* giriş: oda kur ya da kodla katıl */
function lbGirC(){const d=G.dst,e=lbOku(),g=UI.lbk||'';if(!AGB.var())return'<div class="pn"><h2>Canlı oda</h2><p class="orta">Bu tarayıcı canlı odayı desteklemiyor. Aşağıdaki linkli yolu kullanın.</p></div>';if(self.claude&&self.claude.use)return`<div class="pn"><h2>Canlı oda</h2><p>Canlı oda yalnız açık linkte çalışır: <b>${DS_AD}</b></p></div>`;
 return `<div class="pn"><h2>Canlı oda</h2><p class="sol">Oda kur, kodu arkadaşlarına at. Sırayla oyuncu seçin, taktiğinizi kurun, aynı anda karşılıklı oynayın. 2-8 kişi.</p>${e&&e.D.f&&e.kod!==g?`<button class="dg ana tam" data-a="lbdon" style="margin-bottom:14px">Odana dön (${lbKod(e.kod)})</button><button class="dg tam" style="margin:-6px 0 14px" data-a="lbunut">${UI.lbsl?'Emin misin? Tekrar bas':'Bu odayı sil'}</button>`:''}<div class="suz"><label class="alan">Adın<input id="lb-ad" maxlength="18" autocomplete="off" value="${esc(d.ad||dsTem(UI.td))}"></label><label class="alan">Forman<select id="lb-kul">${lbKulO(d.k||UI.lbf||'')}</select></label></div>${g?`<button class="dg ana tam" style="margin-top:12px" data-a="lbkat">${lbKod(g)} odasına katıl</button><button class="bag" data-a="lbkb">Başka oda</button>`:`<button class="dg ana tam" style="margin-top:12px" data-a="lbkur">Oda kur</button><div class="lbk"><input id="lb-kod" maxlength="80" autocomplete="off" autocapitalize="characters" aria-label="Oda kodu" placeholder="Oda kodu"><button class="dg" data-a="lbkat">Katıl</button></div>`}</div>`}
const lbKulO=s=>KITA.flatMap(q=>q[1]).flatMap(ulkL).map(u=>`<optgroup label="${ulA(u)}, ${esc(UB[u].lig)}">${onLig(u).map(k=>`<option value="${k}" ${k===s?'selected':''}>${esc(onTk(k).ad)}</option>`).join('')}</optgroup>`).join('');
const lbNokta=u=>`<i class="lbn ${lbVar_(u)?'':'yok'}" aria-label="${lbVar_(u)?'çevrimiçi':'bağlı değil'}"></i>`;
const lbKisi=(o,ek='')=>`<div class="rkoy"><div class="lbo">${arma(o.k,1)}<div><b>${lbNokta(o.u)}${esc(o.a)}${o.u===LB.u?' (sen)':''}</b><small>${o.g?'Ayrıldı':ek||esc(onTk(o.k).ad)}</small></div></div>`;
const lbSec=(id,L,s)=>`<select id="lb-${id}">${L.map(x=>`<option value="${x[0]}" ${x[0]===s?'selected':''}>${x[1]}</option>`).join('')}</select>`;
const lbLig=n=>[['L',n===2?'3 maçlık seri':'Lig'],['E',n===2?'Tek maç':n<5?'Yarı finalli turnuva':'Çeyrek finalli turnuva']];
function lbBekC(){const d=LB.D,a=d.a,n=d.o.length,y=LB.yon;return `<div class="iki"><div class="sec"><div class="pn lbkd"><h2>Oda kodu</h2><div class="kd">${lbKod(LB.kod)}</div><button class="dg ana tam" data-a="lbdav">Arkadaşlarını davet et</button></div>
 <div class="pn"><h2>Odadakiler (${n}/8)</h2>${d.o.map(o=>lbKisi(o)+(y&&o.u!==LB.u?`<button class="dg" data-a="lbat:${o.u}">Çıkar</button>`:'')+'</div>').join('')}${lbBen()<0?`<div class="lbk"><select id="lb-kl2" aria-label="Forman">${lbKulO(LB.k)}</select><button class="dg ana" data-a="lbgirt">Katıl</button></div>`:''}</div></div>
 <div class="sec"><div class="pn"><h2>Kurallar</h2>${y?`<div class="suz"><label class="alan">Bütçe (mn €)<input id="lb-b" inputmode="numeric" value="${a.b}"></label><label class="alan">Kadro${lbSec('n',[14,16,18,20].map(x=>[x,x+' oyuncu']),a.n)}</label><label class="alan">Seçme süresi${lbSec('s',[15,30,45,60,90].map(x=>[x,x+' saniye']),a.s)}</label><label class="alan">Maç temposu${lbSec('h',LBH,a.h)}</label></div><label class="alan" style="margin-top:10px">Nasıl oynansın${lbSec('f',lbLig(n),a.f)}</label><button class="dg ana tam" style="margin-top:14px" data-a="lbbas" ${n<2?'disabled':''}>${n<2?'Arkadaşın bekleniyor':'Draftı başlat'}</button>`:`<table>${[['Bütçe',a.b+' milyon €'],['Kadro',a.n+' oyuncu'],['Seçme süresi',a.s+' saniye'],['Maç temposu',(LBH.find(x=>x[0]===a.h)||LBH[1])[1]],['Nasıl oynansın',lbLig(n).find(x=>x[0]===a.f)[1]]].map(r=>`<tr><td>${r[0]}</td><td><b>${r[1]}</b></td></tr>`).join('')}</table><p class="sol" style="margin-top:12px">Odayı kuran kişi başlatınca draft açılır.</p>`}</div></div></div>`}
/* draft */
const lbHt=m=>m==='GK'?0:/CB|LB|RB/.test(m)?1:/DM|CM|AM/.test(m)?2:3,lbMv=p=>`<span class="mvr h${lbHt(p.pos[0])}">${MK[p.pos[0]]}</span>`,lbRk=i=>{const t=onTk(LB.D.o[i].k);return parlak(t.r1)<45?t.r2:t.r1};
function lbUstC(){const d=LB.D,n=d.p.length,i=lbBen(),k=d.o.length,s=lbSira(n),t=Math.floor(n/k)+1,N=k*d.a.n,l=[];for(let j=1;j<Math.min(k*2+2,N-n);j++){if((n+j)%k===0)l.push(`<span class="tb">${t+Math.floor((n%k+j)/k)}. tur</span>`);const q=lbSira(n+j);l.push(`<span class="${q===i?'ben':''}">${arma(d.o[q].k,1)}${q===i?'Sen':esc(lbAd(q))}</span>`)}let g=0;if(i>=0&&s!==i)for(let j=1;j<N-n;j++)if(lbSira(n+j)===i){g=j;break}const z=d.p[n-1],y=z&&G.oy[z[1]];
 return `<div class="lbs ${s===i?'ben':''}" style="--tk:${lbRk(s)}"><div>${arma(d.o[s].k,1)}<span><small>Tur ${t}, ${n+1}/${N}${g?`, sana ${g} seçim`:''}</small><b>${s===i?'Sıra sende':esc(lbAd(s))+' seçiyor'}</b></span></div><b class="lb-ds"></b><i class="lb-cz"></i></div><div class="lbsy">${l.join('')||'<span>Son seçim</span>'}</div>${y?`<div class="lbsn" style="--tk:${lbRk(z[0])}">${arma(d.o[z[0]].k,1)}<div><b>${esc(y.n)}</b><small>${z[0]===i?'Sen aldın':esc(lbAd(z[0]))+' aldı'}, ${MK[y.pos[0]]}, ${para(y.fy)}</small></div>${gucR(y.ca)}</div>`:''}`}
function lbBnC(){const i=lbBen();if(i<0)return'<p class="sol">İzleyicisin.</p>';const l=lbKad(i),h=lbAcik(l),s={};for(const m of h)s[m]=(s[m]||0)+1;return `<div class="bil b3"><div><b>${para(Math.max(0,lbPara(i)))}</b>Kalan</div><div><b>${l.length}/${LB.D.a.n}</b>Oyuncu</div><div><b>${l.length?Math.round(topla(l,p=>p.ca)/l.length):'-'}</b>Kadro ortalaması</div></div>${h.length?`<p class="kucuk"><span class="sol">İlk 11 için eksik:</span> ${Object.keys(s).map(m=>MK[m]+(s[m]>1?' x'+s[m]:'')).join(', ')}</p>`:'<p class="iyi kucuk">İlk 11 tamam, yedekleri topla.</p>'}`}
/* seçilenleri sahaya dizer: lbAcik ile aynı sıra. Boş yere dokununca o mevki listelenir */
function lbSahC(i){const l=i<0?[]:lbKad(i),Y=D['4-2-3-1'],h=Y.map(()=>null),yd=[];for(const p of l){let j=Y.findIndex((y,q)=>!h[q]&&y[0]===p.pos[0]);if(j<0)j=Y.findIndex((y,q)=>!h[q]&&p.pos.includes(y[0]));if(j>=0)h[j]=p;else yd.push(p)}
 return `<div class="lbp">${Y.map((y,j)=>{const p=h[j];return `<button class="${p?'':'bos'}" data-a="${p?'oyuncu:'+p.i:'lbmv:'+y[0]}" style="left:${y[1]*.84+8}%;top:${kis(94-y[2]*.92,7,91)}%"><span>${p?Math.round(p.ca):MK[y[0]]}</span><em>${p?esc(kisa(p)):'Boş'}</em></button>`}).join('')}</div>${yd.length?`<div class="lbyd">${yd.map(p=>`<button data-a="oyuncu:${p.i}">${lbMv(p)}${esc(kisa(p))} <b>${Math.round(p.ca)}</b></button>`).join('')}</div>`:''}`}
/* draft tahtası: satır tur, sütun hoca */
function lbThtC(){const d=LB.D,k=d.o.length,n=d.p.length,S=d.q.S,K=S.map(i=>d.p.filter(x=>x[0]===i));return `<div class="lbta"><table><thead><tr><th></th>${S.map(i=>`<th>${arma(d.o[i].k,1)}${i===lbBen()?'Sen':esc(lbAd(i))}</th>`).join('')}</tr></thead><tbody>${Array.from({length:Math.min(d.a.n,Math.floor(n/k)+2)},(_,t)=>`<tr><td>${t+1}</td>${S.map((i,j)=>{const x=K[j][t];if(!x)return `<td><div class="${n<k*d.a.n&&lbSira(n)===i&&t===Math.floor(n/k)?'sira_':''}"><b>&nbsp;</b></div></td>`;const p=G.oy[x[1]];return `<td data-a="oyuncu:${p.i}" style="cursor:pointer"><div class="h${lbHt(p.pos[0])}"><b>${esc(kisa(p))}</b><small>${MK[p.pos[0]]} ${Math.round(p.ca)}, ${para(p.fy)}</small></div></td>`}).join('')}</tr>`).join('')}</tbody></table></div>`}
const lbSnC=()=>LB.D.p.slice(-7).reverse().map(([i,p])=>`<div class="rkoy lbr">${lbMv(G.oy[p])}<div data-a="oyuncu:${p}"><b class="ad_">${esc(G.oy[p].n)}</b><small>${arma(LB.D.o[i].k,1)}${esc(lbAd(i))}, ${para(G.oy[p].fy)}</small></div>${gucR(G.oy[p].ca)}</div>`).join('')||'<p class="sol">Henüz seçim yok.</p>';
const lbSat=p=>{const i=lbBen(),a=LB.al[p.i],s=lbF()==='dr'&&i>=0&&lbSira(LB.D.p.length)===i,v=LB.is.includes(p.i),n=i>=0&&a===undefined?lbNeden(i,p):'',t=p.t0&&G.tk[p.t0];return `<div class="rkoy lbr ${a!==undefined?'lbal':''}">${lbMv(p)}<div data-a="oyuncu:${p.i}"><b class="ad_">${esc(p.n)}</b><small><em class="${n?'kotu':''}">${para(p.fy)}</em>, ${yas(p)} yaş${p.pos.length>1?', '+p.pos.slice(1).map(m=>MK[m]).join(' '):''}${t?', '+esc(t.ad):''}</small></div>${gucR(p.ca)}${a!==undefined?`<small>${esc(lbAd(a))} aldı</small>`:`${i<0?'':`<button class="dg lby" data-a="lbist:${p.i}" aria-pressed="${v}" aria-label="${v?'İstek listemden çıkar':'İstek listeme ekle'}">${v?'★':'☆'}</button>`}${s?`<button class="dg ${n?'':'ana'}" data-a="lbsec:${p.i}">Seç</button>`:''}`}</div>`};
function lbListe(){if(DSF.is===2)return lbSahC(lbBen());if(DSF.is===3)return lbThtC();const a=DSF.ad.toLocaleLowerCase('tr'),mx=parseFloat(DSF.mx)||0,l=(DSF.is?LB.is.map(i=>G.oy[i]):Object.values(G.oy)).filter(p=>(LB.al[p.i]===undefined||a)&&(!a||p.n.toLocaleLowerCase('tr').includes(a))&&(!DSF.mv||p.pos.includes(DSF.mv))&&(!mx||p.fy<=mx));if(!DSF.is)l.sort({pah:(x,y)=>y.fy-x.fy||y.ca-x.ca,ucuz:(x,y)=>x.fy-y.fy||y.ca-x.ca,genc:(x,y)=>yas(x)-yas(y)||y.ca-x.ca}[DSF.sr]||((x,y)=>y.ca-x.ca));return `${l.slice(0,DSF.n).map(lbSat).join('')||`<p class="sol">${DSF.is?'İstek listen boş. Yıldıza basarak oyuncu ekle, süren biterse ilk uygun olan seçilir.':'Oyuncu bulunamadı.'}</p>`}${l.length>DSF.n?'<button class="dg" style="margin-top:12px" data-a="dsdaha">Daha fazla göster</button>':''}`}
function lbDrC(){const s=DSF.is||0;return `<div class="iki"><div class="sec"><div class="pn lbyp"><div id="lb-u">${lbUstC()}</div><div id="lb-b_">${lbBnC()}</div></div><div class="pn"><div class="sg">${['Oyuncular','İstek listem','Kadrom','Tahta'].map((x,j)=>`<button data-a="lblis:${j}" aria-pressed="${s===j}">${x}</button>`).join('')}</div>${s>1?'':`${mvS('lbmv',DSF.mv,1)}<div class="lbf"><label class="alan">İsim<input id="ds-ad" autocomplete="off" value="${esc(DSF.ad)}" placeholder="Oyuncu ara"></label><label class="alan">En çok €<input id="ds-mx" inputmode="decimal" placeholder="mn" value="${esc(DSF.mx)}"></label><label class="alan">Sırala<select id="ds-sr">${[['guc','Güç'],['pah','Pahalı'],['ucuz','Ucuz'],['genc','Genç']].map(x=>`<option value="${x[0]}" ${DSF.sr===x[0]?'selected':''}>${x[1]}</option>`).join('')}</select></label></div>`}<div id="ds-son" style="margin-top:10px">${lbListe()}</div></div></div><div class="sec"><div class="pn"><h2>Son seçilenler</h2><div id="lb-s_">${lbSnC()}</div></div></div></div>`}
const lbKadC=i=>{const l=lbKad(i).sort((a,b)=>SIRA.indexOf(a.pos[0])-SIRA.indexOf(b.pos[0])||b.ca-a.ca);return l.map(p=>`<div class="rkoy"><div data-a="oyuncu:${p.i}" style="cursor:pointer;flex:1"><b>${esc(p.n)}</b><small>${mvY(p)}, ${yas(p)} yaş, ${para(p.fy)}</small></div>${gucR(p.ca)}</div>`).join('')||'<p class="sol">Henüz oyuncu yok.</p>'};
function lbHerC(){const d=LB.D,b=lbBen(),i=UI.lbt!=null&&d.o[UI.lbt]?+UI.lbt:Math.max(0,b);return `<div class="tns">${d.o.map((o,j)=>`<button data-a="lbtk:${j}" aria-pressed="${j===i}">${j===b?'Benim':esc(o.a)}</button>`).join('')}</div><div class="pn"><h2>${esc(lbAd(i))}</h2><p class="sol">${lbKad(i).length} oyuncu, ${para(Math.max(0,lbPara(i)))} kaldı</p>${lbKadC(i)}</div>`}
/* turlar, puan durumu, sonuçlar */
function lbTabC(){const d=LB.D,K={t:d.o},r=d.r||[];if(!r.length)return'';const gk={};for(const m of r)for(const g of m.gol){const a=(g[0]?m.b:m.a)+','+g[1];gk[a]=(gk[a]||0)+1}const kr=Object.keys(gk).sort((a,b)=>gk[b]-gk[a]).slice(0,5);
 return `${d.a.f==='L'?`<div class="pn"><h2>Puan durumu</h2><table><thead><tr><th>Takım</th><th>O</th><th>G</th><th>B</th><th>M</th><th>Av</th><th>P</th></tr></thead><tbody>${dsPuan(K,{L:r},()=>1).map((q,i)=>`<tr class="${d.o[q.i].u===LB.u?'ben':''}"><td>${i+1}. ${esc(lbAd(q.i))}</td><td>${q.o}</td><td>${q.g}</td><td>${q.b}</td><td>${q.m}</td><td>${q.a-q.y}</td><td><b>${q.p}</b></td></tr>`).join('')}</tbody></table></div>`:''}<div class="pn"><h2>Sonuçlar</h2>${[...r].reverse().map(m=>`<div class="rkoy"><div style="flex:1"><b>${esc(lbAd(m.a))}</b> <b class="iyi">${m.sk[0]} - ${m.sk[1]}</b> <b>${esc(lbAd(m.b))}</b><small>${esc((d.q.tur[m.tur]||{}).ad||'')}${m.pen?`, penaltılar ${m.pen[0]}-${m.pen[1]}`:m.uzt?', uzatmada':''}${m.gol.length?'. '+m.gol.map(g=>`${esc(kisa(G.oy[g[1]]))} ${g[2]}'`).join(', '):''}</small></div></div>`).join('')}</div>${kr.length?`<div class="pn"><h2>Gol krallığı</h2><table>${kr.map(a=>{const[t,p]=a.split(',').map(Number);return `<tr><td>${esc(G.oy[p].n)} <span class="mv">${esc(lbAd(t))}</span></td><td><b>${gk[a]}</b></td></tr>`}).join('')}</table></div>`:''}`}
function lbHazC(){const d=LB.D,i=lbBen(),T=d.q.tur[d.f.w]||{ad:'',m:[]},z=d.z[LB.u],bm=T.m.find(m=>m.includes(i)),e=i<0?'':dsEksik(),bk=LB.bk.some(b=>b.y==='hzr');return `<div class="iki"><div class="sec"><div class="pn"><h2>${esc(T.ad)}</h2>${T.m.map(m=>`<div class="lbes ${m.includes(i)?'ben':''}"><span>${arma(d.o[m[0]].k,1)}<b>${esc(lbAd(m[0]))}</b></span><em>-</em><span><b>${esc(lbAd(m[1]))}</b>${arma(d.o[m[1]].k,1)}</span></div>`).join('')}${(T.bay||[]).map(b=>`<p class="sol">${esc(lbAd(b))} rakipsiz tur atladı.</p>`).join('')}
 ${i<0?'':`${e?`<p class="orta">${e}</p>`:''}<div class="iks" style="margin-top:12px"><button class="dg" data-a="git:taktik">Taktiğimi kur</button><button class="dg ${z||bk?'':'ana'}" data-a="${z?'lbhz0':'lbhaz'}">${z?'Hazırsın, geri al':bk?'Gönderiliyor…':'Hazırım'}</button></div>${bm?`<button class="bag" data-a="lbtk:${bm[0]===i?bm[1]:bm[0]}">Rakibinin kadrosuna bak</button>`:'<p class="sol">Bu tur maçın yok, öbür maçları izleyebilirsin.</p>'}`}</div>
 <div class="pn"><h2>Kim hazır</h2>${d.o.map(o=>lbKisi(o,d.z[o.u]?'Hazır':'Taktiğini kuruyor')+(d.z[o.u]?'<b class="iyi">✓</b>':'')+'</div>').join('')}${LB.yon?'<button class="dg tam" style="margin-top:12px" data-a="lbzor">Beklemeden başlat</button>':''}</div></div><div class="sec">${lbTabC()}</div></div>`}
function lbMacC(){const d=LB.D,i=lbBen();return `<div class="iki"><div class="sec"><div class="pn"><h2>${esc((d.q.tur[d.f.w]||{}).ad||'')}</h2>${d.m.map(m=>`<div class="rkoy"><div style="flex:1"><b>${esc(lbAd(m.a))}</b> <b class="iyi">${m.sk[0]} - ${m.sk[1]}</b> <b>${esc(lbAd(m.b))}</b><small>${m.d==='x'?'Bitti':m.d==='h'?'Devre arası':m.d==='b'?'Başlamak üzere':m.dk+'. dakika'}</small></div>${m.d==='x'?'':`<button class="dg ana" data-a="lbizle:${m.j}">${m.a===i||m.b===i?'Maçına dön':'İzle'}</button>`}</div>`).join('')}<p class="sol kucuk" style="margin-top:10px">Bütün maçlar bitince sıradaki tur açılır.</p></div></div><div class="sec">${lbTabC()}</div></div>`}
function lbBitC(){const d=LB.D,s=d.o[d.f.sm];return `<div class="pn" style="text-align:center">${s?arma(s.k):''}<div class="kd" style="font-size:32px">${d.o.length===2?'Kazanan':'Şampiyon'} ${esc(lbAd(d.f.sm))}</div>${LB.yon?'<div class="iks" style="margin-top:12px"><button class="dg" data-a="lbtek">Aynı kadrolarla tekrar</button><button class="dg ana" data-a="lbyen">Yeni draft</button></div>':'<p class="sol" style="margin-top:8px">Rövanşı odayı yöneten başlatır.</p>'}</div><div class="iki" style="margin-top:16px"><div class="sec">${lbTabC()}</div></div>`}
function lbHtml(){const d=LB.D,f=lbF(),t=G.tk[G.kulup]||onTk(G.kulup),dr=f==='dr',S=!f||f==='bek'?[['dtur','Oda','kis']]:dr?[['dtur','Draft','transfer'],['dher','Takımlar','kadro']]:[['dtur','Oda','kis'],...(lbBen()>=0?[['taktik','Taktik','taktik']]:[]),['dher','Takımlar','kadro']];renk(t.r1,t.r2);if(!S.some(x=>x[0]===UI.ek))UI.ek='dtur';
 const net=!(LB.net>0)?'Bağlanıyor…':!f?'Oda aranıyor…':LB.yon?'Odayı sen yönetiyorsun':`${d.o.filter(o=>lbVar_(o.u)).length}/${d.o.length} kişi bağlı`,ic=UI.ek==='taktik'?EK.taktik():UI.ek==='dher'?lbHerC():!f?`<div class="pn"><h2>${lbKod(LB.kod)}</h2><p>${lbNow()-LB.ilk>15000?'Odada kimse bulunamadı. Kodu kontrol et, odayı kuran kişinin oyunu açık olmalı.':'Oda aranıyor…'}</p><button class="dg" data-a="dscik">Geri</button></div>`:{bek:lbBekC,dr:lbDrC,haz:lbHazC,mac:lbMacC,bit:lbBitC}[f]()+lbSilC();
 return `<div class="oyun"><header class="ust"><div class="ustic">${arma(G.kulup)}<div class="usa"><h1>${f?lbKod(LB.kod):'Canlı oda'}</h1><p id="lb-net">${net}</p></div><button class="dg" data-a="dscik">Çık</button></div></header>${navC(S)}<main>${smgC(UI.ek)}${ic}</main></div>`}
function lbCiz(){const h=lbHtml();$('#uyg').innerHTML=h;LB.hx=h;LB.fzc=lbF();lbSaat()}
/* durum değişince: yalnız değişen yeri tazele, yazı yazanı ve taktik kuranı bölme */
function lbTaze(){if(!LB||!G||!G.dst||!G.dst.lb||M)return;if(lbF()!==LB.fzc)return ciz();const A=document.activeElement,yz=A&&/^(INPUT|SELECT|TEXTAREA)$/.test(A.tagName);if(UI.ek==='taktik'){const n=$('#lb-net');if(n)n.textContent=`${LB.D.o.filter(o=>lbVar_(o.u)).length}/${LB.D.o.length} kişi bağlı`;return}
 if(lbF()==='dr'&&UI.ek==='dtur'&&$('#lb-u')){const p=(q,h)=>{const e=$(q);if(e&&e._h!==h){e._h=h;e.innerHTML=h}};p('#lb-u',lbUstC());p('#lb-b_',lbBnC());p('#lb-s_',lbSnC());p('#ds-son',lbListe());return lbSaat()}
 if(yz)return;const h=lbHtml();if(h!==LB.hx){const y=scrollY;$('#uyg').innerHTML=h;LB.hx=h;scrollTo(0,y)}lbSaat()}
function lbSaat(){if(lbF()!=='dr')return;const e=$('.lb-ds');if(!e)return;const k=lbKal(LB.D.f.bt),y=lbSn(k),t=LB.D.a.s*1000;if(e.textContent!==y)e.textContent=y;e.classList.toggle('az',k<8000);const c=$('.lb-cz');if(c)c.style.width=Math.min(100,k/t*100)+'%'}
function lbAyar(e){const m=/^lb-([bnshf])$/.exec(e.target.id);if(!m||!LB||!LB.yon||lbF()!=='bek')return;const a=LB.D.a,v=e.target.value;if(m[1]==='f')a.f=v==='E'?'E':'L';else if(m[1]==='b'){if(e.type!=='change')return;a.b=kis(Math.round(parseFloat(v.replace(',','.')))||400,50,5000);e.target.value=a.b}else a[m[1]]=+v;lbYaz('a');lbYay();G.dst.b=a.b}
document.addEventListener('change',lbAyar);
const lbForm=()=>{const d=G.dst,a=dsTem($('#lb-ad').value),k=$('#lb-kul').value;if(!a){bildir('Önce adını yaz.');return 0}d.ad=a;UI.lbf=k;dsKaydet();return 1};
/* davet linki ya da kod */
const lbKodO=s=>{const m=/[#&?]l=(\w{6})/i.exec(s)||/^\s*(\w{3})\s*(\w{3})\s*$/.exec(s);if(!m)return'';const k=(m[1]+(m[2]||'')).toUpperCase();return[...k].every(c=>LBKR.includes(c))?k:''};
function lbHash(){const k=lbKodO(location.hash);if(!k||!/^#l=/i.test(location.hash))return 0;try{history.replaceState(null,'',location.pathname+location.search)}catch(e){}if(LB){if(LB.kod===k)return 1;lbCik()}if(!G||!G.dst)dsGir();M=null;UI.lbk=k;UI.ek='dtur';UI.dt='';ciz();scrollTo(0,0);return 1}
Object.assign(EE,{lbkur(){if(!lbForm())return;let kod='';const r=crypto.getRandomValues(new Uint32Array(6));for(const x of r)kod+=LBKR[x%LBKR.length];lbGir(kod,1)},
lbkat(){const kod=UI.lbk||lbKodO($('#lb-kod').value);if(!kod)return bildir('Kod 6 harf ve rakamdan oluşur.');if(!lbForm())return;UI.lbk='';lbGir(kod,0)},lbkb(){UI.lbk='';ciz()},lbsil(){if(!UI.lbsl){UI.lbsl=1;setTimeout(()=>{UI.lbsl=0},6000);const y=scrollY;ciz();return scrollTo(0,y)}lbKapat();ciz();scrollTo(0,0);bildir('Oda silindi, yenisini kurabilirsin.')},
/* geri dönmeden sil: oda bizimse içeride bekleyenlere de haber gider */
lbunut(){if(!UI.lbsl){UI.lbsl=1;setTimeout(()=>{UI.lbsl=0},6000);return ciz()}UI.lbsl=0;const e=lbOku();try{localStorage.removeItem(LBS)}catch(x){}if(e&&e.yon){const u=G.dst.u,a=AGB.ac(e.kod,()=>{},n=>{if(n>0){a.yolla({t:'x',u,e:e.e});setTimeout(()=>a.kapa(),1500)}});setTimeout(()=>a.kapa(),15000)}ciz();bildir('Oda silindi, yenisini kurabilirsin.')},
lbgirt(){LB.k=$('#lb-kl2').value;lbGon('gir',{a:LB.ad,k:LB.k,vs:lbSur()})},lbdon(){const e=lbOku();if(!e)return ciz();const i=e.D.o?e.D.o.find(x=>x.u===G.dst.u):null;UI.lbf=i?i.k:$('#lb-kul').value;if(!G.dst.ad)G.dst.ad=i?i.a:'Hoca';lbGir(e.kod,0)},
lbdav(){const l=lbDav();if(navigator.share)navigator.share({title:'Kulübe',text:`Kulübe odama katıl, kod: ${lbKod(LB.kod)}`,url:l}).catch(()=>{});else dsPay('Davet et',l)},lbat(u){const i=lbI(u);if(LB.yon&&i>0&&lbF()==='bek'){LB.D.o.splice(i,1);lbYaz('o');lbTaze()}},
lbbas(){if(LB.yon&&lbF()==='bek'){const A=document.activeElement;if(A&&A.id==='lb-b')A.blur();lbBasla();lbYay();lbSenk();ciz();scrollTo(0,0)}},lbsec(i){kapat();lbGon('sec',+i)},lbist(i){i=+i;LB.is=LB.is.includes(i)?LB.is.filter(x=>x!==i):LB.is.concat(i);lbTaze()},lblis(v){DSF.is=+v;DSF.n=30;const y=scrollY;ciz();scrollTo(0,y)},lbmv(m){DSF.mv=m;if(DSF.is>1)DSF.is=0;DSF.n=30;const y=scrollY,x=($('.mvk')||{}).scrollLeft||0;ciz();scrollTo(0,y);const e=$('.mvk'),b=e&&e.querySelector('[aria-pressed=true]');if(e){e.scrollLeft=x;if(b&&(b.offsetLeft<e.scrollLeft||b.offsetLeft+b.offsetWidth>e.scrollLeft+e.clientWidth))e.scrollLeft=b.offsetLeft-e.clientWidth/2}},lbtk(i){UI.lbt=+i;UI.ek='dher';ciz();scrollTo(0,0)},
lbhaz(){const e=dsEksik();if(e)return bildir(e);const p=dsPaket(4);LB.hp=JSON.stringify(p);lbGon('hzr',p);lbTaze()},lbhz0(){lbGon('hz0',0)},lbzor(){if(LB.yon&&lbF()==='haz'){lbTur();lbYay();lbSenk();lbTaze()}},lbdev(){if(LB.mm)lbGon('dev',[LB.mm.j])},
lbizle(j){const m=LB.D.m.find(m=>m.j===+j);if(m)lbMacAc(m)},lbciz(){UI.ek='dtur';M=null;hkBit();hiz=2;ciz()},
lbyen(){if(!LB.yon)return;const d=LB.D;d.o=d.o.filter(o=>!o.g);d.f={f:'bek',id:dsKim(),w:0,bt:0};d.p=[];d.m=[];d.r=[];d.z={};d.t=[];d.q={S:[],tur:[]};lbYaz(...Object.keys(d));lbYay();lbSenk();ciz()},
lbtek(){if(!LB.yon)return;const d=LB.D;LB.xk=d.f.id=dsKim();d.f.f='haz';d.f.w=0;delete d.f.sm;d.r=[];d.m=[];d.z={};d.q.S=[...d.q.S.slice(1),d.q.S[0]];lbFik();lbYaz('f','r','m','z','q');lbYay();lbSenk();ciz()}});
