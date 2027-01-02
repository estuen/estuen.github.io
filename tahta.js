// KULÜBE taktik tahtası: topun bulunduğu bölgeye göre elle diziliş, hücum setleri, korner düzenleri.
// G.tak.bol={h:[3 tahta],s:[3 tahta]}; tahta: 11 yer için [x,y], y=0 kendi kalemiz. Boş olan tahta otomatik kurulur.
const BLG=[['1. bölge','kendi kalemizin önü'],['2. bölge','orta saha'],['3. bölge','rakip kalenin önü']];
const BLY={h:['Kaleden çıkarken.','Topu ileri taşırken.','Rakip ceza sahasına yerleşince.'],
s:['Rakip kalemize yüklenirken.','Rakip orta sahada oyun kurarken.','Rakip kalesinden çıkarken.']};
const OTO={h:[[8,.76],[12,.86],[34,.62]],s:[[1,.7],[6,1],[20,1]]},KLY={h:[5,13,24],s:[4,7,16]};
function otoT(l,f,z,t){t=t||{};const [a,b]=OTO[f][z],v=k=>yok(t[k],1)-1,g=v(f==='h'?'gen':'sgen');
 return l.map(([m,x,y])=>{if(m==='GK')return[50,KLY[f][z]];let Y=a+y*b;if(f==='s')Y+=v('hat')*(z?4:2)+(z===2?v('pres')*5:0);else if(z===2&&(m==='RB'||m==='LB'))Y+=8;return[Math.round(kis(50+(x-50)*(1+g*.09),5,95)),Math.round(kis(Y,7,94))]})}
const otoB=(f,z)=>otoT(f==='h'?dizi():sdizi(),f,z,G.tak),bolV=(f,z)=>G.tak.bol&&G.tak.bol[f]&&G.tak.bol[f][z],tahta=(f,z)=>bolV(f,z)||smT(f,z)||otoB(f,z);
const bolVar=()=>['h','s'].some(f=>[0,1,2].some(z=>bolV(f,z)));
/* hazır başlangıçlar: [ad, açıklama, işlev(tahta, mevkiler)] */
const ic2=(b,m,l,f)=>b.map((q,i)=>l.includes(m[i])?f([...q],i):[...q]),BEK=['RB','LB'],KNT=['RW','LW'];
const HZR={h:[[['Üçlü çıkış','Defansif orta saha stoperlerin arasına iner, bekler ilerler.',(b,m)=>{const i=m.indexOf('DM')>=0?m.indexOf('DM'):m.indexOf('CM');b=ic2(b,m,BEK,q=>[q[0]<50?10:90,q[1]+9]);b=ic2(b,m,['CB'],q=>[Math.round(50+(q[0]-50)*1.35),q[1]]);if(i>=0)b[i]=[50,22];return b}],['Kısa üçgenler','Herkes topa yaklaşır.',(b,m)=>b.map((q,i)=>m[i]==='GK'?q:[Math.round(50+(q[0]-50)*.85),Math.round(12+(q[1]-12)*.8)])]],
 [['Bekler içeride','Bekler orta sahaya girer, kanatlar çizgide kalır.',(b,m)=>ic2(ic2(b,m,BEK,q=>[q[0]<50?36:64,48]),m,KNT,q=>[q[0]<50?6:94,q[1]])],['Bekler çizgide','Bekler çıkar, kanatlar içeri girer.',(b,m)=>ic2(ic2(b,m,BEK,q=>[q[0]<50?7:93,60]),m,KNT,q=>[q[0]<50?32:68,q[1]])]],
 [['Ceza sahasını doldur','Orta sahadan iki kişi de içeri girer.',(b,m)=>{let n=0;return ic2(ic2(b,m,['AM','CM'],q=>n++<2?[q[0]<50?40:60,84]:q),m,['RW','LW'],q=>[q[0]<50?26:74,86])}],['Arkayı sağlama al','Dört kişi geride bekler.',(b,m)=>ic2(ic2(b,m,BEK,q=>[q[0]<50?26:74,46]),m,['DM'],q=>[q[0],50])]]],
 s:[[['Kaleyi kapat','On kişi ceza sahasının önünde.',(b,m)=>b.map((q,i)=>m[i]==='GK'?q:[Math.round(50+(q[0]-50)*.8),Math.round(q[1]*.78+2)])],['Kontraya adam bırak','Forvet ve kanatlar ileride kalır.',(b,m)=>ic2(b,m,['ST','RW','LW'],q=>[q[0],Math.max(q[1],52)])]],
 [['Ortayı kapat','Takım daralır, rakip kanada yönelir.',(b,m)=>b.map((q,i)=>m[i]==='GK'?q:[Math.round(50+(q[0]-50)*.72),q[1]])],['Kanatları kapat','Kanatlar ve bekler çizgiye açılır.',(b,m)=>ic2(b,m,[...BEK,...KNT],q=>[q[0]<50?10:90,q[1]])]],
 [['Boğucu baskı','Bütün takım rakip yarı alana çıkar.',(b,m)=>b.map((q,i)=>m[i]==='GK'?[50,24]:[q[0],Math.min(93,q[1]+9)])],['Pas yollarını kes','Önde iki kişi basar, orta saha merkezi kapatır.',(b,m)=>ic2(b,m,['DM','CM','AM','RW','LW'],q=>[Math.round(50+(q[0]-50)*.72),q[1]])]]]};

