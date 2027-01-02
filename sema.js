// KULÜBE oyun kurulumu ve pres tuzağı şemaları. Seçim G.tak.kur, tuz, tyn (taraf), tet (zaman); hepsi sayı, 0 şemasız demek.
// Şema takımın 1. ve 2. bölgedeki yerini değiştirir (elle dizilen bölgeye dokunmaz) ve maçta her çıkış denemesinde pres ile kurulum karşılaşır.
// G.sma={k:{şema:alışkanlık},t:{...}}, G.smS sezon sayıları. Maçta: s.sma, s.ss, s.Bm şemasız tahtalar, s.smk son uygulanan seçim.
Object.assign(TAK0,{kur:0,tuz:0,tyn:0,tet:1});
const TAKN={kur:8,tuz:7,tyn:3,tet:3},takUy=(k,v)=>Number.isInteger(v)&&v>=0&&(TAKN[k]?v<TAKN[k]:v<=4);
const smNk=t=>t.split(' ').map(q=>{const a=q.split(',');return[+a[0],+a[1],a[2]]});
/* [ad, açıklama, 1. bölgedeki yerler (x,y,cins), kalecinin yeri, kilit özellikler] cins: D stoper B bek M orta K kanat/ofansif F santrfor */
const KRM=[['Dizilişime göre','Şema yok, takım dizilişteki yerlerinden çıkar.'],
['3+2','Geride üç kişi, önlerinde iki kişi. Bir bek stoperlerin yanına iner.',smNk('22,20,D 50,17,D 78,20,B 36,35,M 64,35,M 8,50,B 92,50,K 32,60,K 68,60,K 50,73,F'),5,[2,1,14]],
['2+3','Stoperler geride kalır, bekler ön liberonun iki yanına girer.',smNk('36,17,D 64,17,D 22,34,B 50,32,M 78,34,B 8,58,K 92,58,K 36,56,M 64,56,K 50,73,F'),5,[2,1,12]],
['4+2','Dörtlü geride açılır, iki orta saha önlerinde durur.',smNk('12,26,B 36,18,D 64,18,D 88,26,B 38,37,M 62,37,M 12,58,K 88,58,K 50,55,K 50,73,F'),5,[2,11,1]],
['3+1','Üçlünün önünde tek kişi, geri kalan herkes ileride.',smNk('24,20,D 50,17,D 76,20,B 50,35,M 9,48,B 91,48,K 34,54,M 66,54,K 40,71,F 62,69,K'),5,[2,13,12]],
['Kaleci dahil','Kaleci stoperlerin arasına girer, stoperler kenarlara açılır.',smNk('20,17,D 80,17,D 38,31,M 62,31,M 7,40,B 93,40,B 27,56,K 73,56,K 50,53,K 50,73,F'),13,[2,12,1]],
['Uzun vur, ileride kap','Top hedef oyuncuya vurulur, çevresindekiler düşen topa koşar.',smNk('34,20,D 66,20,D 14,29,B 86,29,B 50,40,M 50,71,F 35,63,K 65,63,K 50,57,M 24,73,K'),6,[7,9,15]],
['Bir yana yığ, ters çevir','Oyuncular bir kanatta toplanır, öbür kanat boş bırakılıp top oraya çevrilir.',smNk('28,18,D 60,18,D 10,33,B 28,37,M 48,33,M 12,54,K 32,55,K 54,56,K 92,58,B 46,73,F'),5,[2,13,3]]];
const TZK=[['Tuzak yok','Pres ayarındaki gibi basarız, özel tuzak kurmayız.'],
['Kanada it','Ortayı kapatır, topu kenara oynatır, çizgide sıkıştırırız.',smNk('54,80,F 40,72,K 13,68,K 66,70,K 28,57,M 52,58,M 11,46,B 34,41,D 58,40,D 80,45,B'),[4,26,64,90],[15,5,8]],
['Ortaya çek','Kenarları kapatır, ortayı açık gösterir, top gelince üç yandan kapanırız.',smNk('41,80,F 59,80,K 15,73,K 85,73,K 39,57,M 61,57,M 18,49,B 82,49,B 38,40,D 62,40,D'),[34,66,58,84],[14,5,15]],
['Zayıf ayağa bırak','Topla en kötü savunmacısını boş bırakır, top ona gelince üstüne çıkarız.',smNk('62,81,F 47,77,K 24,70,K 78,69,K 40,60,M 61,58,M 13,48,B 37,41,D 61,41,D 85,46,B'),[14,44,74,95],[15,8,14]],
['Geri pasa zıpla','Bekler, geri pas gelince bütün takım kaleciye kadar öne koşarız.',smNk('50,88,F 37,80,M 63,80,K 17,76,K 83,76,K 50,64,M 16,55,B 40,47,D 60,47,D 84,55,B'),[30,70,82,98],[8,15,10]],
['Uzun topa zorla','Kısa pasları adam adama kapatır, uzun vurdurup topu toplarız.',smNk('42,84,F 58,84,K 20,76,K 80,76,K 50,70,M 50,54,M 16,47,B 38,38,D 62,38,D 84,47,B'),[30,70,36,58],[6,7,9]],
['Orta alanda kapan','Geri çekilip bekler, rakip ortaya gelince hep birlikte kapanırız.',smNk('45,65,F 57,61,K 18,57,K 82,57,K 40,50,M 60,50,M 16,39,B 39,34,D 61,34,D 84,39,B'),[25,75,42,62],[14,5,8]]];
const TYN=['Rakibe göre','Sol kanadımız','Sağ kanadımız'],TET=['Erken','Dengeli','Sabırlı'];
const SMC={CB:0,RB:1,LB:1,DM:2,CM:2,AM:3,RW:3,LW:3,ST:4},SMG={D:0,B:1,M:2,K:3,F:4};
/* yerleri oyunculara dağıtır: herkes kendi yerine en yakın ve mevkisine uygun noktaya. l: [yer no, mevki, x, y] */
function smAta(l,Q){const m=(a,q)=>Math.abs(a[2]-q[0])*.8+Math.abs(a[3]-q[1])*.45+Math.pow(SMC[a[1]]-SMG[q[2]],2)*7,n=l.length,s=Q.map((_,i)=>i);
 for(let t=0,d=1;d&&t<30;t++){d=0;for(let i=0;i<n;i++)for(let j=i+1;j<s.length;j++){const o=m(l[i],Q[s[i]])+(j<n?m(l[j],Q[s[j]]):0),y=m(l[i],Q[s[j]])+(j<n?m(l[j],Q[s[i]]):0);if(y<o-.01){[s[i],s[j]]=[s[j],s[i]];d=1}}}return l.map((_,i)=>Q[s[i]])}
