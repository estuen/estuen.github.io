// Kupalar: Türkiye Kupası, Avrupa kupaları, sezon takvimi, UEFA puanları. Veri: kupa.js
const TN={LIG:'Süper Lig',K:'Türkiye Kupası',CL:'Şampiyonlar Ligi',EL:'Avrupa Ligi',ECL:'Konferans Ligi'},AVR=['CL','EL','ECL'];
const TURAD={O2:'2. ön eleme turu',O3:'3. ön eleme turu',OP:'Play-off turu',T3:'3. tur',T4:'4. tur',T5:'5. tur',PO:'Son 16 play-off',S16:'Son 16',CF:'Çeyrek final',YF:'Yarı final',F:'Final'};
/* 2026-27 takvimi; sonraki sezonlar aynı haftanın aynı gününe kaydırılır */
const TK={CL:{O2:['2026-07-21','2026-07-28'],O3:['2026-08-04','2026-08-11'],OP:['2026-08-18','2026-08-25'],PO:['2027-02-16','2027-02-23'],S16:['2027-03-09','2027-03-16'],CF:['2027-04-06','2027-04-13'],YF:['2027-04-27','2027-05-04'],F:['2027-06-05']},
EL:{O2:['2026-07-23','2026-07-30'],O3:['2026-08-06','2026-08-13'],OP:['2026-08-20','2026-08-27'],PO:['2027-02-18','2027-02-25'],S16:['2027-03-11','2027-03-18'],CF:['2027-04-08','2027-04-15'],YF:['2027-04-29','2027-05-06'],F:['2027-05-26']},
K:{T3:['2026-10-28'],T4:['2026-12-02'],T5:['2026-12-23'],S16:['2027-01-13'],CF:['2027-02-10'],YF:['2027-03-03','2027-04-21'],F:['2027-05-29']}};
TK.ECL={...TK.EL,F:['2027-06-02']};
const FINYER={CL:'Metropolitano, Madrid',EL:'Frankfurt',ECL:'Beşiktaş Stadyumu, İstanbul'};
const isoD=s=>{const [y,m,g]=s.split('-').map(Number);return new Date(y,m-1,g)},Diso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const gunNo=s=>{const [y,m,g]=s.split('-').map(Number);return Math.round(Date.UTC(y,m-1,g)/864e5)};
const kayD={};function kay(iso,s=G.sezon){if(s===2026)return iso;const a=iso+s;if(kayD[a])return kayD[a];const d=isoD(iso);d.setDate(d.getDate()+Math.round(365.25*(s-2026)/7)*7);return kayD[a]=Dis(d)}
const Dis=Diso;
let olS=0,olL;
function olaylar(){if(olS===G.sezon)return olL;const L=[];ligT(G.ulke).forEach((d,h)=>L.push({d,c:'LIG',h}));
 for(const c of AVR){const n=AV0[c].m.length;AV0[c].m.forEach((w,i)=>L.push({d:w[0][2],c,t:'L',n:i,son:i===n-1}));for(const t in TK[c])if(t[0]!=='O'||G.sezon>2026)TK[c][t].forEach((d,l)=>L.push({d,c,t,l,son:l===TK[c][t].length-1}))}
 for(const t in TK.K)TK.K[t].forEach((d,l)=>L.push({d,c:'K',t,l,son:l===TK.K[t].length-1}));
 if(G.sezon>2026)L.push({d:'2026-08-28',c:'KURA'});
 const o={LIG:0,CL:1,EL:2,ECL:3,K:4,KURA:5};L.sort((a,b)=>a.d<b.d?-1:a.d>b.d?1:o[a.c]-o[b.c]);olS=G.sezon;return olL=L.map(e=>({...e,d:kay(e.d)}))}

/* ---- kulüp ve ülke ---- */
const KTK={};KT_VERI.forEach((v,i)=>KTK[v[2]||'T'+i]=v);
const altK=k=>ALT_LIG.find(x=>x[0]===k);
/* kadrosu oyunda olmayan alt lig takımı için yer tutucu */
function tkB(k){if(DT[k])return DT[k];if(G&&G.tk[k])return G.tk[k];const a=altK(k);if(ZK[k])return ZK[k];if(a)return{ad:a[1],r1:a[2],r2:a[3],rep:64.5,kap:a[4],stat:a[1]+' Stadyumu',kad:2,alt:1};const v=KTK[k],n=+String(k).slice(1)||0;if(!v)return{ad:k||'?',r1:'#777777',r2:'#ffffff',rep:50,kap:3000,stat:'',alt:1};
 const R=['#c4161c','#0a4ea2','#0f8a43','#111111','#e4b400','#6b1f3a','#1a8aa8'];return{ad:v[0],r1:R[n%7],r2:n%3?'#ffffff':R[(n+3)%7],rep:[0,0,63,56,50,46][v[1]]+(n*7%5)-2,kap:[0,0,12000,7000,3000,2000][v[1]],stat:'İlçe Stadyumu',kad:v[1],alt:1}}
const gucT=k=>tkB(k).rep;
const kademe=k=>{const u=UST[G.ulke];return G.lig.includes(k)?u?2:1:u&&G.dl[u].l.includes(k)?1:G.alt.includes(k)?u?3:2:(KTK[k]||[0,2])[1]};
function ulkeP(u){const x=G.uk[u]||[0,0,0,0,5],b=G.kp?(G.kp.baz[u]||0)+(G.kp.ulk[u]||0)/x[4]:0;return{u,y:x.slice(0,4),b,t:topla(x.slice(0,4),v=>v)+b}}
const ulkeSira=()=>Object.keys(G.uk).map(ulkeP).sort((a,b)=>b.t-a.t);
const katsayi=k=>Math.max((G.ks[k]||0)+((G.kp&&G.kp.kul[k])||0),.2*ulkeP(ulkesi(k)).t);

