// KULÜBE taktik karşılaşması: iki takımın seçimleri birbirine karşı ne yapıyor. gucHesap her çağrıldığında yeniden hesaplanır (tcUyg).
// Üç başlık: O top çıkarma ve orta saha, Y yerleşik hücum, H hızlı hücum. Artı hücum edene, eksi savunana yarar.
// Tabloların satırı hücum edenin, sütunu savunanın seçimi. Her satırın ve sütunun toplamı sıfıra yakındır: tek başına iyi seçim yoktur, rakibe göre iyidir.
// M.tc=[{O,Y,H,L:[[başlık, puan, yazı]]},...]. TCG: arkadaş maçında tam, kariyerde yarım güç.
const TCG=M=>M.dst?1:.42,TCT={
cp:[[.8,0,-1.1],[.1,.05,-.1],[-.8,-.1,1.2]],/* kaleden çıkış, pres */
gs:[[-.9,0,1],[0,0,0],[1,0,-.9]],/* hücum genişliği, savunma genişliği */
bh:[[.8,0,-.7],[0,0,0],[-.7,0,.8]],/* son bölge, savunma hattı */
tm:[[-.6,0,.7],[0,0,0],[.7,0,-.6]],/* tempo, markaj */
ph:[[.4,0,-.4],[0,0,.1],[-1,0,1.2]],/* pas, savunma hattı */
kk:[[.6,0,-.7],[0,0,0],[-.6,0,.9]],/* topu kazanınca, topu kaybedince */
uz:[[-.4,0,.5],[0,0,0],[.6,0,-.6]],/* uzaktan şut, savunma hattı */
oo:[[0,0,0,0],[0,0,-.9,.7],[0,.9,0,-.7],[0,-.7,.9,0]]};/* oyun tarzı: kontra topu tutanı, top tutan kanatçıyı, kanatçı kontracıyı zorlar */
const TCY={
cp:[['Kısa çıkışla baskısız ilerledi','','Kısa çıkarken baskıya takıldı'],['','',''],['Uzun vurup topu rakibe verdi','','Uzun toplarla baskının üstünden geçti']],
gs:[['Ortadan geldi, daralan savunmaya takıldı','','Ortadaki boşlukları buldu'],['','',''],['Kanatlarda boş alan buldu','','Kanatlarda açılan savunmaya takıldı']],
bh:[['Kapanan savunmaya erken şutla karşılık verdi','','Acele şutlarla önde duran savunmayı geçemedi'],['','',''],['Kapanan savunmanın önünde top çevirdi','','Sabırla öne çıkan savunmanın açığını buldu']],
tm:[['Yavaş oynadı, alan savunması hep yerleşikti','','Topu gezdirip adam markajını dağıttı'],['','',''],['Hızlı pasla alan savunmasını kaydırdı','','Hızlı oynadı ama adam markajı topa yetişti']],
ph:[['Kapalı savunmayı kısa pasla zorladı','','Kısa oynadı, arkadaki boşluğu kullanmadı'],['','',''],['Uzun topları geride duran savunma topladı','','Uzun toplarla savunmanın arkasına sarktı']],
uz:[['Uzaktan vurmadı, kapanan savunmanın içine giremedi','','Uzaktan vurmak yerine arkadaki boşluğu aradı'],['','',''],['Kapanan savunmaya yayın önünden vurdu','','Uzaktan vurdu, arkadaki boşluğu kullanmadı']],
kk:[['Topu kazanınca sakin kalıp oyunu kurdu','','Kazandığı topu hemen geri kaptırdı'],['','',''],['Hızlı çıktı ama rakip yerine dönmüştü','','Topu kapınca boş kalan alana hızlı çıktı']]};
let TCB=null;
/* alan payları: kadro ya da yerleşim değişmedikçe yeniden hesaplanmaz */
function tcAlan(M){const[a,b]=M.s,k=a.xi.concat(b.xi).map(x=>x.p.i).join();if(!TCB||TCB.M!==M||TCB.a!==a.B||TCB.b!==b.B||TCB.k!==k)TCB={M,a:a.B,b:b.B,k,H:bolHes({...a,B0:null},b)};return TCB.H}
/* kimin oynadığı: adam markajı ikili eşleşmeye, uzun top santrforun havadaki gücüne, geniş oyun orta yapana, kısa pas ve tempo tekniğe, derin savunma stoperin kafasına, baskı bacakların tazeliğine bağlıdır.
   Köşeli parantez: gerçek kadrolarda ölçülen ortalama ve yayılım */