/* şemanın tahtası ya da null. B: şemasız tahta, ys: 1 ise aynadaki hali */
function smTah(f,z,t,l,B,ys){const S=f==='h'?KRM[t.kur||0]:TZK[t.tuz||0];if(!S||!S[2]||(f==='h'?z===2:z===0))return null;const dy=f==='h'?(z?12:0):(z===1?-14:0)+(yok(t.hat,1)-1)*3,Q=S[2].map(q=>[ys?100-q[0]:q[0],kis(q[1]+dy,12,94),q[2]]),o=B.map(q=>q&&[...q]),L=l.filter(a=>a[1]!=='GK'&&B[a[0]]).map(a=>[a[0],a[1],B[a[0]][0],B[a[0]][1]]);
 smAta(L,Q).forEach((q,i)=>o[L[i][0]]=[Math.round(q[0]),Math.round(q[1])]);const k=l.find(a=>a[1]==='GK');if(k&&f==='h')o[k[0]]=[50,S[3]+(z?8:0)];return o}
/* tuzağın kurulacağı kanat: rakibin topla daha zayıf olan yanı. 0 bizim sol, 1 sağ */
const smTop=p=>(oz(p,2)*2+oz(p,1)+oz(p,12))/4;
function smYan(t,r,B){if(t.tyn)return t.tyn-1;if(!r)return 0;const o=[[],[]];for(const x of r.xi){if(x.s==='GK'||SMC[x.s]>2)continue;const b=B&&B[x.i],X=b?b[0]:x.xy?x.xy[0]:D[r.d][x.i][1];if(X>54)o[0].push(smTop(x.p));else if(X<46)o[1].push(smTop(x.p))}const a=l=>l.length?topla(l,x=>x)/l.length:12;return a(o[1])<a(o[0])?1:0}
const smAk=t=>[t.kur||0,t.tuz||0,t.tyn||0].join(),smHy=t=>(t.kur===7&&t.yon===2)?1:0;
/* maç tarafı: seçim değişmişse tahtaları yeniden kurar */
function smUyg(M){if(!M.s.some(s=>s.ben))return;M.s.forEach((s,i)=>{if(!s.B)return;const t=s.tak,k=smAk(t)+','+yok(t.yon,1)+','+yok(t.hat,1)+','+s.xi.length;if(s.smk===k)return;if(!s.Bm)s.Bm=s.B;s.smk=k;const r=M.s[1-i],el=s.el||{h:[],s:[]};s.smy=smYan(t,r,r&&(r.Bm||r.B)&&(r.Bm||r.B).h[0]);
 if(!t.kur&&!t.tuz){s.B=s.Bm;return}const Y={h:[],s:[]};for(const f of['h','s'])for(const z of[0,1,2])Y[f][z]=!el[f][z]&&smTah(f,z,t,s.xi.map(x=>[x.i,f==='h'?x.s:x.sx||x.s]),s.Bm[f][z],f==='h'?smHy(t):s.smy)||s.Bm[f][z];s.B=Y;if(s.ben&&!s.B0)s.B0=s.Bm})}
