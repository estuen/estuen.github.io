// KULÜBE maçın sahneleri: dakikalar bekleme ekranında akar, pozisyon olunca saha açılır ve gerçek hızda oynanır.
// Hangi olayın sahne olacağı maçla birlikte belirlenir (o.sah), böylece canlı odada iki taraf da aynı sahneyi görür. rnd'ye dokunmaz.
/* maç özeti gibi: goller, penaltılar, büyük fırsatlar ve tehlikeli top kayıpları gelir; gerisi maçın temposuna göre araya girer.
   Hareketli maçta araları kısalır, durgun maçta uzar. Her devrede en az üç sahne vardır (sahEk eksik kalınca atak anlattırır) */
const SHD=M=>M.uzt?2:M.dk>45?1:0,sahEk=M=>{const d=SHD(M);if(d>1)return 0;const h=M.dk-d*45,n=(M.sy||[0,0,0])[d];return n<3&&h>=[13,25,36][n]};
function sahSec(M,n){if(!M.sr&&!M.dst)return;(M.bh||(M.bh=[])).push(Math.round(M.bas*100)/100);const s=M.bh.length,Y=M.sy||(M.sy=[0,0,0]),T=topla(M.s,q=>yok(q.tak.tempo,1)-1);M.isi=yok(M.isi,0)*.94;for(let j=n;j<M.ol.length;j++){const o=M.ol[j];if(o.h)M.isi+=yok(o.x,.04)}
 const bk=kis(25-M.isi*13-T*2,10,28),ek=sahEk(M);for(let j=n;j<M.ol.length;j++){const o=M.ol[j],k=o.tip==='kirmizi'||o.tip==='sakat',ara=s-yok(M.sn_,-3);if(!k&&(!o.h||o.tip==='atak'&&o.h.a.length<4))continue;
 if(k||o.tip==='gol'||o.tip==='var'||o.h.u==='Penaltı'||o.x>=.29||o.th&&ara>=4||(o.tip==='ofsayt'?!M.ofs_&&M.dk>14&&ara>=bk:ek||ara>=(o.h.st?bk*.6:o.tip==='sut'?bk*(1-1.6*yok(o.x,0)):bk))){o.sah=1;if(k)continue;M.sn_=s;if(o.tip==='ofsayt')M.ofs_=1;Y[SHD(M)]++;return}}}
/* sıradaki olaylardan sahnesi olan */
const hkBul=y=>y.find(o=>o.sah&&o.h);

/* ---- bekleme ekranı: dakika, baskı grafiği, üç sayı, son olay ---- */
const simVar=()=>!!M&&M.dk>0&&!M.bitti&&!HKA.h;
function simC(e){const R=ikiRenk(),r=R.map(q=>parlak(q[0])>=70?q[0]:parlak(q[1])>=70?q[1]:'#a9b0b8'),[a,b]=M.s.map(s=>s.is),t=a.top+b.top||1,L=M.bh||[],N=Math.max(M.uzt?126:96,L.length),G_=M.ol.filter(o=>o.tip==='gol'||o.tip==='kirmizi'),son=M.ol[M.ol.length-1],v=x=>x.toLocaleString('tr-TR'),
 Y=f=>{let p='M0 20';L.forEach((x,i)=>{const y=(L[i-1]||0)*.25+x*.5+yok(L[i+1],x)*.25,h=Math.max(0,f*y);p+=`L${i+.5} ${(20-f*Math.min(19,h*30)).toFixed(1)}`});return p+`L${L.length} 20Z`},
 gl=i=>M.ol.filter(o=>o.tip==='gol'&&o.i===i).slice(-3).map(o=>`${o.dk}'`).join(' '),S_=(ad,x,y,X,Z)=>{const k=x+y?x/(x+y)*100:50;return `<div><small>${ad}</small><b>${X}</b><b>${Z}</b><u><i style="width:${k.toFixed(0)}%"></i></u></div>`};
 e.style.setProperty('--r1',r[0]);e.style.setProperty('--r2',r[1]);e.innerHTML=`<div class="sk1"><span>${arma(M.h,1)}<em>${esc(ucKs(M.h))}</em><small>${gl(0)}</small></span><div><strong>${M.sk[0]}<s>-</s>${M.sk[1]}</strong><time>${M.dk>90&&!M.uzt?'90+'+(M.dk-90):M.dk}'</time></div><span>${arma(M.d,1)}<em>${esc(ucKs(M.d))}</em><small>${gl(1)}</small></span></div>
 <div class="smg_"><svg viewBox="0 0 ${N} 40" preserveAspectRatio="none" role="img" aria-label="Dakika dakika baskı"><path d="${Y(1)}" fill="${r[0]}"/><path d="${Y(-1)}" fill="${r[1]}"/><path d="M0 20H${N}" stroke="#ffffff38" stroke-width=".6"/></svg>${G_.map(o=>`<i class="${o.tip}" style="left:${o.dk/N*100}%;${o.i?'bottom:0':'top:0'}"></i>`).join('')}<u style="left:${45/N*100}%"></u><u class="sim_s" style="left:${Math.min(100,L.length/N*100)}%"></u></div>
 <div class="sms">${S_('Topa sahip olma',a.top,b.top,'%'+Math.round(a.top/t*100),'%'+(100-Math.round(a.top/t*100)))}${S_('Şut',a.sut,b.sut,a.sut,b.sut)}${S_('Gol beklentisi',a.xg,b.xg,v(+a.xg.toFixed(2)),v(+b.xg.toFixed(2)))}</div><p class="${son&&son.tip==='gol'?'gol':''}">${son?`${son.i>=0&&M.s[son.i]?arma(M.s[son.i].k,1):''}<span><b>${son.dk}'</b> ${esc(son.yazi)}</span>`:'<span>Maç başladı.</span>'}</p>`}
/* bekleme ekranını aç, tazele ya da kapat */
function simGun(){const c=$('#cs');if(!c)return;const v=simVar();c.classList.toggle('simu',v);let e=c.querySelector('.sim');if(!v){if(e)e.remove();return}if(!e){e=document.createElement('div');e.className='sim';c.append(e)}simC(e);SES.ortam(durdu?0:.24)}