function tcOyn(s,r,T,U,{o,al,on,sv,st,sah,gn}){
 if(U('mar')>1&&on.length&&sv.length)al('Y',o(on,4,s)+o(on,8,s)-o(sv,6,r)-o(sv,8,r),'Adam markajında kanatları savunmacılarını geçti','Adam markajında savunmacılara takıldı',[3.16,1.4],.3);
 if(T('pas')>1&&st.length&&sv.length)al('H',Math.max(...st.map(x=>o([x],7,s)+o([x],9,s)))/2-(o(sv,7,r)+o(sv,9,r))/2,'Uzun toplarda santrforu stoperleri ezdi','Uzun topları stoperler topladı',[0,.8],.32);
 if(gn>1){const k=sah.filter(x=>/RW|LW|RB|LB/.test(x.s));if(k.length)al('Y',o(k,3,s),'Kanatlardan isabetli ortalar geldi','Kanatlardan gelen ortalar yerini bulmadı',[1,.35],.22)}
 if(!T('pas'))al('O',(o(sah,1,s)+o(sah,2,s))/2,'Kısa paslarını ayağı düzgün oyuncularla oynadı','Kısa oynadı ama ayağı yetmedi',[-1.33,.3],.22);
 if(T('tempo')>1)al('Y',(o(sah,11,s)+o(sah,2,s))/2,'Hızlı oyunu doğru kararlarla oynadı','Hızlı oynarken pas hatası yaptı',[-1.16,.28],.2);
 if(!U('hat')&&sv.length)al('Y',-(o(sv,7,r)+o(sv,6,r))/2,'Derinde bekleyen stoperler ceza sahasını koruyamadı','Derinde bekleyen stoperler ceza sahasını kapattı',[-.15,.75],.25);
 /* önde baskı ilk bölümde diri, bacaklar ağırlaşınca arkası açılır */
 if(U('pres')){const l=r.xi.filter(x=>x.s!=='GK'),y=kis((88-topla(l,x=>x.kon)/(l.length||1))/7,0,1.3)*[0,.45,1][U('pres')];al('H',y,'Yorulan rakibin baskısı boşa düştü','',[0,1],.75);al('O',y-(U('pres')>1?.42:.06),'','',[0,1],.5)}}