/* taktik ekranı: seçili şemanın tahtası */
function smT(f,z){const t=G.tak;if(f==='h'?!t.kur:!t.tuz)return null;const l=f==='h'?dizi():sdizi(),K=UI.onm_,r=K&&K.s.find(s=>!s.ben);return smTah(f,z,t,l.map((a,i)=>[i,a[0]]),otoB(f,z),f==='h'?smHy(t):smYan(t,r,r&&r.B&&r.B.h[0]))}
/* rakiplerin şemaları kulübe ve sezona göre sabit */
function smYz(s){const r=tohum([...s.k].reduce((a,c)=>a*29+c.charCodeAt(0)|0,G.sezon*61+5)),t=s.tak,a=r(),b=r(),c=r();if(a<.7)t.kur=t.cik===2||t.pas===2?6:t.oyun===1?[1,2,4,5][Math.floor(b*4)]:[1,2,3,7][Math.floor(b*4)];if(c<.62)t.tuz=t.pres===2?[1,3,4,5][Math.floor(r()*4)]:t.pres===0?6:[1,2,3,6][Math.floor(r()*4)];s.sma={k:{},t:{},o:62+Math.floor(r()*25)}}

/* ---- alışkanlık ---- */
const SM0=20,smL=()=>G.sma||(G.sma={k:{},t:{}}),smAl=(g,k)=>yok(smL()[g][k],SM0),smV=(s,g,k)=>{const A=s.sma;return A?yok(A[g][k],yok(A.o,SM0)):70};
const smArt=(g,k,m)=>{if(k)smL()[g][k]=+Math.min(100,smAl(g,k)+(100-smAl(g,k))*m).toFixed(1)};
function smAnt(t){if(G.dst)return;if(t==='cik')smArt('k',G.tak.kur,.07);if(t==='sav')smArt('t',G.tak.tuz,.07)}
/* maç sonu: oynanan şemalar denendikçe oturur, kullanılmayanlar yavaş unutulur */
function smMac(s){if(G.dst)return;const A=smL(),Z=G.smS||(G.smS={k:{},t:{}});for(const g of['k','t']){const o=s.ss&&s.ss[g]||{};for(const k in A[g])if(!o[k]&&A[g][k]>30)A[g][k]=+(A[g][k]-.6).toFixed(1);for(const k in o){if(+k)smArt(g,+k,Math.min(.14,.02+o[k][0]*.007));const z=Z[g][k]||(Z[g][k]=[0,0,0,0,0,0]);o[k].forEach((v,j)=>z[j]+=v)}}}
/* ---- maçtaki karşılaşma ---- */
/* satır kurulum, sütun tuzak: artı kurana, eksi basana yarar */
const SMX=[[0,-.01,-.01,-.01,-.01,-.01,0],[0,.04,-.04,.02,.03,0,0],[0,.05,-.08,-.02,.02,0,.03],[0,-.06,.05,0,-.02,-.02,-.02],[0,-.02,.03,0,-.03,-.04,.05],[0,.02,0,.04,.07,.05,-.02],[0,.03,.03,.04,.02,-.06,-.04],[0,-.05,.05,.02,-.03,-.02,.04]];
/* tuzak tutarsa şut ihtimali, aşılırsa atağın büyümesi */
const SMQ=[.09,.17,.27,.19,.25,.11,.2],SMA=[1.1,1.3,1.42,1.36,1.55,1.28,1.14],SMK=[1,.85,1,.85,1.3,1.4,.25,1],SMB=[1,1,1.04,.95,1.1,1.12,1.04,1.08];
const smO=(l,q)=>topla(l,x=>topla(q,i=>oz(x.p,i))/q.length*(.8+.2*x.kon/100))/(l.length||1),smSr=(s,b,yn)=>s.xi.filter(x=>x.s!=='GK'&&b[x.i]).sort((x,y)=>yn*(b[x.i][1]-b[y.i][1])||x.i-y.i);
/* bizim çıkışımız, onların baskısı: sahadaki alan payı ve oyuncu farkı */
function smDu(s,r){const K=s.tak.kur||0,T=r.tak.tuz||0,a=s.B.h[0],b=r.B.s[2],A=smSr(s,a,1),R=smSr(r,b,-1);let f;if(K===6){const h=A.slice(-4),d=R.slice(-4);f=smO(h,[7,9,15])-smO(d,[7,9,14])}else f=smO(A.slice(0,5),[2,1,12,13])-smO(R.slice(0,5),T?[...TZK[T][4],5]:[15,5,14,10])+.6;
 return{f,y:savas(agT(s.xi,a,'h',0),agT(r.xi,b,'s',2),'cik').t,A,R}}
