// KULÜBE istatistik motoru. Her maç dakikasında pas, ikili mücadele, baskı, koşu üretir; oranlar talimatlardan, yerleşimden ve oyuncu özelliklerinden gelir.
// Kendi tohumunu kullanır: maçın sonucuna dokunmaz. x.ia: oyuncunun maçı, s.ia: takımın maçı, M.sl: bütün şutlar, s.ag: pas ağı.
// Sezon kaydı G.ist={p:{id:toplam}, m:[{h,d,c,g,s,t:[ev,dep],u:şutlar,p:bizim maçların oyuncuları}]}
const OI={dk:0,pas:1,pi:2,ry:3,ryi:4,ileri:5,kilit:6,xa:7,net:8,orta:9,oi:10,cal:11,ci:12,iki:13,ik:14,hava:15,hk:16,kap:17,ara:18,uzak:19,blok:20,kaz:21,kayip:22,bas:23,faul:24,fk:25,sut:26,isb:27,xg:28,kurt:29,ks:30,psx:31,yen:32,kos:33,sprint:34,kutu:35,gol:36,as:37,mac:38,not:39},ON_=40;
const TI={top:0,pas:1,pi:2,ry:3,ryi:4,son:5,soni:6,ileri:7,uzun:8,ui:9,orta:10,oi:11,kutu:12,giris:13,iki:14,ik:15,hava:16,hk:17,cal:18,ci:19,kap:20,ara:21,uzak:22,blok:23,kaz:24,onde:25,ppn:26,ppd:27,bas:28,faul:29,kor:30,ofs:31,sut:32,isb:33,ici:34,xg:35,net:36,gol:37,sari:38,kir:39,kos:40,yl:41,yo:42,yr:43,kurt:44,psx:45},TN_=46;
const isBos=n=>new Array(n).fill(0),isX=x=>x.ia||(x.ia=isBos(ON_)),isT=s=>s.ia||(s.ia=isBos(TN_));
/* mevkiye göre paylar: pas veren, pas alan, çalım, orta, yerde savunma, pas arası, hava, top kazanma, baskı, uzaklaştırma, ceza sahası, rakip yarıda oynama, km */
const ISW={GK:[2.6,1.7,0,0,.05,.1,.1,1,0,.8,0,.01,5.2],CB:[6.2,5,.15,.05,2.7,2.4,4,3.3,1.3,5,.25,.27,9.9],RB:[5.3,5.1,.9,2.6,2.8,2,1.6,2.8,2,2,.4,.55,10.7],LB:[5.3,5.1,.9,2.6,2.8,2,1.6,2.8,2,2,.4,.55,10.7],DM:[6.6,6.1,.4,.1,3,2.6,1.9,3.6,2.6,1.5,.2,.48,11],CM:[6.2,6,.8,.5,2.3,1.8,1.3,3,3,.6,.7,.57,11.4],AM:[4.6,5.1,2,.9,1.1,.9,.8,1.6,2.8,.2,1.5,.72,11.1],RW:[3.7,4.6,3.2,3,1.3,.9,.7,1.7,2.6,.3,2.2,.74,10.9],LW:[3.7,4.6,3.2,3,1.3,.9,.7,1.7,2.6,.3,2.2,.74,10.9],ST:[2.2,3.4,1.5,.3,1,.5,3.6,1,2.8,.3,4,.78,10.3]};
/* takımın o anki ağırlıkları: kadro ya da talimat değişince ve beş dakikada bir yenilenir */
const ISK=new WeakMap;
function isAg(s,r,dk){const o=ISK.get(s),im=s.xi.length+'|'+s.xi.reduce((a,x)=>a*7+x.p.i|0,0)+'|'+(dk/5|0);if(o&&o.im===im)return o;const T=k=>yok(s.tak[k],TAK0[k])-1,ort=q=>topla(s.xi,x=>x.s==='GK'?0:oz(x.p,q))/Math.max(1,s.xi.length-1),L=s.xi.map(x=>{const w=ISW[x.s],y=yatay(s,x),yn=yn_(y),g=[(oz(x.p,2)+6)/18,1,(oz(x.p,4)+4)/16,(oz(x.p,3)+4)/16,(oz(x.p,5)+6)/18,(oz(x.p,14)+6)/18,(oz(x.p,7)+4)/16,(oz(x.p,14)+oz(x.p,11))/26,(oz(x.p,15)+4)/16,1,(oz(x.p,14)+4)/16];return{x,yn,y,w:w.slice(0,11).map((v,i)=>v*(i<2&&x.s!=='GK'&&T('yon')&&yn===(T('yon')<0?0:2)?1.35:1)*(x.s==='GK'?1:g[i])),ry:w[11],km:w[12]}}),t=isBos(11);for(const e of L)e.w.forEach((v,i)=>t[i]+=v);
 const N={im,L,t,pas:ort(2),yer:ort(14),hiz:ort(8),kaf:ort(7),cal:ort(15)};ISK.set(s,N);return N}