function tcHes(s,r,A,dst){const T=k=>yok(s.tak[k],TAK0[k]),U=k=>yok(r.tak[k],TAK0[k]),L=[],P={O:0,Y:0,H:0,N:0},e=(p,v,y)=>{if(!v)return;P[p]+=v;if(y&&Math.abs(v)>=.3)L.push([p,+v.toFixed(2),y])},t=(p,ad,a,b,k=1)=>e(p,TCT[ad][a][b]*k,(TCY[ad]||[])[a]&&TCY[ad][a][b]);
 const sah=s.xi.filter(x=>x.s!=='GK'),sv=r.xi.filter(x=>/CB/.test(x.sx||x.s)),ref=q=>topla(q.xi,x=>x.p.ca)/(q.xi.length||1)*.25-2.3,o=(l,j,q)=>l.length?topla(l,x=>oz(x.p,j)*(.8+.2*x.kon/100))/l.length-ref(q):-3;
 const on=sah.filter(x=>/ST|RW|LW/.test(x.s)),ge=sah.filter(x=>/CB|RB|LB|DM/.test(x.s)),kn=sah.filter(x=>/RW|LW|RB|LB/.test(x.s)).length,st=sah.filter(x=>x.s==='ST'),oy=T('oyun'),gn=oy===3?2:T('gen'),al=(p,v,a,b,i,k)=>{const z=kis((v-i[0])/i[1],-2.2,2.2)*k;e(p,z,z>0?a:b)};
 /* alan: hangi takım nerede daha kalabalık */
 al('O',A.cik.t*.45+A.oyn.t*.55,'Orta sahada sayıca üstündü','Orta sahada az kaldı',[.503,.022],.62);al('Y',A.son.t,'Ceza sahası önünde çoğaldı','Ceza sahası önünde yalnız kaldı',[.407,.032],.55);al('H',A.kon.t,'Rakibin arkasında boş alan buldu','Rakip geride yeterli adam bıraktı',[.35,.037],.55);
 t('O','cp',T('cik'),U('pres'));if(!T('cik')&&U('pres')>1)e('O',kis(o(ge,2,s)*.25,-.5,.6));
 const K=T('kur'),Z=U('tuz');e('O',[0,0,.85,.75,-.6,0,-.75][Z]);/* tuzakların alan payı farkını dengeler */if(K||Z)e('O',SMX[K][Z]*(SMX[K][Z]<0?6:9),SMX[K][Z]>0?`Çıkış düzeni ${Z?'tuzağı':'baskıyı'} boşa çıkardı`:`Çıkarken ${Z?'tuzağa':'baskıya'} düştü`);
 if(Z){const v=tzSis(Z,s);e('O',-v*.9,v>0?`"${TZK[Z][0]}" tuzağına yakalandı`:`Rakibin "${TZK[Z][0]}" tuzağı oyununa uymadı`)}
 if(U('pres')>1&&!U('hat'))e('O',.7,'Önde basan rakiple geride duran savunmasının arası açıktı');
 t('Y','gs',gn,U('sgen'));t('Y','bh',T('bit'),U('hat'));t('Y','uz',T('uzs'),U('hat'));if(T('uzs')>1){const l=sah.filter(x=>/ST|AM|CM|RW|LW/.test(x.s)).sort((a,b)=>oz(b.p,0)+oz(b.p,12)-oz(a.p,0)-oz(a.p,12)).slice(0,4);e('Y',kis((o(l,0,s)+o(l,12,s)-2)*.1,-.4,.4))}t('Y','tm',T('tempo'),U('mar'));if(T('yon')!==1){const d=kis((kanatF(s,r,T('yon')<1)-kanatF(s,r,T('yon')>1))*.11,-.9,.9);e('Y',d,d>0?'Rakibin zayıf kanadına yüklendi':'Rakibin güçlü kanadına yüklendi')}
 t('H','ph',T('pas'),U('hat'));t('H','kk',T('kaz'),U('kay'));if(T('kaz')>1)e('H',(U('ment')-2)*.35,U('ment')>2?'Çok adamla hücum eden rakibi açıkta yakaladı':'Rakip az adamla çıktı, kontraya yer kalmadı');
 if(on.length&&sv.length){const d=kis((o(on,8,s)-o(sv,8,r)-2.2)*.16,-.8,.8)*[.4,1,1.5][U('hat')];e('H',d,d>0?'Forvetleri stoperlerden hızlıydı':'Forvetleri stoperleri geçemedi')}
 if(U('hat')>1&&!U('pres'))e('H',1.2,'Topa baskı yapmayan rakibin arkası boştu');
 if(dst&&oy===2){const m=U('ment');e('H',m>2?1.4:m<2?-.5:.6,m>2?'Kontralarla öne çıkan rakibi vurdu':'');if(U('pres')>1)e('H',.5);if(U('hat')>1)e('H',.5);else if(!U('hat'))e('H',-.45)}else if(dst&&T('pas')>1&&U('hat')>1)e('H',.5);if(dst&&oy===1&&U('oyun')===2)e('O',-.5);
 const q=TCT.oo[oy][U('oyun')];if(q)e(oy===2||U('oyun')===2&&oy===1?'H':oy===3&&q>0?'Y':'O',q,q>0?['','Topu tutup rakip kanatları susturdu','Topu rakibe bırakıp açıkta yakaladı','Kapanan rakibi ortalarla zorladı'][oy]:['','Kapanan rakibe karşı topu boşa çevirdi','Kanatlardan gelen rakibe karşı çıkamadı','Topu alamadı, kanatları çalışmadı'][oy]);
 /* seçim, onu oynayacak ayaklara göre işler: ortalaması sıfırdır, kadrosu uyan kazanır, uymayan kaybeder */
 tcOyn(s,r,T,U,{o,al,on,sv,st,sah,gn});
 /* kendi içinde çelişen seçimler */
 if(dst){if(oy===1&&T('pas')>1)e('Y',-1.1,'Uzun oynadığı için hücumda topu tutamadı');if(T('ment')>2&&!T('tempo'))e('Y',T('ment')>3?-1.1:-.5,'Öne adam yığdı ama oyunu ağır kaldı');if(T('ment')>2&&!T('hat'))e('O',-1.1,'Hücumcularla savunmanın arası açıldı');if(!T('cik')&&T('pas')>1)e('O',-.5,'Kısa çıkıp hemen uzun vurdu');if(T('kaz')>1&&!T('tempo'))e('H',-.8,'Hızlı çıkmak istedi ama ağır oynadı');if(!T('ment')&&T('kaz')>1)e('H',-.5);
  if(U('kay')>1&&!U('pres'))e('H',.9,'Topu kaybedince koşan ama basmayan rakibi kolay geçti');if(U('hat')>1&&!U('pres'))e('H',.7);if(U('pres')>1&&!U('hat'))e('Y',.6);if(U('ment')>3&&!U('kaz'))e('H',.4);
  /* şemaların kendi payı eşitlenir: hiçbiri rakipten bağımsız iyi ya da kötü değildir */P.N=[0,.15,.17,.13,.09,-.02,-.11,0][K]-[0,.1,-.12,-.06,.03,.06,.16][Z]}
 if(oy===1){if(dst)e('Y',.25);if(T('pas')>1)e('O',-.9,'Topu tutmak istedi ama hep uzun oynadı');else if(!T('pas'))e('O',.35);if(T('cik')>1)e('O',-.5)}
 if(oy===2){if(!T('kaz'))e('H',-1,'Kontra bekledi ama topu kazanınca durdu');else if(T('kaz')>1)e('H',.35);if(T('ment')>2)e('H',-.4);if(!T('pas')&&!T('tempo'))e('H',-.5,'Kontraları ağır kaldı')}
 if(oy===3){if(!T('gen'))e('Y',-1.1,'Kanat oyunu istedi ama ortaya sıkıştı');if(kn<2)e('Y',-1,'Kanat oyunu için kanat oyuncusu yoktu');e('Y',st.length?kis(Math.max(...st.map(x=>kfG(x.p)))*.12-1.65,-.6,.6):-.6)}
 /* çalışılmış setler: oyuncuları, yerleşimi ve rakibin savunması uyuyorsa yerleşik hücum açılır */
 if(s.set&&s.set.length&&s.B){let n=0,v=0;for(const S of s.set){const x=S.y.map(i=>s.xi.find(x=>x.i===i));if(!KLP[S.k]||!x.every(Boolean)||x.some(x=>x.s==='GK'))continue;const w=[.5,1,2][S.s]||1;n+=w;v+=w*(setHes(S.k,x.map(x=>x.p),S.y.map((i,j)=>S.b&&S.b[j]||s.B.h[2][i]),r.tak,50).q-1)}if(n){/* etkisi setlerin maçta ne kadar yer tuttuğuna ve kaç çeşit olduğuna bağlı */const sk=dst?Math.min(.6,.15+topla(s.set,S=>.08+S.s*.05))/.55*[.72,.94,1.1][Math.min(2,new Set(s.set.map(S=>S.k)).size-1)]:1,d=kis(v/n*11,-1.3,1.3)*sk;e('Y',d,d>0?'Çalışılmış setleri rakibin savunmasına uydu':'Setleri ne oyuncularına ne rakibin savunmasına uydu')}}
 if(!st.length&&!sah.some(x=>s.B&&s.B.h[2][x.i]&&s.B.h[2][x.i][1]>84))e('Y',-.9,'Ceza sahasında bitirecek adamı yoktu');
 if(U('pres')>1&&r.xi.length>7)e('O',kis(-o(r.xi.filter(x=>x.s!=='GK'),10,r)*.3,-.35,.7));
 return{O:P.O,Y:P.Y,H:P.H,N:P.N,L}}
