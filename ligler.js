// Ligler: otuz lig. Etkin ülke G.ulke (G.lig, G.fik, G.alt); diğerleri G.dl[ülke]={l,alt,fik,g:goller,h:oynanan hafta}. Veri: lig.js
const LSIRA=['Türkiye','İngiltere','İspanya','İtalya','Almanya','Fransa','Hollanda','Portekiz','Belçika','İskoçya','Yunanistan','Avusturya','İsviçre','Danimarka','Norveç','İsveç','Polonya','Çekya','Hırvatistan','Sırbistan','Romanya','Ukrayna','Azerbaycan','Suudi Arabistan','Brezilya','Arjantin','ABD','Japonya','Türkiye 2','İngiltere 2'];
/* alt ligi de oyunda olan ülkeler: üst lig -> alt lig ve tersi. Alt ligdeki kulübün ülkesi 'Türkiye 2' gibi yazılır, ekranda ulA ile gösterilir */
const IKI={Türkiye:'Türkiye 2',İngiltere:'İngiltere 2'},UST={'Türkiye 2':'Türkiye','İngiltere 2':'İngiltere'},DIS=['Suudi Arabistan','Brezilya','Arjantin','ABD','Japonya'];
const ulA=u=>String(u).replace(/ 2$/,''),trU=u=>ulA(u)==='Türkiye',avrU=u=>!UST[u]&&!DIS.includes(u);
const LGRUP=[['Büyük ligler',LSIRA.slice(0,6)],['Avrupa',LSIRA.slice(6,23)],['Dünya',DIS],['Alt ligler',LSIRA.slice(28)]];
/* lig seçme kutusu */
const ligSec=(id,s,c)=>`<label class="alan lgs">Lig<select id="${id}" data-c="${c}">${LGRUP.map(g=>`<optgroup label="${g[0]}">${g[1].filter(u=>!c||c!=='du'||u!==G.ulke).map(u=>`<option value="${u}" ${u===s?'selected':''}>${UB[u].lig}${UB[u].lig.includes(ulA(u))?'':` (${ulA(u)})`}</option>`).join('')}</optgroup>`).join('')}</select></label>`;
/* pen: ilk dönem biter, ara dönem açılır, ara dönem kapanır (hafta) */
const UB={Türkiye:{lig:'Süper Lig',kupa:'Türkiye Kupası',dus:3,iki:1,pen:[5,17,22]},İngiltere:{lig:'Premier Lig',kupa:'FA Cup',dus:3,iki:0},İspanya:{lig:'La Liga',kupa:'Kral Kupası',dus:3,iki:1},İtalya:{lig:'Serie A',kupa:'İtalya Kupası',dus:3,iki:1},Almanya:{lig:'Bundesliga',kupa:'Almanya Kupası',dus:2,iki:0},Fransa:{lig:'Ligue 1',kupa:'Fransa Kupası',dus:2,iki:0},
Hollanda:{lig:'Eredivisie',kupa:'Hollanda Kupası',dus:2},Portekiz:{lig:'Portekiz Ligi',kupa:'Portekiz Kupası',dus:2,iki:1},Belçika:{lig:'Belçika Pro Lig',kupa:'Belçika Kupası',dus:2},İskoçya:{lig:'İskoçya Premiership',kupa:'İskoçya Kupası',dus:1,dv:3},Yunanistan:{lig:'Yunanistan Süper Ligi',kupa:'Yunanistan Kupası',dus:2,iki:1},Avusturya:{lig:'Avusturya Bundesliga',kupa:'Avusturya Kupası',dus:1,dv:3},İsviçre:{lig:'İsviçre Süper Ligi',kupa:'İsviçre Kupası',dus:1,dv:3},Danimarka:{lig:'Danimarka Süper Ligi',kupa:'Danimarka Kupası',dus:2,dv:3},Norveç:{lig:'Eliteserien',kupa:'Norveç Kupası',dus:2},İsveç:{lig:'Allsvenskan',kupa:'İsveç Kupası',dus:2},Polonya:{lig:'Ekstraklasa',kupa:'Polonya Kupası',dus:3},Çekya:{lig:'Çekya 1. Ligi',kupa:'Çekya Kupası',dus:1},Hırvatistan:{lig:'Hırvatistan 1. Ligi',kupa:'Hırvatistan Kupası',dus:1,dv:4},Sırbistan:{lig:'Sırbistan Süper Ligi',kupa:'Sırbistan Kupası',dus:2},Romanya:{lig:'Romanya 1. Ligi',kupa:'Romanya Kupası',dus:2},Ukrayna:{lig:'Ukrayna Premier Ligi',kupa:'Ukrayna Kupası',dus:2},Azerbaycan:{lig:'Azerbaycan Premyer Ligi',kupa:'Azerbaycan Kupası',dus:1,dv:3},
'Suudi Arabistan':{lig:'Suudi Pro Lig',kupa:'Kral Kupası (Suudi)',dus:3},Brezilya:{lig:'Brezilya Serie A',kupa:'Brezilya Kupası',dus:4},Arjantin:{lig:'Arjantin 1. Ligi',kupa:'Arjantin Kupası',dus:2,dv:1},ABD:{lig:'MLS',kupa:'ABD Açık Kupası',dus:0,dv:1},Japonya:{lig:'J1 Ligi',kupa:'İmparator Kupası',dus:3},
'Türkiye 2':{lig:'TFF 1. Lig',kupa:'Türkiye Kupası',dus:4},'İngiltere 2':{lig:'Championship',kupa:'FA Cup',dus:3}};
const ligDv=u=>UB[u].dv||2;
const ub=()=>UB[G.ulke||'Türkiye'];
/* hafta sonları: ilk gün, atlananlar, eklenen hafta içleri */
const HSB={İngiltere:['2026-08-22',[],['2026-12-30','2027-02-03']],İspanya:['2026-08-15',['2026-12-26'],['2026-12-02','2027-02-03']],İtalya:['2026-08-22',['2026-12-26'],['2026-10-28','2027-01-06','2027-02-03']],Almanya:['2026-08-29',['2026-12-26','2027-01-02'],['2027-02-03']],Fransa:['2026-08-22',['2026-12-26','2027-01-02'],[]]};
const ligTk={};
function ligT(u){if(u==='Türkiye')return LIG0.t;if(ligTk[u])return ligTk[u];if(!HSB[u])return ligTk[u]=ligT0(u);const [b,at,ek]=HSB[u],A=['2026-09-26','2026-10-03','2026-11-14','2027-03-27',...at],o=[...ek];for(let d=isoD(b);Dis(d)<='2027-05-22';d.setDate(d.getDate()+7))if(!A.includes(Dis(d)))o.push(Dis(d));return ligTk[u]=o.sort()}
/* tarihi elle yazılmamış ligler: maç sayısı kadar hafta sonu, yetmezse kupaya değmeyen hafta içleri */
function ligT0(u){const n=(LB_VERI[u].l.length-1)*ligDv(u),A=['2026-09-26','2026-10-03','2026-11-14','2027-03-27'],c=[],h=['2026-09-23','2026-10-21','2026-11-04','2027-04-07','2026-12-30','2027-01-20','2027-02-17','2027-03-17','2027-04-28','2026-08-26','2026-12-09'];
 for(let d=isoD('2026-08-15');Dis(d)<='2027-05-22';d.setDate(d.getDate()+7)){const x=Dis(d);if(!A.includes(x)&&(n>37||x!=='2026-12-26'&&x!=='2027-01-02'))c.push(x)}
 return n>c.length?c.concat(h.slice(0,n-c.length)).sort():Array.from({length:n},(_,i)=>c[Math.round(i*(c.length-1)/(n-1))])}