/* ---- alan üstünlüğü ---- */
/* her noktada iki takımın ağırlığı; sonuç hücum eden tarafın payı. Ataklar en rahat olunan yere yönelir */
const SRT=[12,32,50,68,88],NKT={
cik:[...SRT.map(x=>[x,24,1]),...SRT.map(x=>[x,42,1]),[25,70,.6],[50,72,.6],[75,70,.6]],
oyn:[...SRT.map(x=>[x,46,1]),...SRT.map(x=>[x,62,1]),[28,80,.7],[50,82,.7],[72,80,.7]],
son:[...SRT.map(x=>[x,74,1]),[32,88,1.5],[50,88,2],[68,88,1.5],[10,86,.8],[90,86,.8]],
kon:[[25,46,1],[50,46,1],[75,46,1],[25,66,1.2],[50,66,1.4],[75,66,1.2]]};
const AGO={h0:[2,12],h1:[2,4,13],h2:[0,14,1],hk:[3,8,4],s0:[6,14,7],s1:[14,11,5],s2:[15,10,8]};
function yerAg(p,f,z,x){if(!p||p.pos[0]==='GK')return 1;const l=AGO[f==='h'&&z===2&&Math.abs(x-50)>22?'hk':f+z];return kis(1+(topla(l,i=>p.oz[i])/l.length-((p.ca-50)*.25+10.2))*.035,.8,1.22)}
const agT=(xi,B,f,z)=>xi.filter(x=>B[x.i]).map(x=>[B[x.i][0],B[x.i][1],yerAg(x.p,f,z,B[x.i][0])]);
function payN(A,B,x,y,s2){let a=.12,b=.12;for(const q of A){const u=(q[0]-x)*.68,v=(q[1]-y)*1.05;a+=q[2]*Math.exp(-(u*u+v*v)/s2)}for(const q of B){const u=(100-q[0]-x)*.68,v=(100-q[1]-y)*1.05;b+=q[2]*Math.exp(-(u*u+v*v)/s2)}return a/(a+b)}
function savas(A,B,n){let t=0,w=0;const L=[[0,0],[0,0],[0,0]];for(const [x,y,k] of NKT[n]){const v=payN(A,B,x,y,200),j=x<30?0:x>70?2:1,e=k*Math.exp(4*v);t+=v*e;w+=e;L[j][0]+=v*k;L[j][1]+=k}return{t:t/w,l:L.map(q=>q[0]/q[1])}}
/* her rakibin sezonluk bölge planı: hazır düzenlerden bazılarını kullanır */
function yzPlan(s){const r=tohum([...s.k].reduce((a,c)=>a*33+c.charCodeAt(0)|0,G.sezon*53+7)),Z=D[s.d].map(x=>x[0]),Y=yzS(s.d).map(x=>x[0]);s.pl=[];for(const f of['h','s'])for(const z of[0,1,2]){const a=r(),j=r()<.5?0:1;if(a<.55){s.B[f][z]=HZR[f][z][j][2](s.B[f][z],f==='h'?Z:Y).map(q=>[kis(q[0],4,96),kis(q[1],3,95)]);s.pl.push([f,z,HZR[f][z][j][0]])}}if(r()<.25)s.ut={f:1}}
/* maçtaki tarafın tahtaları: B gerçek, B0 otomatik */
function bolKur(M){setTem(G.tak);if(!M.s.some(s=>s.ben))return;for(const s of M.s){const o=(f,z)=>otoT(f==='h'?(s.ben?dizi():D[s.d]):(s.ben?sdizi():yzS(s.d)),f,z,s.tak),t=()=>({h:[0,1,2].map(z=>o('h',z)),s:[0,1,2].map(z=>o('s',z))});s.B=t();s.Bm=null;s.smk='';if(!s.ben){yzPlan(s);smYz(s)}if(s.ben){const od=ozelD();if(bolVar()||od){s.B0=od?{h:[0,1,2].map(z=>otoT(dogal(dizi(),0),'h',z,s.tak)),s:[0,1,2].map(z=>otoT(dogal(sdizi(),1),'s',z,s.tak))}:s.B;const e=(f,z)=>bolV(f,z)||otoB(f,z);s.B={h:[0,1,2].map(z=>e('h',z)),s:[0,1,2].map(z=>e('s',z))}}s.el={h:[0,1,2].map(z=>bolV('h',z)?1:0),s:[0,1,2].map(z=>bolV('s',z)?1:0)};s.sma=G.dst||!G.ant||!G.hf&&!G.kp?{k:{},t:{},o:70}:JSON.parse(JSON.stringify(smL()));
 s.kor={a:G.tak.ka||null,s:G.tak.ks||null,h:G.tak.kh||'pen',fr:G.tak.frk||0};s.set=(G.tak.set||[]).map(q=>({...q}));s.ut=G.tak.ut?JSON.parse(JSON.stringify(G.tak.ut)):null;s.uy={...(G.ant?G.ant.uy:{})}}}}