function tcUyg(M){const[a,b]=M.s;M.tc=null;if(!a.B||!b.B||!a.ben&&!b.ben||a.xi.length<7||b.xi.length<7)return;const H=tcAlan(M),p=j=>({cik:{t:H.cik[j].t},oyn:{t:H.oyn[j].t},son:{t:H.son[j].t},kon:{t:H.kon[j].t}}),g=TCG(M);M.tc=[tcHes(a,b,p('b'),M.dst),tcHes(b,a,p('d'),M.dst)];
 /* iki takımın gücü arasında uçurum varsa taktik bunun ancak bir bölümünü kapatır */const ca=M.s.map(s=>topla(s.xi,x=>x.p.ca)/(s.xi.length||1)),fk=M.dst?ca[0]-ca[1]:0,kp=kis((Math.abs(fk)-8)*.04,0,.5);
 M.s.forEach((s,i)=>{const c=M.tc[i],zy=i?fk>0:fk<0;s.or*=Math.exp(g*.11*c.O);let u=c.O*.05+c.Y*.15+c.H*.13;if(kp&&u>0===zy)u*=1-kp;s.cm*=Math.exp(g*(u<0?Math.max(-1.3,u*.85):Math.min(1.1,u))+c.N)});if(M.dst)tcAcik(M);
 /* maç boyu ortalaması ve görülen başlıklar, maç sonu ekranı için */
 const o=M.tcT||(M.tcT={n:0,s:[0,1].map(()=>({O:0,Y:0,H:0,L:{}}))});o.n++;M.tc.forEach((c,i)=>{const t=o.s[i];for(const k of['O','Y','H'])t[k]=+(t[k]+c[k]).toFixed(3);for(const[p,v,y]of c.L){const e=t.L[y]||(t.L[y]=[p,0]);e[1]=+(e[1]+v).toFixed(2)}})}