function penH(){const b=ub();if(b.pen)return b.pen;const t=ligT(G.ulke),f=x=>t.findIndex(d=>d>x);return b.pen=[f('2026-09-05'),f('2027-01-01'),f('2027-02-03')]}
/* veri sırası -> kulüp kodu */
const ykA=i=>YK_VERI[i][4]||'Y'+i,YK0=164;/* YK0: ilk altı ligle gelen kulüp sayısı */
/* ikinci lig takımları: kadrosu olmayanlar Z numarası alır (sıra değişmesin, kayıtlar numaraya bağlı) */
const ZK={},ZL={};{let n=0;for(const u of LSIRA.slice(1))ZL[u]=LB_VERI[u].z.map(x=>{if(typeof x[0]==='number')return ykA(x[0]);const k='Z'+n++;ZK[k]={ad:x[0],rep:x[1],r1:x[2],r2:x[3],stat:x[4],kap:x[5],yd:u,kad:UST[u]?3:2,alt:1};return k})}
const ZESK=ZL['İngiltere'];ZL['Türkiye 2']=Object.keys(KTK).filter(k=>KTK[k][1]===3);for(const u in IKI)ZL[u]=LB_VERI[IKI[u]].l.map(x=>ykA(x[0]));
const ulkesi=k=>{const t=G.tk[k];return(t?t.yd:ZK[k]&&ZK[k].yd)||'Türkiye'};
const yerli=k=>ulkesi(k)===(G.ulke||'Türkiye'),yab=k=>!trU(ulkesi(k)),gR=k=>G.tk[k].rep+(yab(k)?OLCEK:0);
const yurtDisi=k=>!!(k&&G.tk[k]&&!yerli(k));
/* etkin ülke dışındaki, kadrosu olan kulüpler */
function YD(){const tr=G.dl&&G.dl['Türkiye'],u=G.ulke||'Türkiye';return Object.keys(G.tk).filter(k=>{const t=G.tk[k];return t.yd?t.yd!==u&&!t.alt:!!tr&&tr.l.includes(k)})}
/* Avrupa kupalarına girebilen yabancı kulüpler */
const YDA=()=>YD().filter(k=>avrU(ulkesi(k)));
const ligL=k=>G.lig.includes(k)?G.lig:(G.dl[ulkesi(k)]||{l:[]}).l;
/* etkin lige göre adlar, hafta sayısı, kupa takvimi */
const TKTR=TK.K,TKYB={T5:TKTR.T5,S16:TKTR.S16,CF:TKTR.CF,YF:TKTR.YF,F:TKTR.F};let ligFark=0;
function ulkeAyar(){const b=ub();TUR=(G.lig.length-1)*ligDv(G.ulke||'Türkiye');TN.LIG=b.lig;TN.K=b.kupa;TK.K=trU(G.ulke)?TKTR:TKYB;olS=0;ligFark=G.ulke==='Türkiye'?0:topla(G.lig,k=>G.tk[k].rep)/G.lig.length-70}
/* dv: herkes herkesle kaç kez oynar */
function fikstur(l,dv=2){const t=[...l].sort(()=>rnd()-.5),n=t.length,f=[];for(let r=0;r<n-1;r++){const w=[];for(let i=0;i<n/2;i++){const a=t[i],b=t[n-1-i];w.push((i?i%2:r%2)?[a,b,null,null]:[b,a,null,null])}f.push(w);t.splice(1,0,t.pop())}return Array.from({length:dv},(_,z)=>f.map(w=>w.map(m=>z%2?[m[1],m[0],null,null]:[m[0],m[1],null,null]))).flat()}
const ligKur=u=>{const l=LB_VERI[u].l.map(x=>ykA(x[0]));return{l,alt:[...ZL[u]],fik:fikstur(l,ligDv(u)),g:{},h:0}};
function ligBilgi(){for(const u in LB_VERI)for(const x of LB_VERI[u].l.concat(LB_VERI[u].z))if(typeof x[0]==='number'&&G.tk[ykA(x[0])])Object.assign(G.tk[ykA(x[0])],{stat:x[1],kap:x[2],td:x[3]})}
/* diğer ligler bu tarihe kadar oynanır */
function digerLig(d){let I;for(const u in G.dl||{}){const L=G.dl[u],t=ligT(u);while(L.h<L.fik.length&&kay(t[L.h])<=d){I=I||kadrolar();for(const m of L.fik[L.h]){const M=hizliMac({h:m[0],d:m[1],c:'LIG'},I);m[2]=M.sk[0];m[3]=M.sk[1];for(const o of M.ol)if(o.p)L.g[o.p]=(L.g[o.p]||0)+1}L.h++}}}
/* kupa ya da Avrupa maçı günü oynandı mı */
function bitmis(e){const T=G.kp.T[e.c];if(e.c==='LIG')return e.h<G.hafta;if(e.c==='KURA')return G.kp.T.CL.m.length>0;if(e.t==='L')return!!T.m[e.n]&&T.m[e.n].every(m=>m[3]!=null);const l=T.k[e.t];return!!l&&l.length>0&&l.every(r=>r.s.length>e.l)}
/* takvimi verilen güne kadar hızlı oynatır (ülke değişince) */
function ileri(d){const K=G.kp,E=olaylar(),gv=G.guven,ps=[...G.posta],kr={...G.kariyer};let I;for(K.i=0;K.i<E.length&&E[K.i].d<=d;K.i++){const e=E[K.i];if(e.c==='LIG'||bitmis(e))continue;if(e.c==='KURA'){for(const c of AVR)lpKura(c);kuraHaber();continue}const l=evMac(e);if(l.length){I=I||kadrolar();olayYaz(e,l,l.map(m=>hizliMac(m,I)))}}G.guven=gv;G.posta=ps;G.kariyer=kr;K.gd=d}
/* ulusal kupa: Türkiye dışında 32 takım (küçük ülkede 16). Alt ligdeysek üst ligin takımları da var */
function kupaUlusal(sira){const K=G.kp,u=UST[G.ulke],L1=u?G.dl[u].l:G.lig,L2=u?G.lig:G.alt;K.T.K={k:{},g:{}};K.bek={};const a=[...L2].sort((x,y)=>(y===G.kulup)-(x===G.kulup)||gucT(y)-gucT(x)),st=u?[...L1].sort((x,y)=>gucT(y)-gucT(x)):[...sira.filter(k=>L1.includes(k)),...L1.filter(k=>!sira.includes(k))];K.sr=[...st,...a];const h=[...L1,...a],b=h.length>=32;K.T.K.k[b?'T5':'S16']=kuraK((b?h:K.sr).slice(0,b?32:16))}
/* kulüp değişince etkin ülke değişir: eski lig arkada devam eder */
function ulkeGec(u){const o=G.ulke,N=G.dl[u],g={};for(const k of G.lig)for(const p of kadro(k))if(p.st.g)g[p.i]=p.st.g;
 G.dl[o]={l:G.lig,alt:G.alt,fik:G.fik,g,h:G.hafta};delete G.dl[u];G.ulke=u;G.lig=N.l;G.alt=N.alt;G.fik=N.fik;G.hafta=N.h;ulkeAyar();
 for(const k of G.lig){const T=G.tk[k],l=kadro(k).sort((a,b)=>b.ca-a.ca),M=topla(l,p=>p.maas);T.maasB=Math.max(T.maasB,maasSinir(M,T.butce));T.gelir=M*.86/TUR;if(N.h)l.forEach((p,i)=>{const s=bosSt();s.m=Math.min(N.h,Math.round(N.h*(i<11?.86:i<16?.45:.12)));s.g=N.g[p.i]||0;if(s.g>s.m*2)s.m=Math.min(N.h,s.g);s.a=p.pos[0]==='GK'?0:poi(.001+s.m*gW[p.pos[0]]*.018);s.r=s.m*kis(6.6+(p.ca-T.rep)*.02+(s.m?s.g/s.m*.6:0),5.8,7.9);p.st=s})}
 if(!G.kp)return;const d=G.kp.gd,ps=[...G.posta];
 if(G.sezon>2026&&!G.kp.T.CL.m.length)kupaKur(G.kb);else{for(const c of AVR)G.kp.lp[c]=G.kp.T[c].p.flat().filter(yerli);trU(u)?kupaTR(G.kb):kupaUlusal([...G.lig].sort((a,b)=>G.tk[b].rep-G.tk[a].rep))}
 ileri(d);digerLig(d);G.posta=ps}