/* ---- sezon kurulumu ---- */
function uefaKur(){G.ks={...KOEF0};G.uk={};for(const u of ULKE0)G.uk[u[0]]=[u[1],u[2],u[3],u[4],u[6]];G.muze=G.muze||[]}
function kupaKur(b){ // b: {s:{ülke:[lig sırası]}, kz:{ülke:kupa galibi}, el, ecl}
 const s=G.sezon,T={K:{k:{},g:{}}};for(const c of AVR)T[c]={p:[],m:[],k:{},g:{}};
 const onceki=G.kp;G.kp=null;const baz={};ULKE0.forEach((u,i)=>baz[u[0]]=i<6?.3:Math.min(2.5,u[5]*.25));
 const lpu=new Set(AVR.flatMap(c=>AV0[c].p.flat()).map(ulkesi));for(const u of ULKE0)if(!lpu.has(u[0]))baz[u[0]]=s===2026?u[5]:(G.uk[u[0]][3]||1)*(.85+rnd()*.3);
 const K=G.kp={s,i:0,c:'',bm:null,gd:s===2026?'2026-08-08':kay('2026-07-14'),T,lp:{CL:[],EL:[],ECL:[]},yb:{},yen:{CL:[],EL:[],ECL:[]},kul:{},ulk:{},baz,gec:[],av:[]};
 if(s===2026)for(const c of AVR){T[c].p=AV0[c].p.map(p=>[...p]);T[c].m=AV0[c].m.map(w=>w.map(m=>[m[0],m[1],m[2],null,null]));K.lp[c]=T[c].p.flat().filter(yerli)}
 else{if(avrU(G.ulke))baz[G.ulke]=0;avrupaKatil(b)}
 trU(G.ulke)?kupaTR(b):kupaUlusal((b&&b.s[G.ulke])||[...G.lig].sort((x,y)=>G.tk[y].rep-G.tk[x].rep));olS=0;G.gun=K.gd;return onceki}
function kupaTR(b){const K=G.kp,T=K.T,s=G.sezon,tr=G.ulke==='Türkiye',L1=tr?G.lig:G.dl['Türkiye'].l,L2=tr?G.alt:G.lig;T.K={k:{},g:{}};const S=(b&&b.s&&b.s['Türkiye'])||[...L1].sort((x,y)=>G.tk[y].rep-G.tk[x].rep);
 // Türkiye Kupası 3. tur
 if(s===2026){K.sr=[...ZTK0.sira];T.K.k.T3=ZTK0.r3.map(e=>esle(...e));K.bek={T4:[...ZTK0.sira.slice(5,9),...ZTK0.sira.slice(15),...ZTK0.n4],T5:ZTK0.sira.slice(0,5)}}
 else{const L=S.filter(k=>L1.includes(k)),y=L.length>15?L.splice(15):L1.filter(k=>!L.includes(k)),kr=[...L2].sort(()=>rnd()-.5),alt=[...Object.keys(KTK),...Object.keys(KULUP)].filter(k=>!L1.includes(k)&&!L2.includes(k));
  K.sr=[...L,...y];K.bek={T4:[...L.slice(5,9),...y,...kr.slice(0,11)],T5:L.slice(0,5)};T.K.k.T3=kuraK([...L.slice(9),...kr.slice(11,20),...alt])}}
const esle=(a,b)=>({a,b,s:[]});
/* seribaşı: güçlü yarı ile zayıf yarı eşleşir, ev sahibi kurayla */
const kSira=k=>{const i=G.kp.sr.indexOf(k);return i>=0?i:100-gucT(k)+kademe(k)*100};
function kuraK(l,cift){const s=[...l].sort((a,b)=>kSira(a)-kSira(b)),n=s.length/2,a=s.slice(0,n).sort(()=>rnd()-.5),z=s.slice(n).sort(()=>rnd()-.5);return a.map((x,i)=>rnd()<.5&&!cift?esle(x,z[i]):esle(z[i],x)).sort(()=>rnd()-.5)}
/* ülke sırasına göre kontenjan: [kupa, tur] ; L = lig aşaması. İkinci liste kupa galibi */
function kontenjan(r){return r<=4?{l:[['CL','L'],['CL','L'],['CL','L'],['CL','L'],['EL','L'],['ECL','OP']],k:['EL','L']}:r===5?{l:[['CL','L'],['CL','L'],['CL','L'],['CL','O3'],['EL','L'],['ECL','OP']],k:['EL','L']}:r===6?{l:[['CL','L'],['CL','L'],['CL','O3'],['EL','O3'],['ECL','O2']],k:['EL','L']}:r<=9?{l:[['CL','L'],['CL','O3'],['EL','O2'],['ECL','O2']],k:['EL','OP']}:r===10?{l:[['CL','L'],['CL','O2'],['EL','O2'],['ECL','O2']],k:['EL','OP']}:r<=15?{l:[['CL','OP'],['CL','O2'],['ECL','O2'],['ECL','O2']],k:['EL','O3']}:{l:[['CL','O2'],['ECL','O2'],['ECL','O2']],k:['EL','O2']}}
/* hangi sıra nereye gider: [[takım, kupa, tur, neden]] */
function dagit(sira,kupa,el,ecl,r){const q=kontenjan(r),o=[],v=new Set,ek=(k,x,n)=>{v.add(k);o.push([k,x[0],x[1],n])};
 if(el&&yerli(el))ek(el,['CL','L'],'Avrupa Ligi şampiyonu');
 const hak=[...q.l];let kup=G.lig.includes(kupa)?kupa:'';
 // kupa galibi ligden zaten daha iyi bir yere gidiyorsa hakkı lige kalır
 const cl=hak.filter(x=>x[0]==='CL').length;if(!kup||sira.indexOf(kup)<cl||v.has(kup)){hak.splice(cl,0,q.k);kup=''}else ek(kup,q.k,TN.K);
 if(ecl&&yerli(ecl)&&!v.has(ecl)&&sira.indexOf(ecl)>=cl)ek(ecl,['EL','L'],'Konferans Ligi şampiyonu');
 for(let i=0;i<sira.length&&hak.length;i++)if(!v.has(sira[i]))ek(sira[i],hak.shift(),(i+1)+'. sıra');return o}
