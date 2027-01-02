/* kurtarma: yayındaki sayfa bu dosyayı sürümsüz istiyorsa cihazda eski sayfa kalmıştır. Saklanan sayfa bir kez tazelenir; oyun kaydına (localStorage) dokunulmaz */
(()=>{const s=document.currentScript;if(!self.CVS||!s||/[?]v=/.test(s.src))return;try{if(Date.now()-(+sessionStorage.getItem('kulube.taze')||0)<60000)return;sessionStorage.setItem('kulube.taze',Date.now())}catch(e){return}
 (async()=>{try{if(!(await fetch('sw.js',{cache:'reload'})).ok)return}catch(e){return}try{for(const r of await navigator.serviceWorker.getRegistrations())await r.unregister()}catch(e){}try{for(const k of await caches.keys())if(/^kulube-/.test(k)&&k!=='kulube-yazi')await caches.delete(k)}catch(e){}try{await fetch('./',{cache:'reload'})}catch(e){}location.reload()})()})();
// KULÜBE pozisyonların hikâyesi: her şutun adım adım nasıl kurulduğu ve sahada canlandırılması.
// Maç motorunun sonucunu değiştirmez: kendi tohumunu kullanır, rnd'ye dokunmaz (arkadaş linkleri buna bağlı).
// Olaydaki o.h={i:atağı yapan taraf, a:[[taraf 0 atak/1 rakip, yer no, x, y, yazı]], n:neden}; x,y atağı yapanın yönüne göre, y=100 rakip kale.
const HKA={h:null,t:0},hkMs=[0,900,600,430];
let HKB=null;
/* oyuncu kulvarında oynar: doğal yerinden yanlamasına uzaklaştıkça seçilme payı hızla düşer */
const hkKul=(n,x)=>{const g=Math.abs(n-x)*.68;return g<8?1:Math.exp((8-g)/2.2)};
const hkTah=(s,x,f,z)=>s.B&&s.B[f][z][x.i]||x.xy||[D[s.d][x.i][1],D[s.d][x.i][2]],hkUz=(a,b)=>Math.hypot((a[0]-b[0])*.68,(a[1]-b[1])*1.05),hkBl=y=>y<33?0:y<62?1:2;
/* bölge payları on dakikada bir hesaplanır */
function hkHes(M,i){const d=Math.floor(M.dk/10)*10+M.s[0].xi.length+M.s[1].xi.length;if(!HKB||HKB.M!==M||HKB.d!==d)HKB={M,d,o:[]};if(HKB.o[i]===undefined){const u=M.s[i],r=M.s[1-i];HKB.o[i]=u.B&&r.B?bolHes({...u,B0:null},r):null}return HKB.o[i]}
/* setlerin adımları: k kurucu, r koşan, b bitiren */
const HKS={bin:['{k} topu tutup bekledi','{r} bindirdi ve ortaladı'],cev:['{k} çizgiye pas attı','{r} çizgiden geriye çevirdi'],ara:['{r} savunmayı üstüne çekti','{k} arkaya attı'],duv:['{k} topla geldi','{r} duvar oldu'],don:['{k} oyunu ters kanada çevirdi','{r} boş kanattan içeri çevirdi'],yar:['{k} oyunu kanada açtı','{r} araya bıraktı'],ice:['{k} kanatta bekletip içeri çıkardı','{r} arka direğe ortaladı'],ucu:['{k} ayağa oynadı','{r} tek dokunuşla bıraktı']};
const HKR={gol:'GOL!',kurt:'{g} kurtardı',direk:'Direkten döndü',dis:'Top dışarıda',blok:'Savunma kesti'};
function hkRas(M,i){return tohum(M.dk*7919+i*104729+M.s[0].is.sut*1301+M.s[1].is.sut*177+M.s[0].k.charCodeAt(0)*37+M.s[1].k.charCodeAt(1)*11+(G.hafta||0)*53)}
/* kısa pasla oynayan takım: pozisyonları daha çok ve daha kısa pasla kurulur */
const hkKs=s=>{const T=k=>yok(s.tak[k],TAK0[k]);return T('pas')===0||T('oyun')===1&&T('pas')<2};
const hkSec=(h,l)=>l[Math.floor(h()*l.length)],hkAg=(h,l,f)=>{const w=l.map(f);let r=h()*topla(w,x=>x);for(let j=0;j<l.length;j++){r-=w[j];if(r<=0)return l[j]}return l[l.length-1]};
/* atağın başlangıcı: top kapma ya da kaleden çıkış */
function hkBas(M,i,h,tur,son){const s=M.s[i],r=M.s[1-i],A=[],sah=s.xi.filter(x=>x.s!=='GK'),kl=s.xi.find(x=>x.s==='GK'),T=k=>yok(s.tak[k],TAK0[k]),ad=x=>kisa(x.p),bos=sah.filter(x=>!son.includes(x)),L=bos.length>2?bos:sah,tz=smBas(M,i,h,son);if(tz)return tz;
 if(tur==='hiz'||h()<[.2,.3,.45][T('pres')]){const y=[24,44,62][T('pres')]+h()*15;let x=18+h()*64;const z=hkBl(y),a=hkAg(h,L,q=>{const t=hkTah(s,q,'s',2-z);return Math.exp(-hkUz(t,[x,y])/9)*hkKul(t[0],x)*oz(q.p,5)*(q.s==='CB'&&y>46?.02:1)+1e-7});x=kis(x,hkTah(s,a,'s',2-z)[0]-20,hkTah(s,a,'s',2-z)[0]+20);const v=hkAg(h,r.xi.filter(q=>q.s!=='GK'),q=>{const t=hkTah(r,q,'h',2-z);return Math.exp(-hkUz([100-t[0],100-t[1]],[x,y])/9)*hkKul(100-t[0],x)+1e-6});
  /* top el değiştirip durur: kapan, geri alan, yeniden kapan */
  const g=h()<.42&&L.length>3&&r.xi.length>4,yk=(l,f,d)=>hkAg(h,l,q=>{const t=hkTah(f?s:r,q,f?'s':'h',2-z);return Math.exp(-hkUz(f?t:[100-t[0],100-t[1]],[x,y])/9)*hkKul(f?t[0]:100-t[0],x)*(f&&q.s==='CB'&&y>46?.02:1)+1e-7});let b=a,X=x;
  A.push([1,v.i,x,y,`${ad(v)} topu kaptırdı`],[0,a.i,x,y,`${ad(a)} ${['kendi yarısında','orta sahada','rakip yarıda'][z]} kazandı`]);
  if(g){const v2=yk(r.xi.filter(q=>q.s!=='GK'&&q!==v),0),yn=h()<.5?-1:1;b=yk(L.filter(q=>q!==a),1);X=kis(x+yn*5,8,92);A[1][4]=`${ad(a)} araya girdi`;A.push([1,v2.i,x+yn*3,y+1,`${ad(v2)} hemen geri aldı`],[0,b.i,X,y+2,`${ad(b)} yeniden kaptı`])}
  return{A,a:b,p:[X,y],kap:1,u:y>=56?'Önde baskı':tur==='hiz'||T('oyun')===2&&y<50?'Kontra atak':'Kapılan top'}}
 const c=T('cik'),uz=kl&&(c>1||c===1&&h()<(hkKs(s)?0:T('pas')>1?.45:.16));if(kl)A.push([0,kl.i,50,uz?13:10,uz?`${ad(kl)} uzun oynadı`:`${ad(kl)} kısa başlattı`]);
 const a=uz?hkAg(h,L,q=>Math.pow(kfG(q.p)/10,4)*({ST:3,AM:1.5,RW:1,LW:1,CB:.005}[q.s]||.15)):hkAg(h,L,q=>({CB:3,DM:2,RB:1.2,LB:1.2,CM:.6}[q.s]||.05)*oz(q.p,2)),p=hkTah(s,a,'h',uz?1:0);
 /* uzun topta ikinci top: savunma kafayla uzaklaştırır, seken top bizde kalır */
 if(uz&&h()<.5){const v=hkAg(h,r.xi.filter(q=>q.s!=='GK'),q=>(q.s==='CB'?3:q.s==='DM'?1.5:.2)*kfG(q.p)),b=hkAg(h,L.filter(q=>q!==a).length?L.filter(q=>q!==a):L,q=>({CM:3,AM:3,DM:1.5,RW:1,LW:1,ST:.8}[q.s]||.1)*hkKul(hkTah(s,q,'h',1)[0],p[0])+1e-6),y=kis(p[1],50,62),bn=hkTah(s,b,'h',1)[0],bx=kis(p[0]+(h()*20-10),Math.max(12,bn-20),Math.min(88,bn+20));A.push([1,v.i,p[0],y,`${ad(v)} kafayla uzaklaştırdı`,'h'],[0,b.i,bx,y-11,`${ad(b)} seken topu aldı`]);return{A,a:b,p:[bx,y-11],u:'Uzun top'}}
 A.push([0,a.i,p[0],p[1],uz?`${ad(a)} havada kazandı`:`${ad(a)} oyunu kurdu`]);return{A,a,p,uz,u:uz?'Uzun top':'Geriden oyun kurma'}}
