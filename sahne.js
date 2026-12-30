// KULÜBE maçın sahneleri: dakikalar bekleme ekranında akar, pozisyon olunca saha açılır ve gerçek hızda oynanır.
// Hangi olayın sahne olacağı maçla birlikte belirlenir (o.sah), böylece canlı odada iki taraf da aynı sahneyi görür. rnd'ye dokunmaz.
/* goller, penaltılar ve büyük fırsatlar hep gelir; küçükler araya sıkışmasın diye son sahneden biraz sonra */
function sahSec(M,n){if(!M.sr&&!M.dst)return;(M.bh||(M.bh=[])).push(Math.round(M.bas*100)/100);const s=M.bh.length,ara=s-yok(M.sn_,-9);for(let j=n;j<M.ol.length;j++){const o=M.ol[j],k=o.tip==='kirmizi'||o.tip==='sakat';if(!k&&(!o.h||o.tip==='atak'&&o.h.a.length<4))continue;
 if(k||o.tip==='gol'||o.h.u==='Penaltı'||o.x>=.14||ara>=(o.tip==='sut'?3:o.tip==='ofsayt'?8:5)){o.sah=1;M.sn_=s;if(!k)return}}}
/* sıradaki olaylardan sahnesi olan */
const hkBul=y=>y.find(o=>o.sah&&o.h);

/* ---- bekleme ekranı: dakika, baskı grafiği, üç sayı, son olay ---- */
const simVar=()=>!!M&&M.dk>0&&!M.bitti&&!HKA.h;
function simC(e){const R=ikiRenk(),r=R.map(q=>parlak(q[0])>=70?q[0]:parlak(q[1])>=70?q[1]:'#a9b0b8'),[a,b]=M.s.map(s=>s.is),t=a.top+b.top||1,L=M.bh||[],N=Math.max(M.uzt?126:96,L.length),G_=M.ol.filter(o=>o.tip==='gol'||o.tip==='kirmizi'),son=M.ol[M.ol.length-1],v=x=>x.toLocaleString('tr-TR');
 e.style.setProperty('--r1',r[0]);e.style.setProperty('--r2',r[1]);e.innerHTML=`<div class="smd kd">${M.dk>90&&!M.uzt?'90+'+(M.dk-90):M.dk}'</div><div class="smg_"><svg viewBox="0 0 ${N} 40" preserveAspectRatio="none" role="img" aria-label="Dakika dakika baskı">${L.map((x,i)=>{const h=Math.min(19,Math.abs(x)*30+.6);return `<rect x="${i+.1}" y="${x>0?20-h:20}" width=".8" height="${h}" fill="${r[x>0?0:1]}"/>`}).join('')}</svg>${G_.map(o=>`<i class="${o.tip}" style="left:${o.dk/N*100}%;${o.i?'bottom:0':'top:0'}"></i>`).join('')}<u style="left:${45/N*100}%"></u></div>
 <div class="sms">${[['Topa sahip olma','%'+Math.round(a.top/t*100),'%'+(100-Math.round(a.top/t*100))],['Şut',a.sut,b.sut],['Gol beklentisi',v(+a.xg.toFixed(2)),v(+b.xg.toFixed(2))]].map(x=>`<div><b>${x[1]}</b><span>${x[0]}</span><b>${x[2]}</b></div>`).join('')}</div><p>${son?`<b>${son.dk}'</b> ${esc(son.yazi)}`:'Maç başladı.'}</p>`}
/* bekleme ekranını aç, tazele ya da kapat */
function simGun(){const c=$('#cs');if(!c)return;const v=simVar();c.classList.toggle('simu',v);let e=c.querySelector('.sim');if(!v){if(e)e.remove();return}if(!e){e=document.createElement('div');e.className='sim';c.append(e)}simC(e);SES.ortam(durdu?0:.24)}
/* sahnenin adı: kısa bir şerit */
function sahAd(h){const c=$('#cs');if(!c)return;for(const e of c.querySelectorAll('.sht'))e.remove();const u=h.o?h.o.tip==='sakat'?'Sakatlık':'Kırmızı kart':h.u;if(!u)return;const i=h.o?h.o.i:h.w===undefined?h.i:h.w;c.insertAdjacentHTML('beforeend',`<div class="sht" style="--r:${ikiRenk()[i][0]}"><b>${esc(u)}</b><span>${esc(tAd(M.s[i].k))}</span></div>`)}