function avrupaKatil(b){const K=G.kp,r=ulkeSira().findIndex(x=>x.u===G.ulke)+1,say={},s=b.s||{},kz=b.kz||{};
 for(const c of AVR){say[c]={};for(const k of AV0[c].p.flat()){const u=/^Y\d/.test(k)?YK_VERI[+k.slice(1)][1]:'Türkiye';if(u!==G.ulke)say[c][u]=(say[c][u]||0)+1}K.yb[c]=[]}
 const by={};for(const k of YDA())(by[ulkesi(k)]||(by[ulkesi(k)]=[])).push(k);
 for(const u in by){let l=by[u].map(k=>[k,G.tk[k].rep+gauss()*4]).sort((a,b)=>b[1]-a[1]).map(x=>x[0]);if(s[u]){const q=s[u].filter(k=>l.includes(k)),n=say.CL[u]||0,w=q.indexOf(kz[u]);if(w>n)q.splice(n,0,...q.splice(w,1));l=q.concat(l.filter(k=>!q.includes(k)))}let i=0;for(const c of AVR)for(let z=say[c][u]||0;z>0&&i<l.length;z--)K.yb[c].push(l[i++])}
 const al=(k,c)=>{if(!k||yerli(k)||K.yb[c].includes(k)||(c==='EL'&&K.yb.CL.includes(k)))return;for(const x of AVR)K.yb[x]=K.yb[x].filter(y=>y!==k);K.yb[c].push(k)};al(b.el,'CL');al(b.ecl,'EL');
 K.av=!avrU(G.ulke)?[]:dagit((s[G.ulke]||[]).filter(k=>G.lig.includes(k)),kz[G.ulke],b.el,b.ecl,r);
 for(const [k,c,t] of K.av)t==='L'?lpEk(c,k):onEle(c,t,k)}
const lpEk=(c,k)=>{if(!G.kp.lp[c].includes(k))G.kp.lp[c].push(k)};
const ONG={CL:{O2:[68,73],O3:[70,76],OP:[72,78]},EL:{O2:[65,70],O3:[67,73],OP:[69,75]},ECL:{O2:[56,66],O3:[62,69],OP:[65,73]}};
function onEle(c,t,k){const K=G.kp,[a,z]=ONG[c][t],kul=new Set(AVR.flatMap(x=>Object.values(K.T[x].k).flat().flatMap(e=>[e.a,e.b]))),l=YDA().filter(y=>!kul.has(y)&&!K.yb.CL.slice(0,24).includes(y));let f=l.filter(y=>G.tk[y].rep>=a-1&&G.tk[y].rep<=z);if(!f.length)f=l.sort((p,q)=>Math.abs(G.tk[p].rep-a)-Math.abs(G.tk[q].rep-a)).slice(0,3);const r=sec(f);(K.T[c].k[t]||(K.T[c].k[t]=[])).push(rnd()<.5?esle(k,r):esle(r,k))}
/* lig aşaması kurası: gerçek 2026-27 eşleşme şablonuna torba içinde yerleştirme */
function lpKura(c){const K=G.kp,ele=new Set(K.yen[c]),v=new Set(c==='CL'?[]:AVR.slice(0,AVR.indexOf(c)).flatMap(x=>K.T[x].p.flat())),tr=K.lp[c].filter(k=>!v.has(k)),gec=[...new Set((K.kaz||{})[c]||[])].filter(k=>!v.has(k));
 let l=[...new Set([...tr,...gec,...K.yb[c].filter(k=>!ele.has(k)&&!v.has(k)).sort((a,b)=>G.tk[b].rep-G.tk[a].rep)])].slice(0,36);
 if(l.length<36){const ds=new Set([...l,...ele]);l=l.concat(YDA().filter(k=>!ds.has(k)&&!v.has(k)&&(c==='ECL'||!AVR.slice(AVR.indexOf(c)+1).some(x=>K.yb[x].includes(k)&&G.tk[k].rep<68))).sort((a,b)=>G.tk[b].rep-G.tk[a].rep).slice(0,36-l.length))}
 const ks=Object.fromEntries(l.map(k=>[k,katsayi(k)])),sm=(G.muze[0]||{})[c];l.sort((a,b)=>(b===sm)-(a===sm)||ks[b]-ks[a]);
 const S=AV0[c].p,nT=S[0].length,P=S.map((_,i)=>l.slice(i*nT,i*nT+nT).sort(()=>rnd()-.5)),yer={};S.forEach((p,i)=>p.forEach((k,j)=>yer[k]=[i,j]));
 const Q=AV0[c].m.flat().map(m=>[yer[m[0]],yer[m[1]]]),mal=()=>{let z=0;const o={};for(const [a,b] of Q){const x=P[a[0]][a[1]],y=P[b[0]][b[1]],ux=U[x],uy=U[y];if(ux===uy)z+=20;for(const q of[x+uy,y+ux])if((o[q]=(o[q]||0)+1)>2)z+=2}return z},U=Object.fromEntries(l.map(k=>[k,ulkesi(k)]));
 let e=mal();for(let z=0;z<2500&&e;z++){const p=ri(0,P.length-1),i=ri(0,nT-1),j=ri(0,nT-1);[P[p][i],P[p][j]]=[P[p][j],P[p][i]];const y=mal();if(y<=e)e=y;else [P[p][i],P[p][j]]=[P[p][j],P[p][i]]}
 const T=K.T[c];T.m=AV0[c].m.map(w=>w.map(m=>{const a=yer[m[0]],b=yer[m[1]];return[P[a[0]][a[1]],P[b[0]][b[1]],kay(m[2]),null,null]}));T.p=P.map(p=>p.sort((a,b)=>ks[b]-ks[a]))}