/* şutun hikâyesi. o:{x vuran, as asist, ST set/uzun taç, KR korner, tur, fo, kafa, xg, l yön, c sonuç} */
function hkKur(M,i,o){const h=hkRas(M,i),s=M.s[i],r=M.s[1-i],{x,as,ST,tur}=o,kl=r.xi.find(q=>q.s==='GK'),ad=q=>kisa(q.p),T=k=>yok(s.tak[k],TAK0[k]);let kl_=null,A=[],V=hkTah(s,x,'h',2),kap=0,tip='',st=0,u={pen:'Penaltı',fr:'Serbest vuruş',kor:o.fo?'Serbest vuruş':'Korner',utac:'Uzun taç'}[tur];
 if(tur==='pen'){A.push([0,x.i,50,86,`${ad(x)} penaltı noktasında`]);V=[50,89]}
 else if(tur==='fr'){V=[34+h()*32,74];A.push([0,x.i,V[0],V[1],`Serbest vuruş, ${ad(x)} topun başında`])}
 else if(tur==='kor'){const sol=h()<.5,H=o.KR&&o.KR.T||[50,88],ks=o.KR&&o.KR.h==='kisa';if(as)A.push([0,as.i,o.fo?(sol?20:80):sol?1:99,o.fo?68:99,`${o.fo?'Serbest vuruş':ks?'Kısa korner':'Korner'}, ${ad(as)} ${ks?'içeri çevirdi':'ortaladı'}`]);V=ks?[50,87]:[sol?H[0]:100-H[0],H[1]]}
 else if(tur==='utac'&&ST.x){const [a,d]=ST.x;A.push([0,a.i,0,UTY[1],`${ad(a)} uzun taç attı`],[0,d.i,38,92,`${ad(d)} indirdi`]);V=[53,91]}
 else if(kl_=klHik(M,i,o,h)){A=kl_.A;V=kl_.V;u=kl_.u;tip=kl_.k}
 else if(hkArk(M,i,o,h)){const q=hkArk(M,i,o,h,1);A=q.A;V=q.V;u=q.u;tip='ark'}
 else if(hkPas(M,i,o,h)){const q=hkPas(M,i,o,h,1);A=q.A;V=q.V;u=q.u;tip='pas'}
 else{const son=[x,as].concat(ST&&ST.x||[]).filter(Boolean),b=hkBas(M,i,h,tur,son);A=b.A;kap=b.kap;u=ST&&KLP[ST.k]?'Set: '+KLP[ST.k][0]:b.u;let p=b.p,a=b.a;const hd=ST&&ST.x?ST.x[ST.k==='ara'?1:0]:as||x,hp=hkTah(s,hd,'h',2);
  /* ara paslar: kısa oynayan takım daha çok pas yapar */
  const ks=hkKs(s),n=ks?tur==='hiz'?(p[1]<45?2:1):p[1]>66?2:p[1]>45?3:4:tur==='hiz'?(p[1]<45?1:0):p[1]>66?0:T('pas')===2||b.uz?+(h()<.35):T('tempo')<1?2:1,kul=[a,...son];
  for(let j=0;j<n;j++){const hf=[p[0]+(hp[0]-p[0])*(j+1)/(n+1),p[1]+(hp[1]-p[1])*(j+1)/(n+1)],l=s.xi.filter(q=>q.s!=='GK'&&!kul.includes(q));if(!l.length)break;const q=hkAg(h,l,q=>Math.exp(-hkUz(hkTah(s,q,'h',1),hf)/7-(ks?hkUz(hkTah(s,q,'h',1),p)/16:0))*(oz(q.p,2)+oz(q.p,13))*Math.exp(-Math.max(0,p[1]-4-hkTah(s,q,'h',1)[1])/3)+1e-6),t=hkTah(s,q,'h',1),yn_=Math.abs(t[0]-p[0])>38;if(t[1]<p[1]-12)break;kul.push(q);p=[t[0],Math.max(t[1],p[1]-4)];A.push([0,q.i,p[0],p[1],yn_?`Oyun ters tarafa döndü, ${ad(q)} aldı`:tur==='hiz'?`${ad(q)} hızla ileri taşıdı`:oz(q.p,4)>14?`${ad(q)} topla ilerledi`:hkSec(h,[`${ad(q)} pası aldı`,ks?`${ad(q)} tek dokunuş oynadı`:`${ad(q)} araya girip aldı`,`${ad(q)} yüzünü kaleye döndü`])])}
  if(ST&&ST.x&&HKS[ST.k]&&s.B&&ST.x[2]){/* set: oyuncular ve top, set ekranında çizilen yerlerden ve yollardan gider */const [k,rr]=ST.x,Y=HKS[ST.k],P=setYer({y:ST.x.map(q=>q.i),b:ST.sb},s.B.h[2]).map(q=>[Math.round(q[0]),Math.round(q[1])]),L=setYol(ST.k,P).son.map(q=>[Math.round(q[0]),Math.round(Math.min(q[1],93))]),y=j=>Y[j].replace(/\{(\w)\}/g,(_,c)=>ad({k,r:rr}[c])),u_=KLP[ST.k][5];st={k:ST.k,n:A.length,u:u_,P,L};
   u_?A.push([0,k.i,P[0][0],P[0][1],y(0)],[0,rr.i,L[1][0],L[1][1],y(1)]):A.push([0,rr.i,L[1][0],L[1][1],y(0)],[0,k.i,P[0][0],P[0][1],y(1)])}
  else if(ST&&ST.x&&HKS[ST.k]){const [k,rr]=ST.x,Y=HKS[ST.k],ters=ST.k==='ara',f=(q,y)=>{const t=[...hkTah(s,q,'h',2)];if(q===rr&&(ST.k==='bin'||ST.k==='cev'||ST.k==='don')){t[0]=t[0]<50?Math.min(t[0],14):Math.max(t[0],86);t[1]=ST.k==='don'?Math.max(t[1],78):90}A.push([0,q.i,t[0],t[1],y.replace(/\{(\w)\}/g,(_,c)=>ad({k,r:rr}[c]))])};ters?(f(rr,Y[0]),f(k,Y[1])):(f(k,Y[0]),f(rr,Y[1]))}
  else if(as){const t=[...hkTah(s,as,'h',2)],kn=Math.abs(t[0]-50)>22;if(o.kafa&&kn){t[1]=Math.max(t[1],84);t[0]=t[0]<50?Math.min(t[0],16):Math.max(t[0],84)}else if(o.kafa){t[1]=Math.max(t[1],74);t[0]=Math.abs(t[0]-50)<4?50+(h()<.5?-20:20):t[0]<50?Math.min(t[0],30):Math.max(t[0],70)}else if(kn)t[1]=Math.max(t[1],75);A.push([0,as.i,t[0],t[1],o.kafa?`${ad(as)} ortaladı`:kn?`${ad(as)} içeri çevirdi`:yok(r.tak.hat,1)>1?`${ad(as)} ${ks?'araya bıraktı':'savunmanın arkasına attı'}`:`${ad(as)} son pası verdi`])}
  else{const t=hkTah(s,x,'h',2);if(a!==x)A.push([0,x.i,t[0],kis(t[1],66,78),`${ad(x)} adamını geçti`])}
  const g=1-Math.min(1,o.xg/.28);V=st?st.L[2]:o.kafa?[50+(V[0]-50)*.3,90]:[50+(V[0]-50)*(.35+.4*g),93-g*17]}
 /* kalenin önündeki adam topu geriye taşımaz: ortadaki adımlar bir sonrakinden ileride olamaz */
 if(!tip&&!/pen|fr|kor|utac/.test(tur)){let y=ST&&ST.k==='duv'?Math.min(80,V[1]+3):V[1]-3;if(st)y=st.P[0][1]+2;for(let j=(st?st.n:A.length)-1;j>=0;j--){const q=A[j],e=A[j+1];if(q[0]){if(e&&e.d)q[3]-=e.d;break}const y0=q[3];if(Math.abs(q[2]-50)<25)q[3]=Math.min(q[3],y);q.d=y0-q[3];y=Math.min(q[3]+4,y)}}
 /* bitirişin türü: dalarak, röveşata, uzanarak, falsolu. Yalnız anlatım, sonuç değişmez */
 const sz=A.length?A[A.length-1][4]:'',vz=h(),ac_=/acik|hiz|set/.test(tur)&&!o.vr;A.push([0,x.i,V[0],V[1],`${ad(x)} ${o.kafa?ac_&&vz<.09&&/ST|AM|RW|LW/.test(x.s)?'röveşata vurdu':ac_&&vz<.27?'dalarak kafayı vurdu':'kafayı vurdu':ac_&&/içeri çevir/.test(sz)&&vz<.3&&o.xg>.1?'uzanıp vurdu':ac_&&o.xg<.07&&vz<.35?'falsolu vurdu':ac_&&o.xg<.07&&vz<.6?'sert vurdu':'vurdu'}`]);const yan=h()<.5?-1:1,E_={gol:[50+yan*4,100],kurt:[50+yan*3,97],direk:[50+yan*6,99],dis:[50+yan*14,100],blok:[50+(V[0]-50)*.6,Math.min(95,V[1]+4)]}[o.c];
 A.push([1,o.c==='kurt'&&kl?kl.i:-1,E_[0],E_[1],o.vr?'VAR: ofsayt, gol iptal':HKR[o.c].replace('{g}',kl?ad(kl):'Kaleci')]);
 return{i,u,...(st?{st}:{}),...(tip?{k:tip}:{}),...(o.vr?{vr:1}:{}),a:A.map(hkYv)}}
