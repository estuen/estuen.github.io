// KULÜBE transfer kuralları (2. bölüm): serbest kalma bedeli, ön sözleşme, kulüplere önerme, kadro ihtiyacı, öneriler.
const karma=(p,z)=>((p.i*48271+(p.sz||0)*7919+z*104729)%1000)/1000;
/* serbest kalma bedeli: sözleşme süresince sabit, bizim oyuncularda yalnız biz koyduysak var */
function fesih(p){if(!p.t||p.kir)return 0;if(p.fes)return p.fes;if(p.t===G.kulup)return 0;const yd=(G.tk[p.t]||{}).yd;if(yd!=='İspanya'&&karma(p,1)>=(yd==='Portekiz'?.6:.2))return 0;const y=yas(p),c=62+8.2*Math.log(Math.max(.02,p.maas)/.35);return yuv(.9*Math.exp((c-60)/6.3)*(y<=24?1.5:y<=28?1.1:y<=31?.7:.4)*(1.4+karma(p,2)))}
const FES=[[0,'Olmasın',0],[1.5,'Değerinin 1,5 katı',.1],[2,'Değerinin 2 katı',.06],[3,'Değerinin 3 katı',.03]];
const fesIn=f=>(FES.find(x=>x[0]===+f)||FES[0])[2];
function fesihOde(pid){const p=G.oy[pid],f=fesih(p),tk=G.tk[G.kulup];if(!f)return{y:'Serbest kalma bedeli yok.'};if(!pencere())return{y:'Transfer dönemi kapalı.'};const z=istemez(p,G.kulup);if(z)return{y:z};if(kapali(pid))return{y:'Menajer şu an görüşmek istemiyor.'};if(f>tk.butce)return{y:'Transfer bütçen serbest kalma bedeline yetmiyor.'};G.anlasma[pid]={b:f,fes:1,h:G.hafta};return{ok:1}}
/* ön sözleşme: son yarı yılında olan oyuncu sezon sonunda bedelsiz gelir */
const onOlur=p=>p.t&&p.t!==G.kulup&&!p.kir&&!p.on&&p.sz===G.sezon+1&&G.hafta>=penH()[1]&&G.hafta<TUR;
/* sezon sonunda ön sözleşmeliyi yeni kulübüne geçirir */
function onGecis(p){const o=p.on;p.on=null;if(!o||!G.tk[o.k])return 0;const v=new Set(kadro(o.k).map(q=>q.no));if(!p.no||v.has(p.no)){let n=2;while(v.has(n))n++;p.no=n}p.t=o.k;p.sz=G.sezon+o.yil;p.maas=o.maas;p.rol=o.rol;p.fes=o.fes;smKoy(p,o.sm);p.liste=0;p.bil=100;return o.k===G.kulup}
function ilgilenen(p){if(!p.t||p.kir)return[];const z=G.sezon*40+(G.hafta>>1);return rakipler(p).map((t,i)=>[((p.i*31+i*7907+z*613)%997)/997,t]).filter(x=>x[0]<.35).sort((a,b)=>a[0]-b[0]).slice(0,3).map(x=>x[1])}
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