/* ---- hızlı maç ---- */
const poi=l=>{let k=0,p=Math.exp(-l),s=p,r=rnd();while(r>s&&k<12){k++;p*=l/k;s+=p}return k};
function penalti(){let a=0,b=0;for(let i=0;i<5;i++){a+=rnd()<.76;b+=rnd()<.76}while(a===b){a+=rnd()<.76;b+=rnd()<.76}return[a,b]}
const HZ={ev:1.45,dp:1.22,k:.048};
function hizliMac(m,I){const av=k=>gucT(k)+(yab(k)?OLCEK:0),f=kis(av(m.h)-av(m.d),-26,26),tt=m.tar?1.33:0,x=(tt||HZ.ev)*Math.exp(f*HZ.k),y=(tt||HZ.dp)*Math.exp(-f*HZ.k),M={h:m.h,d:m.d,sk:[0,0],ol:[],hizli:1,c:m.c};
 const at=(l,a,b,i)=>{for(let n=poi(l);n>0;n--){M.sk[i]++;const s=golcu(I,i?m.d:m.h);M.ol.push({tip:'gol',i,dk:ri(a,b),p:s})}};at(x,1,90,0);at(y,1,90,1);
 if(m.elem){const e=()=>M.sk[0]+(m.ilk?m.ilk[0]:0)===M.sk[1]+(m.ilk?m.ilk[1]:0);if(e()){M.uzt=1;at(x*.33,91,120,0);at(y*.33,91,120,1);if(e())M.pen=penalti()}}
 M.ol.sort((a,b)=>a.dk-b.dk);return M}
const gW={ST:8,RW:5,LW:5,AM:5,CM:2.4,DM:1,RB:.7,LB:.7,CB:.9,GK:0};
function golcu(I,k){const l=I[k];return l&&l.length?agirlikli(l,p=>gW[p.pos[0]]*Math.pow(Math.max(1,p.ca-40)/30,2)+.01).i:0}
function kadrolar(){const I={};for(const p of Object.values(G.oy))if(p.t&&!p.sak)(I[p.t]||(I[p.t]=[])).push(p);for(const k in I)I[k]=I[k].sort((a,b)=>b.ca-a.ca).slice(0,14);return I}

/* ---- takvim akışı ---- */
function evMac(e){const K=G.kp;if(e.c==='LIG')return(G.fik[e.h]||[]).map(r=>({h:r[0],d:r[1],t:r[4]||e.d,sa:r[5],c:'LIG',r}));if(e.c==='KURA')return[];const T=K.T[e.c];
 if(e.t==='L')return(T.m[e.n]||[]).map(r=>({h:r[0],d:r[1],t:r[2],c:e.c,r}));
 const L=T.k[e.t]||[],iki=TK[e.c][e.t].length===2,ge=e.c!=='K'&&(i=>Dis(new Date(isoD(e.d).getTime()+(e.c==='CL'&&e.t!=='F'&&i%2?864e5:0)+36e5)));
 return L.map((r,i)=>{const t=ge?ge(i):e.d;return e.l?{h:r.b,d:r.a,t,c:e.c,r,elem:1,ilk:[r.s[0]?r.s[0][1]:0,r.s[0]?r.s[0][0]:0]}:{h:r.a,d:r.b,t,c:e.c,r,elem:iki?0:1,tar:e.t==='F'?1:0}})}
const evAd=e=>e.c==='LIG'?`${e.h+1}. hafta`:e.t==='L'?`${e.n+1}. maç günü`:TURAD[e.t]+(TK[e.c][e.t].length===2?`, ${e.l+1}. maç`:'');
function gecSil(){for(const k of G.kp.gec){for(const p of kadro(k))delete G.oy[p.i];delete G.tk[k]}G.kp.gec=[]}
function geciciKur(k){if(G.tk[k])return;const v=tkB(k),r=v.rep;for(const m of['GK','GK','RB','RB','CB','CB','CB','CB','LB','LB','DM','DM','CM','CM','CM','AM','RW','RW','LW','LW','ST','ST','ST'])gencU(k,Math.round(r+ri(-5,3)),19,33,[m]).gc=1;takimKur(k,[v.ad,v.r1,v.r2,v.stat,v.kap,'']);G.tk[k].alt=1;G.tk[k].kad=v.kad;if(v.yd)G.tk[k].yd=v.yd;G.kp.gec.push(k)}
/* geçen güne göre kondisyon */
function gunGec(d){digerLig(d);const n=gunNo(d)-gunNo(G.kp.gd);if(n<=0)return;gunTamam();G.kp.sm=G.kp.gd;G.kp.ar=n;G.kp.gd=d;for(const p of Object.values(G.oy))if(p.kon<100&&p.t!==G.kulup)p.kon=Math.min(100,Math.round(p.kon+n/7*(n<=4?.7:1)*(24+(p.pos[0]==='GK'?20:oz(p,10)*.75))))}
/* kullanıcının sıradaki maçına kadar gider; arada kalan kupa maçlarını oynatır. sonH: bu haftaya kadar kullanıcı maçlarını da oynat */
function siradaki(sonH){const K=G.kp,E=olaylar();gecSil();K.bm=null;K.c='';let I;
 for(;K.i<E.length;K.i++){const e=E[K.i];if(e.c==='LIG'){if(e.h<G.hafta)continue}else if(e.c==='KURA'){for(const c of AVR)lpKura(c);kuraHaber();continue}else if(bitmis(e))continue;
  const l=evMac(e);if(!l.length)continue;const b=l.find(m=>m.h===G.kulup||m.d===G.kulup);
  if(e.c==='LIG'&&!b)return null; // kulüpsüz: yeni görev bekleniyor
  if(b&&sonH==null){K.c=e.c;K.bm={h:b.h,d:b.d,t:b.t,sa:b.sa,c:b.c,elem:b.elem,ilk:b.ilk,tar:b.tar,ad:evAd(e)};for(const k of[b.h,b.d])geciciKur(k);gunGec(b.t);return K.bm}
  I=I||kadrolar();olayYaz(e,l,l.map(m=>hizliMac(m,I)))}
 gunGec(E[E.length-1].d);return null}