const hkYv=q=>[q[0],q[1],Math.round(q[2]),Math.round(q[3]),q[4]].concat(q[5]||[]);
/* savunmanın arkasına düz koşu, kaleciyle karşı karşıya. yap yoksa yalnız uygun mu diye bakar */
function hkArk(M,i,o,h,yap){const s=M.s[i],r=M.s[1-i],{x,as,ST,tur}=o,T=k=>yok(s.tak[k],TAK0[k]),U=k=>yok(r.tak[k],TAK0[k]),ad=q=>kisa(q.p);
 if(!yap)return o.vr||as&&!ST&&!o.kafa&&/acik|hiz/.test(tur)&&/ST|RW|LW|AM/.test(x.s)&&o.xg>=.07&&h()<(tur==='hiz'?.6:.34)*[.8,1,1.3][T('pas')]*[.6,1,1.35][U('hat')];
 const b=hkBas(M,i,h,tur,[x,as]),A=b.A,t=hkTah(s,as,'h',1),z=hkTah(s,x,'h',2),kx=50+(z[0]-50)*.6,y=kis(Math.max(t[1],Math.min(b.p[1],58)),42,58),yz=`${ad(as)} ${h()<.5?'savunmanın arkasına attı':'araya pas attı'}`;if(b.p[1]>58)for(const q of A)q[3]=Math.min(q[3],58);
 if(b.a===as){const q=A[A.length-1];q[3]=Math.min(q[3],58);q[4]=yz}else A.push([0,as.i,t[0],y,yz]);
 A.push([0,x.i,kx,78+h()*4,`${ad(x)} savunmanın arkasına sarktı`]);return{A,V:[50+(kx-50)*(.35+h()*.4),88+h()*3],u:'Arkaya koşu'}}