const yn_=x=>x<36?0:x>64?2:1;
const isSec=(A,j,r,h)=>{let t=A.t[j]-(h?h.w[j]:0),z=r()*t;for(const e of A.L){if(e===h)continue;z-=e.w[j];if(z<0)return e}return A.L[A.L.length-1]};
const isTam=(v,r)=>Math.floor(v)+(r()<v%1?1:0);
const isTo=M=>{const k=M.h+M.d;let a=G.sezon*131+(M.dk||0)*7919;for(let i=0;i<k.length;i++)a=a*31+k.charCodeAt(i)|0;return tohum(a)};
/* bir dakika: topa sahip takım oynar, öbürü savunur */
function istDk(M){const i=M.top;if(i==null)return;const s=M.s[i],r=M.s[1-i];if(s.xi.length<7||r.xi.length<7)return;const R=isTo(M),A=isAg(s,r,M.dk),B=isAg(r,s,M.dk),a=isT(s),b=isT(r),T=(q,k)=>yok(q.tak[k],TAK0[k])-1,t=k=>T(s,k),u=k=>T(r,k),us=s.or&&r.or?kis(s.or/r.or,.7,1.4):1;
 a[0]++;for(const [q,Z] of[[s,A],[r,B]]){const c=.94+.05*T(q,'tempo')+.05*T(q,'pres')+(q===r?.06:0),I=isT(q);for(const e of Z.L){const x=isX(e.x),m=e.km/90*100*c*(.9+.2*R())*(e.x.s==='GK'?1:.82+.0022*e.x.kon);x[0]++;x[33]+=m;I[40]+=m;if(R()<e.km/90*(.9+oz(e.x.p,8)/28)*c*1.25)x[34]++}}
 /* paslar */
 const n=isTam(10.4*(1-t('pas')*.13)*(1+t('tempo')*.05)*(s.tak.oyun===1?1.08:s.tak.oyun===2?.9:1)*(1-u('pres')*.05)*(.85+.3*R()),R),bs=.857+(A.pas-12.6)*.011-t('pas')*.035-t('tempo')*.012-u('pres')*.022-Math.max(0,t('cik'))*.012,kay=(s.tak.ment-2)*.045-u('pres')*.045-u('hat')*.02+t('hat')*.02+(s.tak.oyun===2?-.05:0)+(us-1)*.18,lp=.088*(1+t('pas')*.5+Math.max(0,t('cik'))*.3-(s.tak.oyun===1?.2:0)),pp=18.5*(1-u('pres')*.36)*(1-u('hat')*.07)*(1-u('kay')*.09)*(1-u('mud')*.03)*(1-(B.cal-12.5)*.015)*(1+(A.pas-12.6)*.02);
 let hv=0;for(let j=0;j<n;j++){const p=isSec(A,0,R),x=isX(p.x),ry=R()<kis(p.ry+kay,.01,.95),son=ry&&R()<.44+(p.ry-.5)*.4,uz=R()<lp*(p.x.s==='GK'?3.4:p.x.s==='CB'?1.5:1),ok=R()<kis(bs+(oz(p.x.p,2)-A.pas)*.009+(p.x.s==='CB'?.035:0)-(ry?.05:0)-(son?.075:0)-(uz?.27:0),.2,.97);
  x[1]++;a[1]++;if(ry){x[3]++;a[3]++}if(son){a[5]++;if(R()<.36)a[41+p.yn]++}if(uz){a[8]++;if(R()<.45)hv++}
  if(ok){const q=isSec(A,1,R,p);x[2]++;a[2]++;if(ry){x[4]++;a[4]++}if(son)a[6]++;if(uz)a[9]++;if(R()<(uz?.4:.095)*(1+t('pas')*.15)){x[5]++;a[7]++}if(M.sr){const g=s.ag||(s.ag=isBos(121));g[p.x.i*11+q.x.i]++}}
  else{x[22]++;const z=R();if(z<.1){isX(isSec(B,5,R).x)[18]++;b[21]++}if(z<.44){isX(isSec(B,7,R).x)[21]++;b[24]++;if(!ry&&!uz||ry&&!son&&R()<.25)b[25]++}else if(son&&z<.8){isX(isSec(B,9,R).x)[19]++;b[22]++}}
  /* rakibin kendi sahasındaki ve ortadaki pasına savunmanın cevabı: PPDA */
  if(!son){b[26]++;if(R()<1/pp){b[27]++;const z=R();if(z<.6)isIki(M,A,B,a,b,R,0);else if(z<.8){isX(isSec(B,5,R).x)[18]++;b[21]++}}}}
 for(let j=isTam(2.7*(1+u('pres')*.32)*(1+u('kay')*.1),R);j>0;j--){isX(isSec(B,8,R).x)[23]++;b[28]++}
 /* serbest ikili mücadeleler ve çalımlar */
 for(let j=isTam(.62*(1+t('gen')*.05),R);j>0;j--)isIki(M,A,B,a,b,R,R()<.62);
 /* ortalar, hava topları */
 for(let j=isTam(.34*(1+t('gen')*.3)*(s.tak.oyun===3?1.6:1)*(1+t('bit')*-.05)*us,R);j>0;j--){const p=isSec(A,3,R),x=isX(p.x),ok=R()<kis(.235+(oz(p.x.p,3)-12)*.012,.08,.45);x[9]++;a[10]++;if(ok){x[10]++;a[11]++}else{hv+=.35;if(R()<.6){isX(isSec(B,9,R).x)[19]++;b[22]++}}}
 for(let j=isTam(.3+hv,R);j>0;j--){const p=isSec(A,6,R),q=isSec(B,6,R),k=R()<kis(.46+((oz(p.x.p,7)+oz(p.x.p,9)*.4)-(oz(q.x.p,7)+oz(q.x.p,9)*.4))*.022,.12,.88),x=isX(p.x),y=isX(q.x);x[15]++;y[15]++;a[16]++;b[16]++;if(k){x[16]++;a[17]++}else{y[16]++;b[17]++}}
 for(let j=isTam(.47*us*us*(1+(s.tak.ment-2)*.09),R);j>0;j--){isX(isSec(A,10,R).x)[35]++;a[12]++}
 a[13]+=isTam(.42*us*us*(1+(s.tak.ment-2)*.08),R);if(R()<.075*us)a[30]++}
