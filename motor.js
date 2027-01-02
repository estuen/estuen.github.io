// KULÜBE oyun motoru: ekrandan bağımsız bütün kurallar burada.
const KULUP={ // ad, renk1, renk2, stat, kapasite, teknik direktör, şehir
GS:['Galatasaray','#a90432','#fdb912','Rams Park',53387,'Okan Buruk'],
FB:['Fenerbahçe','#0b2a5b','#ffed00','Chobani Stadyumu',47911,'Emre Belözoğlu'],
BJK:['Beşiktaş','#111111','#ffffff','Tüpraş Stadyumu',42684,'Vincenzo Italiano'],
TS:['Trabzonspor','#7a1530','#5fb4e5','Papara Park',41061,'Thomas Reis'],
BSK:['Başakşehir','#f26a21','#14264d','Fatih Terim Stadyumu',17067,'Nuri Şahin'],
AMD:['Amedspor','#0d7a3e','#e02b2b','Diyarbakır Stadyumu',30480,'Besnik Hasi'],
ALA:['Alanyaspor','#f47b20','#0a7a45','Alanya Oba Stadyumu',9789,'Uğur Uçar'],
COR:['Çorum FK','#c8102e','#111111','Çorum Şehir Stadyumu',13119,'Burak Yılmaz'],
ERZ:['Erzurumspor','#1457a8','#ffffff','Kazım Karabekir',20347,'Serkan Özbalta'],
EYP:['Eyüpspor','#6b2c91','#f6d21f','Necmi Kadıoğlu',4274,'Mustafa Dalcı'],
GFK:['Gaziantep FK','#c4161c','#111111','Gaziantep Stadyumu',30320,'Orhan Ak'],
GB:['Gençlerbirliği','#d5121e','#111111','Eryaman Stadyumu',20672,'Bernd Storck'],
GOZ:['Göztepe','#e2001a','#ffd500','Gürsel Aksel',23376,'Stanimir Stoilov'],
KSM:['Kasımpaşa','#1d3f8f','#ffffff','Recep Tayyip Erdoğan',13797,''],
KOC:['Kocaelispor','#0c7c3f','#111111','Kocaeli Stadyumu',34829,'Selçuk İnan'],
KON:['Konyaspor','#0a8a43','#ffffff','Konya Büyükşehir',41135,'İlhan Palut'],
RIZ:['Rizespor','#0b8f4d','#1f4fa3','Çaykur Didi',14879,'Recep Uçar'],
SAM:['Samsunspor','#d6001c','#ffffff','Samsun 19 Mayıs',34346,'Nenad Bjelica']};
const ALT_LIG=[['BUR','Bursaspor','#0f8a43','#ffffff',43361],['BOD','Bodrumspor','#0c8b4b','#ffffff',4563],['IGD','Iğdır FK','#12823f','#ffffff',12000],['KAY','Kayserispor','#e4b400','#c4161c',32864],['ANT','Antalyaspor','#d6001c','#ffffff',32537],['FKG','Karagümrük','#c4161c','#111111',74753],['SIV','Sivasspor','#d6001c','#ffffff',27532],['ERO','Esenler Erokspor','#1a8a4a','#f6d21f',4274],['BAT','Batman Petrolspor','#d6001c','#ffffff',15000],['MNS','Manisa FK','#111111','#ffffff',16597],['VAN','Vanspor','#c4161c','#111111',10500],['PEN','Pendikspor','#d6001c','#ffffff',2500]];
const OZ=['Bitiricilik','Top kontrolü','Pas','Orta','Top sürme','Top kapma','Markaj','Kafa','Hız','Güç','Dayanıklılık','Karar','Soğukkanlılık','Vizyon','Yer tutma','Çalışkanlık'];
const OZK=['Refleks','Elle kontrol','Hava topu','Birebir','Ayakla oyun','Yer tutma','Çıkış','İletişim'];
const PROFIL={CB:[-6,-2,-1,-5,-4,3,3,3,-1,3,0,1,1,-3,3,0],RB:[-4,0,0,2,1,2,1,-1,2,-1,2,0,0,-1,1,2],LB:[-4,0,0,2,1,2,1,-1,2,-1,2,0,0,-1,1,2],DM:[-4,0,1,-2,-1,3,2,0,-1,2,2,2,1,0,3,2],CM:[-2,1,3,0,0,1,0,-1,0,0,2,2,1,2,1,2],AM:[1,3,2,1,3,-4,-5,-3,1,-2,0,1,2,3,0,0],RW:[1,2,0,3,3,-3,-5,-3,3,-2,1,0,1,1,-1,1],LW:[1,2,0,3,3,-3,-5,-3,3,-2,1,0,1,1,-1,1],ST:[4,1,-1,-3,1,-5,-6,2,2,2,0,0,3,-1,-1,0]};
const MEVKI={GK:'Kaleci',RB:'Sağ bek',LB:'Sol bek',CB:'Stoper',DM:'Defansif orta saha',CM:'Merkez orta saha',AM:'On numara',RW:'Sağ kanat',LW:'Sol kanat',ST:'Santrfor'};
const MK={GK:'KL',RB:'SĞB',LB:'SLB',CB:'STP',DM:'DOS',CM:'MO',AM:'OOS',RW:'SĞK',LW:'SLK',ST:'SF'};
const SIRA=['GK','RB','CB','LB','DM','CM','AM','RW','LW','ST'];
const D={ // diziliş: [mevki, x, y]  y=0 kendi kalesi
'4-2-3-1':[['GK',50,4],['RB',86,26],['CB',63,19],['CB',37,19],['LB',14,26],['DM',62,41],['DM',38,41],['RW',84,66],['AM',50,63],['LW',16,66],['ST',50,86]],
'4-3-3':[['GK',50,4],['RB',86,26],['CB',63,19],['CB',37,19],['LB',14,26],['DM',50,37],['CM',70,51],['CM',30,51],['RW',83,75],['LW',17,75],['ST',50,86]],
'4-4-2':[['GK',50,4],['RB',86,26],['CB',63,19],['CB',37,19],['LB',14,26],['RW',86,55],['CM',62,47],['CM',38,47],['LW',14,55],['ST',62,84],['ST',38,84]],
'4-1-4-1':[['GK',50,4],['RB',86,26],['CB',63,19],['CB',37,19],['LB',14,26],['DM',50,37],['RW',86,60],['CM',62,54],['CM',38,54],['LW',14,60],['ST',50,86]],
'3-5-2':[['GK',50,4],['CB',74,19],['CB',50,16],['CB',26,19],['RB',90,46],['DM',50,37],['CM',68,53],['CM',32,53],['LB',10,46],['ST',62,84],['ST',38,84]],
'3-4-3':[['GK',50,4],['CB',74,19],['CB',50,16],['CB',26,19],['RB',90,47],['CM',62,45],['CM',38,45],['LB',10,47],['RW',80,75],['LW',20,75],['ST',50,86]],
'5-3-2':[['GK',50,4],['RB',90,30],['CB',70,18],['CB',50,16],['CB',30,18],['LB',10,30],['DM',50,41],['CM',70,53],['CM',30,53],['ST',62,83],['ST',38,83]]};
const YAKIN={GK:{},RB:{LB:.9,CB:.9,RW:.88,DM:.84},LB:{RB:.9,CB:.9,LW:.88,DM:.84},CB:{RB:.9,LB:.9,DM:.9},DM:{CM:.96,CB:.9,AM:.84},CM:{DM:.95,AM:.94,RW:.84,LW:.84},AM:{CM:.94,RW:.92,LW:.92,ST:.9,DM:.82},RW:{LW:.96,AM:.92,ST:.9,RB:.84,CM:.82},LW:{RW:.96,AM:.92,ST:.9,LB:.84,CM:.82},ST:{RW:.89,LW:.89,AM:.9}};
const AG={GK:[0,0,0],CB:[.05,.12,1],RB:[.3,.3,.8],LB:[.3,.3,.8],DM:[.15,.9,.7],CM:[.4,1,.4],AM:[.8,.8,.12],RW:[.8,.4,.18],LW:[.8,.4,.18],ST:[1,.12,.05]};
const MENT=['Çok savunma','Savunma','Dengeli','Hücum','Tam hücum'],TEMPO=['Yavaş','Normal','Hızlı'],PRES=['Geride bekle','Normal','Önde bas'],OYUN=['Dengeli','Topa sahip ol','Kontra atak','Kanatlardan'],IDMAN=['Dengeli','Hücum','Savunma','Kondisyon','Gençlere ağırlık'];
let G=null;
let rnd=Math.random;const ri=(a,b)=>a+Math.floor(rnd()*(b-a+1)),sec=a=>a[Math.floor(rnd()*a.length)],kis=(x,a,b)=>Math.max(a,Math.min(b,x)),topla=(a,f)=>a.reduce((s,x)=>s+f(x),0);
function agirlikli(l,f){let t=topla(l,f),r=rnd()*t;for(const x of l){r-=f(x);if(r<=0)return x}return l[l.length-1]}
const yok=(x,v)=>x==null?v:x;
const gauss=()=>rnd()+rnd()+rnd()-1.5;

/* ---- tarih, yaş, değer ---- */
let TUR=34;
const macTarihi=(sezon,h)=>isoD(kay(ligT(G.ulke)[Math.min(h,TUR-1)],sezon));
const bugun=()=>G.kp?isoD(G.kp.gd):macTarihi(G.sezon,Math.min(G.hafta,TUR-1));
function yas(p){const [y,m,g]=p.dob.split('-').map(Number),b=bugun();return b.getFullYear()-y-((b.getMonth()+1<m||(b.getMonth()+1===m&&b.getDate()<g))?1:0)}
function deger(p){const y=yas(p),f=y<=20?1.25:y<=23?1.3:y<=27?1.15:[.98,.85,.68,.52,.4,.3,.22][Math.min(y-28,6)];
 const g=y<=24?Math.max(0,p.pa-p.ca)*.32:0;return Math.max(.05,.9*Math.exp((p.ca+g-60)/6.3)*f)}
const maasBek=p=>.35*Math.exp((p.ca-62)/8.2);
const yuv=x=>x>=10?Math.round(x):x>=1?Math.round(x*10)/10:Math.round(x*100)/100;
const para=x=>{const n=x<0?'-':'';x=Math.abs(x);return n+'€'+(x>=1?(x>=100?Math.round(x):Math.round(x*10)/10).toLocaleString('tr-TR')+' mn':Math.round(x*1000).toLocaleString('tr-TR')+' bin')};
const pencere=()=>{const [a,b,c]=penH();return G.hafta<a||(G.hafta>=b&&G.hafta<c)};