/* maç içinde diziliş değişince tahtalar yeni dizilişe göre otomatik kurulur */
function bolYen(s){if(!s.ben||!s.xi.every(x=>x.xy&&x.sxy))return;const B={h:[[],[],[]],s:[[],[],[]]};for(const z of[0,1,2]){const h=otoT(s.xi.map(x=>[x.s,...x.xy]),'h',z,s.tak),q=otoT(s.xi.map(x=>[x.sx||x.s,...x.sxy]),'s',z,s.tak);s.xi.forEach((x,j)=>{B.h[z][x.i]=h[j];B.s[z][x.i]=q[j]})}s.B=B;s.B0=null;s.Bm=null;s.smk='';s.el=null}
/* mevki elle seçildiği için oyuncu mevkisinin alanından uzakta durabilir: etki, mevkinin doğal alanına göre ölçülür */
const ALN={LB:[0,28,0,54],RB:[72,100,0,54],CB:[20,80,0,38],DM:[13,87,30,48],CM:[13,87,40,62],LW:[0,34,46,100],RW:[66,100,46,100],AM:[26,74,54,78],ST:[26,74,70,100]};
const dogal=(l,sv)=>l.map(([m,x,y])=>{const a=ALN[m];if(!a)return[m,x,y];const Y=v=>sv?SIK(v):v;return[m,kis(x,a[0],a[1]),kis(y,Y(a[2]),Y(a[3]))]});
const ozelD=()=>{const q=(l,s)=>dogal(l,s).some((a,i)=>a[1]!==l[i][1]||a[2]!==l[i][2]);return !!G.tak.oz&&q(dizi(),0)||!!(G.tak.oz||G.tak.sd&&G.tak.sd.l&&!G.tak.sd.d)&&q(sdizi(),1)};
const mtr=(a,b)=>Math.hypot((a[0]-b[0])*.68,(a[1]-b[1])*1.05);
/* tahtalar arası koşu: aynı bölgede hücumdan savunmaya ve bölgeden bölgeye */
function kosuB(B,xi){let t=0;for(const x of xi)if(x.s!=='GK')for(const z of[0,1,2]){if(!B.h[z][x.i]||!B.s[z][x.i])continue;t+=mtr(B.h[z][x.i],B.s[z][x.i]);if(z)t+=(mtr(B.h[z][x.i],B.h[z-1][x.i])+mtr(B.s[z][x.i],B.s[z-1][x.i]))*.5}return t/Math.max(1,xi.length-1)/3}
const SVS=[['cik','h',0,2],['oyn','h',1,1],['son','h',2,0],['kon','s',0,2]];
/* u: bizim taraf, r: rakip. Her sonuç: b bizim, o onların payındaki değişim (otomatiğe göre) */
function bolHes(u,r){const o={},q=(X,Y,n,xf,xz,yz,XB,YB)=>savas(agT(X.xi,XB[xf][xz],xf,xz),agT(Y.xi,YB[xf==='h'?'s':'h'][yz],xf==='h'?'s':'h',yz),n);
 for(const [n,f,z,y] of SVS){const b=q(u,r,n,f,z,y,u.B,r.B),d=q(r,u,n,f,z,y,r.B,u.B);o[n]={b,d,fb:0,fd:0};if(u.B0){o[n].fb=b.t-q(u,r,n,f,z,y,u.B0,r.B).t;o[n].fd=d.t-q(r,u,n,f,z,y,r.B,u.B0).t}}
 o.kos=u.B0?kosuB(u.B,u.xi)-kosuB(u.B0,u.xi):0;return o}
const uyC=(s,k,v)=>v>0?v*(.55+.45*yok((s.uy||{})[k],50)/100):v;
/* güce çevrilmiş etkiler */
function bolEt(u,r){const H=bolHes(u,r),c=(v,k,m)=>kis(v*k,-m,m),uy=(k,v)=>uyC(u,k,v);
 return{H,or:c(uy('cik',H.cik.fb*.55+H.oyn.fb*.9),1.8,.12),hu:c(uy('huc',H.son.fb),1.8,.12),cm:c(uy('sav',H.kon.fb),1.1,.1),ror:-c(uy('sav',-H.cik.fd*.55-H.oyn.fd*.9),2,.12),rhu:-c(uy('sav',-H.son.fd),2,.12),rcm:-c(uy('huc',-H.kon.fd),1.1,.12),sv:-kis(H.kos*.006,-.012,.05),yr:kis(H.kos*.012,-.03,.12)}}
/* ---- sahaya yerleşim: dizilişin kendi başına ne kadar ayakta durduğu ----
 Her bölge tahtasında takımın kapatması gereken yerler var. Kapsama, hazır dizilişlerin en zayıfından da kötüyse aradaki açık güce yansır:
 kalenin önü boşsa rakip pozisyon bulur, orta boşsa top tutulamaz, önde kimse yoksa atak ölür. Mantıklı dizilişlerde açık sıfırdır. */
