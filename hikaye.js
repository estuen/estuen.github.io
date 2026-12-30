// KULÜBE pozisyonların hikâyesi: her şutun adım adım nasıl kurulduğu ve sahada canlandırılması.
// Maç motorunun sonucunu değiştirmez: kendi tohumunu kullanır, rnd'ye dokunmaz (arkadaş linkleri buna bağlı).
// Olaydaki o.h={i:atağı yapan taraf, a:[[taraf 0 atak/1 rakip, yer no, x, y, yazı]], n:neden}; x,y atağı yapanın yönüne göre, y=100 rakip kale.
const HKA={h:null,t:0},hkMs=[0,900,600,430];
let HKB=null;
const hkTah=(s,x,f,z)=>s.B&&s.B[f][z][x.i]||x.xy||[D[s.d][x.i][1],D[s.d][x.i][2]],hkUz=(a,b)=>Math.hypot((a[0]-b[0])*.68,(a[1]-b[1])*1.05),hkBl=y=>y<33?0:y<62?1:2;
/* bölge payları on dakikada bir hesaplanır */
function hkHes(M,i){const d=Math.floor(M.dk/10)*10+M.s[0].xi.length+M.s[1].xi.length;if(!HKB||HKB.M!==M||HKB.d!==d)HKB={M,d,o:[]};if(HKB.o[i]===undefined){const u=M.s[i],r=M.s[1-i];HKB.o[i]=u.B&&r.B?bolHes({...u,B0:null},r):null}return HKB.o[i]}
/* setlerin adımları: k kurucu, r koşan, b bitiren */
const HKS={bin:['{k} topu tutup bekledi','{r} bindirdi ve ortaladı'],cev:['{k} çizgiye pas attı','{r} çizgiden geriye çevirdi'],ara:['{r} savunmayı üstüne çekti','{k} arkaya attı'],duv:['{k} topla geldi','{r} duvar oldu'],don:['{k} oyunu ters kanada çevirdi','{r} boş kanattan içeri çevirdi'],uza:['{r} perde yaptı','{k} geriye bıraktı'],ucu:['{k} ayağa oynadı','{r} tek dokunuşla bıraktı']};
const HKR={gol:'GOL!',kurt:'{g} kurtardı',direk:'Direkten döndü',dis:'Top dışarıda',blok:'Savunma kesti'};
function hkRas(M,i){return tohum(M.dk*7919+i*104729+M.s[0].is.sut*1301+M.s[1].is.sut*177+M.s[0].k.charCodeAt(0)*37+M.s[1].k.charCodeAt(1)*11+(G.hafta||0)*53)}
/* kısa pasla oynayan takım: pozisyonları daha çok ve daha kısa pasla kurulur */
const hkKs=s=>{const T=k=>yok(s.tak[k],TAK0[k]);return T('pas')===0||T('oyun')===1&&T('pas')<2};
const hkSec=(h,l)=>l[Math.floor(h()*l.length)],hkAg=(h,l,f)=>{const w=l.map(f);let r=h()*topla(w,x=>x);for(let j=0;j<l.length;j++){r-=w[j];if(r<=0)return l[j]}return l[l.length-1]};
/* atağın başlangıcı: top kapma ya da kaleden çıkış */
function hkBas(M,i,h,tur,son){const s=M.s[i],r=M.s[1-i],A=[],sah=s.xi.filter(x=>x.s!=='GK'),kl=s.xi.find(x=>x.s==='GK'),T=k=>yok(s.tak[k],TAK0[k]),ad=x=>kisa(x.p),bos=sah.filter(x=>!son.includes(x)),L=bos.length>2?bos:sah;
 if(tur==='hiz'||h()<.4){const y=[24,44,62][T('pres')]+h()*15,x=18+h()*64,z=hkBl(y),a=hkAg(h,L,q=>Math.exp(-hkUz(hkTah(s,q,'s',2-z),[x,y])/9)*oz(q.p,5)+.001),v=hkAg(h,r.xi.filter(q=>q.s!=='GK'),q=>{const t=hkTah(r,q,'h',2-z);return Math.exp(-hkUz([100-t[0],100-t[1]],[x,y])/9)+.001});
  A.push([1,v.i,x,y,`${ad(v)} topu kaptırdı`],[0,a.i,x,y,`${ad(a)} ${['kendi yarısında','orta sahada','rakip yarıda'][z]} kazandı`]);return{A,a,p:[x,y],kap:1}}
 const c=T('cik'),uz=kl&&(c>1||c===1&&h()<(hkKs(s)?0:T('pas')>1?.6:.3));if(kl)A.push([0,kl.i,50,6,uz?`${ad(kl)} uzun oynadı`:`${ad(kl)} kısa başlattı`]);
 const a=uz?hkAg(h,L,q=>Math.pow(kfG(q.p)/10,4)*({ST:3,AM:1.5,RW:1,LW:1}[q.s]||.15)):hkAg(h,L,q=>({CB:3,DM:2,RB:1.2,LB:1.2,CM:.6}[q.s]||.05)*oz(q.p,2)),p=hkTah(s,a,'h',uz?1:0);
 A.push([0,a.i,p[0],p[1],uz?`${ad(a)} havada kazandı`:`${ad(a)} oyunu kurdu`]);return{A,a,p,uz}}