/* tuzak ile rakibin oyunu: artı ise tuzak o oyuna uyuyor, eksi ise boşa düşüyor */
function tzSis(Z,s){const T=k=>yok(s.tak[k],TAK0[k]),sa=s.xi.filter(x=>x.s!=='GK'),n=f=>sa.filter(x=>f.test(x.s)).length,o=T('oyun'),st=sa.filter(x=>x.s==='ST'),ar=sa.filter(x=>/CB|RB|LB/.test(x.s)),rf=topla(s.xi,x=>x.p.ca)/(s.xi.length||1)*.25-2.3;let v=0;
 if(Z===1)v=(n(/RB|LB/)<2?.5:0)+(T('gen')<1?.45:T('gen')>1?-.3:0)+(o===3?-.5:0)+.1;
 else if(Z===2)v=(n(/DM|CM|AM/)<3?.5:n(/DM|CM|AM/)>3?-.35:0)+(T('gen')>1||o===3?.5:T('gen')<1?-.2:0)+(o===1?-.25:0)+.1;
 else if(Z===3)v=ar.length?kis((rf+1.2-Math.min(...ar.map(x=>smTop(x.p))))*.14,-.3,.7):0;
 else if(Z===4)v=(T('cik')<1?.6:T('cik')>1?-.7:0)+(T('tempo')<1?.3:0)+(T('pas')>1?-.3:0)+.05;
 else if(Z===5)v=(T('cik')<1||T('pas')<1?.5:0)+(T('pas')>1?-.4:0)-(st.length?kis((Math.max(...st.map(x=>kfG(x.p)))-rf-1.5)*.12,-.3,.4):-.3);
 else if(Z===6)v=(o===1?.5:o===2?-.5:0)+(T('ment')>2?.3:0)+(T('pas')<1?.25:T('pas')>1?-.4:0);
 return kis(v,-.35,.95)}
