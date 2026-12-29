// KULÜBE transfer kuralları (2. bölüm): serbest kalma bedeli, ön sözleşme, kulüplere önerme, kadro ihtiyacı, öneriler.
const karma=(p,z)=>((p.i*48271+(p.sz||0)*7919+z*104729)%1000)/1000;
/* serbest kalma bedeli: sözleşme süresince sabit, bizim oyuncularda yalnız biz koyduysak var */
function fesih(p){if(!p.t||p.kir)return 0;if(p.fes)return p.fes;if(p.t===G.kulup)return 0;const yd=(G.tk[p.t]||{}).yd;if(yd!=='İspanya'&&karma(p,1)>=(yd==='Portekiz'?.6:.2))return 0;const y=yas(p),c=62+8.2*Math.log(Math.max(.02,p.maas)/.35);return yuv(.9*Math.exp((c-60)/6.3)*(y<=24?1.5:y<=28?1.1:y<=31?.7:.4)*(1.4+karma(p,2)))}
const FES=[[0,'Olmasın',0],[1.5,'Değerinin 1,5 katı',.1],[2,'Değerinin 2 katı',.06],[3,'Değerinin 3 katı',.03]];
const fesIn=f=>(FES.find(x=>x[0]===+f)||FES[0])[2];
function fesihOde(pid){const p=G.oy[pid],f=fesih(p),tk=G.tk[G.kulup];if(!f)return{y:'Serbest kalma bedeli yok.'};if(!pencere())return{y:'Transfer dönemi kapalı.'};const z=istemez(p,G.kulup);if(z)return{y:z};if(kapali(pid))return{y:'Menajer şu an görüşmek istemiyor.'};if(f>tk.butce)return{y:'Transfer bütçen serbest kalma bedeline yetmiyor.'};G.anlasma[pid]={b:f,fes:1,h:G.hafta};return{ok:1}}
/* ön sözleşme: son yarı yılında olan oyuncu sezon sonunda bedelsiz gelir */
const onOlur=p=>p.t&&p.t!==G.kulup&&!p.kir&&!p.on&&p.sz===G.sezon+1&&G.hafta>=penH()[1]&&G.hafta<TUR;
function onSoz(pid,m){const p=G.oy[pid],k=G.kulup,tk=G.tk[k];if(!onOlur(p))return{y:'Bu oyuncuyla ön sözleşme yapılamaz.'};const z=istemez(p,k);if(z)return{y:z};if(kapali(pid))return{y:'Menajer şu an görüşmek istemiyor.'};
 m.imza=Math.max(0,+m.imza||0);if(m.imza>tk.butce)return{y:'Transfer bütçen imza parasına yetmiyor.'};const i=yuv(oyuncuIster(p,k,m)*1.06),v=(+m.maas||0)+m.imza/m.yil*.9;
 if(v<i*.985){const g=gorus(pid);if(--g.ms<=0){g.ms=3;g.kap=G.sezon*100+G.hafta+3;return{y:`${p.n} menajeri görüşmeyi bitirdi.`}}return{y:`Menajeri yıllık ${para(i)} istiyor. Bonservis ödenmediği için beklentisi biraz yüksek.`,s:yuv(Math.max(.01,i-m.imza/m.yil*.9))}}
 const bos=maasPay(k)+topla(kadro(k).filter(q=>q.sz===G.sezon+1&&!q.kir),q=>q.maas)-topla(Object.values(G.oy).filter(q=>q.on&&q.on.k===k),q=>q.on.maas);if(+m.maas>bos)return{y:`Gelecek sezon için boş maaş payın ${para(Math.max(0,bos))}. Bu maaşa yetmiyor.`};
 tk.butce-=m.imza;tk.kasa-=m.imza;p.on={k,maas:yuv(+m.maas),yil:m.yil,rol:m.rol,fes:m.fes?yuv(deger(p)*m.fes):0};p.ozl=1;delete G.gor[pid];postaAt('Ön sözleşme: '+p.n,`Sezon sonunda ${tAd(p.t)} takımından bedelsiz geliyor. ${m.yil} yıl, yıllık ${para(p.on.maas)}.`,{o:p.i});return{ok:1}}