/* şutun hikâyesi. o:{x vuran, as asist, ST set/uzun taç, KR korner, tur, fo, kafa, xg, l yön, c sonuç} */
function hkKur(M,i,o){const h=hkRas(M,i),s=M.s[i],r=M.s[1-i],{x,as,ST,tur}=o,kl=r.xi.find(q=>q.s==='GK'),ad=q=>kisa(q.p),T=k=>yok(s.tak[k],TAK0[k]);let A=[],V=hkTah(s,x,'h',2),kap=0;
 if(tur==='pen'){A.push([0,x.i,50,86,`${ad(x)} penaltı noktasında`]);V=[50,89]}
 else if(tur==='fr'){V=[34+h()*32,74];A.push([0,x.i,V[0],V[1],`Serbest vuruş, ${ad(x)} topun başında`])}
 else if(tur==='kor'){const sol=h()<.5,H=o.KR&&o.KR.T||[50,88],ks=o.KR&&o.KR.h==='kisa';if(as)A.push([0,as.i,o.fo?(sol?20:80):sol?1:99,o.fo?68:99,`${o.fo?'Serbest vuruş':ks?'Kısa korner':'Korner'}, ${ad(as)} ${ks?'içeri çevirdi':'ortaladı'}`]);V=ks?[50,87]:[sol?H[0]:100-H[0],H[1]]}
 else if(tur==='utac'&&ST.x){const [a,d]=ST.x;A.push([0,a.i,UTY[0],UTY[1],`${ad(a)} uzun taç attı`],[0,d.i,38,92,`${ad(d)} indirdi`]);V=[53,91]}
 else{const son=[x,as].concat(ST&&ST.x||[]).filter(Boolean),b=hkBas(M,i,h,tur,son);A=b.A;kap=b.kap;let p=b.p,a=b.a;const hd=ST&&ST.x?ST.x[ST.k==='ara'||ST.k==='uza'?1:0]:as||x,hp=hkTah(s,hd,'h',2);
  /* ara paslar: kısa oynayan takım daha çok pas yapar */
  const ks=hkKs(s),n=ks?tur==='hiz'?(p[1]<45?2:1):p[1]>66?2:p[1]>45?3:4:tur==='hiz'?(p[1]<45?1:0):p[1]>66?0:T('pas')===2||b.uz?+(h()<.35):T('tempo')<1?2:1,kul=[a,...son];
  for(let j=0;j<n;j++){const hf=[p[0]+(hp[0]-p[0])*(j+1)/(n+1),p[1]+(hp[1]-p[1])*(j+1)/(n+1)],l=s.xi.filter(q=>q.s!=='GK'&&!kul.includes(q));if(!l.length)break;const q=hkAg(h,l,q=>Math.exp(-hkUz(hkTah(s,q,'h',1),hf)/7-(ks?hkUz(hkTah(s,q,'h',1),p)/16:0))*(oz(q.p,2)+oz(q.p,13))+.001),t=hkTah(s,q,'h',1),yn_=Math.abs(t[0]-p[0])>38;if(t[1]<p[1]-14)break;kul.push(q);p=[t[0],Math.max(t[1],p[1]-4)];A.push([0,q.i,p[0],p[1],yn_?`Oyun ters tarafa döndü, ${ad(q)} aldı`:tur==='hiz'?`${ad(q)} hızla ileri taşıdı`:oz(q.p,4)>14?`${ad(q)} topla ilerledi`:hkSec(h,[`${ad(q)} pası aldı`,ks?`${ad(q)} tek dokunuş oynadı`:`${ad(q)} araya girip aldı`,`${ad(q)} yüzünü kaleye döndü`])])}
  if(ST&&ST.x&&HKS[ST.k]){const [k,rr]=ST.x,Y=HKS[ST.k],ters=ST.k==='ara'||ST.k==='uza',f=(q,y)=>{const t=[...hkTah(s,q,'h',2)];if(q===rr&&(ST.k==='bin'||ST.k==='cev'||ST.k==='don')){t[0]=t[0]<50?Math.min(t[0],14):Math.max(t[0],86);t[1]=ST.k==='don'?Math.max(t[1],78):90}A.push([0,q.i,t[0],t[1],y.replace(/\{(\w)\}/g,(_,c)=>ad({k,r:rr}[c]))])};ters?(f(rr,Y[0]),f(k,Y[1])):(f(k,Y[0]),f(rr,Y[1]))}
  else if(as){const t=[...hkTah(s,as,'h',2)],kn=Math.abs(t[0]-50)>22;if(o.kafa&&kn){t[1]=Math.max(t[1],84);t[0]=t[0]<50?Math.min(t[0],16):Math.max(t[0],84)}A.push([0,as.i,t[0],t[1],o.kafa?`${ad(as)} ortaladı`:kn?`${ad(as)} içeri çevirdi`:yok(r.tak.hat,1)>1?`${ad(as)} ${ks?'araya bıraktı':'savunmanın arkasına attı'}`:`${ad(as)} son pası verdi`])}
  else{const t=hkTah(s,x,'h',2);if(a!==x)A.push([0,x.i,t[0],Math.min(t[1],78),`${ad(x)} adamını geçti`])}
  const g=1-Math.min(1,o.xg/.28);V=o.kafa?[50+(V[0]-50)*.3,90]:ST&&ST.k==='uza'?[V[0],Math.min(V[1],78)]:[50+(V[0]-50)*(.35+.4*g),93-g*17]}
 /* kalenin önündeki adam topu geriye taşımaz: ortadaki adımlar bir sonrakinden ileride olamaz */
 if(!/pen|fr|kor|utac/.test(tur)){let y=ST&&(ST.k==='uza'||ST.k==='duv')?Math.min(80,V[1]+3):V[1]-3;for(let j=A.length-1;j>=0;j--){const q=A[j];if(q[0])break;if(Math.abs(q[2]-50)<25)q[3]=Math.min(q[3],y);y=Math.min(q[3]+4,y)}}
 A.push([0,x.i,V[0],V[1],o.kafa?`${ad(x)} kafayı vurdu`:`${ad(x)} vurdu`]);const yan=h()<.5?-1:1,E_={gol:[50+yan*4,100],kurt:[50+yan*3,97],direk:[50+yan*6,99],dis:[50+yan*14,100],blok:[50+(V[0]-50)*.6,Math.min(95,V[1]+4)]}[o.c];
 A.push([1,o.c==='kurt'&&kl?kl.i:-1,E_[0],E_[1],HKR[o.c].replace('{g}',kl?ad(kl):'Kaleci')]);
 return{i,a:A.map(q=>[q[0],q[1],Math.round(q[2]),Math.round(q[3]),q[4]]),n:hkNed(M,i,o,kap)}}