/* oturmuş savunmaya karşı çok paslı atak: top bir o yana bir bu yana, sonunda ver-kaç */
function hkPas(M,i,o,h,yap){const s=M.s[i],{x,as,ST,tur}=o,ad=q=>kisa(q.p);if(!yap)return as&&!ST&&!o.kafa&&tur==='acik'&&!M.tz&&x.s!=='CB'&&as.s!=='CB'&&h()<(hkKs(s)?.62:.34);
 const l=s.xi.filter(q=>q.s!=='GK'&&q.s!=='CB'),yr=q=>{const t=hkTah(s,q,'h',2);return[t[0],kis(t[1],58,80)]},A=[],ek=(q,p,y)=>A.push([0,q.i,p[0],p[1],y]);if(l.length<4)return{A:[[0,as.i,...yr(as),`${ad(as)} son pası verdi`]],V:[50,86],u:'Oturmuş savunma'};
 let q=hkAg(h,l,q=>({DM:4,CM:4,AM:1}[q.s]||.2)*(q===x?.05:1)),p=[yr(q)[0],60];ek(q,p,`${ad(q)} topu ayağına aldı`);const n=3+Math.floor(h()*3);
 for(let j=0;j<n;j++){const e=q,pe=p;q=hkAg(h,l.filter(z=>z!==e&&!(j===n-1&&z===as)),z=>Math.exp(-Math.abs(hkUz(yr(z),pe)-15)/6)*(oz(z.p,2)+oz(z.p,13))*(z===x?.25:1)*(A.some(a=>a[1]===z.i)?.5:1)+1e-6);p=yr(q);ek(q,p,hkSec(h,[`${ad(q)} pası aldı`,`${ad(q)} tek dokunuş oynadı`,`${ad(q)} topu çevirdi`,`${ad(q)} boşluk aradı`]))}
 const ta=yr(as),z=yr(x),V=[50+(z[0]-50)*.35,86+h()*5];if(h()<.55&&q!==x){ek(x,[50+(z[0]-50)*.8,74],`${ad(x)} ver kaça girdi`);ek(as,[50+(ta[0]-50)*.7,80],`${ad(as)} duvar oldu, geri verdi`)}else if(q!==as)ek(as,[ta[0],Math.min(ta[1]+4,82)],`${ad(as)} ${h()<.5?'son pası verdi':'araya bıraktı'}`);return{A,V,u:'Oturmuş savunma'}}