const YRP={h:[{sol:[[16,24],[24,44]],ort:[[38,18],[62,18],[50,38]],sag:[[84,24],[76,44]],ile:[[28,62],[50,66],[72,62]]},{sol:[[14,46],[22,68]],ort:[[36,48],[64,48],[50,60]],sag:[[86,46],[78,68]],ile:[[36,76],[50,78],[64,76]],ark:[[34,30],[50,28],[66,30]]},{sol:[[12,72],[24,84]],ort:[[36,66],[64,66],[50,74]],sag:[[88,72],[76,84]],ile:[[40,88],[50,89],[60,88]],ark:[[34,44],[50,42],[66,44]]}],
s:[{sol:[[22,12],[24,26]],ort:[[42,8],[58,8],[50,18]],sag:[[78,12],[76,26]],on:[[38,28],[62,28]]},{sol:[[20,26],[20,44]],ort:[[40,22],[60,22],[50,38]],sag:[[80,26],[80,44]],on:[[36,50],[64,50]]},{sol:[[22,42],[22,62]],ort:[[40,38],[60,38],[50,54]],sag:[[78,42],[78,62]],on:[[36,72],[64,72]]}]};
const YRG={sol:1,ort:2,sag:1,ile:1.5,on:1,ark:0};
const yrKap=(b,l)=>topla(l,([x,y])=>{let t=0;for(let i=1;i<b.length;i++)if(b[i]){const u=(b[i][0]-x)*.68,v=(b[i][1]-y)*1.05;t+=Math.exp(-(u*u+v*v)/170)}return 1-Math.exp(-1.3*t)})/l.length;
let YRE=null;
/* eşikler: bütün hazır dizilişler, hazır bölge düzenleri ve talimat uçları arasındaki en düşük kapsama */
function yrEs(){if(YRE)return YRE;const E=YRE={h:[{},{},{}],s:[{},{},{}]},bak=(f,z,b)=>{for(const g in YRP[f][z]){const v=yrKap(b,YRP[f][z][g]);if(!(E[f][z][g]<v))E[f][z][g]=v}},U=[0,1,2];
 const H=Object.keys(D).map(k=>D[k]),Q=Object.keys(D).map(yzS).concat(Object.keys(DS).map(k=>DS[k]));for(const z of U){for(const l of H){for(const gen of U)bak('h',z,otoT(l,'h',z,{gen}));for(const h of HZR.h[z])bak('h',z,h[2](otoT(l,'h',z),l.map(x=>x[0])))}
  for(const l of Q){for(const sgen of U)for(const hat of U)for(const pres of U)bak('s',z,otoT(l,'s',z,{sgen,hat,pres}));for(const h of HZR.s[z])bak('s',z,h[2](otoT(l,'s',z),l.map(x=>x[0])))}
  const l=H[0],e=(f,t)=>{const b=smTah(f,z,t,l.map((a,i)=>[i,a[0]]),otoT(l,f,z),0);if(b){bak(f,z,b);bak(f,z,b.map(q=>[100-q[0],q[1]]))}};KRM.forEach((_,kur)=>e('h',{kur}));TZK.forEach((_,tuz)=>{for(const hat of U)e('s',{tuz,hat})})}return E}
/* oyuncunun durduğu yerin mevkisinin alanına uzaklığı, metre. Sağ sol değişimi serbest */
function yrUz(m,q,f,z){const a=ALN[m];if(!a||!q)return 0;const[o,b]=OTO[f][z],Y=v=>o+(f==='s'?SIK(v):v)*b,dx=x=>Math.max(0,a[0]-x,x-a[1]),dy=Math.max(0,Y(a[2])-q[1],q[1]-Y(a[3]));return Math.hypot(Math.min(dx(q[0]),dx(100-q[0]))*.68,dy*1.05)}
/* 0 sorunsuz, 1 tamamen boş */
function yrHes(s){const E=yrEs(),o={h:[],s:[],ark:0,uh:0,us:0},P=s.xi.filter(x=>x.s!=='GK');for(const f of['h','s'])for(const z of[0,1,2]){const b=s.B[f][z];let t=0,w=0,m=0;for(const g in YRP[f][z]){const e=E[f][z][g]*.93,v=kis((e-yrKap(b,YRP[f][z][g]))/e,0,1),k=YRG[g];if(!k){o.ark=Math.max(o.ark,v);continue}t+=v*k;w+=k;m=Math.max(m,v)}o[f][z]=t/w*.65+m*.35;
  o['u'+f]+=topla(P,x=>kis((yrUz(f==='h'?x.s:x.sx||x.s,b[x.i],f,z)-10)*.016,0,.5))/(P.length||1)/3}return o}
function yrMac(s,r){const Y=s.yrh=yrHes(s),[a0,b,c]=Y.h,[d,e,f]=Y.s,/* geride eksik çıkmak, üstüne gelen rakibe karşı sorun olur */a=a0*[.35,.85,1.1][yok(r.tak.pres,1)];s.or*=(1-.6*(.4*a+.4*b+.2*e))*(1-Y.uh*.5-Y.us*.5);s.hu*=(1-.7*(.25*a+.25*b+.5*c))*(1-Y.uh);s.sv*=(1-.64*(.5*d+.35*e+.15*f))*(1-Y.us);r.cm*=1+.45*d+.2*e+.6*Y.ark;r.xm=yok(r.xm,1)*(1+.45*d)}
function bolMac(M){for(const i of [0,1])if(M.s[i].ben&&M.s[i].B)yrMac(M.s[i],M.s[1-i]);
 for(const i of [0,1]){if(!M.s[i].ben||!M.s[i].B0||!M.s[1-i].B)continue;const u=M.s[i],r=M.s[1-i],e=bolEt(u,r);u.be={hu:e.hu,cm:e.cm,rhu:e.rhu,rcm:e.rcm};u.or*=1+e.or;u.hu*=1+e.hu;u.cm*=1+e.cm;r.or*=1+e.ror;r.hu*=1+e.rhu;r.cm*=1+e.rcm;u.sv*=1+e.sv;u.yr*=1+e.yr}}