const benimMac=()=>G.kp&&G.kp.bm;
function kupaMac(b){return macKur(b.h,b.d,{c:b.c,elem:b.elem,ilk:b.ilk,tar:b.tar})}
function kupaDiger(){const e=olaylar()[G.kp.i],I=kadrolar();return evMac(e).filter(m=>m.h!==G.kulup&&m.d!==G.kulup).map(m=>hizliMac(m,I))}
/* kullanıcının kupa maçı bitti */
function kupaBitir(M,dg){const K=G.kp,e=olaylar()[K.i],k=G.kulup,i=M.h===k?0:1,g=avK(),f=M.sk[i]-M.sk[1-i],r=G.tk[k].rep-gucT(M.s[1-i].k)+(M.tar?0:i?-1.5:1.5),bek=kis(.5+r*.032,.1,.9);
 G.guven=kis(G.guven+((f>0?1:f===0?.42:0)-bek)*6,0,100);const Q=G.kariyer;Q.o++;f>0?Q.g++:f?Q.m++:Q.b++;
 const oy=M.s[i].xi.concat(M.s[i].cik),id=new Set(oy.map(x=>x.p.i));for(const p of kadro(k))if(!id.has(p.i)&&p.cz&&p.cz[g])p.cz[g]--;
 for(const x of oy){const p=x.p;if(x.sari){p.sg=p.sg||{};p.sg[g]=(p.sg[g]||0)+1;if(p.sg[g]%3===0)(p.cz=p.cz||{})[g]=1}if(x.kk)(p.cz=p.cz||{})[g]=x.kk===2?ri(2,3):1;if(x.sak){p.sak=x.sak;p.ys=0;postaAt('Sakatlık: '+p.n,`Sağlık ekibi yaklaşık ${p.sak} hafta forma giyemeyeceğini bildirdi.`,{o:p.i})}}
 const l=evMac(e);olayYaz(e,l,l.map(m=>m.h===M.h&&m.d===M.d?M:dg.find(x=>x.h===m.h&&x.d===m.d)));K.i++;siradaki()}

/* ---- sonuç yazma, tur atlama, puan ve ödül ---- */
const OD={CL:{kat:18.62,g:2.1,b:.7,s:.275,ust:2,ort:1,PO:1,S16:11,CF:12.5,YF:15,F:18.5,sam:6.5,bon:1.5},EL:{kat:4.31,g:.45,b:.15,s:.075,ust:.6,ort:.3,PO:.3,S16:1.75,CF:2.5,YF:4.2,F:7,sam:6,bon:1},ECL:{kat:3.17,g:.4,b:.13,s:.028,ust:.4,ort:.2,PO:.2,S16:.8,CF:1.3,YF:2.5,F:4,sam:3,bon:.5},K:{T4:.05,T5:.1,S16:.25,CF:.4,YF:.7,F:1.2,sam:2.5}};
function odul(k,x){if(!G.lig.includes(k)||!x)return;const t=G.tk[k];t.kasa+=x;t.butce=yuv2(t.butce+x*.3);if(k===G.kulup)G.kp.od=(G.kp.od||0)+x}
function puanEk(k,p,ul){const K=G.kp,u=ulkesi(k);if(!ul)K.kul[k]=(K.kul[k]||0)+p;K.ulk[u]=(K.ulk[u]||0)+p}
const kazR=r=>r.w===r.a?r.a:r.b,kayR=r=>r.w===r.a?r.b:r.a;
function olayYaz(e,l,Ms){const K=G.kp,T=K.T[e.c],av=e.c!=='K',on=e.t[0]==='O',tr=[];
 l.forEach((m,j)=>{const M=Ms[j],r=m.r,[x,y]=M.sk;for(const o of M.ol)if(o.tip==='gol'&&o.p&&!on)T.g[o.p]=(T.g[o.p]||0)+1;
  if(e.t==='L'){r[3]=x;r[4]=y}else{r.s[e.l]=e.l?[y,x]:[x,y];if(e.son){const a=topla(r.s,q=>q[0]),b=topla(r.s,q=>q[1]);let w=a>b?r.a:a<b?r.b:'';if(M.uzt)r.n='uz.';if(M.pen){const pn=e.l?[M.pen[1],M.pen[0]]:M.pen;r.n=`pen. ${pn[0]}-${pn[1]}`;if(!w)w=pn[0]>pn[1]?r.a:r.b}r.w=w}}
  if(av)for(const [k,p,q] of[[m.h,x,y],[m.d,y,x]]){const s=p>q?2:p===q?1:0;if(s)puanEk(k,on?s/2:s,on);if(e.t==='L')odul(k,s===2?OD[e.c].g:s?OD[e.c].b:0)}
  if(M.hizli)for(const k of[m.h,m.d])if(G.lig.includes(k)){for(const p of kadro(k).sort((a,b)=>b.ca-a.ca).slice(0,9))p.kon=Math.max(45,p.kon-15);if(k===m.h&&!m.tar){const t=G.tk[k];t.kasa+=t.kap*.6*(av?22:9)/1e6}}
  if(av&&[m.h,m.d].some(k=>yerli(k)&&k!==G.kulup)&&M.hizli)tr.push(`${tAd(m.h)} ${x}-${y} ${tAd(m.d)}${r.w&&e.son&&e.t!=='L'&&e.t!=='F'?` (turu geçen: ${tAd(r.w)})`:''}`)});
 if(tr.length)postaAt(`${TN[e.c]}: ${evAd(e)}`,tr.join('. ')+'.',{y:'lig',g:e.c});
 if(e.son)e.t==='L'?ligAsamasiBitti(e.c):turBitti(e.c,e.t)}