/* seken topun tamamlanması: ilk şutun hikâyesi sürer */
function hkSek(M,i,h0,y,hs,c,kl){const h=hkRas(M,i+6),ad=q=>kisa(q.p),A=h0.a.slice(0,-1),s_=A[A.length-1],yan=h()<.5?-1:1,V=hs==='blok'?[kis(s_[2]+yan*(5+h()*6),25,75),Math.min(88,s_[3]+1)]:[50+yan*(3+h()*9),88+h()*5],e=c==='gol'?4:c==='dis'?14:5;
 A.push([1,hs==='kurt'&&kl?kl.i:-1,50,97,hs==='kurt'?`${kl?ad(kl):'Kaleci'} çeldi, top sekti`:hs==='direk'?'Top direkten döndü':'Savunmadan sekti',hs==='kurt'?'k':hs==='direk'?'d':'b'],...(c==='uz'?[[1,y.i,V[0],V[1],`${ad(y)} uzaklaştırdı`]]:[[0,y.i,V[0],V[1],`${ad(y)} dönen topa vurdu`],[1,-1,50+yan*e,c==='blok'?95:100,HKR[c]]]));return{i,u:h0.u,...(h0.st?{st:h0.st}:{}),...(h0.k?{k:h0.k}:{}),a:A.map(hkYv)}}