/* ---- kurulum ---- */
const tohum=n=>()=>{n=n+0x6D2B79F5|0;let t=Math.imul(n^n>>>15,1|n);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
function ozUret(p){const r=p.yo?tohum(p.i*7919):rnd,gauss=()=>r()+r()+r()-1.5;if(p.pos[0]==='GK')return OZK.map(()=>kis((p.ca-50)*.25+10+gauss()*1.6,1,22));
 return PROFIL[p.pos[0]].map(o=>kis((p.ca-50)*.25+8.6+o+gauss()*1.7,1,22))}
function yeniOyuncu(o){const p=Object.assign({i:G.sonId++,no:0,nat:'TUR',mor:70,kon:100,sak:0,ceza:0,sari:0,st:bosSt(),frm:[],kir:0,th:0,liste:0,sz:G.sezon+sec([1,2,2,3,3,4])},o);
 if(p.pa==null){const y=yas(p);p.pa=Math.round(kis(p.ca+(y<=18?ri(8,26):y<=21?ri(5,17):y<=24?ri(1,8):y<=27?ri(0,3):0),p.ca,94))}
 p.oz=ozUret(p).map(x=>+x.toFixed(1));p.maas=yuv(maasBek(p)*(.85+rnd()*.3));G.oy[p.i]=p;return p}
const bosSt=()=>({m:0,g:0,a:0,r:0,s:0,k:0,t:0});
/* kadHiz(f): f boyunca kimse takım değiştirmiyorsa kadrolar bir kez dizilir, arama hızlanır */
let KDI=null;const kadro=t=>KDI?[...(KDI[t]||[])]:Object.values(G.oy).filter(p=>p.t===t);
function kadHiz(f){if(KDI)return f();KDI={};for(const i in G.oy){const p=G.oy[i];(KDI[p.t]||(KDI[p.t]=[])).push(p)}try{return f()}finally{KDI=null}}
const AD=['Emir','Kerem','Yusuf','Arda','Mert','Efe','Burak','Kaan','Ali','Deniz','Baran','Eren','Ömer','Hakan','Tuna','Berk','Can','Umut','Çınar','Alp','Doruk','Mustafa','Enes','Furkan'],SOY=['Yıldız','Aslan','Koç','Şahin','Doğan','Kurt','Polat','Aksoy','Taş','Erdem','Güler','Kaplan','Çetin','Bozkurt','Avcı','Korkmaz','Uysal','Tekin','Karaca','Sezer','Duman','Işık','Toprak','Ekinci'];
function genc(t,ca,yMin,yMax,pos){return yeniOyuncu({t,n:sec(AD)+' '+sec(SOY),no:ri(40,98),dob:(G.sezon-ri(yMin,yMax))+'-'+String(ri(1,12)).padStart(2,'0')+'-'+String(ri(1,28)).padStart(2,'0'),pos:pos||[sec(SIRA)],ca,uyd:1})}
const YAD={İngiltere:['Jack,Harry,Oliver,Callum,Mason,Reece,Tyler,Alfie,George,Charlie,Lewis,Archie,Ethan,Josh,Kieran,Nathan,Toby,Luke,Max,Freddie','Walker,Bennett,Hughes,Carter,Foster,Reid,Palmer,Shaw,Barnes,Coleman,Dixon,Ellis,Fletcher,Grant,Harvey,Knight,Marsh,Porter,Spencer,Webb'],İspanya:['Pablo,Hugo,Adrián,Iker,Marcos,Álex,Sergio,Izan,Diego,Rubén,Javi,Mario,Nico,Unai,Joel,Aitor,Dani,Óscar,Víctor,Gonzalo','Navarro,Molina,Castro,Ortega,Serrano,Vidal,Rubio,Marín,Iglesias,Cano,Prieto,Gallego,Soler,Herrera,Peña,Blanco,Crespo,Lozano,Méndez,Reyes'],İtalya:['Matteo,Lorenzo,Riccardo,Filippo,Tommaso,Gabriele,Davide,Simone,Andrea,Luca,Marco,Nicolò,Edoardo,Pietro,Samuele,Giacomo,Alessio,Francesco,Daniele,Jacopo','Conti,Greco,Rinaldi,Moretti,Ferrara,Galli,Marini,Leone,Bianchi,Colombo,Fontana,Gentile,Lombardi,Mancini,Parisi,Pellegrini,Riva,Sala,Testa,Villa'],Almanya:['Jonas,Felix,Niklas,Finn,Lukas,Moritz,Tim,Leon,Paul,Max,Jannik,Tom,Luis,Fabian,David,Emil,Marlon,Julian,Nico,Ben','Becker,Hoffmann,Schäfer,Koch,Wolf,Krüger,Vogel,Brandt,Fischer,Weber,Richter,Klein,Schröder,Neumann,Zimmermann,Hartmann,Lange,Winkler,Lorenz,Busch'],Fransa:['Hugo,Théo,Lucas,Enzo,Mathis,Nolan,Yanis,Rayan,Axel,Bastien,Clément,Ibrahim,Jules,Kylian,Maxime,Noah,Ousmane,Quentin,Tom,Valentin','Moreau,Fontaine,Diallo,Traoré,Girard,Mercier,Konaté,Lambert,Bonnet,Camara,Dubois,Faure,Garnier,Keita,Laurent,Marchand,Petit,Roux,Sissoko,Vidal']},DI=['Luka,Jan,Milan,Daan,Rui,Tiago,Sem,Noah','Kovač,de Vries,Silva,Jansen,Peeters,Novák,Santos,Larsen'],UL={İngiltere:'ENG',İspanya:'ESP',İtalya:'ITA',Almanya:'GER',Fransa:'FRA',Hollanda:'NED',Portekiz:'POR',Belçika:'BEL',İskoçya:'SCO',Çekya:'CZE',Hırvatistan:'CRO',Sırbistan:'SRB',Yunanistan:'GRE',Avusturya:'AUT',Danimarka:'DEN',Ukrayna:'UKR',Norveç:'NOR',İsveç:'SWE',Polonya:'POL',Macaristan:'HUN',Slovakya:'SVK',Slovenya:'SVN',Azerbaycan:'AZE',Kıbrıs:'CYP',İsrail:'ISR',Bulgaristan:'BUL',Ermenistan:'ARM',İsviçre:'SUI',Finlandiya:'FIN',Cebelitarık:'GIB','Bosna Hersek':'BIH',Kazakistan:'KAZ',Romanya:'ROU',Letonya:'LVA',Andorra:'AND',Litvanya:'LTU',Gürcistan:'GEO',Arnavutluk:'ALB'};
function yabanciGenc(t,ca,pos,u){const [a,b]=(YAD[ulA(u)]||DI).map(x=>x.split(',')),p=genc(t,Math.round(ca),17,24,pos);p.n=sec(a)+' '+sec(b);p.nat=UL[ulA(u)]||'';p.yo=1;p.oz=ozUret(p).map(x=>+x.toFixed(1));return p}
function yeniOyun(td,kulup){TUR=34;
 G={v:9,ulke:'Türkiye',dl:{},takip:[],goz:[],borc:[],gor:{},sezon:2026,hafta:0,td,kulup,sonId:1,oy:{},tk:{},lig:Object.keys(KULUP),posta:[],guven:60,gecmis:[],anlasma:{},alt:[...ZL['Türkiye']],kariyer:{o:0,g:0,b:0,m:0}};
 for(const v of OYUNCU_VERI)yeniOyuncu({t:v[0],n:v[1],no:v[2],nat:v[3],dob:v[4],pos:v[5].split('/'),ca:v[6],kir:v[7],th:v[8]});
 for(const k of G.lig){const l=kadro(k),v=new Set(l.map(p=>p.no));for(const p of l)if(!p.no){let n=12;while(v.has(n))n++;p.no=n;v.add(n)}takimKur(k,KULUP[k])}
 yurtDisiKur();ligBilgi();uefaKur();G.fik=gercekFik();for(const u of LSIRA)if(u!=='Türkiye')G.dl[u]=ligKur(u);ulkeAyar();
 G.tak={d:'4-2-3-1',ment:2,tempo:1,pres:1,oyun:0,idman:0,xi:[]};kulupGec(kulup);kupaKur();kuraHaber();G.posta=[];siradaki();
 postaAt('Hoş geldin '+td,`${tAd(kulup)} yönetimi seni göreve getirdi. Hedef: ${hedefYazi()}. Transfer dönemi açık, bütçen ${para(G.tk[kulup].butce)}.`,{y:'taktik'});return G}
/* Maaş sınırı transfer bütçesine bağlıdır; 1 birim yıllık maaş payı = ORAN birim transfer bütçesi */
const ORAN=2,maasPay=k=>G.tk[k].maasB-topla(kadro(k),p=>p.maas),maasSinir=(M,b)=>yuv2(M*1.1+b*.15),yuv2=x=>Math.round(x*100)/100;
function aktar(x){const t=G.tk[G.kulup];if(x>0){x=Math.min(x,t.butce/ORAN)}else x=-Math.min(-x,Math.max(0,maasPay(G.kulup)));t.maasB=yuv2(t.maasB+x);t.butce=Math.max(0,yuv2(t.butce-x*ORAN));return x}
function eskiKayit(){const v=G.v||1;if(!G.ulke){G.ulke='Türkiye';G.dl={}}ulkeAyar();if(v<3){Object.assign(G,{takip:[],goz:[],borc:[],gor:{},anlasma:{}});if(!G.tk.Y0)yurtDisiKur()}if(v<2)for(const k of G.lig){const t=G.tk[k];t.maasB=Math.max(t.maasB,maasSinir(topla(kadro(k),p=>p.maas),t.butce))}if(v<4)kupaGoc();if(!G.akd)akdKur(G.kulup);if(v<6){for(let i=0;i<YK0;i++)if(!G.tk['Y'+i])yurtDisiEkle(i);ligBilgi();for(const u of LSIRA.slice(1,6))G.dl[u]=ligKur(u);digerLig(G.kp.gd)}if(v<8&&!G.dst)ligGoc();if(!G.ant)antKur();if(!G.gun)G.gun=G.kp.gd;if(v<9&&G.ant&&!G.dst)for(const k in G.ant.uy)G.ant.uy[k]=Math.max(G.ant.uy[k],60);if(!G.tes&&!G.dst){ekpL();tesL();efsL();postaAt('Kulüpte yenilikler var','Artık yardımcı ekibin, tesislerin ve kupa dolabın var. Hepsi Kulüp sayfasında.',{y:'kulup',g:'e'})}G.v=9}
function maasAc(ek,ayri){ // eksik maaş payı bütçeden karşılanabilir mi
 const t=G.tk[G.kulup],e=yuv2(ek-maasPay(G.kulup)+.005);if(e<=.005)return null;const b=yuv2(e*ORAN);return t.butce-ayri>=b?{y:`Maaş payın ${para(e)} eksik kalıyor. Transfer bütçenden ${para(b)} aktararak tamamlayabilirsin.`,ek:e}:{y:`Maaş payın ${para(e)} eksik ve transfer bütçen bunu karşılamıyor. Oyuncu satarak yer açabilirsin.`}}
function takimKur(k,v){const l=kadro(k),it=l.map(p=>p.ca).sort((a,b)=>b-a).slice(0,16),rep=topla(it,x=>x)/it.length,m=topla(l,p=>p.maas);
 G.tk[k]={ad:v[0],r1:v[1],r2:v[2],stat:v[3],kap:v[4],td:v[5]||'',rep,butce:yuv(Math.exp((rep-62)/6.5)*1.7),maasB:maasSinir(m,Math.exp((rep-62)/6.5)*1.7),kasa:yuv(m*.4+2),gelir:m*.86/TUR,d:sec(['4-2-3-1','4-2-3-1','4-3-3','4-4-2','4-1-4-1','3-5-2']),oyun:ri(0,3)}}
const YR='6cabdd,ffffff|ef0107,ffffff|c8102e,ffffff|034694,ffffff|da291c,111111|ffffff,132257|111111,ffffff|670e36,95bfe5|0057b8,ffffff|dd0000,ffffff|003399,ffffff|1b458f,c4122e|ffffff,febe10|a50044,004d98|cb3524,ffffff|ee2523,ffffff|ffe667,005187|00954c,ffffff|0067b1,ffffff|ffffff,d4021d|ffffff,ee3524|0068a8,111111|fb090b,111111|111111,ffffff|12a0d7,ffffff|8e1f2f,f0bc42|1e71b8,111111|87d8f7,ffffff|482e92,ffffff|a21c26,1a2f48|dc052d,ffffff|fde100,111111|e32221,111111|ffffff,dd0741|111111,e1000f|ffffff,e32219|65b32e,ffffff|004170,da291c|ffffff,2faee0|e51b22,ffffff|e01e13,20325f|ffffff,da001a|e13327,111111|ffffff,d2122e|ed1c24,ffffff|ed1c24,111111|e83030,ffffff|00428c,ffffff|008057,ffffff|e2001a,ffffff|0078bf,111111|4f2d7f,ffffff|018749,ffffff|1b458f,ffffff|d2232a,ffffff|0a4ea2,ffffff|e30613,ffffff|dd1f26,ffffff|ffffff,d2003c|ffffff,14387f'.split('|').map(x=>x.split(',').map(y=>'#'+y));
function yurtDisiKur(){YK_VERI.forEach((_,i)=>yurtDisiEkle(i))}
/* kulübün veri dosyasındaki oyuncuları */
let yoM;const yoL=i=>{if(!yoM){yoM={};for(const o of YO_VERI)(yoM[o[0]]||(yoM[o[0]]=[])).push(o)}return yoM[i]||[]};
let yoS;function yurtDisiEkle(i,f=0){if(!i||!yoS)yoS=new Set(Object.values(G.oy).map(p=>p.n+p.dob));const k=YK_VERI[i],t=k[4]||'Y'+i,R=k[3]?k[3].split(',').map(x=>'#'+x):YR[i];
 for(const o of yoL(i))if(!yoS.has(o[1]+o[4]))yeniOyuncu({t,n:o[1],no:o[2],nat:o[3],dob:f?+o[4].slice(0,4)+f+o[4].slice(4):o[4],pos:o[5].split('/'),ca:o[6],th:o[7],yo:1});
 const l=kadro(t);for(const [m,n] of[['GK',2],['CB',4],['RB',2],['LB',2],['CM',4],['RW',2],['LW',2],['ST',3]])for(let e=l.filter(p=>p.pos.includes(m)).length;e<n&&l.length<30;e++)l.push(yabanciGenc(t,k[2]-ri(2,8),[m],k[1]));
 takimKur(t,[k[0],R[0],R[1],'',30000,'']);Object.assign(G.tk[t],{yd:k[1],rep:k[2]-1})}
/* kayıt küçültme: yurt dışındaki oyuncunun özellikleri numarasından yeniden üretilir */
const SAB={mor:70,kon:100,sak:0,ceza:0,sari:0,kir:0,liste:0,th:0,uyd:0,ozl:0};
const kucult=p=>{if(!p.yo||p.ozl||p.t&&!yurtDisi(p.t))return p;const q={...p};delete q.oz;delete q.st;delete q.frm;delete q.sk;for(const k in SAB)if(q[k]===SAB[k])delete q[k];return q};
/* toplu kayıt: değişmemiş yurt dışı oyuncusu kulüp başına tek satırda durur (G.op), diğer liglerin fikstürü harflere iner. Veri dosyasındaki oyuncu yalnız sırasıyla yazılır */
const PKA=new Set(['i','no','nat','sz','t','n','dob','pos','ca','pa','maas','yo','th','uyd','mor','yc']),o36=x=>x.toString(36),PKY=()=>PKY.m||(PKY.m=new Map(YO_VERI.map((o,i)=>[o[1]+'|'+o[4],i]))),sy3=x=>+(+x).toFixed(3);
function paketOy(){const kal={},op={},son={},Y=PKY();for(const p of Object.values(G.oy)){const q=kucult(p);if(q===p||p.sz==null||p.yc||/[,|:]/.test(p.n)||Object.keys(q).some(k=>!PKA.has(k))){kal[p.i]=p;continue}
  const t=p.t||'',ix=Y.get(p.n+'|'+p.dob),v=ix!=null&&YO_VERI[ix],ay=v&&v[2]===p.no&&v[3]===p.nat&&v[5]===p.pos.join('/')&&(v[7]||0)===(p.th||0)&&!p.uyd,r=[o36(p.i-(son[t]||0)),ay?o36(ix):[':'+p.n,p.no,p.nat,p.dob,p.pos.join('/'),(p.th?1:0)+(p.uyd?2:0)].join(','),p.sz-2026,sy3(p.ca),sy3(p.pa),sy3(p.maas)];if(p.mor!==70)r.push(sy3(p.mor));son[t]=p.i;op[t]=(op[t]?op[t]+'|':'')+r.join(',')}return{oy:kal,op}}
function acOy(){if(!G.op)return;for(const t in G.op){let i=0;for(const x of G.op[t].split('|')){const a=x.split(',');i+=parseInt(a.shift(),36);let b=a.shift();const p={i,t:t||null,yo:1};if(b[0]===':'){p.n=b.slice(1);p.no=+a.shift();p.nat=a.shift();p.dob=a.shift();p.pos=a.shift().split('/');b=+a.shift();if(b&1)p.th=1;if(b&2)p.uyd=1}else{const v=YO_VERI[parseInt(b,36)];p.n=v[1];p.no=v[2];p.nat=v[3];p.dob=v[4];p.pos=v[5].split('/');if(v[7])p.th=v[7]}
  p.sz=+a[0]+2026;p.ca=+a[1];p.pa=+a[2];p.maas=+a[3];if(a[4])p.mor=+a[4];G.oy[i]=p}}delete G.op}
const sk1=x=>x==null?'-':o36(Math.min(35,x)),sk0=c=>c==='-'?null:parseInt(c,36);
function paketDl(){const o={};for(const u in G.dl){const L=G.dl[u];o[u]=L.l.length<37&&L.fik.every(w=>w.every(m=>m.length===4&&L.l.includes(m[0])&&L.l.includes(m[1])))?{...L,fik:L.fik.map(w=>w.map(m=>o36(L.l.indexOf(m[0]))+o36(L.l.indexOf(m[1]))+sk1(m[2])+sk1(m[3])).join('')).join(' ')}:L}return o}
function acDl(){for(const u in G.dl||{}){const L=G.dl[u];if(typeof L.fik==='string')L.fik=L.fik.split(' ').map(w=>w.match(/.{4}/g).map(m=>[L.l[parseInt(m[0],36)],L.l[parseInt(m[1],36)],sk0(m[2]),sk0(m[3])]))}}
function buyut(){acOy();acDl();for(const p of Object.values(G.oy))if(!p.oz){for(const k in SAB)if(p[k]===undefined&&k!=='uyd'&&k!=='ozl')p[k]=SAB[k];p.oz=ozUret(p);p.st=bosSt();p.frm=[]}}
/* ne kadar tanıyoruz: 0-100 */
const bilgi=p=>G.dst||p.t===G.kulup||p.ev===G.kulup?100:Math.min(100,Math.floor(p.bil||0)+(p.uyd&&yurtDisi(p.t)?5:yurtDisi(p.t)?(p.ca>=85?55:p.ca>=79?35:20):p.t?65:50));
function gorunen(v,b,t,o){if(b>=100)return[Math.round(v),Math.round(v)];const g=Math.max(1,Math.ceil((100-b)/o)),k=((t*2654435761>>>0)%100)/100,l=Math.round(v-g*k);return[l,l+g]}
const gucAr=p=>gorunen(p.ca,bilgi(p),p.i+3,8);
function kulupGec(k){karAyril(G.kulup!==k&&G.kulup);if(!yerli(k))ulkeGec(ulkesi(k));G.kulup=k;for(const p of G.kp?kadro(k):[])karGel(p);ekpKur();tesKur();if(!G.akd||G.akd.k!==k)akdKur(k);if(G.mo){G.tak={...G.mo.t};G.mo=null}G.mog=[];G.guven=60;G.hedef=siraTahmin(k);G.hz={};G.on='';G.tak.yed=null;G.tak.xi=enIyi11(k,G.tak.d).map(p=>p?p.i:0);antKur();G.us=[];G.hf=[];G.rap=[];G.gy={};oda()}
const tAd=k=>tkB(k).ad;
function siraTahmin(k){return [...ligL(k)].sort((a,b)=>G.tk[b].rep-G.tk[a].rep).indexOf(k)+1}
function hedefYazi(){const s=G.hedef;if(UST[G.ulke])return s<=2?'şampiyonluk ve üst lig':s<=6?'üst lige çıkmak':s<=G.lig.length-6?'rahat bir orta sıra':'ligde kalmak';if(!avrU(G.ulke)&&s>2)return s<=4?'ilk 4':s<=8?'üst sıralar (ilk 8)':s<=G.lig.length-5||!ub().dus?'rahat bir orta sıra':'ligde kalmak';return s<=2?'şampiyonluk':s<=4?'ilk 4 ve Avrupa':s<=8?'üst sıralar (ilk 8)':s<=G.lig.length-5?'rahat bir orta sıra':'ligde kalmak'}
const hedefSira=()=>G.hedef<=2?2:G.hedef<=4?4:G.hedef<=8?8:G.hedef<=G.lig.length-5?13:G.lig.length-ub().dus;
function postaAt(b,m,e){G.posta.unshift(Object.assign({id:G.sonId++,b,m,h:G.hafta,s:G.sezon,g_:G.gun,ok:0},e));if(G.posta.length>60)G.posta.length=60}
/* 2026-27'nin gerçek fikstürü: [ev, dep, skor, skor, gün, saat] */
const gercekFik=()=>[...LIG0.m.map(w=>w.map(m=>[m[0],m[1],null,null,m[2],m[3]])),...LIG0.m.map(w=>w.map(m=>[m[1],m[0],null,null]))];
const puan=()=>puanL(G.lig,G.fik,G.hafta>=TUR&&ub().iki);
/* iki: eşit puanda önce ikili averaj */
function puanL(lig,fik,ikili){const T={};for(const k of lig)T[k]={k,o:0,g:0,b:0,m:0,a:0,y:0,p:0,f:[]};
 for(const w of fik)for(const [h,d,x,y] of w){if(x==null)continue;for(const [q,p,r] of [[T[h],x,y],[T[d],y,x]]){q.o++;q.a+=p;q.y+=r;if(p>r){q.g++;q.p+=3;q.f.push('G')}else if(p===r){q.b++;q.p++;q.f.push('B')}else{q.m++;q.f.push('M')}}}
 const av=t=>t.a-t.y,L=Object.values(T);let iki=()=>0;
 if(ikili){const c={};iki=(a,b)=>{const g=c[a.p]||(c[a.p]=(()=>{const ks=L.filter(t=>t.p===a.p).map(t=>t.k),z={};ks.forEach(k=>z[k]=0);for(const w of fik)for(const [h,d,x,y] of w)if(ks.includes(h)&&ks.includes(d)){z[h]+=(x>y?3:x===y?1:0)*1e3+(x-y);z[d]+=(y>x?3:x===y?1:0)*1e3+(y-x)}return z})());return g[b.k]-g[a.k]}}
 return L.sort((a,b)=>b.p-a.p||iki(a,b)||av(b)-av(a)||b.a-a.a||tAd(a.k).localeCompare(tAd(b.k),'tr'))}

/* ---- seçim ---- */
/* cezalar turnuvaya özel: '' lig, K Türkiye Kupası, A Avrupa */
const avK=()=>{const c=G.kp&&G.kp.c;return !c||c==='LIG'?'':c==='K'?'K':'A'};
const uygun=p=>!p.sak&&!(avK()?p.cz&&p.cz[avK()]:p.ceza);
const GEN=['Dar','Normal','Geniş'],HAT=['Derin','Normal','Önde'],PAS=['Kısa','Dengeli','Uzun'];
/* rol: [ad, açıklama, önemli özellikler, hücum, orta saha, savunma çarpanı, şut, asist] ; ilk rol nötrdür */
const RL={GK:[['Kaleci','Kalesinde durur, riske girmez.',[0,5],1,1,1,1,1],['Libero kaleci','Savunma arkasını süpürür, oyunu ayağıyla başlatır.',[4,6],1,1,1,1,1]],
CB:[['Stoper','Önce savunma, basit oynar.',[6,14],1,1,1,1,1],['Topla çıkan','Topu orta sahaya taşır.',[2,4,12],1.6,2.4,.93,1,2],['Kesici','Rakibi karşılar, ikili mücadeleye girer.',[5,9,7],1,1.3,1.03,1,1]],
FB:[['Bek','Dengeli bek, gerektiğinde çıkar.',[5,14],1,1,1,1,1],['Hücum beki','Çizgiyi kullanır, bolca orta yapar.',[3,8,10],1.6,1.15,.78,1.3,1.8],['İçe giren bek','Orta sahaya destek verir.',[2,11,14],.9,2,.94,1,1.2],['Savunmacı bek','Geride kalır, çıkmaz.',[6,5,14],.5,.8,1.12,.4,.6]],
DM:[['Ön libero','Savunmanın önünü kapatır.',[14,5],1,1,1,1,1],['Kesici','Top kapmaya oynar.',[5,9,15],.7,.93,1.2,.6,.7],['Derin oyun kurucu','Oyunu geriden kurar.',[2,13,11],1.5,1.13,.8,1,2.2]],
CM:[['Merkez','Dengeli orta saha.',[2,11],1,1,1,1,1],['İki yönlü','İki ceza sahası arasında çalışır.',[10,15,5],1.1,.98,1.15,1.1,1],['Oyun kurucu','Top ondan geçer, asist arar.',[2,13,1],1.15,1.08,.75,.8,1.9],['Ceza sahasına koşan','Geriden gelip gol arar.',[0,8,14],1.45,.87,.85,2.2,.8]],
AM:[['On numara','Forvet arkasında serbest.',[1,2],1,1,1,1,1],['Oyun kurucu','Son pası verir.',[13,2,12],.95,1.12,1,.6,1.6],['Gölge forvet','Ceza sahasına girer, gol atar.',[0,8,14],1.14,.78,1,1.7,.6]],
WG:[['Kanat','Çizgide oynar, orta yapar.',[3,8],1,1,1,1,1],['İçe kat eden','Kanattan içeri girip şut arar.',[0,4,8],1.08,.95,.8,1.8,.75],['Kanat oyun kurucu','İçeri girip pas dağıtır.',[13,2,1],.95,1.3,.9,.7,1.5],['Savunmacı kanat','Bekine yardım eder.',[15,5,10],.88,1.05,1.9,.7,.8]],
ST:[['Golcü','Ceza sahasında bitirir.',[0,12],1,1,1,1,1],['Hedef adam','Uzun topu indirir, kafa vurur.',[7,9],.99,1.7,1,1,1.3],['Sahte dokuz','Geri gelir, oyun kurar.',[2,1,13],.93,3,1,.7,2.2],['Koşucu forvet','Savunma arkasına koşar.',[8,14,0],1.03,.6,.8,1.15,.7],['Pres forveti','Topu önde kapar.',[15,10,5],.95,1.6,2.2,.85,.9]]};
const rolL=m=>RL[m]||RL[m==='RB'||m==='LB'?'FB':'WG'];
function rolUyum(p,m,r){const R=rolL(m)[r]||rolL(m)[0];if(!r||(p.pos[0]==='GK')!==(m==='GK'))return 1;return kis(1+(topla(R[2],i=>p.oz[i])/R[2].length-((p.ca-50)*.25+11.5))*.012,.93,1.05)}
const TL={s:['Az şut','Normal','Çok şut'],h:['Geride kal','Normal','İleri çık'],m:['Yumuşak','Normal','Sert']};
const dizi=()=>G.tak.oz||D[G.tak.d];
const talim=i=>(G.tak.tal||{})[i]||{s:1,h:1,m:1};
/* her mevki sınırı: en az 3 savunmacı, en çok 3 forvet */
function dizUygun(l){const s=l.filter(x=>['CB','RB','LB'].includes(x[0])).length,f=l.filter(x=>x[0]==='ST').length;return s<3?'Arkada en az 3 savunmacı kalmalı.':f>3?'En çok 3 santrfor olabilir.':''}
function gorevli(t){const l=benim11().filter(p=>p&&p.pos[0]!=='GK'),s={pen:p=>p.oz[0]+p.oz[12]*1.5,fr:p=>p.oz[0]+p.oz[2]+p.oz[12]*.5,kor:p=>p.oz[3]*1.5+p.oz[2],kap:p=>yas(p)*.6+p.oz[11]+p.oz[12]}[t],k=l.find(p=>p.i===G.tak[t]);return k||l.sort((a,b)=>s(b)-s(a))[0]}
const alisk=(p,m)=>p.pos.includes(m)?(p.pos[0]===m?1:.975):(m==='GK'||p.pos[0]==='GK')?.35:Math.max(.68,...p.pos.map(x=>YAKIN[x][m]||0));
const etki=(p,m)=>p.ca*alisk(p,m)*(.74+.26*p.kon/100)*(.95+.1*p.mor/100);
function enIyi11(t,d){const l=kadro(t).filter(uygun),s=Array.isArray(d)?d:D[d],o=Array(11).fill(null),k=new Set;const c=[];s.forEach((x,i)=>l.forEach(p=>c.push([etki(p,x[0])*(p.pos[0]===x[0]?1.01:1),i,p])));c.sort((a,b)=>b[0]-a[0]);
 for(const [,i,p] of c)if(!o[i]&&!k.has(p.i)){o[i]=p;k.add(p.i)}return o}
function yedekSec(t,xi){const v=new Set(xi.map(p=>p&&p.i)),l=kadro(t).filter(p=>uygun(p)&&!v.has(p.i)).sort((a,b)=>etki(b,b.pos[0])-etki(a,a.pos[0])),g=l.find(p=>p.pos[0]==='GK');return (g?[g]:[]).concat(l.filter(p=>p.pos[0]!=='GK').slice(0,g?9:10))}
/* yedek kulübesi: G.tak.yed on yerin oyuncu numaraları, -1 bilerek boş. Gelemeyenin yerini uygun biri doldurur; hiç seçilmediyse kendiliğinden kurulur */
function yedS(xi){xi=xi||benim11();const v=new Set(xi.map(p=>p&&p.i)),o=n=>{while(n.length<10)n.push(0);return n};if(G.dst||!G.tak.yed)return o(yedekSec(G.kulup,xi));
 const l=[...Array(10)].map((_,j)=>{const i=G.tak.yed[j];if(i===-1)return-1;const p=G.oy[i];if(p&&p.t===G.kulup&&uygun(p)&&!v.has(i)){v.add(i);return p}return 0}),b=kadro(G.kulup).filter(p=>uygun(p)&&!v.has(p.i)).sort((a,c)=>etki(c,c.pos[0])-etki(a,a.pos[0]));
 return l.map(p=>{if(p===-1)return 0;if(p)return p;const k=l.some(q=>q&&q.pos&&q.pos[0]==='GK')?-1:b.findIndex(q=>q.pos[0]==='GK'),j=k>=0?k:b.findIndex(q=>q.pos[0]!=='GK');if(j<0)return 0;const q=b.splice(j,1)[0];l.push(q);return q})}
const benimYed=xi=>yedS(xi).filter(Boolean);
function benim11(){const s=dizi(),v=new Set;const xi=s.map((x,i)=>{const p=G.oy[G.tak.xi[i]];if(p&&p.t===G.kulup&&uygun(p)&&!v.has(p.i)){v.add(p.i);return p}return null});
 xi.forEach((p,i)=>{if(!p){const l=kadro(G.kulup).filter(q=>uygun(q)&&!v.has(q.i)).sort((a,b)=>etki(b,s[i][0])-etki(a,s[i][0]));if(l[0]){xi[i]=l[0];v.add(l[0].i)}}});return xi}

/* ---- maç ---- */
function taraf(k){const ben=k===G.kulup,tk=G.tk[k],d=ben?G.tak.d:tk.d,S=ben?dizi():D[d],SS=ben?sdizi():yzS(d),xi=ben?benim11():kirKoy(k,enIyi11(k,d),S);
 return {k,ben,d,dh:ben&&G.tak.oz?'':d,sdd:ben?G.tak.sd&&G.tak.sd.l?G.tak.sd.d||'öz':'':YZ_S[d]||'',gec:gecisC(gecisM(S,SS)),xi:xi.map((p,i)=>p?{p,s:S[i][0],i,sx:SS[i][0],sxy:[SS[i][1],SS[i][2]],...(ben?{xy:[S[i][1],S[i][2]],r:(G.tak.rol||[])[i]||0,sr:(G.tak.srol||[])[i]||0,tl:{...talim(i)}}:{}),kon:p.kon,n:6.4,sari:0}:null).filter(Boolean),yed:ben&&!G.dst&&G.tak.yed?benimYed(xi):yedekSec(k,xi),cik:[],deg:0,gor:ben?Object.fromEntries(['pen','fr','kor','kap'].map(t=>[t,(gorevli(t)||{}).i])):null,tak:ben?Object.fromEntries(Object.keys(TAK0).map(q=>[q,yok(G.tak[q],TAK0[q])])):hocaTak(k,yzTak(k,tk.oyun)),is:{top:0,sut:0,isb:0,xg:0,faul:0,sk:0,kk:0}}}
function macKur(h,d,ek){const M={...ek,h,d,dk:0,sk:[0,0],s:[taraf(h),taraf(d)],ol:[],bas:0,bolge:50,uz:ri(2,5),bitti:0};
 M.s.forEach((s,i)=>{if(!s.ben){const f=G.tk[s.k].rep-G.tk[M.s[1-i].k].rep;s.tak.ment=f>5?3:f<-7&&i?1:2}});bolKur(M);anHaz(M);gucHesap(M);return M}
/* oyuncu güçleri lig ölçeğinde; Avrupa maçlarında yabancı takımlara eklenen fark */
const OLCEK=5.5;
function gucHesap(M){smUyg(M);for(const s of M.s){let a=0,m=0,d=0,kl=30,lib=0;for(const x of s.xi){const ek=M.dst?-20:(AVR.includes(M.c)?(yab(s.k)?OLCEK:0):-ligFark)-28,/* arkadaş maçında kadro farkı biraz daha az, taktik daha çok konuşur */tb=x.p.ca*(.74+.26*x.kon/100)*(.95+.1*x.p.mor/100),e=tb*alisk(x.p,x.s)*rolUyum(x.p,x.s,x.r||0)+ek,sm=x.sx||x.s,Q=rolS(sm)[x.sr||0]||rolS(sm)[0],eS=tb*savAlisk(x.p,sm,x.s)*savUyum(x.p,sm,x.sr||0)+ek,w=AG[x.s],v=AG[sm],R=rolL(x.s)[x.r||0]||rolL(x.s)[0],h=x.tl?x.tl.h-1:0;if(x.s==='GK'){kl=e+(M.dst?20:28);if(x.r||x.sr)lib=1}else{a+=e*w[0]*R[3]*Q[5]*(1+.14*h);m+=(e*w[1]*R[4]+eS*v[1]*Q[3])/2;d+=eS*v[2]*R[5]*Q[4]*(1-.12*h)*(x.tl?1+(x.tl.m-1)*.02:1)}}
  const t=s.tak,k=t.ment-2;s.hu=a/3.9*(1+.075*k)*(t.oyun===3?1.03:1);s.or=m/4.6*(1+(t.pres-1)*.05)*(t.oyun===1?1.07:t.oyun===2?.92:1);s.sv=d/4.85*(1-.07*k)*(t.pres===0?1.04:1);s.kl=kl;
  const g=yok(t.gen,1)-1,ht=yok(t.hat,1)-1,ps=yok(t.pas,1)-1,o=oz2=>{const l=s.xi.filter(x=>x.s!=='GK');return topla(l,x=>x.p.pos[0]==='GK'?5:x.p.oz[oz2])/(l.length||1)};
  const kanat=s.xi.filter(x=>['RW','LW','RB','LB'].includes(x.s)).length;
  s.hu*=1+g*(kanat>=4?.025:kanat>=2?0:-.03);s.or*=1-g*.02;s.sv*=1-g*.01;
  s.or*=1+ht*.035;s.sv*=1-ht*(o(8)>=13.2||lib?.012:.035);
  if(ps<0){const q=(o(2)-12.6)*.012;s.or*=1+kis(q+.015,-.04,.05);s.hu*=.99}if(ps>0){const f=s.xi.filter(x=>x.s==='ST'),q=f.length?Math.max(...f.map(x=>Math.max(oz(x.p,7),oz(x.p,8)))):8;s.or*=.965;s.hu*=1+kis((q-13.5)*.012,-.03,.05)}
  if(!s.gor||s.xi.some(x=>x.p.i===s.gor.kap)){s.or*=1.01;s.sv*=1.01}}takEtki(M);tcUyg(M);ekAdam(M);if(M.dst)morEt(M)}
/* sahada eksik kalan takım: bir kişi ağır, iki kişi çok ağır yük. Koşu açığı kondisyona da biner */
const EKH=[1,.78,.45,.25,.15],EKS=[1,.845,.56,.4,.3],EKY=[1,1.165,1.44,1.66,1.88];
function ekAdam(M){for(const s of M.s){const n=kis(11-s.xi.length,0,4);if(!n)continue;s.hu*=EKH[n];s.or*=EKS[n];s.sv*=EKS[n];s.yr=yok(s.yr,1)*EKY[n]}}
/* moral: üç fark geride kalan takımın başı öne düşer; fark ikiye inince bir süre canla başla oynar. Ekranda yazmaz */
function morEt(M){const e=M.enk||(M.enk=[0,0]),z=M.gaz||(M.gaz=[0,0]);M.s.forEach((s,i)=>{const f=M.sk[i]-M.sk[1-i];if(f<=-3){s.hu*=.94;s.or*=.94;s.sv*=.97}else if(f<0&&M.dk<z[i]){s.hu*=1.12;s.or*=1.09}else if(f<0&&M.dk>70){/* son bölümde geride olan öne çıkar, arkası açılır; savunmada bekleyen takım daha az çıkar */const k=[.35,.7,1,1.15,1.25][yok(s.tak.ment,2)];s.hu*=1+.06*k;M.s[1-i].cm=yok(M.s[1-i].cm,1)*(1+.07*k)}})}
/* skor değişince: kim coştu, kim çöktü */
function morGol(M,sb){const e=M.enk||(M.enk=[0,0]),z=M.gaz||(M.gaz=[0,0]);for(const i of[0,1]){const f=M.sk[i]-M.sk[1-i];if(M.sk[i]>sb[i]&&e[i]<=-3&&f<0&&f>=-2)z[i]=M.dk+18;if(M.sk[1-i]>sb[1-i])z[i]=0;e[i]=Math.min(e[i],f)}gucHesap(M)}
const oz=(p,i)=>p.pos[0]==='GK'?5:p.oz[i];
function olay(M,tip,i,yazi,x){M.ol.push(Object.assign({dk:M.dk,tip,i,yazi},x))}
const Y={gol:['{s} topu ağlara gönderiyor, GOL!','GOL! {s} affetmedi.','{s} vurdu, kaleci uzandı ama yetişemedi: GOL!','Ve gol! {s} tribünleri ayağa kaldırıyor.'],kafa:['{a} ortaladı, {s} kafayı vurdu: GOL!'],kurt:['{s} vurdu, {k} son anda çeliyor.','{k} harika uzandı, {s} golü kaçırdı.','{s} plase denedi, {k} topa sahip.'],disari:['{s} uzaktan denedi, top auta gidiyor.','{s} müsait durumda üstten dışarı vurdu.','{s} şutunu çekti, top yandan dışarıda.'],direk:['{s} vurdu, top direkten döndü!'],blok:['{s} şut çekti, savunma araya girdi.']};
const yaz=(t,o)=>sec(Y[t]).replace(/\{(\w)\}/g,(_,k)=>o[k]);
const kisa=p=>{const a=p.n.split(' ');return a.length>1?a.slice(1).join(' '):p.n};
function dakika(M){const n=M.ol.length,bt=M.bitti;if(!M.dst)dakika0(M);else{const r=rnd;rnd=M.rs;try{dakika0(M)}finally{rnd=r}}sahSec(M,n);if(!bt)istDk(M)}
function dakika0(M){ if(M.bitti)return;M.dk++;const [A,B]=M.s;
 if(M.dk%5===1)gucHesap(M);
 for(const s of M.s){const y=.2*(1+(s.tak.pres-1)*.22+(s.tak.tempo-1)*.14)*yok(s.yr,1)*(M.dst?1:sprYr(M,s));for(const x of s.xi)x.kon=Math.max(20,x.kon-(x.s==='GK'?.04:y*(rolS(x.sx||x.s)[x.sr||0]||[0,0,0,0,0,0,1])[6]*(1.35-oz(x.p,10)/40)*yok(x.gy,1)))}
 const eA=M.tar?1:1.05,pA=kis(Math.pow(A.or*eA,1.1)/(Math.pow(A.or*eA,1.1)+Math.pow(B.or,1.1)),.2,.8),i=rnd()<pA?0:1,s=M.s[i],r=M.s[1-i];s.is.top++;M.ot=M.top;M.top=i;
 M.bas=M.bas*.86+(i?-1:1)*.14;
 let c=.228*Math.pow(s.hu/r.sv,1.15)*(M.tar?1.005:i?.94:1.07)*(1+(s.tak.tempo+r.tak.tempo-2)*.06)*yok(s.cm,1)*[.93,1,1.07][yok(s.tak.uzs,1)];
 if(!M.dst||!M.tc){if(s.tak.oyun===2)c*=r.tak.ment>2?1.22:r.tak.ment<2?.94:1.09;if(r.tak.oyun===2&&s.tak.oyun===1)c*=.96;if(r.tak.pres===2&&s.tak.oyun===2)c*=1.07;if(yok(r.tak.hat,1)===2&&(s.tak.oyun===2||s.tak.pas===2))c*=1.07;if(yok(r.tak.hat,1)===0&&s.tak.oyun===2)c*=.94}/* arkadaş maçında bunlar karşılaşma puanının içinde (tcHes) */
 const sa=M.s.map(q=>q.is.sut),sb=[...M.sk];c=smDk(M,i,c);c=tcOl(M,i,c);const yon=i?-1:1;M.bolge=kis(50+yon*(rnd()*38-6),6,94);
 const sn=M.ol.length;if(rnd()<c){sut(M,i);smSon(M,sa,sb)}
 else if(rnd()<.38*(1+(r.tak.pres-1)*.2)*yok(r.fl,1))faul(M,1-i);else if(M.dst&&M.ol.length===sn&&M.sk[0]===sb[0]&&M.sk[1]===sb[1])knDk(M,i);if(M.dst&&(M.sk[0]!==sb[0]||M.sk[1]!==sb[1]))morGol(M,sb);
 M.tz=M.tzk=null;if(rnd()<.0035)sakat(M,ri(0,1));
 if(!M.dst)sprDk(M);for(const q of [0,1])if(M.dst){if(!M.lb||M.s[q].oto)yzDeg(M,q)}else if(!M.s[q].ben){yzDeg(M,q);anMac(M,q)}
 if(M.ol.length===sn)hkOfs(M,i);if(M.ol.length===sn)hkBos(M,i);plKur(M);
 if(M.dk===45)olay(M,'devre',-1,'İlk yarı sona erdi.');
 if(M.dk===90&&!M.uzt)olay(M,'uzatma',-1,`Uzatma: ${M.uz} dakika.`);
 if(M.dk>=(M.uzt?120:90+M.uz)){const b=M.elem&&M.sk[0]+(M.ilk?M.ilk[0]:0)===M.sk[1]+(M.ilk?M.ilk[1]:0);
  if(b&&!M.uzt){M.uzt=1;M.dk=90;olay(M,'devre',-1,'Eşitlik bozulmadı. 30 dakikalık uzatma oynanacak.');return}
  if(b){M.pen=penalti();olay(M,'son',-1,`Penaltılar: ${tAd(M.h)} ${M.pen[0]} - ${M.pen[1]} ${tAd(M.d)}. Turu geçen ${tAd(M.pen[0]>M.pen[1]?M.h:M.d)}.`)}
  M.bitti=1;olay(M,'son',-1,'Maç bitti.')}}
function sut(M,i){const s=M.s[i],r=M.s[1-i],sah=s.xi.filter(x=>x.s!=='GK'),bb_=new Map(),bb=q=>{let e=bb_.get(q);if(!e)bb_.set(q,e=eslesV(M,i,q));return e};const v={ST:8,RW:5.5,LW:5.5,AM:5,CM:2.4,DM:1,RB:.7,LB:.7,CB:.25};
 const duran=rnd(),pen=duran<.017,f0=!pen&&duran<.055,fo=f0&&s.kor&&s.kor.fr,fr=f0&&!fo,kor=fo||!pen&&!fr&&duran<.19,KR=kor?korMac(M,i):null,ST=pen||fr||kor?null:utSec(M,s,r)||setSec(M,s,r),gv=(t)=>s.gor?sah.find(q=>q.p.i===s.gor[t]):[...sah].sort((a,b)=>({pen:q=>oz(q.p,0)+oz(q.p,12),fr:q=>oz(q.p,0)+oz(q.p,2),kor:q=>oz(q.p,3)})[t](b)-({pen:q=>oz(q.p,0)+oz(q.p,12),fr:q=>oz(q.p,0)+oz(q.p,2),kor:q=>oz(q.p,3)})[t](a))[0];
 const x=(pen&&gv('pen'))||(fr&&gv('fr'))||(ST&&ST.b)||(KR&&KR.x)||agirlikli(kor&&gv('kor')&&sah.length>1?sah.filter(q=>q!==gv('kor')):sah,q=>kor?Math.pow(oz(q.p,7)/12,2.5)*({CB:2,ST:2})[q.s]||Math.pow(oz(q.p,7)/12,2.5):(rolL(q.s)[q.r||0]||[0,0,0,0,0,0,1])[6]*(q.tl?[.55,1,1.6][q.tl.s]*[.75,1,1.2][q.tl.h]:1)*v[q.s]*Math.pow((oz(q.p,0)+oz(q.p,14)*.3+4)/16,1.1)*yok(q.gs,1)*(1+bb(q).v*1.5)),kl=r.xi.find(q=>q.s==='GK');
 if(!pen&&!fr&&!kor&&!ST&&rnd()<.009)return varIpt(M,i,x,agirlikli(sah.filter(q=>q!==x),q=>({AM:5,CM:4,RW:3,LW:3,DM:2}[q.s]||.6)*oz(q.p,2)));
 let xg=pen?.77:fr?.015+Math.pow(oz(x.p,0)*.4+oz(x.p,2)*.6,2)/7200:.025+Math.pow(rnd(),kor?2.8:[2.45,2.8,3.15][yok(s.tak.uzs,1)])*(kor?.27:.305);if(M.tz&&M.tz.i===i&&M.tz.xk&&!pen&&!fr&&!kor)xg=Math.min(.6,xg*M.tz.xk+.03);
 const as=kor?gv('kor'):ST?ST.a:!pen&&!fr&&rnd()<.76?agirlikli(sah.filter(q=>q!==x),q=>(rolL(q.s)[q.r||0]||[0,0,0,0,0,0,0,1])[7]*({AM:5,RW:4.5,LW:4.5,CM:3.2,ST:2.5,RB:2.2,LB:2.2,DM:1.4,CB:.4})[q.s]*Math.pow((oz(q.p,2)+oz(q.p,13)+oz(q.p,3)*(s.tak.oyun===3?1.4:.6))/30,1.4)*(s.B&&yok(s.tak.yon,1)!==1&&yonB(s,q)===s.tak.yon?1.9:1)*yok(q.ga,1)*(1+bb(q).v*2)):null;
 if(!pen)xg*=yok(s.xm,1);if(kor&&as)xg*=.8+oz(as.p,3)*.015;if(KR)xg*=KR.c*(fo?.5:1);if(ST)xg*=ST.ad?ST.q:tcSet(M,ST.q);
 const kafa=as&&rnd()<(kor?.75:ST?ST.kf:s.tak.oyun===3||s.tak.gen===2?.32:.17),b=kafa?oz(x.p,7):oz(x.p,0)*.7+oz(x.p,12)*.3;
 const TR=anTur(M,i,pen,fr,kor,ST),LN=pen||fr||kor?null:yonB(s,as||x);xg*=tcX(M,i,TR)*anXg(M,i,TR,LN,ST&&ST.k,kafa);/* pozisyonu hazırlayan ve bitiren, karşısındakine göre daha iyi ya da daha kötü yere girer */const BB=LN==null?{v:0}:bb(as||x);xg*=(LN==null?1:.965)+BB.v+(LN!=null&&as?bb(x).v*.5:0);const RK=anKay(M,i,TR,LN,ST&&ST.k,xg,x.p.i);if(BB.d){RK.a=(as||x).p.i;RK.d=BB.d.p.i}
 s.is.sut++;s.is.xg+=xg;M.bolge=i?6:94;const hn=M.ol.length,hk=c=>{istSut(M,i,x,as,xg,c,TR,LN,kafa,kis(xg*(1+(b-14.5)*.035),.01,.95));if(M.ol.length>hn&&(M.sr||M.dst)){const o=M.ol[M.ol.length-1];o.x=+xg.toFixed(2);o.h=hkKur(M,i,{x,as,ST,KR,tur:TR,fo,kafa,xg,l:LN,c,es:BB.v});if(o.h.a.some(q=>/röveşata/.test(q[4])))o.yazi=o.yazi.replace('kafayı vurdu','röveşatayla vurdu').replace('kafayla bitirdi','röveşatayla bitirdi')}};let hs='blok';
 let g=xg*(pen?1:.975)*(1+(b-14.5)*.035)*(1-((kl?r.kl:20)-68)*.01);const o={s:kisa(x.p),a:as?kisa(as.p):'',k:kl?kisa(kl.p):'Kaleci'};
 if(rnd()<g){RK.g=1;(M.gk||(M.gk=[])).push(M.sg);s.is.isb++;M.sk[i]++;x.g=(x.g||0)+1;x.n+=1.05;if(as&&as!==x){as.a=(as.a||0)+1;as.n+=.65}if(ST)s.sst[ST.k][1]++;if(kl)kl.n-=.32;for(const q of r.xi)if(['CB','RB','LB'].includes(q.s))q.n-=.14;for(const q of s.xi)q.n+=.07;
  M.bas=i?-.9:.9;olay(M,'gol',i,pen?`Penaltı! Topun başında ${o.s}... GOL!`:fr?`Serbest vuruş... ${o.s} topu ağlara astı, GOL!`:kor?`${fo?'Serbest vuruş':'Korner'}: ${o.a||'takım arkadaşı'} ortaladı, ${o.s} tamamladı, GOL!`:ST?`${ST.ad||KLP[ST.k][0]}: ${ST.y} ${kafa?'kafayla':''} bitirdi, GOL!`.replace(/  +/g,' '):yaz(kafa?'kafa':'gol',o),{p:x.p.i,as:as?as.p.i:0,pen});hk('gol')}
 else{const t=rnd();if(pen){olay(M,'sut',i,`Penaltı! ${o.s} vurdu, ${o.k} kurtardı!`);s.is.isb++;x.n-=.6;if(kl)kl.n+=1;hs='kurt'}
  else if(t<.34){hs='kurt';s.is.isb++;if(kl)kl.n+=.17;x.n+=.06;if(xg>.09||ST&&!ST.ad)olay(M,'sut',i,yaz('kurt',o))}else if(t<.37){hs='direk';olay(M,'sut',i,yaz('direk',o))}else if(t<.72){hs='dis';x.n-=.03;if(xg>.13||ST&&!ST.ad)olay(M,'sut',i,yaz('disari',o))}else if(xg>.2||ST&&!ST.ad)olay(M,'sut',i,yaz('blok',o));hk(hs);if(!pen&&!fr&&hs!=='dis'&&rnd()<{kurt:.085,direk:.45,blok:.07}[hs]){M.ol.length=hn;const h0=(M.sr||M.dst)&&hkKur(M,i,{x,as,ST,KR,tur:TR,fo,kafa,xg,l:LN,c:hs,es:BB.v});/* dönen toplar: yüzde 70 savunma uzaklaştırır */if(rnd()<.7)sekUz(M,i,x,hs,kl,h0,xg);else return sekSut(M,i,x,hs,kl,TR,LN,h0)}if(KR)korDon(M,i,KR);else if(ST&&ST.ad)korDon(M,i,ST)}}
/* dönen top: ilk şut kurtarıldı, direkten döndü ya da savunmaya çarptı; seken topa bir takım arkadaşı yetişir */
function sekSut(M,i,x,hs,kl,TR,LN,h0){const s=M.s[i],r=M.s[1-i],l=s.xi.filter(q=>q.s!=='GK'&&q!==x);if(!l.length)return;const y=agirlikli(l,q=>({ST:8,AM:4,RW:4,LW:4,CM:1.5,CB:TR==='kor'?3:.1}[q.s]||.5)*Math.pow((oz(q.p,14)+oz(q.p,0))/24,2)),xg=(.1+rnd()*.3)*yok(s.xm,1),b=oz(y.p,0)*.7+oz(y.p,12)*.3,ps=kis(xg*(1+(b-14.5)*.035),.01,.95),RK=anKay(M,i,TR=TR==='set'?'acik':TR,LN,0,xg,y.p.i),o={s:kisa(y.p),k:kl?kisa(kl.p):'Kaleci'},ilk=`${kisa(x.p)} ${hs==='kurt'?`vurdu, ${o.k} çeldi`:hs==='direk'?'vurdu, top direkten döndü':'vurdu, savunmaya çarptı'}`;let c='dis';s.is.sut++;s.is.xg+=xg;
 if(rnd()<ps){c='gol';RK.g=1;(M.gk||(M.gk=[])).push(M.sg);s.is.isb++;M.sk[i]++;y.g=(y.g||0)+1;y.n+=1.05;if(kl)kl.n-=.2;for(const q of r.xi)if(['CB','RB','LB'].includes(q.s))q.n-=.14;for(const q of s.xi)q.n+=.07;M.bas=i?-.9:.9;olay(M,'gol',i,`${ilk}; seken topu ${o.s} tamamladı, GOL!`,{p:y.p.i,as:0})}
 else{if(rnd()<.4)c='blok';y.n-=.04;olay(M,'sut',i,`${ilk}; seken topa ${o.s} yetişti ${c==='dis'?'ama dışarı vurdu':'ama savunma kesti'}.`)}
 istSut(M,i,y,null,xg,c,TR,LN,0,ps);if(h0){const e=M.ol[M.ol.length-1];e.x=+xg.toFixed(2);e.h=hkSek(M,i,h0,y,hs,c,kl)}}
function sekUz(M,i,x,hs,kl,h0,xg){const r=M.s[1-i],l=r.xi.filter(q=>q.s!=='GK');if(!l.length)return;const d=agirlikli(l,q=>({CB:5,DM:2.5,RB:2,LB:2,CM:1}[q.s]||.15)*(oz(q.p,5)+oz(q.p,14)));d.n+=.05;olay(M,'sut',i,`${kisa(x.p)} vurdu, ${hs==='kurt'?`${kl?kisa(kl.p):'Kaleci'} çeldi`:hs==='direk'?'top direkten döndü':'savunmaya çarptı'}; dönen topu ${kisa(d.p)} uzaklaştırdı.`);if(h0){const e=M.ol[M.ol.length-1];e.x=+xg.toFixed(2);e.h=hkSek(M,i,h0,d,hs,'uz',kl)}}
/* ağlara giden ama ofsayt yüzünden VAR'dan dönen top: şut ve gol sayılmaz */
function varIpt(M,i,x,as){const s=M.s[i];s.is.ofs=yok(s.is.ofs,0)+1;s.is.iptal=yok(s.is.iptal,0)+1;olay(M,'var',i,`${kisa(x.p)} ağları buldu ama VAR ofsaytı gördü, gol iptal.`,{p:x.p.i});if(M.sr||M.dst)M.ol[M.ol.length-1].h=hkKur(M,i,{x,as,ST:null,KR:null,tur:'acik',kafa:0,xg:.3,l:1,c:'gol',vr:1})}
function faul(M,i){const s=M.s[i],sh=s.xi.filter(x=>x.s!=='GK');s.is.faul++;const x=agirlikli(sh,q=>({CB:3,DM:3.2,RB:2.4,LB:2.4,CM:2.4,AM:1.2,RW:1.2,LW:1.2,ST:1.2})[q.s]*(x2(q)?.35:1)*yok(q.gf,1)*(q.tl?[.55,1,1.7][q.tl.m]:1)),r=rnd()/(x.tl?[.75,1,1.25][x.tl.m]:1);istFaul(M,i,x);
 if(r<.0022){kirmizi(M,i,x,`${kisa(x.p)} sert girdi, direkt KIRMIZI kart!`)}
 else if(r<.165*(1+(s.tak.pres-1)*.15)){if(x.sari){s.is.sk++;kirmizi(M,i,x,`${kisa(x.p)} ikinci sarıdan oyun dışı!`,1)}else{x.sari=1;x.n-=.2;s.is.sk++;olay(M,'sari',i,`${kisa(x.p)} sarı kart gördü.`,{p:x.p.i})}}}
const x2=q=>q.sari;
function kirmizi(M,i,x,y,iki){const s=M.s[i];x.kk=iki?1:2;x.n-=1.4;s.is.kk++;s.cik.push(x);s.xi=s.xi.filter(q=>q!==x);olay(M,'kirmizi',i,y,{p:x.p.i});gucHesap(M)}
function degistir(M,i,cikan,giren,sbp){const s=M.s[i],x=s.xi.find(q=>q.p.i===cikan),y=s.yed.find(q=>q.i===giren);if(!x||!y||s.deg>=5)return false;
 s.deg++;s.cik.push(x);s.yed=s.yed.filter(q=>q!==y);s.xi[s.xi.indexOf(x)]={p:y,s:x.s,i:x.i,...(x.xy?{xy:x.xy,r:x.r,tl:x.tl,sr:x.sr}:{}),sx:x.sx,sxy:x.sxy,kon:y.kon,n:6.4,sari:0,gir:M.dk};olay(M,'deg',i,(sbp||'')+`${kisa(y)} oyunda, ${kisa(x.p)} kenarda.`);gucHesap(M);return true}
function enYedek(s,m){return s.yed.filter(p=>(m==='GK')===(p.pos[0]==='GK')).sort((a,b)=>etki(b,m)-etki(a,m))[0]}
function sakat(M,i){const s=M.s[i],x=sec(s.xi);if(!x)return;const hf=rnd()<.6?ri(1,3):rnd()<.75?ri(4,8):ri(10,24);x.sak=s.ben&&!M.dst?ekSak(hf):hf;const y=enYedek(s,x.s);olay(M,'sakat',i,`${kisa(x.p)} sakatlandı, devam edemiyor.`,{p:x.p.i});
 if(!y||!degistir(M,i,x.p.i,y.i,'Zorunlu değişiklik: ')){s.cik.push(x);s.xi=s.xi.filter(q=>q!==x);gucHesap(M)}}
function yzDeg(M,i){const s=M.s[i],f=M.sk[i]-M.sk[1-i];if(!s.ben&&(M.dk===60||M.dk===75))s.tak.ment=f<0?(M.dk===75?4:3):f>1?1:2;
 if(M.dk<56||s.deg>=5||![57,64,70,76,82].includes(M.dk))return;const l=s.xi.filter(x=>x.s!=='GK'&&x.gir==null).sort((a,b)=>(a.kon+a.n*6)-(b.kon+b.n*6));for(const x of l.slice(0,4)){const y=enYedek(s,x.s);if(y&&etki(y,x.s)>x.p.ca*alisk(x.p,x.s)*(.74+.26*x.kon/100)*.93){degistir(M,i,x.p.i,y.i);return}}}
function oyna(M){while(!M.bitti)dakika(M);return M}
function macIsle(M){ // sonucu oyunculara yazar
 const lg=!M.c;if(lg){const F=G.fik[G.hafta].find(m=>m[0]===M.h&&m[1]===M.d);F[2]=M.sk[0];F[3]=M.sk[1]}
 M.s.forEach((s,i)=>{if(s.ben){usMac(s);smMac(s);if(s.sst){G.setS=G.setS||{};for(const k in s.sst){const z=G.setS[k]||(G.setS[k]=[0,0]);z[0]+=s.sst[k][0];z[1]+=s.sst[k][1]}}if(G.ant)for(const k in G.ant.uy)G.ant.uy[k]=Math.min(100,G.ant.uy[k]+(100-G.ant.uy[k])*.03);uyEs()}const f=M.sk[i]-M.sk[1-i],oy=s.xi.concat(s.cik),ids=new Set;for(const x of oy){const p=x.p;ids.add(p.i);const st=lg?p.st:G.lig.includes(s.k)?p.sk||(p.sk=bosSt()):bosSt();let n=x.n+gauss()*.55+(f>0?.35:f<0?-.3:0)+(f&&x.s==='GK'?0:0)+((x.p.ca-G.tk[s.k].rep)*.018);if(M.sk[1-i]===0&&['GK','CB','RB','LB'].includes(x.s)){n+=.45;if(x.s==='GK')st.t++}n=kis(n,3.5,10);x.n=n;
   st.m++;st.g+=x.g||0;st.a+=x.a||0;st.r+=n;p.frm.push(+n.toFixed(1));if(p.frm.length>5)p.frm.shift();p.kon=Math.round(x.kon);
   if(x.sari){st.s++;if(lg){p.sari++;if(p.sari%4===0)p.yc=1}}if(x.kk){st.k++;if(lg)p.yc=x.kk===2?ri(2,3):1}if(x.sak)p.ys=x.sak;
   p.mor=kis(p.mor+(f>0?3:f<0?-3:0)+(n>7.3?2:n<5.8?-2:0),15,100)}
  for(const p of kadro(s.k))if(!ids.has(p.i)){p.mor=kis(p.mor+(p.ca>G.tk[s.k].rep&&uygun(p)?-1.6:0)+(f>0?.7:-.4),15,100)}
  const ev=!i;if(M.tar){if(ev){M.sey=ri(58000,66000);M.has=0}}else if(ev){const tk=G.tk[s.k],ham=(s.ben?(oda().tr-55)*.003:0)+.42+(tk.rep-62)*.022+(G.tk[M.d].rep-66)*.02+rnd()*.12;M.sey=s.ben?tesSey(tk,ham+(derbi(s.k,M.d)?.15:0)):Math.round(tk.kap*kis(ham,.2,1));M.has=M.sey*(!lg&&M.c!=='K'?1.35:1)*(12+Math.max(0,tk.rep-62)*1.3)/1e6*(s.ben?tesGel():1);tk.kasa+=M.has}})
 if(lg||M.s.some(s=>s.ben)){M.gk=M.gk||[];gyIsle(M)}anRap(M);
 M.yildiz=M.s.flatMap(s=>s.xi.concat(s.cik)).sort((a,b)=>b.n-a.n)[0];const bi=M.s.findIndex(s=>s.ben);if(bi>=0){karMac(M,bi);dfMac(M,bi);odMac(M);hocaMac(M,bi);if(G.mo)moBit(M.s[1-bi].k)}istIsle(M)}

/* ---- hafta ---- */
function haftaBitir(benMac){ // bütün maçlar işlendikten sonra
 const k=G.kulup,i=benMac.h===k?0:1,f=benMac.sk[i]-benMac.sk[1-i],r=G.tk[k].rep-G.tk[benMac.s[1-i].k].rep+(i?-1.5:1.5),bek=kis(.5+r*.032,.1,.9),al=f>0?1:f===0?.42:0;
 G.guven=kis(G.guven+(al-bek)*9+(f<=-3?-3:0),0,100);const K=G.kariyer;K.o++;f>0?K.g++:f?K.m++:K.b++;
 for(const p of Object.values(G.oy)){if(!p.t)continue;if(p.t===k&&!p.bas)p.bas={ca:p.ca,oz:[...p.oz]};if(p.sak&&!p.gc){p.sak--;if(!p.sak){p.kon=70;if(p.t===k)postaAt('Sakatlık bitti',`${p.n} takımla çalışmalara başladı.`,{o:p.i})}}
  if(p.ceza)p.ceza--;if(p.yc){p.ceza=p.yc;p.yc=0}if(p.ys){p.sak=p.ys;p.ys=0;if(p.t===k)postaAt('Sakatlık: '+p.n,`Sağlık ekibi yaklaşık ${p.sak} hafta forma giyemeyeceğini bildirdi.`,{o:p.i})}
  gelis(p)}
 for(const t of G.lig){const tk=G.tk[t];tk.kasa+=tk.gelir-topla(kadro(t),p=>p.maas)/TUR}ekpHafta();tesHafta();
 const tb=G.tk[k];if(tb.kasa<0&&G.hafta%4===0){G.guven=Math.max(0,G.guven-2);postaAt('Kasa ekside',`Kulübün kasası ${para(tb.kasa)}. Yönetim oyuncu satışı veya maaş indirimi bekliyor.`,{y:'kulup'})}
 antSifir();usHafta();akdHafta();G.hafta++;hocaAy();transferHaftasi();
 tkTemiz();if(G.hafta<TUR){piyasa();if(G.hafta===penH()[0]||G.hafta===penH()[2])postaAt('Transfer dönemi kapandı','Kulüplerden oyuncu alımı bitti. Serbest oyuncularla hâlâ anlaşabilirsin.',{y:'transfer'});if(G.hafta===penH()[1]){postaAt('Devre arası transfer dönemi açıldı',`Bir sonraki ${penH()[2]-penH()[1]} hafta boyunca alım satım yapabilirsin.`,{y:'transfer'});
   const b=kadro(k).filter(p=>p.sz===G.sezon+1&&!p.kir).sort((a,b)=>b.ca-a.ca).slice(0,6);if(b.length)postaAt('Biten sözleşmeler','Sezon sonunda sözleşmesi bitecek önemli oyuncular: '+b.map(p=>p.n).join(', ')+'. Yenilemezsen bedelsiz ayrılırlar.',{y:'kadro',g:'soz'})}
  if(G.guven<25&&G.guven>8&&G.hafta%3===0)postaAt('Yönetimden uyarı','Sonuçlar beklentinin altında. Toparlanma olmazsa görevine son verilebilir.',{y:'kulup'})}
 if(G.guven<=6&&G.hafta>6&&G.hafta<TUR-3)G.kovuldu=`${tAd(k)} yönetimi kötü sonuçlar nedeniyle görevine son verdi.`;
 G.kp.i++;siradaki();isHafta();hocaHafta()}
let AW;function gelis(p){const y=yas(p),ben=p.t===G.kulup;if(ben&&(!AW||AW.h!==G.sezon*100+G.hafta)){AW={h:G.sezon*100+G.hafta,...antAg()};AW.f*=(1+.03*ekF('yh'))*tesGls()}let d=0;if(p.ca<p.pa&&y<29){d=(p.pa-p.ca)*(y<=20?.0085:y<=23?.0075:.005)*(p.st.m>G.hafta*.45?1.4:.8);if(ben){d*=AW.f*[.85,1,1.15][yok(p.tyk,1)];if(G.ant&&G.ant.genc)d*=y<=21?1.45:.8}if(ben&&p.od)d*=y<=23?1.35:1.1}else if(y>=32)d=-(y-31)*.013*(p.pos[0]==='GK'?.45:1);
 if(!d)return;p.ca=kis(p.ca+d,35,p.pa>p.ca?p.pa:99);if(ben&&p.od&&d>0)return ozArt(p,d);const W=ben?AW.w:null,n=p.oz.length;for(let q=0;q<n;q++){let e=d*.25;if(n>8&&d>0){if(W)e*=W[q]}else if(n>8&&d<0)e*=[8,10].includes(q)?2.2:.7;p.oz[q]=kis(p.oz[q]+e,1,22)}}

/* ---- transfer ---- */
const oncelik=p=>kadro(p.t).sort((a,b)=>b.ca-a.ca).indexOf(p);
function istenen(p){const o=oncelik(p),h=((p.i*7919+G.hafta*31+G.sezon)%100)/100;return yuv(deger(p)*(1.08+h*.22+(o<3?.55:o<11?.28:o<18?.05:-.12))*(p.liste?.8:1)*(p.sz===G.sezon+1?.72:1))}
function maasIster(p,k){const f=(p.t&&G.tk[p.t]?G.tk[p.t].rep:G.tk[k].rep)-G.tk[k].rep;return yuv(Math.max(maasBek(p),p.maas*.95)*(1.06+Math.max(0,f)*.045))}
function istemez(p,k){if(p.on)return `${p.n} sezon sonu için ${p.on.k===G.kulup?'bizimle':'başka bir kulüple'} anlaştı.`;const a=p.t&&G.tk[p.t]?G.tk[p.t].rep:0,b=G.tk[k].rep,y=yas(p);if(p.ca>b+(yurtDisi(p.t)?6:8)+(y>=31?2:0)+(y>=35?2:0))return `${p.n} kulübün seviyesini yeterli bulmuyor.`;if(a-b>5+(y>=33?7:y>=30?4:0)&&oncelik(p)<14)return `${p.n} daha küçük bir kulübe gitmek istemiyor.`;return ''}
const ROL=['Yıldız','İlk 11','Rotasyon','Gelecek vaat eden'];
const takasD=(p,k)=>deger(p)*(p.ca>=G.tk[k].rep-4?.95:p.ca>=G.tk[k].rep-9?.6:.25);
const gorus=i=>G.gor[i]||(G.gor[i]={sab:4,ms:3});
const kapali=i=>G.gor[i]&&G.gor[i].kap>G.sezon*100+G.hafta;
const kiraBedel=p=>yuv(deger(p)*.07);
function kiraOlur(p){if(p.kir)return'Zaten kiralık.';if(oncelik(p)<(yas(p)<=21?11:14))return tAd(p.t)+' bu oyuncuya ihtiyaç duyuyor, kiralık vermiyor.';if(kadro(p.t).length<=19)return tAd(p.t)+' kadrosu dar olduğu için kiralık vermiyor.';return istemez(p,G.kulup)}
function onKosul(p){if(!p.t)return'';if(p.gc)return'Bu kulüple görüşme yapılamıyor.';if(!pencere())return'Transfer dönemi kapalı.';if(p.kir)return'Oyuncu kiralık, görüşme yapılamaz.';if(kapali(p.i))return'Görüşmeler tıkandı. Birkaç hafta sonra yeniden dene.';return istemez(p,G.kulup)||(kadro(p.t).length<=19?tAd(p.t)+' kadrosu dar olduğu için satmıyor.':'')}
function sabir(p,g,m){if(--g.sab<=0){g.kap=G.sezon*100+G.hafta+3;g.sab=4;return{y:`${tAd(p.t)} masadan kalktı. Üç hafta boyunca görüşmeyecekler.`}}return{y:m+(g.sab===1?' Bu son şansın olabilir.':'')}}
const gercekRol=(p,k)=>{const o=kadro(k).filter(q=>q!==p&&q.ca>p.ca).length;return o<3?0:o<11?1:yas(p)<=21?3:2};
function opsiyon(pid){const p=G.oy[pid],tk=G.tk[G.kulup];if(!p.op||p.t!==G.kulup)return{y:'Opsiyon yok.'};if(p.op>tk.butce)return{y:'Transfer bütçen opsiyona yetmiyor.'};const m=maasIster(p,G.kulup),c=maasAc(m-p.maas,p.op);if(c)return c;tk.butce-=p.op;tk.kasa-=p.op;if(G.tk[p.ev]){G.tk[p.ev].butce+=p.op*.7;G.tk[p.ev].kasa+=p.op}G.tr.unshift([p.n,p.ev,G.kulup,p.op,G.sezon,G.hafta]);p.kir=0;p.ev=null;p.op=0;p.maas=m;p.sz=G.sezon+3;return{ok:1}}
function kiraya(pid,hd){const p=G.oy[pid],k=G.kulup;if(!pencere())return{y:'Transfer dönemi kapalı.'};if(p.kir)return{y:'Oyuncu zaten kiralık.'};if(kadro(k).length<=18)return{y:'Kadron dar, kiralık gönderemezsin.'};const a=kiraTalip(p).find(x=>x.k===hd);if(!a)return{y:'Bu kulüp artık ilgilenmiyor.'};const t=hd;if(!G.tk[t]){geciciKur(t);G.kp.gec=G.kp.gec.filter(x=>x!==t);(G.kgc||(G.kgc=[])).push(t)}p.sns=a.s;p.od=0;karGit(p);const b=kiraBedel(p);p.ev=k;p.kir=1;p.t=t;p.op=0;p.ozl=1;p.sz=Math.max(p.sz,G.sezon+2);G.tk[k].butce+=b;G.tk[k].kasa+=b;G.tak.xi=G.tak.xi.map(x=>x===pid?0:x);return{ok:1,t}}
function gozle(pid){if(G.goz.some(x=>x===pid)){G.goz=G.goz.filter(x=>x!==pid);return'Gözlemci geri çağrıldı.'}if(G.goz.length>=ekGoz())return`${ekGoz()} gözlemcin de meşgul. Baş gözlemcin iyiyse daha çok oyuncu izlenir.`;if(bilgi(G.oy[pid])>=100)return'Bu oyuncuyu zaten tanıyorsun.';G.goz.push(pid);return'Gözlemci yola çıktı. Bilgi her gün netleşir.'}
function gozRapor(p){const o=p.pos[0]==='GK'?OZK:OZ,s=p.oz.map((v,i)=>[v,o[i]]).sort((a,b)=>b[0]-a[0]),f=p.ca-G.tk[G.kulup].rep;return `Güçlü yanları: ${s.slice(0,3).map(x=>x[1].toLocaleLowerCase('tr')).join(', ')}. Zayıf yanları: ${s.slice(-2).map(x=>x[1].toLocaleLowerCase('tr')).join(', ')}. ${f>3?'Bizde yıldız olur.':f>-2?'İlk 11 için yarışır.':f>-7?'Kadro derinliği sağlar.':'Şu an seviyemizin altında.'} ${p.pa-p.ca>7?'Gelişime çok açık. ':p.pa-p.ca>3?'Biraz daha gelişebilir. ':''}Tahmini bedel ${para(istG(p))}.`}
function transferHaftasi(){ // haftada bir: gözlemciler, bekleyen anlaşmalar, bonuslar
 fesihBak();
 for(const i of Object.keys(G.anlasma)){const p=G.oy[i],A=G.anlasma[i];if(!p||!p.t||p.t===G.kulup){delete G.anlasma[i];continue}if(!pencere()){delete G.anlasma[i];postaAt('Anlaşma düştü: '+p.n,'Transfer dönemi imza atılmadan kapandı.');continue}
  const R=rakipler(p);if(!A.kira&&R.length&&rnd()<.3){const r=sec(R);delete G.anlasma[i];p.maas=maasIster(p,r);tasi(p,r,istenen(p));p.sz=G.sezon+4;postaAt('Rakip araya girdi: '+p.n,`${tAd(r)} hızlı davrandı ve ${p.n} ile sözleşme imzaladı. Anlaşmaları bekletmek riskli.`,{o:p.i})}
  else if(G.hafta-A.h>=2){delete G.anlasma[i];postaAt('Anlaşma düştü: '+p.n,`${tAd(p.t)} beklemekten vazgeçti.`,{o:p.i})}}
 for(const p of kadro(G.kulup)){if(p.bo&&p.st.m>=20){const t=G.tk[G.kulup];t.kasa-=p.bo.b;t.butce=Math.max(0,t.butce-p.bo.b);postaAt('Bonus ödendi: '+p.n,`20 maça ulaştı, ${tAd(p.bo.k)} kulübüne ${para(p.bo.b)} ödendi.`);p.bo=null}
  if(p.rol!=null&&p.rol<2&&G.hafta>6&&p.st.m<G.hafta*(p.rol?.4:.6)&&uygun(p)){p.mor=Math.max(15,p.mor-2.5);if(G.hafta%8===0)postaAt('Mutsuz oyuncu: '+p.n,`Kendisine "${ROL[p.rol]}" rolü sözü verildiğini hatırlatıyor ve daha çok oynamak istiyor.`,{o:p.i})}}}
function rakipler(p){const v=deger(p);return[...G.lig,...YD()].filter(t=>t!==G.kulup&&t!==p.t&&G.tk[t].rep>=G.tk[p.t].rep-5&&p.ca>=G.tk[t].rep-3&&G.tk[t].butce>=v)}
function tasi(p,k,b){karTr(p,k,b);const e=p.t;tasiSart(p,k,b);p.ozl=1;p.fes=0;p.on=null;if(p.pay&&b){const x=b*p.pay.o/100;if(G.tk[e]){G.tk[e].kasa-=x;G.tk[e].butce=Math.max(0,G.tk[e].butce-x*.7)}p.pay=null}p.bo=null;p.rol=null;if(e&&G.tk[e]){G.tk[e].kasa+=b;G.tk[e].butce+=b*.7}if(k&&G.tk[k]){G.tk[k].kasa-=b;G.tk[k].butce=Math.max(0,G.tk[k].butce-b)}
 if(k){const v=new Set(kadro(k).map(q=>q.no));if(v.has(p.no)||!p.no){let n=2;while(v.has(n))n++;p.no=n}p.t=k;p.liste=0;if(b>=.5)(G.tr||(G.tr=[])).unshift([p.n,e||'',k,yuv(b),G.sezon,G.hafta]),G.tr.length=Math.min(G.tr.length,120)}
 else{if(b)(G.tr||(G.tr=[])).unshift([p.n,e||'','',yuv(b),G.sezon,G.hafta]);delete G.oy[p.i]}G.tak.xi=G.tak.xi.map(x=>x===p.i&&k!==G.kulup?0:x)}
function serbestBirak(pid){const p=G.oy[pid],b=p.maas*.5;karGit(p,p.t);G.tk[p.t].kasa-=b;if(p.kir)delete G.oy[pid];else p.t=null;return b}
function dunya(){ // yurt dışı hareketleri ve serbest oyuncular
 const Y=YD();for(let z=0;z<4;z++){const a=rnd()<.7?sec(Y):sec(G.lig.filter(t=>t!==G.kulup)),A=G.tk[a],kay=yurtDisi(a)&&rnd()<.35?G.lig.filter(t=>t!==G.kulup):Y,t=sec(kay);if(t===a)continue;const c=kadro(t).filter(p=>!p.kir&&p.ca>=A.rep-2&&p.ca<=A.rep+6&&!G.anlasma[p.i]);if(!c.length||kadro(t).length<21||kadro(a).length>34)continue;const p=sec(c),b=istenen(p);if(b<=A.butce&&!istemez(p,a)){const m=maasIster(p,a),z=p.ozl||!yurtDisi(t);tasi(p,a,b);p.maas=m;p.sz=G.sezon+ri(2,5);if(!z&&yurtDisi(a))p.ozl=0}}
 const F=Object.values(G.oy).filter(p=>!p.t).sort((a,b)=>b.ca-a.ca).slice(0,12);if(F.length){const p=sec(F),a=[...G.lig,...Y].filter(t=>t!==G.kulup&&p.ca>=G.tk[t].rep-4&&p.ca<=G.tk[t].rep+5&&kadro(t).length<32);if(a.length){p.t=sec(a);p.sz=G.sezon+ri(1,3);p.maas=yuv(maasBek(p))}}}
function piyasa(){ if(!pencere())return;const k=G.kulup,L=G.lig.filter(t=>t!==k);
 for(let z=0;z<3;z++){const a=sec(L),A=G.tk[a],m=sec(SIRA),en=Math.max(0,...kadro(a).filter(p=>p.pos[0]===m).map(p=>p.ca)),c=kadHiz(()=>Object.values(G.oy).filter(p=>p.t&&p.t!==a&&p.t!==k&&!p.kir&&p.pos[0]===m&&p.ca>en&&p.ca<A.rep+7&&KDI[p.t].length>21&&istenen(p)<=A.butce&&!istemez(p,a)&&oncelik(p)>2));if(c.length&&kadro(a).length<38){const p=sec(c);p.maas=maasIster(p,a);tasi(p,a,istenen(p));p.sz=G.sezon+ri(2,4)}}
 const l=kadro(k).filter(p=>!p.kir&&!G.posta.some(x=>x.tk&&x.tk.p===p.i&&!x.ok));const lis=l.filter(p=>p.liste);
 dunya();
 if(l.length&&(lis.length?rnd()<.75:rnd()<.32)){const p=lis.length?sec(lis):agirlikli(l,q=>Math.pow(Math.max(1,q.ca-50),1.6)),b=yuv(deger(p)*(p.liste?.75+rnd()*.35:.85+rnd()*.65)*yenAl(p)),al=L.filter(t=>G.tk[t].butce>b&&p.ca>G.tk[t].rep-3&&!istemez(p,t)),yd=YD().filter(t=>G.tk[t].butce>b&&p.ca>G.tk[t].rep-4&&p.ca<G.tk[t].rep+9),h=al.concat(yd),kk=h.length?sec(yd.length&&rnd()<.6?yd:h):'',kim=kk?tAd(kk)+(yurtDisi(kk)?` (${ulA(ulkesi(kk))})`:''):'Yurt dışından bir kulüp';
  if(b>.1){const K=gelPk(p,b,kk);postaAt('Transfer teklifi: '+p.n,`${kim}, ${p.n} için teklif yaptı: ${tkY(K)}. Oyuncunun değeri ${para(deger(p))}.`,{tk:{p:p.i,...K,k:kk,h:G.hafta}});
   /* duyan başka kulüpler de aynı hafta gelebilir */
   if(kk)for(const t of h.filter(t=>t!==kk).sort(()=>rnd()-.5).slice(0,2)){if(rnd()>.38)continue;const B=yuv(Math.min(b*(.8+rnd()*.3),G.tk[t].butce)),Q=gelPk(p,B,t);postaAt('Transfer teklifi: '+p.n,`${tAd(t)}${yurtDisi(t)?` (${ulA(ulkesi(t))})`:''}, ${p.n} için teklif yaptı: ${tkY(Q)}.`,{tk:{p:p.i,...Q,k:t,h:G.hafta}})}}}}

/* ---- sezon sonu ---- */
function sezonBitir(){const T=puan(),k=G.kulup,s=T.findIndex(t=>t.k===k)+1,nT=T.length,PR=primHesap(T[0].k===G.kulup),dN=ub().dus,dus=dN?T.slice(-dN).map(t=>t.k):[],eu=G.ulke,DB=digerBitir(),O=Object.values(G.oy).filter(p=>G.lig.includes(p.t)&&p.st.m);
 const gk=[...O].sort((a,b)=>b.st.g-a.st.g||b.st.a-a.st.a)[0],as=[...O].sort((a,b)=>b.st.a-a.st.a)[0],yl=O.filter(p=>p.st.m>=20).sort((a,b)=>b.st.r/b.st.m-a.st.r/a.st.m)[0],gn=O.filter(p=>yas(p)<=21&&p.st.m>=12).sort((a,b)=>b.st.r/b.st.m-a.st.r/a.st.m)[0];
 const oz={sezon:G.sezon,samp:T[0].k,sampAd:tAd(T[0].k),kulup:k,kulupAd:tAd(k),sira:s,puan:T[s-1].p,gk:gk&&[gk.n,gk.st.g,tAd(gk.t)],as:as&&[as.n,as.st.a,tAd(as.t)],yl:yl&&[yl.n,(yl.st.r/yl.st.m).toFixed(2).replace('.',','),tAd(yl.t)],gn:gn&&[gn.n,(gn.st.r/gn.st.m).toFixed(2).replace('.',','),tAd(gn.t)],dus:dus.map(tAd)};
 T.forEach((t,i)=>{const tk=G.tk[t.k],od=(nT-i)*.55+(i<1?8:i<2?4:i<4?2:0);tk.kasa=(tk.kasa>0?tk.kasa*.5:tk.kasa)+od;tk.butce=yuv(Math.max(.4,Math.min(tk.butce,60)*.35+Math.exp((tk.rep-62)/6.5)*1.4+od*.35));tk.rep+=(nT/2-i)*.07});
 oz.yh=hocaYil(T);oz.odul=(nT+1-s)*.55+(s<2?8:s<3?4:s<5?2:0);const h=hedefSira();G.guven=kis(G.guven+(h-s)*2.5+(s===1?25:0),0,100);
 const hs=hedefSonu(),fk=G.hedef-s,rp=G.tk[k].rep;oz.hs=hs;G.tk[k].butce=yuv(G.tk[k].butce+hs.od);G.tk[k].kasa+=hs.od;const kt=kupaSonu();oz.kp=kt;G.gecmis.unshift(oz);const sr=T.map(t=>t.k),mz=G.muze[0]&&G.muze[0].s===G.sezon?G.muze[0]:(G.muze.unshift({s:G.sezon}),G.muze[0]);mz.LIG=T[0].k;mz.u=G.ulke;mz.dl=DB.sam;
 if(dus.includes(k))G.kovuldu=`${tAd(k)} küme düştü ve yönetim seninle yollarını ayırdı.`;else if(G.guven<=6)G.kovuldu=`${tAd(k)} yönetimi sezonu yetersiz buldu ve görevine son verdi.`;
 oz.oz=dfSezon(k);const efy=karSezon(oz,k);tesSezon(s,oz.ku.length);
 for(const p of Object.values(G.oy)){const q=p.sk||{m:0,g:0,a:0,r:0},m=p.st.m+q.m;if(m)(p.gec||(p.gec=[])).unshift([G.sezon,p.t?tAd(p.t):'',m,p.st.g+q.g,p.st.a+q.a,+((p.st.r+q.r)/m).toFixed(2)]);delete p.bas;delete p.sk;delete p.e0;delete p.cz;delete p.sg}
 // yaz: sözleşmeler, kiralıklar, emeklilik
 G.setS={};G.gy={};G.ist=null;const giden=[],gelen=[];G.sezon++;G.hafta=0;G.kp=null;
 for(const p of Object.values(G.oy)){if(p.kir){if(p.t===k)giden.push(p.n+' (kiralık bitti)');if(!p.ev||!G.tk[p.ev]){delete G.oy[p.i];continue}p.t=p.ev;p.kir=0;p.ev=null;p.op=0;p.sns=null}const y=yas(p);if(y>=36&&rnd()<(y-34)*.24){if(p.t===k)giden.push(p.n+' (futbolu bıraktı)');delete G.oy[p.i];continue}
  if(p.on){if(onGecis(p))gelen.push(p.n)}else if(p.t&&p.sz<=G.sezon){if(p.t===k){giden.push(p.n+' (sözleşmesi bitti)');p.t=null}else if(p.ca<G.tk[p.t].rep-9&&y>23||rnd()<(p.ca>=G.tk[p.t].rep?.04:.12))p.t=null;else{p.sz=G.sezon+ri(1,4);p.maas=yuv(maasBek(p)*(.9+rnd()*.25))}}
  else if(!p.t&&(y>33||rnd()<.45)){delete G.oy[p.i];continue}
  p.st=bosSt();p.frm=[];p.sari=0;p.ceza=0;p.yc=0;p.sak=Math.max(0,p.sak-10);p.kon=100;p.mor=Math.round(p.mor*.5+37)}
 const ayr=akdSezon();
 // düşen-çıkan
 const cik=ligGecis({...DB.s,[eu]:sr},k);ulkeAyar();if(G.ulke!==eu)oz.yuk=1;oz.cik=cik.map(tAd);
 for(const t of G.lig){const n=t===k?0:2;for(let i=0;i<n;i++)gencU(t,ri(42,54)+Math.round((G.tk[t].rep-66)*.3),16,18);
  const l=kadro(t);for(const m of SIRA){const g=m==='GK'?2:m==='CB'?4:2;if(t!==k||!l.some(p=>p.pos[0]===m))for(let e=l.filter(p=>p.pos.includes(m)).length;e<g;e++){const f=Object.values(G.oy).filter(p=>!p.t&&p.pos[0]===m&&!istemez(p,t)).sort((a,b)=>b.ca-a.ca)[0];if(f){f.t=t;f.sz=G.sezon+ri(1,3)}else gencU(t,Math.round(G.tk[t].rep-ri(2,9)),19,27,[m])}}
  if(t!==k){const f=kadro(t).sort((a,b)=>a.ca-b.ca);let fz=f.length-34;for(const p of f){if(fz--<=0)break;p.t=null}}
  const M=topla(kadro(t),p=>p.maas),tk=G.tk[t];tk.maasB=maasSinir(M,tk.butce);tk.gelir=Math.max(tk.gelir*.97,M*.84/TUR)}
 for(const t of YD()){const T=G.tk[t],l=kadro(t);T.butce=yuv(Math.exp((T.rep-62)/6.5)*1.7);for(let e=Math.max(2,25-l.length);e>0;e--){const m=l.filter(p=>p.pos[0]==='GK').length<2?'GK':sec(SIRA),p=T.yd?yabanciGenc(t,T.rep-ri(4,15),[m],T.yd):genc(t,Math.round(T.rep-ri(4,15)),17,24,[m]);l.push(p)}l.sort((a,b)=>a.ca-b.ca).slice(0,Math.max(0,l.length-26)).forEach(p=>p.t=null)}
 /* kulüpsüzlerin en iyileri kalır, gerisi futboldan çekilir (kayıt şişmesin) */
 {const tut=new Set([...G.goz,...G.takip,...Object.keys(G.anlasma).map(Number)]);Object.values(G.oy).filter(p=>!p.t&&!p.on&&!p.ev&&!tut.has(p.i)).sort((a,b)=>b.ca-a.ca).slice(450).forEach(p=>{delete G.oy[p.i]})}
 for(const b of G.borc){const x=b.kalan/b.yil,T=G.tk[k];T.butce=Math.max(0,yuv(T.butce-x));T.kasa-=x;b.kalan-=x;b.yil--}G.borc=G.borc.filter(b=>b.yil>0);primKes(PR,k);
 G.gor={};G.goz=G.goz.filter(i=>G.oy[i]);G.takip=G.takip.filter(i=>G.oy[i]);G.posta=[];G.giden=giden;G.hedef=siraTahmin(k);G.fik=fikstur(G.lig,ligDv(G.ulke));G.anlasma={};DB.s[eu]=sr;DB.kz[UST[eu]||eu]=kt.K;G.kb={s:DB.s,kz:DB.kz,el:kt.EL,ecl:kt.ECL};kupaKur(G.kb);G.tak.xi=enIyi11(k,G.tak.d).map(p=>p?p.i:0);
 if(!G.kovuldu)postaAt(`${G.sezon}-${String(G.sezon+1).slice(2)} sezonu başlıyor`,`Yeni hedef: ${hedefYazi()}. Transfer bütçen ${para(G.tk[k].butce)}.`+(giden.length?' Ayrılanlar: '+giden.join(', ')+'.':'')+(gelen.length?' Ön sözleşmeyle gelenler: '+gelen.join(', ')+'.':'')+(ayr.length?' Altyapıdan ayrılanlar: '+ayr.join(', ')+'.':''));
 const av=G.kp.av.find(x=>x[0]===k);if(!G.kovuldu&&av)postaAt('Bu sezon Avrupa’dayız',`${av[3]} hakkıyla ${TN[av[1]]} ${av[2]==='L'?'lig aşamasına doğrudan katılıyoruz':TURAD[av[2]].toLocaleLowerCase('tr')+'ndan başlıyoruz. Rakip '+rakipK(G.kp.T[av[1]].k[av[2]])}.`,{y:'lig',g:av[1]});
 if(!G.kovuldu){ekpSezon();for(const n of efy)postaAt(n+' kulüp efsanesi oldu',`${n}, senin döneminde yaptıklarıyla ${tAd(k)} efsaneleri arasına girdi.`,{y:'kulup',g:'h'})}primPosta(PR);siradaki();isSezon(fk,rp);return oz}