function avPuan(c){const T=G.kp.T[c],S={};for(const k of T.p.flat())S[k]={k,o:0,g:0,b:0,m:0,a:0,y:0,p:0,da:0,dg:0,f:[]};
 for(const w of T.m)for(const [h,d,,x,y] of w){if(x==null)continue;for(const [t,p,q,v] of[[S[h],x,y,0],[S[d],y,x,1]]){t.o++;t.a+=p;t.y+=q;if(v)t.da+=p;if(p>q){t.g++;t.p+=3;if(v)t.dg++;t.f.push('G')}else if(p===q){t.b++;t.p++;t.f.push('B')}else{t.m++;t.f.push('M')}}}
 const kt={};T.p.flat().forEach(k=>kt[k]=katsayi(k));return Object.values(S).sort((a,b)=>b.p-a.p||(b.a-b.y)-(a.a-a.y)||b.a-a.a||b.da-a.da||b.g-a.g||b.dg-a.dg||kt[b.k]-kt[a.k])}
function ligAsamasiBitti(c){const T=G.kp.T[c],L=avPuan(c).map(t=>t.k),O=OD[c];T.sr=L;
 L.forEach((k,i)=>{const r=i+1;puanEk(k,c==='CL'?6+Math.max(0,25-r)*.25:c==='EL'?Math.max(0,25-r)*.25:r<=8?2+(9-r)*.25:Math.max(0,25-r)*.125);odul(k,(37-r)*O.s+(r<=8?O.ust:r<=16?O.ort:0)+(r>8&&r<=24?O.PO:0))});
 const cf=(a,b)=>rnd()<.5?[L[a-1],L[b-1]]:[L[b-1],L[a-1]],sb=[[15,16],[9,10],[13,14],[11,12]].map(x=>cf(...x)),sz=[[17,18],[23,24],[19,20],[21,22]].map(x=>cf(...x)),us=[[1,2],[7,8],[3,4],[5,6]].map(x=>cf(...x));
 T.k.PO=[];T.ust=[];for(const y of[0,1])for(const j of[0,1,2,3]){T.k.PO.push(esle(sz[j][y],sb[j][y]));T.ust.push(us[j][y])}
 for(const k of T.ust){odul(k,O.S16);puanEk(k,O.bon)}
 const i=L.indexOf(G.kulup);if(i>=0)postaAt(`${TN[c]} lig aşaması bitti`,`${i+1}. olduk. `+(i<8?'Doğrudan Son 16 turundayız.':i<24?`Son 16 play-off rakibimiz ${rakipK(T.k.PO)}.`:'Avrupa defteri bu sezonluk kapandı.'),{y:'lig',g:c})}
const rakipK=L=>{const r=L.find(e=>e.a===G.kulup||e.b===G.kulup);return r?tAd(r.a===G.kulup?r.b:r.a):''};
function turBitti(c,t){const K=G.kp,T=K.T[c],L=T.k[t],O=OD[c],W=L.map(kazR),ben=L.find(r=>r.a===G.kulup||r.b===G.kulup);let son='';
 if(t[0]==='O'){const sn={O2:'O3',O3:'OP',OP:'L'}[t];for(const r of L){const w=kazR(r),y=kayR(r),trk=yerli(w)?w:y;K.yen[c].push(y);if(trk===w){sn==='L'?lpEk(c,w):onEle(c,sn,w)}
    else{if(sn==='L')((K.kaz||(K.kaz={}))[c]||(K.kaz[c]=[])).push(w);if(c==='CL')t==='O2'?onEle('EL','O3',y):lpEk('EL',y);else if(c==='EL')t==='O2'?onEle('ECL','O3',y):t==='O3'?onEle('ECL','OP',y):lpEk('ECL',y)}}
  if(ben){const w=ben.w===G.kulup;postaAt(`${TN[c]}: ${TURAD[t]}`,w?(sn==='L'?`Turu geçtik! ${TN[c]} lig aşamasındayız.`:`Turu geçtik. Sıradaki rakip ${rakipK(T.k[sn])}.`):avYer()?`Elendik. Yolumuza ${avYer()} ile devam ediyoruz.`:'Elendik. Bu sezon Avrupa defteri kapandı.',{y:'lig',g:c});if(!w)G.guven=Math.max(0,G.guven-4)}return}
 if(t==='F'){const w=W[0];T.sam=w;odul(w,O.sam);const m=G.muze[0]&&G.muze[0].s===G.sezon?G.muze[0]:(G.muze.unshift({s:G.sezon}),G.muze[0]);m[c]=w;
  if(w===G.kulup){G.guven=Math.min(100,G.guven+(c==='K'?14:30));for(const p of kadro(w))p.mor=Math.min(100,p.mor+15);postaAt(`${TN[c]} bizim!`,`Finalde ${tAd(kayR(L[0]))} takımını geçtik ve kupayı kaldırdık. Kutlarız hocam!`,{y:'lig',g:c})}
  else postaAt(`${TN[c]} şampiyonu ${tAd(w)}`,`Finalde ${tAd(kayR(L[0]))} takımını yendi.`+(ben?' Kupayı finalde kaçırdık.':''),{y:'lig',g:c});if(ben&&w!==G.kulup)G.guven=Math.min(100,G.guven+(c==='K'?3:12));return}
 const sn=c==='K'?{T3:'T4',T4:'T5',T5:'S16',S16:'CF',CF:'YF',YF:'F'}[t]:{PO:'S16',S16:'CF',CF:'YF',YF:'F'}[t];son=sn;
 for(const w of W)odul(w,O[sn]);
 if(c==='K')T.k[sn]=kuraK(W.concat(K.bek[sn]||[]),sn==='YF');
 else{for(const w of W)puanEk(w,O.bon);const R=k=>T.sr.indexOf(k),es=(x,y)=>R(x)>R(y)?esle(x,y):esle(y,x);T.k[sn]=sn==='S16'?W.map((w,i)=>esle(w,T.ust[i])):W.filter((_,i)=>i%2===0).map((w,i)=>es(w,W[i*2+1]))}
 if(ben){const w=ben.w===G.kulup;if(!w)G.guven=Math.max(0,G.guven-(c==='K'&&kademe(ben.w)>1?7:2));postaAt(`${TN[c]}: ${TURAD[t]}`,w?`${tAd(kayR(ben))} takımını eledik. ${TURAD[son]} rakibi: ${rakipK(T.k[son])}.`:`${tAd(ben.w)} bizi eledi, kupaya veda ettik.`,{y:'lig',g:c})}
 else if(rakipK(T.k[son]))postaAt(`${TN[c]} kurası`,`${TURAD[son]} rakibimiz ${rakipK(T.k[son])}.`,{y:'lig',g:c})}