/* elle kurulan çıkışın açığı: arkada boş kalan yerler ve topu çıkaracak adam eksiği. Hazır düzenlerin hepsinde sıfırdır */
const smAcik=s=>{const B=s.B.h[0],n=s.xi.filter(x=>x.s!=='GK'&&B[x.i]&&B[x.i][1]<=42).length+(s.tak.kur===5?1:0);return yok(s.yrh&&s.yrh.h[0],0)*.7+Math.max(0,4-n-Math.max(0,11-s.xi.length))*.17},smBas_=r=>r.xi.filter(x=>x.s!=='GK'&&r.B.s[2][x.i]&&r.B.s[2][x.i][1]>=58).length;
function smDk(M,i,c){const s=M.s[i],r=M.s[1-i];if(!s.ben&&!r.ben||!s.B||!r.B||s.xi.length<7||r.xi.length<7)return c;const K=s.tak.kur||0,T=r.tak.tuz||0,pr=yok(r.tak.pres,1),ac=M.dst?smAcik(s):0,kt=ac>.06&&rnd()<Math.min(.34,ac*.36*[.18,.9,1.4][pr]*kis(smBas_(r)/4.5,.4,1.5));if(!kt&&(!K&&!T&&!(M.dst&&pr>1)||rnd()>.42))return c;
 const d=smDu(s,r),fk=K?smV(s,'k',K):60,ft=T?smV(r,'t',T):60,tt=yok(r.tak.tet,1)-1,ss=(q,g,k)=>{const o=q.ss||(q.ss={k:{},t:{}});return o[g][k]||(o[g][k]=[0,0,0,0,0,0])},zk=ss(s,'k',K),zt=T?ss(r,'t',T):[0,0,0,0,0,0];zk[0]++;zt[0]++;
 const hk=K?kis((45-fk)*.001-d.f*.0035,0,.05):0,ht=T?kis((45-ft)*.001+d.f*.0035,0,.05):0,u=rnd(),w=rnd();let ok,ha=0;
 if(kt)ok=0;else if(u<hk){ok=0;ha=1}else if(u<hk+ht){ok=1;ha=2}else ok=w<kis(.69+kis(d.f*.03,-.2,.2)+SMX[K][T]*(SMX[K][T]<0?.6:1)-(T&&M.dst?tzSis(T,s)*.1:0)+(d.y-SMR-SMT[T])*.8+(K?(fk-55)*.0018:0)-(T?.07+(ft-55)*.0028-tt*.025:0)-(yok(r.tak.pres,1)-1)*.03,.15,.93);
 if(ha===1)zk[5]++;if(ha===2)zt[5]++;
 /* isimler: kurulumda topla en zayıf olan ya da tuzağın içindeki; basanlarda bölgeye en yakın top kapan */
 const Z=T?TZK[T][3]:[20,80,66,92],ys=T&&r.smy,X=q=>ys?100-q:q,mx=X((Z[0]+Z[1])/2),my=(Z[2]+Z[3])/2,uz=(q,x,y)=>Math.hypot((q[0]-x)*.68,(q[1]-y)*1.05),A5=K===6?d.A.slice(-4):d.A.slice(0,6),vk=A5.map(x=>[x,uz(s.B.h[0][x.i],100-mx,100-my)*.35+smTop(x.p)*1.2]).sort((a,b)=>a[1]-b[1])[0][0],ka=r.xi.filter(x=>x.s!=='GK'&&r.B.s[2][x.i]).map(x=>[x,uz(r.B.s[2][x.i],mx,my)*.5-oz(x.p,5)*.8]).sort((a,b)=>a[1]-b[1])[0][0];
 const g=hkRas(M,i+6),ad=x=>kisa(x.p),kx=kis(mx+g()*14-7,5,95),ky=kis(K===6?46+g()*8:my+g()*8-4,34,92),TA=kt?'Çıkarken kaptırılan top':T?`Tuzak: ${TZK[T][0]}`:'Önde baskı';
 if(ok){zk[1]++;zt[2]++;const e=(T||K?SMA[T]:1.45)*SMB[K]*(ha===2?1.2:1)*(1-(tt*.07));M.tz={i,es:1,K,T,u:K?`Kurulum: ${KRM[K][0]}`:pr>1?'Baskıyı aşan çıkış':'Geriden oyun kurma',v:vk};
  if((T||ha)&&g()<.3)olay(M,'atak',i,ha===2?`${ad(ka)} zamansız çıktı, tuzak bozuldu. ${tAd(s.k)} rahat çıktı.`:K===6?`${ad(vk)} uzun topu indirdi, ${tAd(s.k)} baskının arkasına geçti.`:`${ad(vk)} tuzaktan çıktı, ${tAd(s.k)} baskıyı aştı.`);M.tzk=[i,'k',K];return c*e}
 zk[2]++;zt[1]++;const q=kt?.34+ac*.2:SMQ[T]*SMK[K]*(ha===1?1.25:1)*(1+tt*.12);
 if(rnd()<q){const a=r.is.sut,b=M.sk[1-i];M.tz={i:1-i,x:kx,y:ky,v:vk,a:ka,u:TA,ha,kt,xk:kt?1.55:0};sut(M,1-i);M.tz=null;if(T){zt[3]+=r.is.sut-a;zt[4]+=M.sk[1-i]-b}}
 else if((M.sr||M.dst)&&g()<.6){const kl=s.xi.find(x=>x.s==='GK'),p=x=>s.B.h[0][x.i],o=A5.filter(x=>x!==vk),il=o[Math.floor(g()*o.length)]||vk,a=[[0,kl?kl.i:il.i,50,K===6?13:K===5?14:10,`${ad(kl||il)} ${K===6?'uzun oynadı':'kısa başlattı'}`]];if(K!==6)a.push([0,il.i,...p(il),`${ad(il)} oyunu kurdu`]);a.push([0,vk.i,100-kx,Math.max(16,100-ky-3),`${ad(vk)} ${ha===1?'yanlış yerde kaldı':kt?'pas atacak adam bulamadı':T?'tuzağa düştü':'sıkıştı'}`],[1,ka.i,100-kx,Math.max(18,100-ky),`${ad(ka)} kesti`]);
  olay(M,'atak',1-i,ha===1?`${ad(vk)} kurulumda yanlış yerde kaldı, ${ad(ka)} topu aldı.`:kt?`${ad(vk)} çıkarken pas atacak adam bulamadı, ${ad(ka)} topu kaptı.`:T?`${ad(vk)} tuzağa düştü (${kucH(TZK[T][0])}), ${ad(ka)} topu aldı.`:`${ad(ka)} çıkışı kesti, ${ad(vk)} topu kaptırdı.`,{th:kt?1:0,h:{i,w:1-i,u:TA,a:a.map(q=>[q[0],q[1],Math.round(q[2]),Math.round(q[3]),q[4]])}})}
 return c*.12}
