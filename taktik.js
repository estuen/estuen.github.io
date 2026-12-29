// KULÜBE taktik kuralları: top bizde ve top rakipte iki ayrı diziliş, topsuz roller, takım talimatları.
Object.assign(D,{
'3-2-4-1':[['GK',50,4],['CB',74,19],['CB',50,16],['CB',26,19],['DM',62,41],['DM',38,41],['RW',87,70],['AM',65,67],['AM',35,67],['LW',13,70],['ST',50,86]],
'4-2-4':[['GK',50,4],['RB',86,28],['CB',63,19],['CB',37,19],['LB',14,28],['CM',62,45],['CM',38,45],['RW',85,75],['LW',15,75],['ST',62,85],['ST',38,85]]});
/* topsuz dizilişler: takım derinde ve sıkı durur */
const SIK=y=>y<=5?y:10+y*.66,SIKSIZ=y=>y<=5?y:(y-10)/.66;
const DS_EK={'4-5-1':[['GK',50,4],['RB',84,26],['CB',62,19],['CB',38,19],['LB',16,26],['RW',86,53],['CM',68,48],['DM',50,43],['CM',32,48],['LW',14,53],['ST',50,80]],
'4-4-1-1':[['GK',50,4],['RB',84,26],['CB',62,19],['CB',38,19],['LB',16,26],['RW',85,51],['CM',61,46],['CM',39,46],['LW',15,51],['AM',50,66],['ST',50,82]],
'5-4-1':[['GK',50,4],['RB',88,26],['CB',69,19],['CB',50,17],['CB',31,19],['LB',12,26],['RW',82,50],['CM',61,46],['CM',39,46],['LW',18,50],['ST',50,80]],
'5-2-3':[['GK',50,4],['RB',88,27],['CB',69,19],['CB',50,17],['CB',31,19],['LB',12,27],['CM',61,46],['CM',39,46],['RW',78,70],['LW',22,70],['ST',50,80]]};
const DS={};for(const [k,l] of ['4-4-2','4-2-3-1','4-1-4-1','4-3-3','5-3-2'].map(k=>[k,D[k]]).concat(Object.entries(DS_EK)))DS[k]=l.map(([m,x,y])=>[m,x,Math.round(SIK(y))]);
const YZ_S={'4-2-3-1':'4-4-1-1','4-3-3':'4-5-1','4-4-2':'4-4-2','4-1-4-1':'4-1-4-1','3-5-2':'5-3-2','3-4-3':'5-4-1','5-3-2':'5-3-2','3-2-4-1':'5-4-1','4-2-4':'4-4-2'};
/* a'daki her oyuncuyu b dizilişinde en yakın ve en uygun yere koyar */
function yerles(a,b){const ml=(p,q)=>(p[0]==='GK')!==(q[0]==='GK')?1e4:Math.hypot((p[1]-q[1])*.9,p[2]-q[2])+(p[0]===q[0]?0:(1-((YAKIN[p[0]]||{})[q[0]]||.6))*90),n=b.length,s=a.map((_,i)=>i),bos=[];for(let i=a.length;i<n;i++)bos.push(i);
 const m=(i,j)=>ml(a[i],b[j]);for(let t=0,d=1;d&&t<40;t++){d=0;for(let i=0;i<a.length;i++){for(let j=i+1;j<a.length;j++)if(m(i,s[j])+m(j,s[i])<m(i,s[i])+m(j,s[j])-.01){[s[i],s[j]]=[s[j],s[i]];d=1}for(let z=0;z<bos.length;z++)if(m(i,bos[z])<m(i,s[i])-.01){[s[i],bos[z]]=[bos[z],s[i]];d=1}}}return s.map(j=>[...b[j]])}