/* yerde ikili mücadele; cl: çalım denemesi */
function isIki(M,A,B,a,b,R,cl){const p=isSec(A,2,R),q=isSec(B,4,R),x=isX(p.x),y=isX(q.x),k=R()<kis(.475+(oz(p.x.p,4)*.6+oz(p.x.p,8)*.2+oz(p.x.p,1)*.2-(oz(q.x.p,5)*.6+oz(q.x.p,6)*.25+oz(q.x.p,8)*.15))*.022,.14,.86);x[13]++;y[13]++;a[14]++;b[14]++;if(cl){x[11]++;a[18]++}if(k){x[14]++;a[15]++;if(cl){x[12]++;a[19]++}}else{y[14]++;b[15]++;x[22]++;if(R()<.72){y[17]++;b[20]++}y[21]++;b[24]++}}
/* şut: sut() içinden, sonucu belli olunca. t: anTur, l: yön, o: gol kurt direk dis blok */
const ISO=['gol','kurt','direk','dis','blok'],IST=['acik','hiz','set','kor','utac','fr','pen'];
function istSut(M,i,x,as,xg,o,t,l,kf,ps){const s=M.s[i],r=M.s[1-i],a=isT(s),b=isT(r),X=isX(x),k=r.xi.find(q=>q.s==='GK'),v=Math.round(xg*100),isb=o==='gol'||o==='kurt',net=t==='pen'||xg>=.2;X[26]++;X[28]+=v;a[32]++;a[35]+=v;if(net)a[36]++;const L=[i,M.dk,Math.min(99,v),l==null?1:l,Math.max(0,IST.indexOf(t)),ISO.indexOf(o),kf?1:0,x.p.i,as&&as!==x?as.p.i:0];if(sutYer(L)[2])a[34]++;(M.sl||(M.sl=[])).push(L);
 if(t==='kor')a[30]++;if(as&&as!==x){const q=isX(as);q[6]++;q[7]+=v;if(net)q[8]++}if(isb){X[27]++;a[33]++;const p=Math.round(ps/(ps+(1-ps)*(t==='pen'?1:.34))*100);b[45]+=p;if(k){const q=isX(k);q[30]++;q[31]+=p;if(o==='gol')q[32]++;else q[29]++}if(o==='kurt')b[44]++}if(o==='gol'){X[36]++;a[37]++;if(as&&as!==x)isX(as)[37]++}
 if(o==='blok'){const R=isTo(M);R();isX(isSec(isAg(r,s,M.dk),9,R).x)[20]++;b[23]++}}