/* dakikadaki şut ihtimalinin sınırları: kapanan maçta da arada bir pozisyon olur, farkı açan takım gaza basmaz */
/* açık oyun: her şeyiyle öne yüklenen takım gol de bulur, arkası da boş kalır. s.sac sahaya dizilişin saçmalığı (0 düzgün) */
const tcGeri=s=>s.xi.filter(x=>x.s!=='GK'&&s.B.h[2][x.i]&&s.B.h[2][x.i][1]<=54).length;
function tcAcik(M){const X=M.s.map(s=>{const T=k=>yok(s.tak[k],TAK0[k]),Y=yrHes(s),g=tcGeri(s);s.sac=kis(Y.s[0]*.5+Y.s[1]*.3+Y.ark*.3,0,1);s.ger=g;return Math.max(0,T('ment')-2+(T('pres')>1)+(T('hat')>1)+(T('tempo')>1)+((T('gen')>1)+(T('kay')>1))*.4+(T('bit')<1)*.2-4.6)+Math.max(0,2-g)*.6});
 M.s.forEach((s,i)=>{s.cm*=Math.exp(.05*Math.max(0,yok(s.tak.ment,2)-2)+.23*X[i]+.32*X[1-i])*(1-.24*M.s[1-i].sac);s.xm=yok(s.xm,1)*Math.exp(.08*X[1-i])})}