/* neden: yalnız motorda gerçekten etkisi olan durumlar yazılır, en güçlüsü seçilir */
function hkNed(M,i,o,kap){const s=M.s[i],r=M.s[1-i],T=k=>yok(s.tak[k],TAK0[k]),U=k=>yok(r.tak[k],TAK0[k]),L=[],b=M.dst?0:s.ben?1:2,e=(g,ben,on,n)=>L.push([g,b===1?ben:b===2?on:n||on]),{ST,KR,tur}=o,yan=['Sol','Orta','Sağ'];if(tur==='pen'||tur==='fr')return'';
 if(tur==='kor'){if(KR&&KR.c>1.07)e(KR.c-1,'Korner yerleşimin üstün geldi.','Kornerde adam paylaşımımız eksik kaldı.','Korner yerleşimi üstün geldi.');return L.length?L[0][1]:''}
 if(ST){const v=ST.q-1;if(v>.03)e(v+.06,ST.k==='utac'?'Uzun taç düzenin oturmuş.':`"${KLP[ST.k][0]}" setinde oyuncular yerini buldu.`,'Çalışılmış bir set.');else if(v<-.08)e(-v,ST.k==='utac'?'Uzun taç düzeni tam oturmadı.':`"${KLP[ST.k][0]}" seti bu üçlüyle tam oturmuyor.`,'')}
 if(T('oyun')===2&&r.tak.ment>2)e(.22,'Rakip çok adamla çıkmıştı, kontran boşluğu buldu.','Çok adamla çıkmıştık, kontrada yakalandık.','Kontra, çok adamla çıkan rakibi yakaladı.');
 if(U('hat')>1&&(T('oyun')===2||T('pas')>1))e(.12,'Rakip savunma öndeydi, arkası boştu.','Savunma hattımız öndeydi, arkamız boş kaldı.','Önde duran savunmanın arkası boştu.');
 if(U('pres')>1&&T('oyun')===2)e(.1,'Önde bastılar, arkaları açıldı.','Önde bastık, arkamız açıldı.','Önde basanın arkası açıldı.');
 if(U('pres')>1&&T('cik')>1&&!kap)e(.11,'Uzun çıkış, baskılarının üstünden aştı.','Baskımızın üstünden uzun oynadılar.','Uzun çıkış baskıyı aştı.');
 if(kap&&T('kaz')>1&&(r.tak.ment>2||U('kay')>1))e(.1,'Topu kapınca hızlı çıkman işe yaradı.','Topu kapınca hızlı çıktılar, dağınık yakalandık.','Hızlı çıkış dağınık savunmayı yakaladı.');
 if(T('bit')<1&&U('hat')<1&&o.xg<.12)e(.05,'Kapalı savunmaya karşı erken şut denedik.','Geride kapandık, uzaktan denediler.','Kapalı savunmaya erken şut.');
 const K=r.kp;if(s.ben&&K&&K.l!=null&&o.l!=null){if(o.l===K.l)e(.22,`${yan[o.l]==='Orta'?'Göbeği':yan[o.l]+' kanadını'} kapattılar, buradan iyi pozisyon zor.`,'');else if(o.l===2-K.l||K.l===1)e(.09,`${K.l===1?'Göbeği':yan[K.l]+' kanadını'} kapatınca burası boş kaldı.`,'')}
 if(s.ben&&s.be){if(s.be.hu>.02)e(s.be.hu+.03,'3. bölge dizilişin üstünlük kurdu.','');if(kap&&s.be.cm>.02)e(s.be.cm+.03,'Savunurken ileride bıraktığın adamlar hızlı çıkış getirdi.','')}if(r.ben&&r.be){if(r.be.rhu>.02)e(r.be.rhu+.03,'','1. bölge dizilişimiz açık verdi.');if(kap&&r.be.rcm>.02)e(r.be.rcm+.03,'','3. bölgede arkada az adam kalmıştı.')}
 return L.filter(x=>x[1]).sort((a,c)=>c[0]-a[0]).map(x=>x[1])[0]||''}