/* şutun yeri, metre: [yandan 0-68, kaleden uzaklık, ceza sahası içi mi]. Kayıttan hesaplanır, ayrıca saklanmaz */
function sutYer(L){const [i,dk,v,l,t,o,kf,p]=L,q=karma({i:p||1},dk*13+v),w=karma({i:(p||1)+7},dk*29+i);if(t===6)return[34,11,1];let d=kis(-8.6*Math.log(Math.max(.02,v/100)/.62)*(.8+.36*karma({i:(p||1)+3},dk*17+v)),3.5,33);if(t===5)d=17.5+q*10;if(kf)d=Math.min(d,11);const ac=t===3||t===4?(w-.5)*1.3:l===0?-.25-.6*w:l===2?.25+.6*w:(w-.5)*.8,x=34+Math.sin(ac)*d,y=Math.max(2,Math.cos(ac)*d);return[kis(x,3,65),y,y<=16.5&&Math.abs(x-34)<=20.16?1:0]}
/* faul: s yapan taraf */
function istFaul(M,i,x){const s=M.s[i],r=M.s[1-i];isX(x)[24]++;isT(s)[29]++;if(M.top===1-i)s.ia[27]++;const R=isTo(M);R();R();isX(isSec(isAg(r,s,M.dk),2,R).x)[25]++}

/* ---- kayıt ---- */
const i36=l=>{let e=l.length;while(e&&!l[e-1])e--;return l.slice(0,e).map(v=>v?Math.round(v).toString(36):'').join(',')},a36=(s,n)=>{const o=isBos(n);if(s)s.split(',').forEach((v,i)=>o[i]=v?parseInt(v,36):0);return o};
const suY=L=>(L||[]).map(l=>[l[0]*2+l[6],l[3]*5+l[5],l[4]].map(v=>v.toString(36)).join('')+[l[1],l[2]].map(v=>Math.max(0,v).toString(36).padStart(2,'0')).join('')+l[7].toString(36)+(l[8]?'.'+l[8].toString(36):'')).join(';'),suA=s=>s?s.split(';').map(q=>{const a=parseInt(q[0],36),b=parseInt(q[1],36),[p,z]=q.slice(7).split('.');return[a>>1,parseInt(q.slice(3,5),36),parseInt(q.slice(5,7),36),b/5|0,parseInt(q[2],36),b%5,a&1,parseInt(p,36),z?parseInt(z,36):0]}):[];
function istTop(M){M.s.forEach((s,i)=>{const a=isT(s);a[29]=Math.max(a[29],s.is.faul);a[31]=yok(s.is.ofs,0);a[38]=s.is.sk;a[39]=s.is.kk;for(const x of s.xi.concat(s.cik)){const q=isX(x);if(q[0])q[38]=1;q[39]=Math.round(kis(x.n,3.5,10)*100)}});return M}
const istD=()=>{if(!G.ist)G.ist={p:{},m:[]};return G.ist};
/* maç bitince: takım tabloları, şutlar, oyuncu toplamları */
function istIsle(M){if(M.dst||!M.s[0].ia||!M.s[1].ia)return;istTop(M);const I=istD(),bz=M.s.some(s=>s.ben),z={h:M.h,d:M.d,c:M.c||'LIG',g:G.kp?G.kp.gd:'',s:[...M.sk],t:M.s.map(s=>i36(s.ia)),u:suY(M.sl)};
 for(const s of M.s)for(const x of s.xi.concat(s.cik)){const q=a36(I.p[x.p.i],ON_);x.ia.forEach((v,j)=>q[j]+=v);I.p[x.p.i]=i36(q)}
 if(bz){z.b=1;z.p=M.s.map(s=>s.xi.concat(s.cik).map(x=>[x.p.i,x.s,x.i,x.gir||0,i36(x.ia)]));z.ag=M.s.map(s=>s.ag?i36(s.ag):'');z.bh=(M.bh||[]).map(v=>String.fromCharCode(78+Math.round(v*30))).join('')}
 I.m.push(z);const B=I.m.filter(m=>m.p);for(const m of B.slice(0,Math.max(0,B.length-10))){delete m.p;delete m.ag;delete m.bh}ISB.v=0}