/* bir ligin tablosu */
const ligTablo=u=>u===G.ulke?puan():puanL(G.dl[u].l,G.dl[u].fik,UB[u].iki&&G.dl[u].h>=G.dl[u].fik.length);
const ligGol=u=>(u===G.ulke?Object.values(G.oy).filter(p=>p.st.g&&G.lig.includes(p.t)).map(p=>[p,p.st.g]):Object.entries(G.dl[u].g).map(([i,n])=>[G.oy[i],n]).filter(x=>x[0]&&x[0].t)).sort((a,b)=>b[1]-a[1]);
/* sezon sonu: yükselenler. Alt ligi oyundaysa oranın ilk sıraları, değilse kurayla; kadrosu olmayana kadro kurulur */
function cikanlar(u,alt,n,S){if(n<1)return[];if(IKI[u]&&S[IKI[u]])return S[IKI[u]].slice(0,n);const o=[];for(let i=0;i<n;i++)o.push(agirlikli(alt.filter(k=>!o.includes(k)),k=>Math.pow(Math.max(1,gucT(k)-50),2)));
 for(const c of o)if(!G.tk[c]||G.tk[c].alt){const b=tkB(c),t=trU(u);G.tk[c]={yd:u};for(const m of['GK','GK','RB','RB','CB','CB','CB','CB','LB','LB','DM','DM','CM','CM','CM','AM','AM','RW','RW','LW','LW','ST','ST','ST'])t?genc(c,Math.round(b.rep)+ri(-4,4),19,32,[m]):gencU(c,Math.round(b.rep)+ri(-5,3),19,32,[m]).ozl=0;takimKur(c,[b.ad,b.r1,b.r2,b.stat,b.kap,'']);Object.assign(G.tk[c],{yd:u,rep:b.rep})}return o}