/* ofsayt: savunma çizgisi ve atılan pasın türü belirler. Sonuca ve rnd'ye dokunmaz */
function hkOfs(M,i){if(!M.sr&&!M.dst||M.bitti)return;const h=hkRas(M,i+4),s=M.s[i],r=M.s[1-i],T=k=>yok(s.tak[k],TAK0[k]),U=k=>yok(r.tak[k],TAK0[k]);
 const p=.043*[.5,1,1.75][U('hat')]*[.65,1,1.45][T('pas')]*(T('oyun')===2?1.3:T('oyun')===1?.75:1)*(T('kaz')===2?1.15:1)*(U('pres')===2?1.15:1);if(h()>=p)return;
 const sah=s.xi.filter(x=>x.s!=='GK'),k=hkAg(h,sah,x=>({ST:8,RW:3,LW:3,AM:2}[x.s]||.05)*(22-oz(x.p,14))),b=hkBas(M,i,h,'acik',[k]),l=sah.filter(x=>x!==k),a=hkAg(h,l,x=>({AM:5,CM:4,DM:2.5,RW:2,LW:2,RB:1.5,LB:1.5,CB:1.2}[x.s]||.5)*(oz(x.p,2)+oz(x.p,13))),y=[72,64,55][U('hat')]+h()*5,t=hkTah(s,a,'h',1),z=hkTah(s,k,'h',2),kx=50+(z[0]-50)*.7,A=b.A;
 s.is.ofs=yok(s.is.ofs,0)+1;if(b.a!==a)A.push([0,a.i,t[0],Math.min(t[1],y-13),`${kisa(a.p)} ${T('pas')===2?'arkaya uzun attı':'araya bıraktı'}`]);else A[A.length-1]=[0,a.i,A[A.length-1][2],Math.min(A[A.length-1][3],y-13),`${kisa(a.p)} araya bıraktı`];
 A.push([0,k.i,kx,y+4,`${kisa(k.p)} erken çıktı`],[1,-1,kx,y+5,'Ofsayt']);const bn=M.dst?0:s.ben?1:2,on=U('hat')===2;
 olay(M,'ofsayt',i,`${kisa(k.p)} ofsaytta kaldı.`,{h:{i,of:1,a:A.map(q=>[q[0],q[1],Math.round(q[2]),Math.round(q[3]),q[4]]),n:on?bn===1?'Savunmaları çok önde, arkaya atılan toplar ofsayta düşüyor.':bn===2?'Önde kurduğun savunma çizgisi işe yaradı.':'Önde duran savunma ofsayta düşürdü.':bn===1&&T('pas')===2?'Uzun toplarda forvetin erken çıkıyor.':''}})}