/* sezon sonunda ön sözleşmeliyi yeni kulübüne geçirir */
function onGecis(p){const o=p.on;p.on=null;if(!o||!G.tk[o.k])return 0;const v=new Set(kadro(o.k).map(q=>q.no));if(!p.no||v.has(p.no)){let n=2;while(v.has(n))n++;p.no=n}p.t=o.k;p.sz=G.sezon+o.yil;p.maas=o.maas;p.rol=o.rol;p.fes=o.fes;p.liste=0;p.bil=100;return o.k===G.kulup}
/* bilgi seviyesine göre istenen bedel tahmini */
function tahminB(p){const s=istenen(p),e=.04+(100-bilgi(p))/260,k=(karma(p,5)-.5)*e;return[yuv(s*(1+k-e)),yuv(s*(1+k+e))]}
function ilgilenen(p){if(!p.t||p.kir)return[];const z=G.sezon*40+(G.hafta>>1);return rakipler(p).map((t,i)=>[((p.i*31+i*7907+z*613)%997)/997,t]).filter(x=>x[0]<.35).sort((a,b)=>a[0]-b[0]).slice(0,3).map(x=>x[1])}
/* oyuncuyu istediğin bedelle kulüplere öner */
function oner(pid,f){const p=G.oy[pid],k=G.kulup,z=G.sezon*100+G.hafta;if(!pencere())return{y:'Transfer dönemi kapalı.'};if(p.kir)return{y:'Kiralık oyuncu satılamaz.'};if(!(f>0))return{y:'Bir bedel yaz.'};if(kadro(k).length<=16)return{y:'Kadron çok dar.'};if(p.onr&&z-p.onr<1)return{y:'Bu hafta zaten önerdin. Haftaya yeniden dene.'};p.onr=z;
 const v=deger(p),a=[...G.lig,...YD()].filter(t=>t!==k&&p.ca>G.tk[t].rep-5&&p.ca<G.tk[t].rep+9&&G.tk[t].butce>Math.min(f,v)*.7&&!G.posta.some(x=>x.tk&&!x.ok&&x.tk.p===pid&&x.tk.k===t)&&kadro(t).length<38&&!istemez(p,t)).sort(()=>rnd()-.5).slice(0,4);let n=0;
 for(const t of a){if(rnd()<.35)continue;const m=Math.min(v*(.68+rnd()*.47)*(p.sz===G.sezon+1?.8:1),G.tk[t].butce);if(m<Math.min(f*.7,v*.9))continue;const b=yuv(Math.min(f,m));postaAt('Transfer teklifi: '+p.n,`${tAd(t)}${yurtDisi(t)?` (${ulkesi(t)})`:''}, önerdiğin ${p.n} için ${para(b)} veriyor.${b>=yuv(f)*.99?' İstediğin bedeli karşılıyor.':''}`,{tk:{p:pid,b,k:t,h:G.hafta,mx:yuv(Math.max(b,m*1.04))}});if(++n>=3)break}
 return n?{ok:1,n}:{y:`Bu fiyata ilgilenen çıkmadı. Değeri ${para(v)}, bedeli düşürmeyi ya da haftaya yeniden denemeyi düşün.`}}
/* gelen teklife karşı fiyat */
function karsiT(id,f){const m=G.posta.find(x=>x.id===id),t=m&&m.tk;if(!t||m.ok)return'';if(!(f>0))return'Bir bedel yaz.';if(f<=t.b)return'Zaten daha fazlasını veriyorlar.';if(!t.mx)t.mx=yuv(t.b*(1.03+rnd()*.32));t.pz=(t.pz||0)+1;
 if(f<=t.mx){t.b=yuv(f);m.m+=` ${para(t.b)} isteğini kabul ettiler.`;return`${para(t.b)} için anlaştılar. Onaylarsan satış tamam.`}
 if(t.pz>=3||f>t.mx*1.6||(f>t.mx*1.2&&rnd()<.4)){m.ok=1;m.son='Kulüp isteğini yüksek buldu ve çekildi.';return m.son}t.b=yuv(Math.max(t.b,t.b+(t.mx-t.b)*.7));m.m+=` Yeni teklifleri ${para(t.b)}.`;return`O kadar vermiyorlar. Yeni teklifleri ${para(t.b)}.`}