/* neden: yalnız motorda gerçekten etkisi olan durumlar yazılır, en güçlüsü seçilir */
/* ofsayt: savunma çizgisi ve atılan pasın türü belirler. Sonuca ve rnd'ye dokunmaz */
function hkOfs(M,i){if(!M.sr&&!M.dst||M.bitti||M.dk<7)return;const h=hkRas(M,i+4),s=M.s[i],r=M.s[1-i],T=k=>yok(s.tak[k],TAK0[k]),U=k=>yok(r.tak[k],TAK0[k]);
 const p=.043*[.5,1,1.75][U('hat')]*[.65,1,1.45][T('pas')]*(T('oyun')===2?1.3:T('oyun')===1?.75:1)*(T('kaz')===2?1.15:1)*(U('pres')===2?1.15:1);if(h()>=p)return;
 const sah=s.xi.filter(x=>x.s!=='GK'),k=hkAg(h,sah,x=>({ST:8,RW:3,LW:3,AM:2}[x.s]||.05)*(22-oz(x.p,14))),b=hkBas(M,i,h,'acik',[k]),l=sah.filter(x=>x!==k),a=hkAg(h,l,x=>({AM:5,CM:4,DM:2.5,RW:2,LW:2,RB:1.5,LB:1.5,CB:1.2}[x.s]||.5)*(oz(x.p,2)+oz(x.p,13))),y=[72,64,55][U('hat')]+h()*5,t=hkTah(s,a,'h',1),z=hkTah(s,k,'h',2),kx=50+(z[0]-50)*.7,A=b.A;
 s.is.ofs=yok(s.is.ofs,0)+1;if(b.a!==a)A.push([0,a.i,t[0],Math.min(t[1],y-13),`${kisa(a.p)} ${T('pas')===2?'arkaya uzun attı':'araya bıraktı'}`]);else A[A.length-1]=[0,a.i,A[A.length-1][2],Math.min(A[A.length-1][3],y-13),`${kisa(a.p)} araya bıraktı`];
 A.push([0,k.i,kx,y+4,`${kisa(k.p)} erken çıktı`],[1,-1,kx,y+5,'Ofsayt']);
 olay(M,'ofsayt',i,`${kisa(k.p)} ofsaytta kaldı.`,{h:{i,of:1,u:b.u,a:A.map(hkYv)}})}
/* sonuçsuz ataklar: maç başına birkaç tanesi anlatılır, nerede kesildiği bölge hesabından gelir.
   Önde basan rakip topu geride kaparsa sahne onun gözünden sürer: kapar, kaleye yönelir, savunma son anda keser */