/* sonuçsuz ataklar: maç başına birkaç tanesi anlatılır, nerede ve neden kesildiği bölge hesabından gelir */
function hkBos(M,i){if(!M.sr&&!M.dst||M.bitti)return;const h=hkRas(M,i+2);if(h()>.085)return;const H=hkHes(M,i);if(!H)return;const s=M.s[i],r=M.s[1-i],T=k=>yok(s.tak[k],TAK0[k]),U=k=>yok(r.tak[k],TAK0[k]),p=[H.cik.b.t,H.oyn.b.t,H.son.b.t],z=hkAg(h,[0,1,2],j=>Math.pow(1-p[j],3)*[.7,1,1.1][j]),B=hkBas(M,i,h,'acik',[]),b=M.dst?0:s.ben?1:2,ad=q=>kisa(q.p);let A=B.A,a=B.a,q0=B.p;
 if(z&&hkBl(q0[1])<z){const l=s.xi.filter(x=>x.s!=='GK'&&x!==a);a=hkAg(h,l,x=>{const t=hkTah(s,x,'h',z);return Math.exp(-hkUz(t,[q0[0],z===2?74:50])/9)*(oz(x.p,1)+2)});const t=hkTah(s,a,'h',z);q0=[t[0],Math.max(t[1],q0[1])];A.push([0,a.i,q0[0],q0[1],z===2?`${ad(a)} ceza sahasına yöneldi`:`${ad(a)} çıkış aradı`])}
 const v=hkAg(h,r.xi.filter(x=>x.s!=='GK'),x=>{const t=hkTah(r,x,'s',2-z);return Math.exp(-hkUz([100-t[0],100-t[1]],q0)/7)*(oz(x.p,5)+oz(x.p,14))+.001}),zz=hkBl(q0[1]);A.push([1,v.i,q0[0]+(h()*8-4),Math.min(97,q0[1]+4),`${ad(v)} kesti`]);
 let n='';if(b===1){if(zz<1)n=U('pres')>1&&T('cik')<2&&!B.uz?'Önde basıyorlar. Kaleden uzun çıkmak bunu aşar.':p[0]<.45?'1. bölgede pas verecek adam az.':'';else if(zz<2)n=p[1]<.47?'2. bölgede sayıca az kalıyorsun.':'';else n=U('hat')<1?'Geride kalabalık bekliyorlar, erken şut denenebilir.':p[2]<.36?'3. bölgede az adamla geliyorsun.':'';if(!n&&s.uv!=null&&s.uv<45)n='Takım yeni taktiğe alışamadı.'}
 else if(b===2){if(zz<1)n=U('pres')>1?'Önde baskın işe yaradı.':'';else if(zz<2)n=p[1]<.47?'2. bölgeyi iyi kapattın.':'';else n=p[2]<.4?'Ceza sahasının önü kalabalık.':''}
 olay(M,'atak',i,[`${ad(a)} geriden çıkamadı, ${ad(v)} topu kazandı.`,`${ad(a)} orta sahada pas yolu bulamadı, ${ad(v)} araya girdi.`,`${ad(a)} ceza sahası önünde durduruldu, ${ad(v)} kesti.`][zz],{h:{i,a:A.map(q=>[q[0],q[1],Math.round(q[2]),Math.round(q[3]),q[4]]),n}})}