/* çıkıştan gelen şut ve goller kurulumun hanesine yazılır */
function smSon(M,a,b){const k=M.tzk;M.tz=null;M.tzk=null;if(!k)return;const s=M.s[k[0]],z=s.ss.k[k[2]];z[3]+=s.is.sut-a[k[0]];z[4]+=M.sk[k[0]]-b[k[0]]}
/* alan payının denge noktası ve tuzakların kendi payı */
const SMT=[0,.02,-.01,-.045,.02,.005,.15];
const SMR=.545;
/* sahnenin başlangıcı: tuzakta kapılan top ya da tuzaktan çıkış. hkBas biçiminde döner */
function smBas(M,i,h,son){const z=M.tz,s=M.s[i],ad=x=>kisa(x.p);if(!z||z.i!==i)return null;if(!z.es){const y=Math.min(z.y,86);return{A:[[1,z.v.i,z.x,y,`${ad(z.v)} topu kaptırdı`],[0,z.a.i,z.x,y,`${ad(z.a)} ${z.kn?'ayağından aldı':z.kt?'önde kaptı':z.ha?'hatayı yakaladı':z.u==='Önde baskı'?'baskıyla kazandı':'tuzakta kazandı'}`]],a:z.a,p:[z.x,y],kap:1,u:z.u}}
 const kl=s.xi.find(x=>x.s==='GK');if(!kl||h()<.3)return null;const L=smSr(s,s.B.h[0],1).filter(x=>!son.includes(x)),A=[],p=x=>s.B.h[0][x.i];if(L.length<4)return null;if(z.K===6){const a=[...L.slice(-4)].sort((a,b)=>kfG(b.p)-kfG(a.p))[0];return{A:[[0,kl.i,50,13,`${ad(kl)} uzun oynadı`],[0,a.i,...p(a),`${ad(a)} havada kazandı`]],a,p:[...p(a)],uz:1,u:z.u}}
 const a=L[Math.floor(h()*3)],q=L.slice(3,7),b=q[Math.floor(h()*q.length)]||L[3];return{A:[[0,kl.i,50,z.K===5?14:10,`${ad(kl)} kısa başlattı`],[0,a.i,...p(a),`${ad(a)} oyunu kurdu`],[0,b.i,...p(b),`${ad(b)} ${z.T?'tuzaktan çıktı':'pası aldı'}`]],a:b,p:[...p(b)],u:z.u}}