function hkBos(M,i){if(!M.sr&&!M.dst||M.bitti)return;const h=hkRas(M,i+2);const s=M.s[i],r=M.s[1-i],U=k=>yok(r.tak[k],TAK0[k]);const ek=sahEk(M);if(h()>[.075,.09,.115][U('pres')]&&!ek)return;const ks_=klBos(M,i,h,ek);if(ks_){const A=ks_.A,n=A.length,son=A[n-1],v=r.xi.find(x=>x.i===son[1]),a=s.xi.find(x=>x.i===A[n-2][1]);if(ks_.tr==='n'){const z=A[n-2],q=s.xi.find(x=>x.i===son[1]),w=r.xi.find(x=>x.i===z[1]);if(q&&w)return olay(M,'atak',1-i,`${kisa(w.p)} boş alana çıktı, ${kisa(q.p)} geri koşup kesti.`,{h:{i:1-i,u:ks_.u,k:'kal',a:A.map(q=>[q[0]?0:1,q[1],100-q[2],100-q[3],q[4]].concat(q[5]||[])).map(hkYv)}})}if(v&&a)return olay(M,'atak',i,ks_.tr==='p'?`${kisa(a.p)} önde kazanılan topu kullanamadı, ${kisa(v.p)} kesti.`:ks_.tr==='i'?`Top bir kaleden öbürüne gitti, ${kisa(v.p)} atağı kesti.`:`${kisa(a.p)} uzun paslaşmanın sonunu getiremedi, ${kisa(v.p)} kesti.`,{h:{i,u:ks_.u,k:'kal',a:A.map(hkYv)}})}
 const H=hkHes(M,i);if(!H)return;const p=[H.cik.b.t,H.oyn.b.t,H.son.b.t],z=hkAg(h,[0,1,2],j=>Math.pow(1-p[j],3)*[[.35,.8,1.7][U('pres')],1,1.1][j]),B=hkBas(M,i,h,'acik',[]),ad=q=>kisa(q.p);let A=B.A,a=B.a,q0=B.p;
 if(z&&(hkBl(q0[1])<z||B.kap)){const l=s.xi.filter(x=>x.s!=='GK'&&x!==a);a=hkAg(h,l,x=>{const t=hkTah(s,x,'h',z);return Math.exp(-hkUz(t,[q0[0],z===2?74:50])/9)*hkKul(t[0],q0[0])*(oz(x.p,1)+2)*(x.s==='CB'?.02:1)+1e-7});const t=hkTah(s,a,'h',z);q0=[t[0],Math.max(t[1],Math.min(q0[1]+6,84))];A.push([0,a.i,q0[0],q0[1],z===2?`${ad(a)} ceza sahasına yöneldi`:`${ad(a)} çıkış aradı`])}
 const v=hkAg(h,r.xi.filter(x=>x.s!=='GK'),x=>{const t=hkTah(r,x,'s',2-z);return Math.exp(-hkUz([100-t[0],100-t[1]],q0)/7)*hkKul(100-t[0],q0[0])*(oz(x.p,5)+oz(x.p,14))+1e-6}),zz=hkBl(q0[1]);A.push([1,v.i,q0[0]+(h()*8-4),Math.min(97,q0[1]+4),`${ad(v)} kesti`]);
 const yv=hkYv;let hk={i,u:B.u,a:A.map(yv)};
 if(!zz&&U('pres')){const c=[100-q0[0],100-q0[1]],l=r.xi.filter(x=>x.s!=='GK'&&x!==v),m=l.length&&hkAg(h,l,x=>({ST:5,AM:3,RW:3,LW:3,CM:1}[x.s]||.1)*Math.exp(-hkUz(hkTah(r,x,'h',2),c)/16)),k=hkAg(h,s.xi.filter(x=>x.s==='CB'||x.s==='DM').concat(a),x=>x===a?.01:1);if(m){const mx=50+(hkTah(r,m,'h',2)[0]-50)*.55;hk={i:1-i,u:'Önde baskı',a:A.slice(0,-1).map(q=>[q[0]?0:1,q[1],100-q[2],100-q[3],q[4]].concat(q[5]||[])).concat([[0,v.i,...c,`${ad(v)} önde kazandı`],[0,m.i,mx,Math.max(86,c[1]),`${ad(m)} ceza sahasına girdi`],[1,k.i,mx+3,91,`${ad(k)} son anda kesti`]]).map(yv)}}}
 olay(M,'atak',i,[`${ad(a)} geriden çıkamadı, ${ad(v)} topu kazandı.`,`${ad(a)} orta sahada pas yolu bulamadı, ${ad(v)} araya girdi.`,`${ad(a)} ceza sahası önünde durduruldu, ${ad(v)} kesti.`][zz],{h:hk})}
/* düz yazı: son iki adım (vuruş ve sonuç) olmadan */
const hkYaz=h=>h.a.slice(h.k==='kal'?Math.max(0,h.a.length-6):0,-2).map(q=>q[4]).join(', ');

/* ---- sahada canlandırma ---- */
const hkBit=()=>{clearTimeout(HKA.t);HKA.h=HKO.a=null;const c=$('#cs');if(c){c.classList.remove('hko');for(const e of c.querySelectorAll('.hkz,.hky'))e.remove();for(const e of c.querySelectorAll('.nk.hkn'))e.classList.remove('hkn')}};
/* bitince ne yapılacaksa hemen yap */
const hkGec=()=>{const d=HKA.h&&HKA.d;hkBit();if(d)d()};
/* oyun durdurulmuş ya da pencere açık: pozisyon bekler (canlı odada maç beklemez) */
const hkDon=()=>!!M&&!M.lb&&(durdu||!$('#pencere').hidden);
function hkOyna(h,ms,son){hkBit();const c=$('#cs');if(!c||!M)return son();if(ucVar()){ucOyna(h,ms,son);simGun();return}HKA.h=h;simGun();HKA.d=son;HKA.c=!durdu;c.classList.add('hko');c.style.setProperty('--hs',ms*.8+'ms');$('#gl').hidden=true;
 const R=ikiRenk()[h.i],X=(x,y)=>[h.i?97-y*.94:3+y*.94,h.i?100-x:x];c.insertAdjacentHTML('beforeend',`<svg class="hkz" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><polyline points=""/></svg><div class="hky" role="status" style="--r:${R[0]}"></div>`);const yol=[],pl=c.querySelector('.hkz polyline'),yz=c.querySelector('.hky');let j=0;
 const adim=()=>{if(HKA.h!==h||!M||!document.body.contains(c))return;if(HKA.c&&hkDon()){HKA.t=setTimeout(adim,200);return}if(j>=h.a.length){HKA.t=setTimeout(hkGec,ms*.5);return}const [t,yer,x,y,yazi]=h.a[j],[L,T]=X(x,y),nx=h.a[j+1];
  M.s.forEach((s,q)=>s.xi.forEach(o=>{const e=document.getElementById('n'+q+'-'+o.i);if(!e)return;const at=q===h.i,b=at?y:100-y;let p=bolYerG(s,o,at?'h':'s',b);const ben_=(t?1-h.i:h.i)===q&&o.i===yer,sn=nx&&(nx[0]?1-h.i:h.i)===q&&o.i===nx[1];if(o.s!=='GK'||ben_){if(ben_)p=at?[x,y]:[100-x,100-y];else if(sn){const k=at?[nx[2],nx[3]]:[100-nx[2],100-nx[3]];p=[p[0]+(k[0]-p[0])*.7,p[1]+(k[1]-p[1])*.7]}else if(!at){const k=[100-x,100-y],u=hkUz(p,k);if(u<16){const g=.3;p=[p[0]+(k[0]-p[0])*g,p[1]+(k[1]-p[1])*g]}}}
   const l=3+p[1]*.94,tp=p[0];e.style.left=kis(q?100-l:l,2,98)+'%';e.style.top=kis(q?100-tp:tp,ben_?1:4,ben_?99:96)+'%';e.classList.toggle('hkn',ben_)}));
  $('#tp').style.left=kis(L,1,99)+'%';$('#tp').style.top=kis(T,3,97)+'%';yol.push(L.toFixed(1)+','+T.toFixed(1));pl.setAttribute('points',yol.join(' '));yz.textContent=yazi;j++;HKA.t=setTimeout(adim,ms)};adim()}