/* düz yazı: son iki adım (vuruş ve sonuç) olmadan */
const hkYaz=h=>h.a.slice(0,-2).map(q=>q[4]).join(', ');

/* ---- sahada canlandırma ---- */
const hkBit=()=>{clearTimeout(HKA.t);HKA.h=null;const c=$('#cs');if(c){c.classList.remove('hko');for(const e of c.querySelectorAll('.hkz,.hky'))e.remove();for(const e of c.querySelectorAll('.nk.hkn'))e.classList.remove('hkn')}};
/* bitince ne yapılacaksa hemen yap */
const hkGec=()=>{const d=HKA.h&&HKA.d;hkBit();if(d)d()};
/* hangi olay canlandırılsın: hız 1'de bütün önemli şutlar, 2'de goller ve büyük fırsatlar, 3'te yalnız goller */
const hkBul=y=>{const l=y.filter(o=>o.h&&o.tip!=='atak'&&(o.tip==='gol'||o.tip==='ofsayt'?o.tip==='gol'||hiz===1:hiz===1&&(!ucVar()&&!M.lb||o.x>=.07)||hiz===2&&o.x>=.2));return l.find(o=>o.tip==='gol')||l[0]};
/* oyun durdurulmuş ya da pencere açık: pozisyon bekler (canlı odada maç beklemez) */
const hkDon=()=>!!M&&!M.lb&&(durdu||!$('#pencere').hidden);
function hkOyna(h,ms,son){hkBit();const c=$('#cs');if(!c||!M)return son();if(ucVar())return ucOyna(h,ms,son);HKA.h=h;HKA.d=son;HKA.c=!durdu;c.classList.add('hko');c.style.setProperty('--hs',ms*.8+'ms');$('#gl').hidden=true;
 const R=ikiRenk()[h.i],X=(x,y)=>[h.i?97-y*.94:3+y*.94,h.i?100-x:x];c.insertAdjacentHTML('beforeend',`<svg class="hkz" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><polyline points=""/></svg><div class="hky" role="status" style="--r:${R[0]}"></div>`);const yol=[],pl=c.querySelector('.hkz polyline'),yz=c.querySelector('.hky');let j=0;
 const adim=()=>{if(HKA.h!==h||!M||!document.body.contains(c))return;if(HKA.c&&hkDon()){HKA.t=setTimeout(adim,200);return}if(j>=h.a.length){HKA.t=setTimeout(hkGec,ms*.5);return}const [t,yer,x,y,yazi]=h.a[j],[L,T]=X(x,y),nx=h.a[j+1];
  M.s.forEach((s,q)=>s.xi.forEach(o=>{const e=document.getElementById('n'+q+'-'+o.i);if(!e)return;const at=q===h.i,b=at?y:100-y;let p=bolYerG(s,o,at?'h':'s',b);const ben_=(t?1-h.i:h.i)===q&&o.i===yer,sn=nx&&(nx[0]?1-h.i:h.i)===q&&o.i===nx[1];if(o.s!=='GK'||ben_){if(ben_)p=at?[x,y]:[100-x,100-y];else if(sn){const k=at?[nx[2],nx[3]]:[100-nx[2],100-nx[3]];p=[p[0]+(k[0]-p[0])*.7,p[1]+(k[1]-p[1])*.7]}else if(!at){const k=[100-x,100-y],u=hkUz(p,k);if(u<16){const g=.3;p=[p[0]+(k[0]-p[0])*g,p[1]+(k[1]-p[1])*g]}}}
   const l=3+p[1]*.94,tp=p[0];e.style.left=kis(q?100-l:l,2,98)+'%';e.style.top=kis(q?100-tp:tp,4,96)+'%';e.classList.toggle('hkn',ben_)}));
  $('#tp').style.left=kis(L,1,99)+'%';$('#tp').style.top=kis(T,3,97)+'%';yol.push(L.toFixed(1)+','+T.toFixed(1));pl.setAttribute('points',yol.join(' '));yz.textContent=yazi;j++;HKA.t=setTimeout(adim,ms)};adim()}