/* ---- kaydı olmayan maç: skoru ve gücü bilinen iki takımdan aynı motorla, her seferinde aynı sonuçla üretilir ---- */
const ISU=new Map;
function istUret(h,d,sk,c,tar){const an=[G.sezon,h,d,sk[0],sk[1],c].join('|');let z=ISU.get(an);if(z)return z;if(!G.tk[h]||!G.tk[d])return null;const eR=rnd;let k=0;for(const q of an)k=k*33+q.charCodeAt(0)|0;const R=tohum(k),bn=G.kulup;rnd=R;let M;
 try{M={h,d,c,sr:[],dk:0,sk:[...sk],tar,s:[h,d].map(q=>istTaraf(q)),ol:[]};for(const s of M.s)istGuc(s);const [A,B]=M.s,pA=kis(Math.pow(A.or*1.05,1.1)/(Math.pow(A.or*1.05,1.1)+Math.pow(B.or,1.1)),.25,.75),nd=92+(R()*5|0),ND=[0,1].map(i=>{const s=M.s[i],r=M.s[1-i],n=Math.max(sk[i],isTam(6+7*kis(s.hu/r.sv,.6,1.6)*(.75+.5*R())+sk[i]*.9,R)),l=[];for(let j=0;j<n;j++)l.push([1+(R()*(nd-1)|0),j<sk[i]?1:0]);return l});
  for(M.dk=1;M.dk<=nd;M.dk++){M.top=R()<pA?0:1;istDk(M);if(M.dk===62||M.dk===74)for(const s of M.s){const x=s.xi.filter(q=>q.s!=='GK').sort((a,b)=>a.kon-b.kon)[0],y=s.yed.find(p=>p.pos[0]!=='GK'&&alisk(p,x.s)>.8);if(y){s.cik.push(x);s.yed=s.yed.filter(p=>p!==y);s.xi[s.xi.indexOf(x)]={...x,p:y,kon:y.kon,ia:null,gir:M.dk}}}
   for(const x of A.xi.concat(B.xi))x.kon=Math.max(30,x.kon-.22);[0,1].forEach(i=>ND[i].filter(q=>q[0]===M.dk).forEach(q=>istSah(M,i,q[1],R)));if(R()<.24)istFaulU(M,R)}
  istTop(M);z={h,d,c,g:'',s:[...sk],t:M.s.map(s=>i36(s.ia)),u:suY(M.sl),uy:1,p:M.s.map(s=>s.xi.concat(s.cik).map(x=>[x.p.i,x.s,x.i,x.gir||0,i36(x.ia)])),ag:M.s.map(s=>s.ag?i36(s.ag):'')}}finally{rnd=eR}
 if(ISU.size>1300)ISU.clear();ISU.set(an,z);return z}
function istTaraf(k){const tk=G.tk[k],d=tk.d,S=D[d],SS=yzS(d),xi=kirKoy(k,enIyi11(k,d),S);return{k,d,xi:xi.map((p,i)=>p?{p,s:S[i][0],i,sx:SS[i][0],sxy:[SS[i][1],SS[i][2]],kon:92,n:6.4+rnd()*.9}:null).filter(Boolean),yed:yedekSec(k,xi),cik:[],tak:hocaTak(k,yzTak(k,tk.oyun)),is:{top:0,sut:0,isb:0,xg:0,faul:0,sk:0,kk:0}}}
function istGuc(s){let a=0,m=0,d=0;for(const x of s.xi){if(x.s==='GK')continue;const e=x.p.ca-28,w=AG[x.s],v=AG[x.sx||x.s];a+=e*w[0];m+=e*(w[1]+v[1])/2;d+=e*v[2]}s.hu=a/3.9;s.or=m/4.6;s.sv=d/4.85}
function istSah(M,i,gol,R){const s=M.s[i],l=s.xi.filter(x=>x.s!=='GK'),x=agirlikli(l,q=>TVR[q.s]*Math.pow((oz(q.p,0)+4)/16,1.1)),z=R(),t=z<.012?6:z<.05?5:z<.19?3:M.oT===1-i&&R()<.35?1:0,xg=gol?kis(.06+Math.pow(R(),1.5)*.5,.03,.7):.025+Math.pow(R(),2.8)*.3,as=t>4||R()<.24?null:agirlikli(l.filter(q=>q!==x),q=>TAR[q.s]*Math.pow((oz(q.p,2)+oz(q.p,13))/25,1.4)),o=R(),V=t===6?.77:xg;M.oT=i;s.is.sut++;s.is.xg+=V;const so=gol?'gol':o<.34?'kurt':o<.37?'direk':o<.72?'dis':'blok';istSut(M,i,x,as,V,so,IST[t],as||t<3?yn_(yatay(s,as||x)):null,R()<(t===3?.7:.18),V);if(gol){x.n+=1;if(as)as.n+=.6}}
function istFaulU(M,R){const i=R()<.5?0:1,s=M.s[i],x=agirlikli(s.xi.filter(q=>q.s!=='GK'),q=>ISW[q.s][4]);s.is.faul++;if(R()<.17)s.is.sk++;istFaul(M,i,x)}