function avYer(){const K=G.kp,k=G.kulup;for(const c of AVR){if(K.lp[c].includes(k))return TN[c]+' lig aşaması';for(const t of['O2','O3','OP'])if((K.T[c].k[t]||[]).some(r=>!r.w&&(r.a===k||r.b===k)))return TN[c]+' '+TURAD[t].toLocaleLowerCase('tr')}return''}
function kuraHaber(){const K=G.kp;for(const c of AVR){for(const k of K.T[c].p.flat())odul(k,OD[c].kat);if(K.T[c].p.flat().includes(G.kulup)){const r=benimAv(c);postaAt(`${TN[c]} kurası çekildi`,`${K.T[c].p.findIndex(p=>p.includes(G.kulup))+1}. torbadaydık. Rakipler: ${r.map(m=>tAd(m[0]===G.kulup?m[1]:m[0])+(m[0]===G.kulup?' (ev)':' (dep.)')).join(', ')}.`,{y:'lig',g:c})}}}
const benimAv=c=>G.kp.T[c].m.flat().filter(m=>m[0]===G.kulup||m[1]===G.kulup);

/* ---- sezon sonu ---- */
const BAS={L:.1,PO:.2,S16:.5,CF:.8,YF:1.2,F:1.7};
function kupaSonu(){ // ülke ve kulüp puanlarını işler, itibar ve özet
 const K=G.kp,o={};for(const c of['K',...AVR])if(K.T[c].sam)o[c]=K.T[c].sam;
 const al=c=>{const T=K.T[c],k=G.kulup;if(T.sam===k)return'Şampiyon';let s='';for(const t of['O2','O3','OP','T3','T4','T5']){if((T.k[t]||[]).some(r=>r.a===k||r.b===k))s=TURAD[t]}const i=(T.sr||[]).indexOf(k);if(i>=0)s=`Lig aşaması (${i+1}.)`;for(const t of['PO','S16','CF','YF','F'])if((T.k[t]||[]).some(r=>r.a===k||r.b===k))s=TURAD[t];return s};o.ben={};for(const c of['K',...AVR]){const s=al(c);if(s)o.ben[c]=s}o.od=K.od||0;
 for(const c of AVR){const T=K.T[c],kt={CL:1,EL:.55,ECL:.35}[c];for(const k of T.p.flat())if(G.lig.includes(k)){let v=BAS.L;for(const t of['PO','S16','CF','YF','F'])if((T.k[t]||[]).some(r=>r.a===k||r.b===k))v=BAS[t];if(T.sam===k)v=2.4;G.tk[k].rep+=v*kt}}
 for(const k of G.lig){const l=kadro(k).map(p=>p.ca).sort((a,b)=>b-a).slice(0,16);G.tk[k].rep+=(topla(l,x=>x)/l.length-G.tk[k].rep)*.35}
 const P={};for(const k of new Set([...Object.keys(G.ks),...Object.keys(K.kul)]))P[k]=(G.ks[k]||0)*.8+Math.max(K.kul[k]||0,K.T.EL.p.flat().includes(k)?3:K.T.ECL.p.flat().includes(k)?2.5:0);
 const uk={};for(const u in G.uk){const x=ulkeP(u);uk[u]=[...x.y.slice(1),+x.b.toFixed(3),G.uk[u][4]]}G.ks=P;G.uk=uk;return o}
/* kupasız eski kayıtlar */
function kupaGoc(){for(let i=60;i<YK_VERI.length;i++)if(!G.tk['Y'+i])yurtDisiEkle(i);uefaKur();const g=G.gecmis[0];let s=[...G.lig].sort((a,b)=>G.tk[b].rep-G.tk[a].rep);if(g){s=s.filter(k=>k!==g.samp);if(G.lig.includes(g.samp))s.unshift(g.samp);if(g.kulup!==g.samp&&G.lig.includes(g.kulup)){s=s.filter(k=>k!==g.kulup);s.splice(g.sira-1,0,g.kulup)}}
 const h=G.kovuldu,gv=G.guven,ka={...G.kariyer},ps=[...G.posta];kupaKur({s:{Türkiye:s}});const E=olaylar(),d=G.hafta<TUR?Dis(macTarihi(G.sezon,G.hafta)):E[E.length-1].d;const kon=Object.values(G.oy).map(p=>[p,p.kon]);
 const K=G.kp;let I;for(;K.i<E.length&&E[K.i].d<d;K.i++){const e=E[K.i];if(e.c==='LIG')continue;if(e.c==='KURA'){for(const c of AVR)lpKura(c);kuraHaber();continue}const l=evMac(e);if(l.length){I=I||kadrolar();olayYaz(e,l,l.map(m=>hizliMac(m,I)))}}
 for(const [p,v] of kon)p.kon=v;K.gd=G.gun=d;G.guven=gv;G.kariyer=ka;G.kovuldu=h;G.posta=ps;siradaki();postaAt('Kupalar başladı',`Türkiye Kupası ve Avrupa kupaları artık takvimde. ${avYer()?`Bu sezon ${avYer()} mücadelesindeyiz.`:'Bu sezon Avrupa kupalarında değiliz.'}`,{y:'lig',g:'TAK'})}