const bolYerG=(s,o,f,b)=>s.B&&bolYer(s,o.i,f,b)||(f==='s'&&o.sxy)||o.xy||[D[s.d][o.i][1],D[s.d][o.i][2]];
/* anlatım satırı */
const hkSat=(o,n)=>{const h=o.h;if(!h)return'';const y=o.tip==='gol'&&h.a.length>3?hkYaz(h):'';return `${y?`<small>${esc(y)}.</small>`:''}${h.n?`<small class="hkd">${esc(h.n)}</small>`:''}`},hkDug=(o,n)=>o.h&&(!M.lb||M.bitti)?`<button class="hkb" data-a="hkac:${n}" aria-label="${o.dk}. dakikadaki pozisyonu sahada izle">İzle</button>`:'';
/* maç raporu: goller nasıl geldi */
const hkRap=(M,j)=>M.ol.filter(o=>o.tip==='gol'&&o.h).slice(0,9).map(o=>[o.dk,o.i===j?1:0,o.h.a[o.h.a.length-2][4].replace(/ (vurdu|kafayı vurdu)$/,''),hkYaz(o.h),o.h.n]),hkRapC=d=>d.gl&&d.gl.length?`<h3>Goller nasıl geldi</h3><ul class="hkl">${d.gl.map(g=>`<li class="${g[1]?'iyi':'kotu'}"><b>${g[0]}' ${esc(g[2])}${g[1]?'':` (${esc(tAd(d.k))})`}</b><span>${esc(g[3])}.</span>${g[4]?`<small>${esc(g[4])}</small>`:''}</li>`).join('')}</ul>`:'';
Object.assign(EE,{hkac(n){const o=M&&M.ol[+n];if(!o||!o.h)return;clearTimeout(zaman);durdu=true;hkBit();guncelle();const c=$('#cs').getBoundingClientRect();if(c.top<0||c.bottom>innerHeight)scrollTo(0,0);hkOyna(o.h,hkMs[1],()=>guncelle())}});