/* canlı maçta oyuncunun yeri: b topun o takıma göre uzaklığı */
function bolYer(s,i,f,b){const T=s.B[f],k=kis((b-17)/33,0,2),z=Math.min(1,Math.floor(k)),o=k-z,a=T[z][i],c=T[z+1][i];return a&&c?[a[0]+(c[0]-a[0])*o,a[1]+(c[1]-a[1])*o]:null}

/* ---- hücum setleri: {k kalıp, y:[kurucu, koşan, bitiren] yer numarası, s sıklık} ---- */
const ykn=(v,a,b,t)=>v<a?Math.max(0,1-(a-v)/t):v>b?Math.max(0,1-(v-b)/t):1,gns=q=>ykn(Math.abs(q[0]-50),26,50,14),mrk=q=>ykn(Math.abs(q[0]-50),0,20,18);
/* [ad, açıklama, görevler, özellikler, kafa oranı, asist yapan, yerleşim, rakibe göre, anlatım] */
const KLP={
bin:['Bindirme ve orta','Koşan oyuncu kanattan geçer, ceza sahasına keser.',['Topu tutan','Bindiren','Kafaya çıkan'],[[2,1],[8,3,10],[7,14,9]],.8,1,(k,r,b)=>(gns(r)+ykn(mtr(k,r),5,28,15)+mrk(b)*ykn(b[1],76,96,15))/3,t=>t('sgen')<0?1:t('sgen')>0?-1:0,'{r} bindirdi ve kesti, {b}'],
cev:['Yerden çevirme','Çizgiye inilir, geriden gelene çıkarılır.',['Pası atan','Çizgiye inen','Geriden vuran'],[[2,13],[8,4,3],[0,14,12]],0,1,(k,r,b)=>(gns(r)*ykn(r[1],68,96,14)+mrk(b)*ykn(b[1],66,90,12)+ykn(mtr(k,r),5,26,15))/3,t=>t('hat')<0?1:t('hat')>0?-.8:0,'{r} çizgiden geriye çevirdi, {b}'],
ara:['Savunma arkasına koşu','Biri savunmayı üstüne çeker, öbürü arkaya sızar.',['Ara pasını atan','Savunmayı çeken','Arkaya koşan'],[[13,2],[15,9],[8,14,0]],0,0,(k,r,b)=>(ykn(k[1],48,74,12)+ykn(b[1],74,96,12)+ykn(mtr(k,b),14,38,14))/3,t=>t('hat')>0?1.6:t('hat')<0?-1.6:0,'{k} savunmanın arkasına attı, {b}'],
duv:['Duvar pası','Ortadan ver kaçla savunma delinir.',['Topu taşıyan','Duvar olan','İçeri giren'],[[2,4],[1,2,9],[0,12,1]],0,1,(k,r,b)=>(ykn(mtr(k,r),5,20,12)+ykn(mtr(r,b),5,20,12)+mrk(b))/3,t=>(t('mar')>0?1:t('mar')<0?-.5:0)+(t('sgen')>0?.8:t('sgen')<0?-.8:0),'{r} duvar oldu, {b}'],
don:['Ters kanada çevir','Rakip bir yana toplanınca oyun öbür kanada döner.',['Topu çeviren','Boş kanattaki','İkinci direkteki'],[[2,13],[1,4,3],[0,7,14]],.35,1,(k,r,b)=>(ykn(Math.abs(k[0]-r[0]),38,100,22)+gns(r)+ykn(b[1],74,96,12))/3,t=>(t('sgen')<0?1:t('sgen')>0?-1:0)+(t('kay')>0?.6:0),'{k} oyunu ters kanada çevirdi, {b}'],
yar:['Yarı alana koşu','Top kanada açılır, bek ile stoperin arasına koşulur.',['Oyunu yönlendiren','Kanadı tutan','Araya koşan'],[[2,13],[3,1,4],[14,12,0]],.1,1,(k,r,b)=>(gns(r)*ykn(r[1],62,92,12)+ykn(Math.abs(b[0]-50),8,27,10)*ykn(b[1],62,88,12)+ykn(mtr(k,r),8,34,12))/3,t=>(t('sgen')>0?1:t('sgen')<0?-1:0)+(t('pres')<0?.5:t('pres')>0?-.4:0),'{r} yarı alana bıraktı, {b}'],
ice:['Arka direğe orta','Kanatta bekletilen top içerideki ayağa çıkar, oradan arka direğe kesilir.',['Kanatta tutan','Ortalayan','Arka direkteki'],[[2,1],[3,2],[7,14,9]],.75,1,(k,r,b)=>(gns(k)*ykn(k[1],62,92,12)+ykn(mtr(k,r),6,24,12)+mrk(b)*ykn(b[1],74,96,12))/3,t=>(t('hat')<0?1:t('hat')>0?-1:0)+(t('sgen')<0?.5:t('sgen')>0?-.4:0),'{r} arka direğe ortaladı, {b}'],
ucu:['Üçüncü adam','İki kişi paslaşırken üçüncü boşluğa koşar.',['İlk pası atan','Tek dokunan','Boşluğa koşan'],[[2,11],[1,2],[14,15,0]],0,1,(k,r,b)=>(ykn(mtr(k,r),8,26,12)+ykn(mtr(r,b),6,24,12)+ykn(b[1],60,86,12))/3,t=>(t('pres')>0?1:t('pres')<0?-.8:0)+(t('mar')>0?.7:0),'{r} tek dokundu, {b}']};
const setA=k=>KLP[k]?KLP[k][0]:'Uzaktan şut';
const SKL=['Az','Normal','Sık'],SETEN=3;
/* eski kayıtlar: kaldırılan set talimata döner, üçten fazlası düşer */
function setTem(t){if(!t||!t.set)return t;if(t.set.some(S=>S.k==='uza')&&t.uzs===undefined)t.uzs=2;if(t.set.length>SETEN||t.set.some(S=>!KLP[S.k]))t.set=t.set.filter(S=>KLP[S.k]).slice(0,SETEN);return t}
/* setin yerleşik (artı) ya da hızlı (eksi) oyunda ne kadar fırsat bulduğu; kalitesini değiştirmez */
const SYO_={bin:.2,cev:.4,ara:-1,duv:.5,don:.5,ucu:0,yar:1,ice:1},setTut=s=>{const T=k=>yok(s.tak[k],TAK0[k])-1,o=s.tak.oyun;return kis((o===1?1:o===2?-1:0)-T('pas')*.4-T('tempo')*.25-T('kaz')*.35+T('bit')*.3,-1.6,1.6)},setFr=(s,k)=>Math.exp(.5*SYO_[k]*setTut(s));
/* p: üç oyuncu, q: üç yer, tk: rakibin talimatları, u: hücum uyumu */
function setHes(k,p,q,tk,u){const K=KLP[k],at=kis(topla([0,1,2],i=>topla(K[3][i],o=>oz(p[i],o))/K[3][i].length-((p[i].ca-50)*.25+10.2))*.018,-.09,.12),ye=(K[6](...q)-.62)*.3,ra=tk?K[7](o=>yok(tk[o],1)-1)*.065:0;const v=at+ye+ra;return{at,ye,ra,q:kis(1+(v>0?v*(.55+.45*u/100):v),.8,1.2)}}
const setP=S=>{const xi=benim11();return S.y.map(i=>xi[i])},uyV=k=>G.ant?G.ant.uy[k]:50;
/* bu kalıp için en uygun üçlü */
function setOto(k){const xi=benim11(),b=tahta('h',2),l=[1,2,3,4,5,6,7,8,9,10].filter(i=>xi[i]&&xi[i].pos[0]!=='GK');let en=-9,y=[8,7,10];for(const a of l)for(const c of l)if(c!==a)for(const d of l)if(d!==a&&d!==c){const h=setHes(k,[xi[a],xi[c],xi[d]],[b[a],b[c],b[d]],null,100),v=h.at+h.ye;if(v>en){en=v;y=[a,c,d]}}return y}
/* maçta sıradaki açık oyun atağı bir setle mi geldi */
function setSec(M,s,r){if(!s.set||!s.set.length||!s.B)return null;const l=s.set.map((S,j)=>({S,j,x:S.y.map(i=>s.xi.find(x=>x.i===i))})).filter(o=>o.x.every(Boolean)&&o.x.every(x=>x.s!=='GK')&&(!o.S.z||(d=>o.S.z===1?d>0:o.S.z===2?d===0:d<0)(M.sk[M.s.indexOf(s)]-M.sk[M.s.indexOf(r)])));if(!l.length||rnd()>Math.min(.64,.15+topla(l,o=>(.08+o.S.s*.05)*setFr(s,o.S.k))))return null;
 const o=agirlikli(l,o=>[.5,1,2][o.S.s]*setFr(s,o.S.k)),st=s.sst||(s.sst={}),z=st[o.S.k]||(st[o.S.k]=[0,0]);z[0]++;const h=setHes(o.S.k,o.x.map(x=>x.p),o.S.y.map((i,q)=>o.S.b&&o.S.b[q]||s.B.h[2][i]),r.tak,yok((s.uy||{}).huc,50)),K=KLP[o.S.k];
 return{k:o.S.k,sb:o.S.b||0,x:o.x,b:o.x[2],a:o.x[K[5]],q:h.q*(1-(M.dst?Math.min(.34,Math.max(0,z[0]-1)*.06):Math.min(.2,Math.max(0,z[0]-2)*.045))),kf:K[4],y:K[8].replace(/\{(\w)\}/g,(_,c)=>kisa(o.x[{k:0,r:1,b:2}[c]].p))}}