/* ---- yönetim hedefleri ---- */
const ASM=['T3','T4','T5','O2','O3','OP','L','PO','S16','CF','YF','F','SAM'];
function asama(c,k){const T=G.kp.T[c];let u=-1,el=0;for(const t in T.k)for(const r of T.k[t])if(r.a===k||r.b===k){u=Math.max(u,ASM.indexOf(t));if(r.w&&r.w!==k)el=1}
 if(T.p&&T.p.flat().includes(k)){u=Math.max(u,ASM.indexOf('L'));const i=(T.sr||[]).indexOf(k);if(i>=0&&i<8)u=Math.max(u,ASM.indexOf('S16'));if(i>=24)el=1}if(T.sam===k)u=ASM.indexOf('SAM');return{u,el}}
/* durum: 1 tamam, 0 sürüyor, -1 kaçtı */
function hedefler(){const k=G.kulup,h=G.hedef,o=[],od=yuv(Math.exp((G.tk[k].rep-62)/6.5)*.15),ek=(ad,d,n,x)=>o.push({ad,d,n,od:yuv(od*x)});
 const kh=h<=4?'YF':h<=9?'CF':'S16',a=asama('K',k),kt=ASM.indexOf(kh);ek(`${TN.K}: ${TURAD[kh].toLocaleLowerCase('tr')}`,a.u>=kt?1:a.el?-1:0,a.u<0?'başlamadı':a.u>=kt?'':TURAD[ASM[a.u]],1);
 const A=AVR.map(c=>[c,asama(c,k),G.kp.lp[c].includes(k)]).filter(x=>x[1].u>=0||x[2]);if(A.length){const lg=A.find(x=>x[2]||x[1].u>=6);if(lg){const s=lg[1];ek(`${TN[lg[0]]} lig aşamasını ilk 24'te bitir`,s.u>=7?1:s.el?-1:0,'',2)}else ek('Avrupa ön elemelerini geç',A.every(x=>x[1].el)&&!A.some(x=>!x[1].el)?-1:0,'',2)}
 const g=topla(kadro(k).filter(p=>yas(p)<=21),p=>p.st.m+(p.sk?p.sk.m:0));ek('21 yaş ve altı oyunculara toplam 50 maç',g>=50?1:0,`${Math.min(g,50)}/50`,1);
 const ks=G.tk[k].kasa;ek('Sezonu kasa ekside olmadan bitir',!benimMac()&&ks>=0?1:0,ks<0?'şu an ekside':'şu an artıda',.7);return o}
function hedefSonu(){const l=hedefler().map(x=>({...x,d:x.d===1?1:-1})),t=l.filter(x=>x.d===1);G.guven=kis(G.guven+t.length*3-(l.length-t.length)*1.5,0,100);return{l,od:topla(t,x=>x.od)}}

/* ---- iş teklifleri ---- */
function isTeklif(L){const m=L.filter(k=>!G.posta.some(p=>p.is&&!p.ok&&p.is.k===k));if(!m.length)return;const k=sec(m);postaAt('İş teklifi: '+tAd(k),`${tAd(k)}${yerli(k)?'':` (${ligAd(k)})`} yönetimi seni takımın başında görmek istiyor. Takım gücü ${Math.round(G.tk[k].rep)}, ligde beklentileri ${siraTahmin(k)}. sıra, transfer bütçesi ${para(G.tk[k].butce)}. Teklif iki hafta geçerli.`,{is:{k,h:G.hafta,s:G.sezon}})}
function isHafta(){if(G.kovuldu||G.hafta<10||G.hafta>29||G.guven<62||rnd()>.12)return;const T=puan().map(t=>t.k),b=G.tk[G.kulup].rep,f=G.hedef-T.indexOf(G.kulup)-1;const di=disIs(gR(G.kulup)-3,gR(G.kulup)+4+Math.max(0,f)*.9,1);isTeklif(di.length&&rnd()<.4?di:G.lig.filter(k=>k!==G.kulup&&T.indexOf(k)+1-siraTahmin(k)>=3&&G.tk[k].rep>=b-3&&G.tk[k].rep<=b+4+Math.max(0,f)*.9))}
function isSezon(fark,rep){if(G.kovuldu||G.guven<50)return;const a=G.lig.filter(k=>k!==G.kulup&&G.tk[k].rep>rep&&G.tk[k].rep<=rep+2+Math.max(0,fark)*1.2);const q=rep+(yab(G.kulup)?OLCEK:0),di=disIs(q,q+2.5+Math.max(0,fark)*1.2);if((a.length||di.length)&&rnd()<.4+Math.max(0,fark)*.08)isTeklif(di.length&&(!a.length||rnd()<.45)?di:a)}
function isCevap(id,ev){const m=G.posta.find(x=>x.id===id);if(!m||!m.is||m.ok)return'';m.ok=1;const k=m.is.k;if(!ev){m.son='Teklifi geri çevirdin, kulübünde kalıyorsun.';G.guven=Math.min(100,G.guven+3);return m.son}
 if(m.is.s!==G.sezon||G.hafta-m.is.h>2||!ligL(k).includes(k)){m.son='Teklifin süresi dolmuş.';return m.son}
 const e=tAd(G.kulup);for(const p of G.posta)if((p.tk||p.is)&&!p.ok){p.ok=1;p.son='Kulüp değiştirdiğin için geçersiz.'}G.anlasma={};G.borc=[];G.alacak=[];G.goz=[];kulupGec(k);siradaki();m.son=`${e} ile yollar ayrıldı, artık ${tAd(k)} takımının başındasın.`;postaAt('Yeni görev: '+tAd(k),`Hoş geldin hocam. Hedef: ${hedefYazi()}. Kadroyu ve taktiği gözden geçir.`,{y:'taktik'});return m.son}