/* ---- okuma ---- */
const ISB={v:0};
const ligU=k=>G.lig.includes(k)?G.ulke:Object.keys(G.dl||{}).find(u=>G.dl[u].l.includes(k)),ligK=u=>u===G.ulke?G.lig:(G.dl[u]||{l:[]}).l;
/* takımın oynadığı maçlar, eskiden yeniye: [{r:kayıt, i:0 ev 1 deplasman}] ; kaydı olmayan lig maçı üretilir */
function istMac(k){const im=[G.sezon,G.kp&&G.kp.gd,G.hafta,(G.ist||{m:[]}).m.length].join();if(ISB.v!==im){ISB.v=im;ISB.m={};ISB.y=new Map((G.ist||{m:[]}).m.map(m=>[m.h+'|'+m.d+'|'+m.c,m]))}if(ISB.m[k])return ISB.m[k];const o=[],u=ligU(k),L=u===G.ulke?G.fik:u?G.dl[u].fik:[];(L||[]).forEach((w,n)=>w.forEach(m=>{if(m[0]!==k&&m[1]!==k||m[2]==null)return;const r=ISB.y.get(m[0]+'|'+m[1]+'|LIG');o.push({r:r&&r.s[0]===m[2]&&r.s[1]===m[3]?r:null,m,i:m[0]===k?0:1,n})}));
 for(const m of(G.ist||{m:[]}).m)if(m.c!=='LIG'&&(m.h===k||m.d===k))o.push({r:m,m:[m.h,m.d,...m.s],i:m.h===k?0:1,n:-1,g:m.g});return ISB.m[k]=o}