/* diğer liglerin sezonunu kapatır: sıralar ve kupa galipleri */
function digerBitir(){digerLig('9999');const s={},kz={},sam={};for(const u in G.dl){const T=ligTablo(u).map(t=>t.k);s[u]=T;sam[u]=T[0];kz[u]=agirlikli(T,k=>Math.pow(T.length-T.indexOf(k),2));
  T.forEach((k,i)=>{const t=G.tk[k];if(t.baz==null)t.baz=t.rep;const b=[...T].sort((x,y)=>G.tk[y].rep-G.tk[x].rep).indexOf(k);t.yr=t.rep+(b-i)*.06-(t.rep-t.baz)*.2});for(const k of T){G.tk[k].rep=G.tk[k].yr;delete G.tk[k].yr}}return{s,kz,sam}}
/* bir sezondur ikinci ligde olan, sonradan kurulmuş kadroları siler (çıkarsa yeniden kurulur) */
function altSil(alt){const v={};for(const k of alt)if(k!==G.kulup&&G.tk[k]&&(ZK[k]||altK(k)||KTK[k]))v[k]=1;if(!Object.keys(v).length)return;for(const p of Object.values(G.oy))if(v[p.t]){if(p.ev||p.akd||p.on)p.t=null;else delete G.oy[p.i]}for(const k in v)delete G.tk[k]}
/* bütün liglerde düşen ve çıkanlar, yeni fikstürler. S: ülke -> biten sezonun sırası. Kulübümüz yükseldiyse etkin ülke de değişir */
function ligGecis(S,k){const L={...G.dl,[G.ulke]:{l:G.lig,alt:G.alt}},D={},C={},N={},eu=G.ulke;let nu=eu;
 for(const u in L)D[u]=UB[u].dus?S[u].slice(-UB[u].dus):[];for(const u in L)C[u]=cikanlar(u,L[u].alt,UB[u].dus,S);
 for(const u in L){const p=UST[u],c=IKI[u];if(!c)altSil(L[u].alt.filter(x=>!C[u].includes(x)));N[u]={l:L[u].l.filter(x=>!D[u].includes(x)&&!(p&&C[p].includes(x))).concat(C[u],p?D[p]:[])};if(!c)N[u].alt=D[u].concat(L[u].alt.filter(x=>!C[u].includes(x)))}
 for(const u in IKI){N[u].alt=[...N[IKI[u]].l];for(const x of N[u].l){if(u==='Türkiye')delete G.tk[x].yd;else G.tk[x].yd=u}for(const x of N[IKI[u]].l)G.tk[x].yd=IKI[u]}
 if(UST[eu]&&N[UST[eu]].l.includes(k))nu=UST[eu];G.dl={};G.ulke=nu;for(const u of LSIRA)if(u===nu){G.lig=N[u].l;G.alt=N[u].alt}else if(N[u])G.dl[u]={...N[u],fik:fikstur(N[u].l,ligDv(u)),g:{},h:0};return C[UST[eu]||eu]}