const bolYerG=(s,o,f,b)=>s.B&&bolYer(s,o.i,f,b)||(f==='s'&&o.sxy)||o.xy||[D[s.d][o.i][1],D[s.d][o.i][2]];
/* anlatım satırı */
const hkSat=(o,n)=>{const h=o.h;if(!h)return'';const y=o.tip==='gol'&&h.a.length>3?hkYaz(h):'';return `${y?`<small>${esc(y)}.</small>`:''}`},hkDug=(o,n)=>o.h&&(!M.lb||M.bitti)?`<button class="hkb" data-a="hkac:${n}" aria-label="${o.dk}. dakikadaki pozisyonu sahada izle">İzle</button>`:'';
/* maç bitince bütün goller sahada arka arkaya izlenir; "geç" sıradaki gole atlar */
const HKO={a:null},hkVur=o=>o.h.a[o.h.a.length-2][4].replace(/ (dalarak kafayı vurdu|röveşata vurdu|uzanıp vurdu|falsolu vurdu|sert vurdu|kafayı vurdu|dönen topa vurdu|vurdu)$/,''),hkGolL=()=>M?M.ol.filter(o=>o.tip==='gol'&&o.h):[],hkGolD=()=>{const n=M&&M.bitti&&!HKA.h?hkGolL().length:0;return n?`<button class="dg tam" data-a="hkgol">${n>1?`${n} golü`:'Golü'} izle</button>`:''};
/* maç raporu: goller nasıl geldi */
const hkRap=(M,j)=>M.ol.filter(o=>o.tip==='gol'&&o.h).slice(0,9).map(o=>[o.dk,o.i===j?1:0,hkVur(o),hkYaz(o.h)]),hkRapC=d=>d.gl&&d.gl.length?`<h3>Goller nasıl geldi</h3><ul class="hkl">${d.gl.map(g=>`<li class="${g[1]?'iyi':'kotu'}"><b>${g[0]}' ${esc(g[2])}${g[1]?'':` (${esc(tAd(d.k))})`}</b><span>${esc(g[3])}.</span></li>`).join('')}</ul>`:'';
Object.assign(EE,{hkgol(){const L=hkGolL(),X=M;if(!L.length||!M.bitti)return;clearTimeout(zaman);hkBit();const c=$('#cs').getBoundingClientRect();if(c.top<0||c.bottom>innerHeight)scrollTo(0,0);const git=i=>{if(M!==X)return;if(i>=L.length)return E.hkgolk();const g=L[i],s=[0,0];for(const x of M.ol){if(x===g)break;if(x.tip==='gol')s[x.i]++}const k=s.slice();k[g.i]++;$('#cvm').innerHTML=`<div class="hkoz"><span><b>${i+1}/${L.length}</b> ${g.dk}' ${esc(hkVur(g))}, <b>${k.join(' - ')}</b></span><button class="dg" data-a="hkgolk">Kapat</button></div>`;hkOyna(g.h,hkMs[1],()=>git(i+1));HKO.a={o:s,s:k,dk:g.dk};if(ucVar())ucSkor();kumCiz()};git(0)},hkgolk(){hkBit();if(M)guncelle()},hkac(n){const o=M&&M.ol[+n];if(!o||!o.h)return;clearTimeout(zaman);durdu=true;hkBit();guncelle();const c=$('#cs').getBoundingClientRect();if(c.top<0||c.bottom>innerHeight)scrollTo(0,0);hkOyna(o.h,hkMs[1],()=>guncelle())}});