/* ---- korner ---- */
const KHD={yak:['Ön direk',[42,93]],pen:['Penaltı noktası',[50,88]],uzak:['Arka direk',[60,92]],kisa:['Kısa korner',[14,90]]};
const kfG=p=>oz(p,7)*.7+oz(p,9)*.3;
function korOto(xi,t,sv){const B=[],l=xi.filter(x=>x.s!=='GK'&&(sv||x.p.i!==t)).sort((a,b)=>kfG(b.p)-kfG(a.p)),Y=sv?[[50,10],[41,7],[59,7],[50,17],[39,15],[61,15],[33,22],[67,22],[50,25],[50,45]]:[[50,88],[40,93],[60,93],[44,80],[58,80],[31,85],[34,57],[66,57],[50,53]];l.forEach((x,j)=>B[x.i]=Y[j]||[50,50]);const k=xi.find(x=>x.s==='GK');if(k)B[k.i]=sv?[50,3]:[50,20];const q=xi.find(x=>x.p.i===t);if(!sv&&q)B[q.i]=[2,98];return B}
const korPay=(ax,A,dx,B,T,t)=>payN(ax.filter(x=>A[x.i]&&x.s!=='GK'&&x.p.i!==t).map(x=>[...A[x.i],Math.pow(kfG(x.p)/12,1.5)]),dx.filter(x=>B[x.i]).map(x=>[...B[x.i],x.s==='GK'?1.3:Math.pow(kfG(x.p)/12,1.5)]),T[0],T[1],50);
function korTak(s){const f=s.gor&&s.xi.find(x=>x.p.i===s.gor.kor);return (f||[...s.xi].filter(x=>x.s!=='GK').sort((a,b)=>oz(b.p,3)-oz(a.p,3))[0]||{p:{}}).p.i}
/* korner bilgisi: c gol şansı çarpanı, hedef, vuran, dönüşte kontra riski (rk) ve savunmadan çıkışta fırsat (fr) */
function korHes(s,r,hd){const t=korTak(s),k=s.kor||{},K=r.kor||{},A0=korOto(s.xi,t),B0=korOto(r.xi,0,1),A=k.a?A0.map((q,i)=>i===(s.xi.find(x=>x.p.i===t)||{}).i?q:k.a[i]||q):A0,B=K.s||B0,h=s.ben?k.h||'pen':hd,T=KHD[h][1];
 const geri=A=>s.xi.filter(x=>x.s!=='GK'&&x.p.i!==t&&A[x.i]&&A[x.i][1]<62).length,ile=B=>r.xi.filter(x=>x.s!=='GK'&&B[x.i]&&B[x.i][1]>36).length;let c;
 if(h==='kisa'){const f=s.xi.find(x=>x.p.i===t);c=kis(.97+(f?oz(f.p,2)+oz(f.p,4)-25:0)*.012,.85,1.1)}
 else{const v=korPay(s.xi,A,r.xi,B,T,t)-korPay(s.xi,A0,r.xi,B0,s.ben?KHD.pen[1]:T,t),iyi=s.ben?v:-v,o=s.ben?s:r;c=1+(iyi>0?(v>0?1:-1)*uyC(o,'dur',iyi):v)*1.4}
 return{c:kis(c,.6,1.45),A,B,T,h,t,rk:Math.max(0,3-geri(A))*.06,fr:Math.max(0,ile(B)-1)*.05}}