/* eski kayda yeni ligler: kulüpler eklenir, geçen haftalar oynanmış sayılır */
function ligGoc(){const f=G.sezon-2026,E=G.ulke==='İngiltere'?G.alt:G.dl['İngiltere'].alt,T=G.ulke==='Türkiye'?G.alt:G.dl['Türkiye'].alt,en=ZL['İngiltere'],zy=k=>{const i=ZESK.indexOf(k);return i<0?k:en[i]};
 const l2={'İngiltere 2':[...new Set(E.map(zy))],'Türkiye 2':[...new Set([...T,...ZL['Türkiye'].filter(k=>!(G.ulke==='Türkiye'?G.lig:G.dl['Türkiye'].l).includes(k))])]},sil=new Set(Object.values(l2).flat().filter(k=>G.tk[k]&&(G.tk[k].alt||altK(k))));
 if(sil.size){for(const p of Object.values(G.oy))if(sil.has(p.t)&&p.t!==G.kulup&&!p.ev)delete G.oy[p.i];for(const k of sil)if(k!==G.kulup)delete G.tk[k]}
 yoS=null;for(let i=YK0;i<YK_VERI.length;i++){const k=ykA(i),u=YK_VERI[i][1];if(!G.tk[k]&&(!UST[u]||l2[u].includes(k)))yurtDisiEkle(i,f)}
 for(const u in UST){for(const k of l2[u])if(!G.tk[k]){const n=G.lig;cikanlar('x',[k],1,{});G.lig=n}for(const k of l2[u])G.tk[k].yd=u;G.dl[u]={l:l2[u],alt:[...ZL[u]],fik:fikstur(l2[u],2),g:{},h:0};if(G.ulke===UST[u])G.alt=[...l2[u]];else G.dl[UST[u]].alt=[...l2[u]]}
 for(const u of LSIRA.slice(6))if(!UST[u])G.dl[u]=ligKur(u);ligBilgi();digerLig(G.kp.gd)}