const ayniS=l=>l.map(([m,x,y])=>[m,x,Math.round(SIK(y))]);
const sdizi=()=>G.tak.sd&&G.tak.sd.l&&G.tak.sd.l.length===11?G.tak.sd.l:ayniS(dizi());
function sdKur(d){G.tak.sd=d?{d,l:yerles(ayniS(dizi()),DS[d])}:null;G.tak.srol=[];tahtaSil(1)}
/* iki faz arasında oyuncu başına ortalama koşu (metre) */
const kosu=(a,b)=>Math.hypot((a[1]-b[1])*.68,(a[2]-SIKSIZ(b[2]))*1.05);
const gecisM=(h,s)=>topla(h.map((a,i)=>kosu(a,s[i])),x=>x)/Math.max(1,h.length-1);
const gecisC=m=>kis((m-6)*.008,0,.09);
const savAlisk=(p,m,hm)=>m===hm?alisk(p,m):(1+alisk(p,m))/2;
/* topsuz rol: [ad, açıklama, önemli özellikler, orta saha, savunma, hücum, yorgunluk] ; ilk rol nötrdür */
const RS={GK:[['Kaleci','Çizgisini korur.',[0,5],1,1,1,1],['Süpürücü','Öne çıkıp arkaya atılan topları toplar. Önde hatla iyi gider.',[6,7],1,1,1,1]],
CB:[['Stoper','Hattı korur, kademeye girer.',[6,14],1,1,1,1],['Öne çıkan','Forveti kovalar, topu erken keser.',[5,9,8],1.5,.99,1,1.06],['Geride süpüren','Bir adım arkada bekler, boşları kapatır.',[14,8,11],.7,1.015,1,1]],
FB:[['Bek','Kanadını tutar.',[5,14],1,1,1,1],['Kanada basan','Rakip kanadı önde karşılar.',[15,5,8],1.25,.97,1.01,1.08],['İçe kapanan','Stoperlere yanaşır, ortayı sıkıştırır.',[6,14],.8,1.03,.99,1]],
DM:[['Ön libero','Savunmanın önünde bekler.',[14,5],1,1,1,1],['Stoper arasına giren','Savunmaya katılır.',[6,14,7],.88,1.12,.98,1],['Öne basan','Oyun kurucuya çıkar.',[15,5,10],1.08,.92,1,1.08]],
CM:[['Merkez','Alanını kapatır.',[14,11],1,1,1,1],['Basan','Topa çıkar, ikinci topları toplar.',[15,10,5],1.05,1.02,.99,1.1],['Alan kapatan','Pas yollarını keser.',[14,11,6],.97,1.14,.98,1]],
AM:[['Yardım eden','Orta sahaya yakın durur.',[15,14],1,1,1,1],['Pas kesen','Rakibin ön liberosunu tutar.',[14,11,15],1.08,1.1,.98,1.05],['İlerde bekleyen','Geri gelmez, kontrayı bekler.',[8,1,14],.82,.5,1.06,.92]],
WG:[['Yardım eden','Orta sahaya katılır.',[15,14],1,1,1,1],['Beke dönen','Kendi bekinin önüne kadar iner.',[15,10,6],1.02,1.7,.95,1.1],['İlerde bekleyen','Kanatta kalır, kontraya hazır bekler.',[8,4,14],.85,.4,1.06,.92]],
ST:[['Göbekte duran','Stoperlerin önünde bekler.',[14,9],1,1,1,1],['Basan','Stoperlere ve kaleciye koşar.',[15,10,8],1.5,2,.975,1.1],['İlerde bekleyen','Son savunmacının omzunda bekler.',[8,14,0],.5,.2,1.025,.92]]};
const rolS=m=>RS[m]||RS[m==='RB'||m==='LB'?'FB':'WG'];
function savUyum(p,m,r){const R=rolS(m)[r];if(!r||!R||(p.pos[0]==='GK')!==(m==='GK'))return 1;return kis(1+(topla(R[2],i=>p.oz[i])/R[2].length-((p.ca-50)*.25+11.5))*.012,.93,1.05)}
/* takım talimatları: [anahtar, ad, seçenekler, başlangıç, açıklamalar] */
const TAL={h:[
['ment','Anlayış',MENT,2,['Neredeyse hiç çıkmayız.','Önce kalemizi koruruz.','Risk ve güvenlik dengede.','Daha çok oyuncuyla çıkarız, arkada boşluk olur.','Her şeyi öne yığarız, arkamız açılır.']],
['oyun','Oyun tarzı',OYUN,0,['Fırsata göre oynarız.','Top bizde kalsın. Orta saha güçlenir.','Topu bırakır, boşluğa çıkarız. Hücuma çıkan rakibe karşı iyi.','Kanattan ortalarla geliriz.']],
['cik','Kaleden çıkış',['Kısa','Karma','Uzun'],1,['Pası iyi takımda orta sahayı güçlendirir, önde basan rakibe karşı riskli.','Duruma göre.','Önde basan rakibin üstünden atlar ama topu kaybettirir.']],
['pas','Pas',PAS,1,['Pası iyi takım ister.','Duruma göre.','Hızlı ya da kafası iyi santrfor ister.']],
['tempo','Tempo',TEMPO,1,['Az pozisyon, az yorgunluk.','Normal hız.','İki kalede de pozisyon artar, takım yorulur.']],
['gen','Hücum genişliği',GEN,1,['Ortadan geliriz.','Dengeli.','Kanat ve bek ister.']],
['yon','Hücum yönü',['Soldan','Dengeli','Sağdan'],1,['Sol kanadımız rakibin sağından güçlüyse kazandırır.','İki kanat da kullanılır.','Sağ kanadımız rakibin solundan güçlüyse kazandırır.']],
['bit','Son bölge',['Erken şut','Karma','Sabırlı'],1,['Daha çok ama daha zor şut. Geride bekleyen rakibe karşı iyi.','Duruma göre.','Az ama daha net pozisyon.']],
['kaz','Topu kazanınca',['Topu tut','Karma','Hızlı çık'],1,['Önce topu sakla, sonra çık.','Duruma göre.','Dağınık yakalanan rakibi cezalandırır.']]],
s:[
['pres','Pres',PRES,1,['Kendi yarımızda bekleriz.','Orta alanda karşılarız.','Kaleciye kadar basarız. Yorar, kart getirir.']],
['hat','Savunma hattı',HAT,1,['Arkaya top atılmaz ama orta saha rakibe kalır.','Dengeli.','Orta sahayı sıkıştırır, yavaş savunmada tehlikeli.']],
['sgen','Savunma genişliği',['Dar','Normal','Geniş'],1,['Ortadan gelen rakibe karşı iyi, kanatlar açılır.','Dengeli.','Kanattan gelen rakibe karşı iyi, orta açılır.']],
['kay','Topu kaybedince',['Geri çekil','Karma','Hemen bas'],1,['Düzene hızlı döneriz.','Duruma göre.','Topu hemen geri isteriz. Yorar, hızlı çıkan rakip delebilir.']],
['mar','Markaj',['Alan','Karma','Adam adama'],1,['Yer tutması iyi savunma ister.','Karışık.','Hızlı savunma ister, biraz yorar.']],
['mud','Müdahale',['Temkinli','Normal','Sert'],1,['Az faul, az kart.','Normal.','Savunma sertleşir, faul ve kart artar.']]]};
const TAK0={};for(const f in TAL)for(const t of TAL[f])TAK0[t[0]]=t[3];
/* hazır tarzlar */
const TARZ=[
['Önde baskı','Topu kaybettiği yerde geri almaya çalışan, yüksek tempolu takım.','4-3-3','4-3-3',{ment:3,oyun:0,cik:0,pas:1,tempo:2,gen:1,yon:1,bit:1,kaz:2,pres:2,hat:2,sgen:0,kay:2,mar:1,mud:2}],
['Sabırlı pas','Topa sahip olan, rakibi yoran takım. Pas kalitesi ister.','3-2-4-1','4-4-2',{ment:2,oyun:1,cik:0,pas:0,tempo:0,gen:2,yon:1,bit:2,kaz:0,pres:1,hat:2,sgen:1,kay:2,mar:0,mud:1}],
['Kontra atak','Geride bekler, topu kapınca hızlı çıkar.','4-2-3-1','4-5-1',{ment:1,oyun:2,cik:2,pas:2,tempo:2,gen:1,yon:1,bit:1,kaz:2,pres:0,hat:0,sgen:0,kay:0,mar:1,mud:1}],
['Kanat oyunu','Bekler ve kanatlarla genişler, ortalarla gol arar.','4-4-2','4-4-2',{ment:3,oyun:3,cik:1,pas:1,tempo:1,gen:2,yon:1,bit:1,kaz:1,pres:1,hat:1,sgen:1,kay:1,mar:1,mud:1}],
['Kaleyi kapat','Beşli savunmayla skoru korur.','4-1-4-1','5-4-1',{ment:0,oyun:2,cik:2,pas:2,tempo:0,gen:0,yon:1,bit:1,kaz:1,pres:0,hat:0,sgen:0,kay:0,mar:0,mud:1}],
['Dengeli','Bilinen düz ayarlar. Buradan kendi tarzını kur.','4-2-3-1','4-4-1-1',{...TAK0}]];
function dizKur(d){G.tak.d=d;G.tak.oz=null;G.tak.rol=[];G.tak.tal={};if(G.tak.sd&&G.tak.sd.d)sdKur(G.tak.sd.d);else sdKur('');G.tak.xi=enIyi11(G.kulup,d).map(p=>p?p.i:0);tahtaSil()}
function tarzKur(i){const t=TARZ[i];G.tak.sd={d:t[3]};dizKur(t[2]);Object.assign(G.tak,t[4])}
/* rakiplerin tarzı kulübe ve sezona göre sabittir */
function yzTak(k,oyun){const s=[...k].reduce((a,c)=>a*31+c.charCodeAt(0)|0,G.sezon*977),r=tohum(s),u=(a,b)=>{const x=r();return x<a?0:x<a+b?1:2};return{...TAK0,oyun,pres:u(.25,.45),hat:u(.27,.46),gen:u(.25,.45),kay:u(.25,.5),kaz:u(.22,.45),cik:u(.3,.4),sgen:u(.3,.4),mud:u(.25,.5)}}
const YZL={};const yzS=d=>YZL[d]||(YZL[d]=yerles(ayniS(D[d]),DS[YZ_S[d]||'4-4-2']));
/* bir kanattaki oyuncuların ortalama gücü */
function kenar(s,sol,sav){const l=s.xi.filter(x=>{if(x.s==='GK')return 0;const X=sav&&x.sxy?x.sxy[0]:x.xy?x.xy[0]:D[s.d][x.i][1];return sol?X<36:X>64});return l.length?topla(l,x=>x.p.ca*(.74+.26*x.kon/100)*(sav?savAlisk(x.p,x.sx||x.s,x.s):alisk(x.p,x.s)))/l.length:topla(s.xi,x=>x.p.ca)/s.xi.length-7}
const kanatF=(s,r,sol)=>kenar(s,sol,0)-kenar(r,!sol,1);
function takEtki(M){M.s.forEach((s,i)=>{const r=M.s[1-i],T=k=>yok(s.tak[k],TAK0[k])-1,U=k=>yok(r.tak[k],TAK0[k])-1,f=s.xi.filter(x=>x.s!=='GK'),sv=f.filter(x=>['CB','RB','LB','DM'].includes(x.sx||x.s)),o=(l,q)=>topla(l,x=>oz(x.p,q))/(l.length||1);let hu=1,or=1,s2=1,cm=1,xm=1,yr=1;
 if(T('cik')<0){or*=1+kis((o(f,2)-12.2)*.012,-.03,.035);if(U('pres')>0)s2*=.97}else if(T('cik')>0){or*=.975;cm*=U('pres')>0?1.07:.995}
 if(T('yon'))hu*=1+kis((kanatF(s,r,T('yon')<0)-kanatF(s,r,T('yon')>0))*.0045,-.04,.04);
 if(T('bit')<0){cm*=1.1;xm*=U('hat')<0?.95:.9}else if(T('bit')>0){cm*=U('hat')<0?.88:.905;xm*=1.105}
 if(T('kaz')>0){or*=.985;cm*=r.tak.ment>2||U('kay')>0?1.055:1.01}else if(T('kaz')<0){or*=1.015;cm*=.985}
 if(T('kay')>0){or*=1.03;yr*=1.12;if(U('kaz')>0)s2*=.97}else if(T('kay')<0){or*=.98;s2*=1.015}
 const g=U('gen')+(U('yon')?1:0)+(r.tak.oyun===3?1:0);if(T('sgen'))s2*=1+kis(g*T('sgen')*.015,-.03,.03);
 if(T('mud')>0)s2*=1.012;else if(T('mud')<0)s2*=.99;
 if(T('mar')>0){s2*=1+kis((o(sv,8)-12.8)*.01,-.03,.025);yr*=1.04}else if(T('mar')<0)s2*=1+kis((o(sv,14)-13.4)*.01,-.03,.025);
 const gc=(s.gec||0)*(T('kay')<0?.75:1);s.hu*=hu;s.or*=or;s.sv*=s2*(1-gc);s.cm=cm;s.xm=xm;s.fl=[.72,1,1.3][T('mud')+1];s.yr=yr*(1+gc*1.5)});bolMac(M);anGuc(M)}
/* maç içinde diziliş değişimi */
function macDiz(M,s,faz,d){const h=s.xi.map(x=>[x.s,...x.xy]);if(faz==='h'){const y=yerles(h,D[d]);s.xi.forEach((x,i)=>{if(x.s!==y[i][0])x.r=0;x.s=y[i][0];x.xy=[y[i][1],y[i][2]]});s.dh=d;if(s.sdd&&s.sdd!=='öz')return macDiz(M,s,'s',s.sdd)}
 else{const y=d?yerles(ayniS(h),DS[d]):ayniS(h);s.xi.forEach((x,i)=>{if((x.sx||x.s)!==y[i][0])x.sr=0;x.sx=y[i][0];x.sxy=[y[i][1],y[i][2]]});s.sdd=d}
 if(faz==='h'){const y=ayniS(s.xi.map(x=>[x.s,...x.xy]));s.xi.forEach((x,i)=>{x.sx=y[i][0];x.sxy=[y[i][1],y[i][2]];x.sr=0});s.sdd=''}
 s.gec=gecisC(gecisM(s.xi.map(x=>[x.s,...x.xy]),s.xi.map(x=>[x.sx,...x.sxy])));bolYen(s);gucHesap(M)}