/* sut() içinden: {c,x} */
function korMac(M,i){const s=M.s[i],r=M.s[1-i];if(!s.B||!(s.kor||r.kor))return null;const o=korHes(s,r,['yak','pen','uzak'][M.dk%3]);if(s.ben&&s.kor&&(s.kor.a||s.kor.h!=='pen')&&o.h!=='kisa')o.x=agirlikli(s.xi.filter(x=>x.s!=='GK'&&x.p.i!==o.t),x=>{const q=o.A[x.i];return q?Math.exp(-Math.pow(mtr(q,o.T),2)/50)*Math.pow(kfG(x.p)/12,2.5)+.01:.001});return o}
function korDon(M,i,o){if(rnd()<o.rk+o.fr&&!M.kdn){M.kdn=1;olay(M,'sut',1-i,(o.ad||'Korner')+' dönüşü hızlı çıkış!');sut(M,1-i);M.kdn=0}}
/* ---- uzun taç: ut={f:sıklık 0-3, y:[atan, ilk değen, bitiren] yer numarası, b:elle yerleşim} ---- */
const UTY=[3,84],UTF=['Kapalı','Az','Normal','Sık'],UTP=[0,.05,.09,.14],utB=p=>oz(p,0)*.5+oz(p,14)*.5,xiDolu=()=>benim11().map((p,i)=>p&&{p,i,s:dizi()[i][0]}).filter(Boolean);
function utOto(xi){const l=xi.filter(x=>x.s!=='GK'),en=f=>{l.sort((a,b)=>f(b.p)-f(a.p));return (l.shift()||{i:1}).i},d=en(kfG),a=en(p=>oz(p,9)-utB(p)*.25);return[a,d,en(utB)]}
function utYer(xi,y){const B=[],Y=[[47,83],[61,87],[36,79],[57,76],[34,57],[66,57],[50,52]];B[y[0]]=UTY;B[y[1]]=[40,93];B[y[2]]=[53,91];xi.filter(x=>x.s!=='GK'&&!y.includes(x.i)).sort((a,b)=>kfG(b.p)-kfG(a.p)).forEach((x,j)=>B[x.i]=Y[j]);const k=xi.find(x=>x.s==='GK');if(k)B[k.i]=[50,20];return B}
const utTah=(U,xi)=>{const A=utYer(xi,U.y);return U.b?A.map((q,i)=>i===U.y[0]?q:U.b[i]||q):A};
/* en: atan kaç metre atabilir, uz: topun gideceği mesafe */
function utHes(s,r,U){const x=U.y.map(i=>s.xi.find(q=>q.i===i));if(x.some(q=>!q||q.s==='GK'))return null;const A=utTah(U,s.xi),B=(r.kor&&r.kor.s)||korOto(r.xi,0,1),T=A[U.y[1]],V=A[U.y[2]],en=17+oz(x[0].p,9)*.75,uz=mtr(UTY,T),ref=p=>(p.ca-50)*.25+10.2,g=(ax,P)=>korPay(ax,A,r.xi,B,P,x[0].p.i);
 const at=kis((kfG(x[1].p)-ref(x[1].p)+utB(x[2].p)-ref(x[2].p))*.014,-.09,.11),me=-kis((uz-en)*.025,0,.25),ye=kis((g(s.xi,T)-.42)*.3+(g(s.xi,V)-.42)*.3,-.12,.12),pa=(ykn(mtr(T,V),4,13,9)-.85)*.2,v=at+me+ye+pa;
 const geri=s.xi.filter(q=>q.s!=='GK'&&A[q.i]&&A[q.i][1]<62).length,ile=r.xi.filter(q=>q.s!=='GK'&&B[q.i]&&B[q.i][1]>36).length;
 return{x,A,B,en,uz,at,me,ye,pa,q:kis(1+uyC(s,'dur',v),.65,1.2),rk:Math.max(0,3-geri)*.06,fr:Math.max(0,ile-1)*.05}}