/* ---- yurt dışından iş ---- */
const ligAd=k=>UB[ulkesi(k)].lig;
function disIs(alt,ust,h){const o=[];for(const u in G.dl){const L=G.dl[u];if(h&&L.h<8)continue;const T=h?ligTablo(u).map(t=>t.k):0;for(const k of L.l){const r=gR(k);if(r<alt||r>ust)continue;if(T&&T.indexOf(k)+1-siraTahmin(k)<3)continue;o.push(k)}}return o}

/* ---- ekran ---- */
function digerC(){const u=LSIRA.includes(UI.du)&&UI.du!==G.ulke?UI.du:G.ulke==='Türkiye'?'İngiltere':'Türkiye',L=G.dl[u],T=ligTablo(u),h=L.h,g=ligGol(u).slice(0,10),n=L.l.length,sn=(G.muze||[]).filter(z=>z.dl&&z.dl[u]).slice(0,5);
 return `${ligSec('dus',u,'du')}<div class="iki genis"><div><h2>${UB[u].lig}, ${h?h+'. hafta':'başlamadı'}</h2>${puanTablo(T,0,1,n-UB[u].dus-1)}</div><div>${h?`<section><h3>Son hafta</h3><table class="mc">${L.fik[h-1].map(m=>satM(m[0],m[1],m[2]+' - '+m[3])).join('')}</table></section><section><h3>Gol krallığı</h3><table>${g.map(([p,x],i)=>`<tr data-a="oyuncu:${p.i}"><td class="ad">${i+1}. ${esc(p.n)} <span class="mv">${esc(tAd(p.t))}</span></td><td><b>${x}</b></td></tr>`).join('')}</table></section>`:'<p class="sol">Lig henüz başlamadı.</p>'}${sn.length?`<section><h3>Son şampiyonlar</h3><table>${sn.map(z=>`<tr><td>${z.s}-${String(z.s+1).slice(2)}</td><td>${esc(tAd(z.dl[u]))}</td></tr>`).join('')}</table></section>`:''}</div></div>`}
/* oyun başlamadan kulüp bilgisi: [ad, renk, renk, güç] */
const onK={};function onTk(k){if(onK[k])return onK[k];const i=/^Y\d/.test(k)?+k.slice(1):YK_VERI.findIndex(x=>x[4]===k),y=!KULUP[k]&&YK_VERI[i],o=y?OYSAY(yoL(i).map(x=>x[6])):OYSAY(OYUNCU_VERI.filter(x=>x[0]===k).map(x=>x[6])),r=y?(y[3]?y[3].split(',').map(c=>'#'+c):YR[i]):[KULUP[k][1],KULUP[k][2]];return onK[k]={ad:y?y[0]:KULUP[k][0],r1:r[0],r2:r[1],g:o,yd:y?1:0}}
function OYSAY(l){l=l.sort((a,b)=>b-a).slice(0,16);return topla(l,x=>x)/16}
const onLig=u=>(u==='Türkiye'?Object.keys(KULUP):LB_VERI[u].l.map(x=>ykA(x[0]))).sort((a,b)=>onTk(b).g-onTk(a).g);