const istKay=q=>q.r||(q.r=istUret(q.m[0],q.m[1],[q.m[2],q.m[3]],'LIG',0));
/* takımların eksik maçları parça parça üretilir ki ekran donmasın; hepsi hazırsa 1 döner, değilse 0 döner ve bitince ekranı yeniler */
const ISH={z:0};
function istHazir(ks){const L=[];for(const k of ks)for(const q of istMac(k))if(!q.r&&!L.some(x=>x.m===q.m))L.push(q);if(L.length<9){L.forEach(istKay);return 1}ISH.n=L.length;ISH.y=0;clearTimeout(ISH.z);const g=G,ad=()=>{if(G!==g)return;const t=performance.now();while(L.length&&performance.now()-t<45)istKay(L.pop());ISH.y=1-L.length/ISH.n;if(!L.length){for(const k of ks)for(const q of istMac(k))istKay(q);return ciz()}const e=document.getElementById('ishc');if(!e)return;e.style.width=Math.round(ISH.y*100)+'%';ISH.z=setTimeout(ad,0)};ISH.z=setTimeout(ad,30);return 0}
const istBek=()=>`<div class="pn isbk"><p>Maçlar inceleniyor</p><div class="cub"><i id="ishc" style="width:${Math.round((ISH.y||0)*100)}%"></i></div></div>`;
/* takımın toplamı: {n, b:kendi, r:rakiplerinin ona karşı} */
function istTak(k,son){const L=istMac(k),l=son?L.slice(-son):L,o={n:0,b:isBos(TN_),r:isBos(TN_),gm:0,be:0,ma:0};for(const q of l){const z=istKay(q);if(!z)continue;o.n++;const a=a36(z.t[q.i],TN_),b=a36(z.t[1-q.i],TN_);for(let j=0;j<TN_;j++){o.b[j]+=a[j];o.r[j]+=b[j]}const f=z.s[q.i]-z.s[1-q.i];f>0?o.gm++:f?o.ma++:o.be++}return o}
/* oyuncuların sezonu: kendi ligimizde kayıttan, başka takımda maçlarından */
function istOyn(k){const I=(G.ist||{p:{}}).p;if(!k||G.lig.includes(k)){const l=(k?kadro(k):G.lig.flatMap(kadro)).map(p=>[p,a36(I[p.i],ON_)]).filter(x=>x[1][0]);if(l.length||!k)return l}const T=new Map;for(const q of istMac(k)){const z=istKay(q);if(z&&z.p)for(const x of z.p[q.i]){const a=a36(x[4],ON_),t=T.get(x[0]);t?a.forEach((v,j)=>t[j]+=v):T.set(x[0],a)}}return[...T].map(([i,a])=>[G.oy[i],a]).filter(x=>x[0])}
/* ölçüler: [ad, takım satırından (b kendi, r rakip, n maç) değer, yazı biçimi, yüksek mi iyi, açıklama] */
const yz1=v=>v.toFixed(1).replace('.',','),yz2=v=>v.toFixed(2).replace('.',','),yzY=v=>'%'+Math.round(v),yz0=v=>Math.round(v).toLocaleString('tr-TR'),oran=(a,b)=>b?a/b*100:0;
const MT=(ad,j,t,y,b)=>[ad,(x,r,n)=>x[j]/n,t||yz1,y===undefined?1:y,b||''],MO=(ad,a,b,y,ac)=>[ad,x=>oran(x[a],x[b]),yzY,y===undefined?1:y,ac||''];
const TOL={
top:['Topa sahip olma',(x,r)=>oran(x[0],x[0]+r[0]),yzY,1,''],pas:MT('Pas',1,yz0),pi:MO('Pas isabeti',2,1),ry:MO('Rakip yarı sahada pas isabeti',4,3),ryn:MT('Rakip yarı sahada pas',3,yz0),sbn:MT('Son bölgede pas',5,yz0),sbi:MO('Son bölgede pas isabeti',6,5),ile:MT('İleri pas',7,yz1,1,'Topu belirgin biçimde kaleye yaklaştıran isabetli pas'),uz:MT('Uzun pas',8),uzi:MO('Uzun pas isabeti',9,8),
egim:['Saha eğimi',(x,r)=>oran(x[5],x[5]+r[5]),yzY,1,'İki takımın son bölgedeki pasları içinde bu takımın payı'],
sut:MT('Şut',32),isb:MT('İsabetli şut',33),isi:MO('Şut isabeti',33,32),ici:MT('Ceza sahası içinden şut',34),xg:['Gol beklentisi (xG)',(x,r,n)=>x[35]/100/n,yz2,1,'Şutların gole dönme ihtimallerinin toplamı'],xgs:['Şut başına xG',x=>x[32]?x[35]/100/x[32]:0,yz2,1,''],net:MT('Net şans',36,yz1,1,'Beşte birden yüksek gol ihtimali olan şut'),gol:MT('Gol',37,yz2),cev:MO('Şutu gole çevirme',37,32),
kutu:MT('Ceza sahasında topla buluşma',12),gir:MT('Ceza sahasına giriş',13),orta:MT('Orta',10),oi:MO('Orta isabeti',11,10),cal:MT('Çalım denemesi',18),ci:MO('Başarılı çalım',19,18),kor:MT('Korner',30),
ppda:['PPDA',x=>x[27]?x[26]/x[27]:0,yz1,0,'Rakibin kendi sahasında, her savunma hamlemize karşı yaptığı pas. Küçük sayı daha yoğun baskı demek'],bas:MT('Baskı',28,yz0,1,'Topu tutan rakibe yapılan baskı'),kaz:MT('Top kazanma',24),onde:MT('Önde kazanılan top',25,yz1,1,'Rakibin sahasında kazanılan top'),kap:MT('Top kapma',20),ara:MT('Pas arası',21),uzak:MT('Uzaklaştırma',22),blok:MT('Şut engelleme',23),iki:MO('Yerde ikili mücadele kazanma',15,14),hav:MO('Hava topu kazanma',17,16),
ysut:['Yenen şut',(x,r,n)=>r[32]/n,yz1,0,''],yisb:['Kaleyi bulan rakip şutu',(x,r,n)=>r[33]/n,yz1,0,''],yxg:['Rakibin xG değeri',(x,r,n)=>r[35]/100/n,yz2,0,''],yxs:['Rakibin şut başına xG değeri',(x,r)=>r[32]?r[35]/100/r[32]:0,yz2,0,''],ynet:['Verilen net şans',(x,r,n)=>r[36]/n,yz1,0,''],ygol:['Yenen gol',(x,r,n)=>r[37]/n,yz2,0,''],kurt:['Kurtarış oranı',(x,r)=>oran(x[44],x[44]+r[37]),yzY,1,''],onl:['Önlenen gol',(x,r,n)=>(x[45]/100-r[37])/n,yz2,1,'Kaleyi bulan şutlardan beklenen gol ile yenen gol farkı'],
ofs:MT('Ofsayt',31,yz1,0),faul:MT('Faul',29,yz1,0),sari:MT('Sarı kart',38,yz1,0),kos:['Koşu (km)',(x,r,n)=>x[40]/100/n,yz1,1,'']};
/* oyuncu ölçüleri: [başlık, tam ad, değer(a), biçim, 90 dakikaya bölünür mü, yüksek mi iyi] */
const OM=(k,ad,j,d=1,f)=>[k,ad,a=>a[OI[j]]/d,f||(d>1?yz2:0),1],OO=(k,ad,a_,b_)=>[k,ad,a=>oran(a[OI[a_]],a[OI[b_]]),yzY,0];
const OGR={
huc:['Hücum',[OM('Gol','Gol','gol'),OM('xG','Gol beklentisi','xg',100),OM('Şut','Şut','sut'),OO('Şut %','İsabetli şut oranı','isb','sut'),['xG/şut','Şut başına gol beklentisi',a=>a[26]?a[28]/100/a[26]:0,yz2,0],['Gol-xG','Gol ile beklenen gol farkı',a=>a[36]-a[28]/100,yz2,1],OM('Kutu','Ceza sahasında topla buluşma','kutu'),OM('Çalım','Başarılı çalım','ci'),OO('Çalım %','Başarılı çalım oranı','ci','cal')]],
yar:['Yaratıcılık',[OM('Asist','Asist','as'),OM('xA','Beklenen asist','xa',100),OM('Kilit','Kilit pas: şutla biten pas','kilit'),OM('Net şans','Yarattığı net şans','net'),OM('İleri','İleri pas','ileri'),OM('Orta','Orta denemesi','orta'),OO('Orta %','İsabetli orta oranı','oi','orta')]],
pas:['Pas',[OM('Pas','Pas denemesi','pas'),OO('Pas %','Pas isabeti','pi','pas'),OM('RY pas','Rakip yarı sahada pas','ry'),OO('RY %','Rakip yarı sahada pas isabeti','ryi','ry'),OM('İleri','İleri pas','ileri'),OM('Kayıp','Top kaybı','kayip')]],
sav:['Savunma',[OM('Kapma','Top kapma','kap'),OM('Arası','Pas arası','ara'),OM('Kazanma','Top kazanma','kaz'),OM('Baskı','Topu tutan rakibe baskı','bas'),OM('Uzak.','Uzaklaştırma','uzak'),OM('Engel','Engellediği şut','blok'),OM('Faul','Yaptığı faul','faul')]],
iki:['İkili mücadele',[OM('Yerde','Yerde ikili mücadele','iki'),OO('Yerde %','Yerde ikili mücadele kazanma','ik','iki'),OM('Havada','Hava topu mücadelesi','hava'),OO('Havada %','Hava topu kazanma','hk','hava'),OM('Faul al.','Kazandığı faul','fk')]],
fiz:['Fizik',[OM('Km','Koşu mesafesi','kos',100),OM('Sprint','Sprint','sprint')]],
kal:['Kaleci',[OM('Kurtarış','Kurtarış','kurt'),['Kurt. %','Kurtarış oranı',a=>oran(a[29],a[30]),yzY,0],OM('Karşı.','Kaleyi bulan rakip şutu','ks'),OM('Bekl.','Kaleyi bulan şutlardan beklenen gol','psx',100),OM('Yenen','Yediği gol','yen'),['Önlenen','Önlediği gol: beklenen eksi yenen',a=>a[31]/100-a[32],yz2,1],OO('Pas %','Pas isabeti','pi','pas')]]};