/* sut() içinden: atak uzun taçla mı geldi */
function utSec(M,s,r){const U=s.ut;if(!U||!U.f||!s.B||rnd()>UTP[U.f])return null;const h=utHes(s,r,{y:U.y||utOto(s.xi),b:U.b});if(!h)return null;const st=s.sst||(s.sst={}),z=st.utac||(st.utac=[0,0]);z[0]++;const[a,d,b]=h.x.map(q=>kisa(q.p));return{k:'utac',x:h.x,ad:'Uzun taç',b:h.x[2],a:h.x[1],q:h.q*(1-Math.min(.2,Math.max(0,z[0]-2)*.045)),kf:.4,y:`${a} attı, ${d} indirdi, ${b}`,rk:h.rk,fr:h.fr}}
/* sıradaki maçın önizlemesi */
function onMac(){const m=benimMac();if(G.dst||!m||benim11().some(p=>!p))return null;return m.c==='LIG'?macKur(m.h,m.d):kupaMac(m)}

/* ---- düzenleme ---- */
const bolU=(f,z)=>f==='s'?'sav':z===2?'huc':'cik';
/* uyum kaybı son maçtaki düzene (G.ant.es) olan uzaklıktan hesaplanır: oyuncuyu eski yerine koyunca uyum da aynen geri gelir */
const uyAl=()=>JSON.parse(JSON.stringify({u:G.ant.uy,b:G.tak.bol||null,ka:G.tak.ka||null,ks:G.tak.ks||null,ut:G.tak.ut||null,st:(G.tak.set||[]).map(s=>s.k)}));
const uyEs=()=>{if(G.ant&&!G.dst)G.ant.es=uyAl()},uyEs0=()=>{if(G.ant&&!G.ant.es)uyEs()};
function uyHes(){const A=G.ant,E=A&&A.es,T=G.tak;if(!E||G.dst)return;const p={cik:0,huc:0,sav:0,dur:0},fk=(a,b)=>topla(a.map((q,i)=>q&&b[i]?mtr(q,b[i]):0),x=>x);
 for(const f of['h','s'])for(const z of[0,1,2]){const b=bolV(f,z);if(b)p[bolU(f,z)]+=kis(fk(b,E.b&&E.b[f]&&E.b[f][z]||otoB(f,z))*.12,0,10)}
 if(T.ka||T.ks||T.ut){const X=xiDolu(),kt=(gorevli('kor')||{}).i;for(const [k,f] of[['ka','a'],['ks','s']])if(T[k])p.dur+=kis(fk(T[k],E[k]||korOto(X,f==='a'?kt:0,f==='s'))*.12,0,6);
  if(T.ut){const e=E.ut||{y:utOto(X)};p.dur+=T.ut.y.filter((v,i)=>v!==e.y[i]).length;if(T.ut.b)p.dur+=kis(fk(T.ut.b,e.b||utYer(X,T.ut.y))*.12,0,6)}}
 p.huc+=(T.set||[]).filter(s=>!E.st.includes(s.k)).length*2;
 for(const k in p)A.uy[k]=+kis(E.u[k]-Math.min(p[k],20),Math.min(20,E.u[k]),100).toFixed(2)}
function bolYaz(f,z,b){if(!G.tak.bol)G.tak.bol={h:[null,null,null],s:[null,null,null]};G.tak.bol[f][z]=b}
function geriKoy(){uyEs0();UI.geri=JSON.stringify({k:G.kulup,mo:G.mo||null,t:G.tak,u:G.ant&&G.ant.uy})}
/* diziliş değişince yer numaraları kayar: tahtalar otomatiğe döner, setler yeniden eşlenir */
function tahtaSil(yalnizS){if(G.tak.bol)G.tak.bol=yalnizS?{h:G.tak.bol.h,s:[null,null,null]}:null;if(!yalnizS){G.tak.ka=G.tak.ks=null;if(G.tak.ut){G.tak.ut.b=null;G.tak.ut.y=utOto(xiDolu())}if(G.tak.set)G.tak.set.forEach(S=>S.y=setOto(S.k))}}