/* hücumda kaptırılan top: önde çok adam bırakan takım açıkta yakalanır, rakip boş alana çıkar */
function knDk(M,i){const s=M.s[i],r=M.s[1-i];if(!s.B||!r.B||s.xi.length<7||r.xi.length<7)return;const T=k=>yok(s.tak[k],TAK0[k]),U=k=>yok(r.tak[k],TAK0[k]),p=(.012*Math.max(0,T('ment')-2)+.05*Math.max(0,2-yok(s.ger,2))+(T('pres')>1?.004:0))*[.7,1,1.35][U('kaz')]*(U('oyun')===2?1.3:1)*(T('hat')>1?1.2:1)*(T('kay')<1?.7:1);if(rnd()>=Math.min(.16,p))return;
 const g=hkRas(M,i+8),x=18+g()*64,y=20+g()*22,v=hkAg(g,s.xi.filter(q=>q.s!=='GK'),q=>({ST:4,AM:4,RW:3,LW:3,CM:2}[q.s]||.5)*Math.exp(-hkUz(hkTah(s,q,'h',2),[100-x,100-y])/14)+1e-6),a=hkAg(g,r.xi.filter(q=>q.s!=='GK'),q=>Math.exp(-hkUz(hkTah(r,q,'s',0),[x,y])/10)*oz(q.p,5)+1e-6);
 M.tz={i:1-i,kn:1,x,y,v,a,u:'Kontra atak',xk:1.3};sut(M,1-i);M.tz=null}
function tcOl(M,i,c){if(!M.dst)return Math.min(c,.5);const f=M.sk[i]-M.sk[1-i];const q=Math.min(1,yok(M.s[1-i].sac,0));if(c<.12)c=.12-(.12-c)*.62;if(f>3){const d=f>6?.3:f>5?.42:f>4?.6:.8;c*=d+(1-d)*q*(f>8?.3:.7)}return Math.min(c,.56-.11*q-.1*Math.min(1,yok(M.s[i].sac,0)))}
/* atağın türüne göre şut kalitesi */
const tcX=(M,i,t)=>{const c=M.tc&&M.tc[i],g=TCG(M);return c?Math.exp(g*(t==='acik'?c.Y*.07:t==='hiz'?c.H*.07:t==='set'?c.Y*.04:0)):1};
/* atağın hızlı hücum olma payı */
const tcHz=(M,i)=>{const c=M.tc&&M.tc[i];return c?kis((c.H-c.Y)*.05*TCG(M),-.2,.3):0};
/* atak türünün sahnede görünme payı: iyi işleyen yol daha çok görülür */
const tcAg=(M,i,t)=>{const c=M.tc&&M.tc[i];return c?Math.exp(.3*kis(t==='y'?c.Y:t==='k'?c.H:t==='p'?-M.tc[1-i].O:0,-2.5,2.5)):1};
/* set kalitesinin güce dönüşü: iyi kurulan set öne çıkar, kötü kurulan ceza keser */
const tcSet=(M,q)=>kis(Math.pow(q,M.dst?2.6:1.5)*(M.dst?1.06:1),.5,1.7);
/* maç bitince: iki takımın taktiği birbirine karşı nasıl işledi. Yalnız olan biten yazılır, öneri yoktur */
function tcIst(){const o=M&&M.bitti&&M.tcT;if(!o||!o.n)return'';const R=ikiRenk(),K=[['O','Top çıkarma ve orta saha'],['Y','Yerleşik hücum'],['H','Hızlı hücum']],pu=(i,k)=>Math.round(50+kis(o.s[i][k]/o.n*(k==='O'?.5:1)-(k==='O'?o.s[1-i][k]/o.n*.5:0),-3,3)*15);
 return `<div style="--r1:${R[0][0]};--r2:${R[1][0]}"><h3 style="margin:16px 0 4px">Taktik karşılaşması</h3>${K.map(([k,ad])=>{const a=pu(0,k),b=pu(1,k);return `<div class="ist"><b>${a}</b><span>${ad}</span><b>${b}</b><div class="cub"><i style="width:${a/(a+b)*100}%"></i></div></div>`}).join('')}<p class="sol kucuk">50 denk demek. Yükseldikçe taktik rakibe karşı daha iyi işlemiş.</p>${M.s.map((s,i)=>{const l=Object.entries(o.s[i].L).map(([y,[p,v]])=>[y,v/o.n]).filter(x=>Math.abs(x[1])>=.25).sort((a,b)=>Math.abs(b[1])-Math.abs(a[1])).slice(0,6);return l.length?`<h3 style="margin-top:14px">${esc(tAd(s.k))}</h3><ul class="rpo">${l.map(x=>`<li class="${x[1]>0?'iyi':'kotu'}"><span>${x[0]}.</span></li>`).join('')}</ul>`:''}).join('')}</div>`}