/* bizim oyuncuların serbest kalma bedelini ödeyenler */
function fesihBak(){if(!pencere())return;for(const p of kadro(G.kulup)){if(!p.fes||p.kir||rnd()>.1)continue;const v=deger(p);if(p.fes>v*1.9)continue;const a=[...G.lig,...YD()].filter(t=>t!==G.kulup&&G.tk[t].butce>=p.fes&&p.ca>=G.tk[t].rep-3&&p.ca<=G.tk[t].rep+8&&!istemez(p,t));if(!a.length)continue;const t=sec(a),f=p.fes,n=p.n;tasi(p,t,f);p.sz=G.sezon+4;for(const m of G.posta)if(m.tk&&!m.ok&&m.tk.p===p.i){m.ok=1;m.son='Oyuncu artık kadroda değil.'}postaAt('Serbest kalma bedeli ödendi: '+n,`${tAd(t)} sözleşmedeki ${para(f)} bedeli ödedi ve ${n} ile anlaştı. Bütçene ${para(f*.7)} eklendi.`,{o:p.i})}}
/* dizilişe göre kadro ihtiyacı */
function ihtiyac(){const l=kadro(G.kulup),n={},r=G.tk[G.kulup].rep;for(const x of dizi())n[x[0]]=(n[x[0]]||0)+1;return SIRA.filter(m=>n[m]).map(m=>{const c=l.filter(p=>p.pos.includes(m)).sort((a,b)=>b.ca*alisk(b,m)-a.ca*alisk(a,m)),q=c.slice(0,n[m]),o=q.length?topla(q,p=>p.ca)/q.length:0,ns=[];let d=0;
 if(c.length<n[m]){d=3;ns.push('Oyuncu eksik')}else{if(o<r-3){d=2;ns.push('İlk 11 zayıf')}if(c.length<n[m]*2){d=Math.max(d,1);ns.push('Yedek az')}}
 if(q.some(p=>yas(p)>=33)){d=Math.max(d,1);ns.push('Yaşlanıyor')}if(q.some(p=>p.sz===G.sezon+1&&!p.kir)){d=Math.max(d,1);ns.push('Sözleşme bitiyor')}if(q.some(p=>p.kir)){ns.push('Kiralık')}return{m,n:n[m],c,o,d,ns}})}
const orT=p=>{const g=gucAr(p);return(g[0]+g[1])/2},potT=p=>p.pa+((p.i*37)%7-3)*(100-bilgi(p))/60;
/* gözlemci önerileri */
function oneriler(m,tip){const k=G.kulup,r=G.tk[k].rep,B=G.tk[k].butce,mp=maasPay(k)+B/ORAN,en=kadro(k).filter(p=>p.pos.includes(m)).map(p=>p.ca).sort((a,b)=>b-a)[0]||r-4,O=[];
 for(const p of Object.values(G.oy)){if(p.t===k||p.ev===k||p.kir||p.on||!p.pos.includes(m))continue;const o=orT(p),y=yas(p);if(tip==='genc'?y>21||potT(p)<r+1||o<r-16:o<(tip==='ilk'?en-3:en-7)||o>r+9)continue;if(tip==='bedava'&&p.t&&!(p.sz===G.sezon+1&&G.hafta>=penH()[1]))continue;
  if(tip!=='bedava'&&!p.t)continue;if(tip==='kira'?0:p.t&&tip!=='bedava'&&Math.min(tahminB(p)[0],fesih(p)||1e9)>B)continue;if(p.maas>mp*1.1)continue;O.push([(tip==='genc'?potT(p)+o*.3:o)-(tip==='ilk'?Math.max(0,y-29)*.8+deger(p)/Math.max(5,B)*3:0),p])}
 O.sort((a,b)=>b[0]-a[0]);const out=[];for(const [,p] of O.slice(0,70)){if(istemez(p,k)||(tip==='kira'&&kiraOlur(p)))continue;out.push(p);if(out.length>=12)break}return out}
/* oyuncu bizde kaçıncı olurdu */
function bizdeYer(p){const m=p.pos[0],n=kadro(G.kulup).filter(q=>q!==p&&q.pos.includes(m)&&q.ca*alisk(q,m)>orT(p)).length+1,y=dizi().filter(x=>x[0]===m).length;return{m,n,ilk:n<=y}}
/* kaç hafta sonra kapanır ya da açılır */
const pencereH=()=>{const [a,b,c]=penH(),h=G.hafta;return h<a?a-h:h<b?b-h:h<c?c-h:0};
