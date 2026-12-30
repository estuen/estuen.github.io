// KULÜBE maç sürprizleri. Arkadaşlarla modunda yoktur, rnd kullanmaz.
// G.tak.spr={k:rakip,t:sürpriz}: yalnız o maçta geçerli. G.sprG: son maçlarda kullanılanlar (yeni başta). s.spr: maçtaki takımın sürprizi, s.spf: ne kadar beklenmedik (1 yeni, 0 bekleniyor).
const SPR={baskin:['Fırtına başlangıç','İlk 20 dakika her şeyinle yüklen.'],
pusu:['Önce bekle, sonra vur','İlk 30 dakika topu rakibe bırak, sonra 65. dakikaya kadar bastır.'],
cap:['Kanatları değiştir','31. dakikada iki kanat oyuncun yer değiştirir.'],
yon:['Ters kanada dön','İlk yarı bir kanattan gel, ikinci yarı öbürüne dön.'],
gizli:['Kapalı antrenman','Maça hazırlığını gizlersin, takım ek çalışma yapar.']};
let SPRR=1;/* rakipler de sürpriz yapar; denemede 0 */
const sprN=t=>(G.sprG||[]).slice(0,4).filter(x=>x===t).length,sprT=t=>[1,.45,0][sprN(t)]||(sprN(t)?-.4:1),sprY=t=>sprN(t)?`Son 4 maçta ${sprN(t)} kez`:'Son 4 maçta yok';
const sprKn=s=>{const a=s.xi.find(x=>x.s==='RW'),b=s.xi.find(x=>x.s==='LW');return a&&b&&a.kk==null&&b.kk==null?[a,b]:null};
const sprSec=k=>G.tak.spr&&G.tak.spr.k===k?G.tak.spr.t:'';
/* sahadaki iki oyuncu yer değiştirir: mevki, yer ve bölge dizilişi birlikte geçer */
function yerDeg(a,b){for(const k of['s','i','xy','sx','sxy','r','sr','tl']){const x=a[k];if(b[k]===undefined)delete a[k];else a[k]=b[k];if(x===undefined)delete b[k];else b[k]=x}}
/* maç öncesi; u biz, r rakip, ak rakibin hazırlık kalitesi */
function sprHaz(M,u,r,ak){const t=sprSec(r.k);if(t){u.spr=t;u.spf=sprT(t);if(t==='gizli')for(const x of u.xi)x.kon=Math.max(40,x.kon-4)}
 if(!SPRR)return;const q=tohum([...r.k].reduce((a,c)=>a*37+c.charCodeAt(0)|0,G.sezon*61+G.hafta*19+5));if(q()<ak*.3){const l=['baskin','pusu','yon'].concat(sprKn(r)?['cap']:[]);r.spr=l[Math.floor(q()*l.length)];r.spf=1}}
/* etki: [hücum, orta saha, savunma] çarpanları, o dakikaya göre */
function sprGuc(M,s,r){const t=s.spr;if(!t)return;const d=M.dk,f=s.spf,c=v=>1+(f>0?v*f:0),ka=r.tak.hat===0||r.tak.ment<2;
 if(t==='baskin'&&d<=20){s.hu*=c(ka?.09:.2);s.or*=c(.08);if(f<=0)s.sv*=.95}
 else if(t==='pusu'){if(d<=30){s.hu*=.93;s.sv*=1.04}else if(d<=65){s.hu*=c(r.tak.ment>2||r.tak.pres>1?.17:.12);s.or*=c(.05)}}
 else if(t==='cap'&&s.sprD&&d<=70)s.hu*=c(.11);
 else if(t==='yon'&&d>=46&&d<=80)s.hu*=c(.11)}
const sprYr=(M,s)=>s.spr==='baskin'&&M.dk<=20?1.3:s.spr==='pusu'&&M.dk<=30?.8:1;
/* dakikası gelen hamle; anMac'tan önce çağrılır */
function sprDk(M){M.s.forEach((s,i)=>{const t=s.spr,d=M.dk,b=s.ben,ad=tAd(s.k);if(!t)return;
 if(t==='baskin'&&d===1){olay(M,'plan',i,b?'Fırtına gibi başlıyoruz.':`${ad} fırtına gibi başladı.`);}
 else if(t==='pusu'&&d===31){olay(M,'plan',i,b?'Şimdi bastırma zamanı, takım öne çıkıyor.':`${ad} vites yükseltti, üstümüze geliyor.`);}
 else if(t==='cap'&&d===31){const k=sprKn(s);if(!k)return;yerDeg(k[0],k[1]);s.sprD=1;olay(M,'plan',i,b?`${kisa(k[0].p)} ile ${kisa(k[1].p)} kanat değiştirdi.`:`${ad} kanat oyuncularının yerini değiştirdi.`);gucHesap(M)}
 else if(t==='yon'&&d===46){const y=s.tak.yon===1?2:2-s.tak.yon;s.tak.yon=y;olay(M,'plan',i,b?`Oyunu ${y?'sağ':'sol'} kanada çevirdik.`:`${ad} oyunu öbür kanada çevirdi.`);const K=M.s[1-i].kp;if(b&&K&&K.l==null&&s.spf>0)K.l=2-y;gucHesap(M)}})}
/* "Ters kanada dön" ortadan oynayan takımda önce güçlü kanadı seçer */
function sprBas(M){const s=M.s.find(x=>x.ben),r=M.s.find(x=>!x.ben);for(const [a,b] of [[s,r],[r,s]])if(a.spr==='yon'&&a.tak.yon===1)a.tak.yon=kanatF(a,b,true)>=kanatF(a,b,false)?0:2}

/* maç öncesi sürpriz seçimi */
function sprC(A){const k=A.r.k,t=sprSec(k),kn=!!sprKn(A.s);return `<section class="pn"><h2>Sürpriz</h2><p class="sol kucuk">İstersen birini seç, yalnız bu maçta geçer.</p><div class="rol">${Object.keys(SPR).map(x=>{const y=sprY(x),yk=x==='cap'&&!kn;return `<button data-a="spr:${x}" aria-pressed="${t===x}" ${yk?'disabled':''}><b>${SPR[x][0]}</b><small class="${t===x?'':yk?'kotu':'sol'}">${yk?'Kanat oyuncun yok':y}</small><span>${SPR[x][1]}</span></button>`}).join('')}</div></section>`}
Object.assign(EE,{spr(t){const m=benimMac();if(!m)return;const k=m.h===G.kulup?m.d:m.h;G.tak.spr=sprSec(k)===t?null:{k,t};UI.onm_=null;son()}});
