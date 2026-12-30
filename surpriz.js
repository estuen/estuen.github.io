// KULÜBE maç sürprizleri ve rakibin önlemlerine tek dokunuşla cevap. Arkadaşlarla modunda yoktur, rnd kullanmaz.
// G.tak.spr={k:rakip,t:sürpriz}: yalnız o maçta geçerli. G.sprG: son maçlarda kullanılanlar (yeni başta). s.spr: maçtaki takımın sürprizi, s.spf: ne kadar beklenmedik (1 yeni, 0 bekleniyor).
// M.cvp={i,o,y}: rakibin son plan değişikliği, maç ekranında cevap düğmeleriyle görünür.
const SPR={baskin:['Fırtına başlangıç','İlk 20 dakika her şeyinle yüklen. Takım erken yorulur, geride bekleyen rakibe az işler.'],
pusu:['Önce bekle, sonra vur','İlk 30 dakika topu rakibe bırak, sonra 65. dakikaya kadar bastır. Hücuma çıkan rakibe daha iyi işler.'],
cap:['Kanatları değiştir','31. dakikada iki kanat oyuncun yer değiştirir, bekleri şaşırır. İki kanat oyuncusu ister.'],
yon:['Ters kanada dön','İlk yarı bir kanattan gel, ikinci yarı öbürüne dön. Devre arasında kapattıkları taraf boşa gider.'],
gizli:['Kapalı antrenman','Hazırlıklarının çoğu boşa gider. Takım maça biraz yorgun çıkar.']};
let SPRR=1;/* rakipler de sürpriz yapar; denemede 0 */
const sprN=t=>(G.sprG||[]).slice(0,4).filter(x=>x===t).length,sprT=t=>[1,.45,0][sprN(t)]||(sprN(t)?-.4:1),sprY=t=>[['Beklemiyorlar','iyi'],['Yakında kullandın, yarı etkili','orta'],['Hazırlıklılar','kotu']][Math.min(2,sprN(t))];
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
function sprDk(M){M.s.forEach((s,i)=>{const t=s.spr,d=M.dk,b=s.ben,ad=tAd(s.k);if(!t)return;const cv=(o,y)=>{if(!b)M.cvp={i,o,y}};
 if(t==='baskin'&&d===1){olay(M,'plan',i,b?'Fırtına gibi başlıyoruz.':`${ad} fırtına gibi başladı.`);cv({t:'f'},'fırtına gibi başladı')}
 else if(t==='pusu'&&d===31){olay(M,'plan',i,b?'Şimdi bastırma zamanı, takım öne çıkıyor.':`${ad} vites yükseltti, üstümüze geliyor.`);cv({t:'f'},'vites yükseltti, üstümüze geliyor')}
 else if(t==='cap'&&d===31){const k=sprKn(s);if(!k)return;yerDeg(k[0],k[1]);s.sprD=1;olay(M,'plan',i,b?`${kisa(k[0].p)} ile ${kisa(k[1].p)} kanat değiştirdi.`:`${ad} kanat oyuncularının yerini değiştirdi.`);gucHesap(M)}
 else if(t==='yon'&&d===46){const y=s.tak.yon===1?2:2-s.tak.yon;s.tak.yon=y;olay(M,'plan',i,b?`Oyunu ${y?'sağ':'sol'} kanada çevirdik.`:`${ad} oyunu öbür kanada çevirdi.`);const K=M.s[1-i].kp;if(b&&K&&K.l==null&&s.spf>0)K.l=2-y;gucHesap(M)}})}
/* "Ters kanada dön" ortadan oynayan takımda önce güçlü kanadı seçer */
function sprBas(M){const s=M.s.find(x=>x.ben),r=M.s.find(x=>!x.ben);for(const [a,b] of [[s,r],[r,s]])if(a.spr==='yon'&&a.tak.yon===1)a.tak.yon=kanatF(a,b,true)>=kanatF(a,b,false)?0:2}

/* ---- cevaplar: [düğme yazısı, işlem]; işlem parçaları ; ile ayrılır ---- */
function cvL(o,s){const T=s?s.tak:G.tak,v=k=>yok(T[k],TAK0[k]),L={l0:[['Sağa ver','yon,2'],['Ortadan gel','yon,1;gen,0']],l1:[['Sola ver','yon,0'],['Sağa ver','yon,2'],['Geniş oyna','gen,2']],l2:[['Sola ver','yon,0'],['Ortadan gel','yon,1;gen,0']],
 oyun1:[['Uzun çık','cik,2;pas,1'],['Dengeli oyna','oyun,0']],oyun2:[['Topu sen al','oyun,1;kaz,1'],['Erken şut dene','bit,0']],oyun3:[['Ortadan oyna','oyun,0;gen,1'],['Yerden pasla gir','oyun,1;pas,0']],pres2:[['Orta alanda karşıla','pres,1'],['Geride bekle','pres,0;hat,1']],hat2:[['Hattı ortala','hat,1'],['Hattı geri çek','hat,0']],ment3:[['Dengeli oyna','ment,2'],['Temkinli oyna','ment,1']],
 m1:[['Arkaya uzun at','pas,2;kaz,2'],['Topu sakla','oyun,1;tempo,0']],m0:[['Erken şut dene','bit,0'],['Geniş oyna','gen,2']],f:[['Geri çekil','hat,0;pres,0'],['Topu sakla','oyun,1;tempo,0']]};let l=[];
 if(o.t==='s'){const S=(s?s.set:G.tak.set)||[],y=s?null:['duv','ucu','don','uza','bin'].find(k=>KLP[k]&&!S.some(x=>x.k===k));if(S.some(x=>x.k===o.k))l=[['Bu seti bırak','set,'+o.k],...(y?[[`"${KLP[y][0]}" setine geç`,`set,${o.k},${y}`]]:[])]}
 else if(o.t==='u')l=((s?s.ut:G.tak.ut)||{}).f?[['Kısa taç oyna','ut,0']]:[];
 else if(o.t==='k')l=Object.keys(KHD).filter(k=>k!==o.k&&k!==((s?(s.kor||{}).h:G.tak.kh)||'pen')).slice(0,2).map(k=>[KHD[k][0],'kh,'+k]);
 else if(o.t==='g')l=(G.takt||[]).map((t,i)=>[t,i]).filter(([t])=>t.ad!==G.tak.pad).slice(0,2).map(([t,i])=>[`"${t.ad}" planı`,'pl,'+i]).concat(TARZ.map((t,i)=>[t[0],'tz,'+i]).filter((x,i)=>i<4&&TARZ[i][4].oyun!==v('oyun')&&TARZ[i][4].pres!==v('pres'))).slice(0,3);
 else l=L[o.t==='l'?'l'+o.k:o.t==='m'?'m'+o.k:o.t==='f'?'f':o.k]||[];
 return l.filter(([,y])=>!y.split(';').every(p=>{const [k,x]=p.split(',');return k in TAK0&&v(k)===+x}))}
/* tek bir cevabı uygular: s maçtaki takım, yoksa kalıcı taktik */
function cvYap(kod,s){for(const p of kod.split(';')){const [k,x,y]=p.split(',');if(k==='pl')return E.tyuk(+x);if(k==='tz'){geriKoy();tarzKur(+x);G.tak.pad='';continue}
  if(k==='set'){const L=s?s.set||[]:G.tak.set||[],n=L.filter(q=>q.k!==x);if(y)n.push({k:y,y:setOto(y),s:1});if(s)s.set=n;else G.tak.set=n}
  else if(k==='ut'){if(s){if(s.ut)s.ut={...s.ut,f:0}}else if(G.tak.ut)G.tak.ut.f=0}
  else if(k==='kh'){if(s)s.kor={...s.kor,h:x};else G.tak.kh=x}
  else(s?s.tak:G.tak)[k]=+x}if(s)gucHesap(M)}
const cvDg=(o,s)=>{const l=cvL(o,s);return l.length?`<span class="cvb">${l.map(x=>`<button class="dg" data-a="${s?'cvm':'cvt'}:${esc(x[1])}">${esc(x[0])}</button>`).join('')}</span>`:''};
/* maç ekranı: rakibin son hamlesi ve cevapları */
const cvMac=()=>{const c=M&&!M.bitti&&!M.dst&&M.cvp;if(!c)return'';const b=c.ok?'':cvDg(c.o,ben());return `<div class="cvm"><p><b>${esc(tAd(M.s[c.i].k))}</b> ${esc(c.y)}.${c.ok?` <b class="iyi">${esc(c.ok)}</b>`:''}</p>${b}<button class="cvx" data-a="cvk" aria-label="Kapat">×</button></div>`};
/* maç öncesi sürpriz seçimi */
function sprC(A){const k=A.r.k,t=sprSec(k),kn=!!sprKn(A.s);return `<section class="pn"><h2>Sürpriz</h2><p class="sol kucuk">İstersen birini seç, yalnız bu maçta geçer. Sık kullandığını rakipler bekler, dört maçta unuturlar.</p><div class="rol">${Object.keys(SPR).map(x=>{const y=sprY(x),yk=x==='cap'&&!kn;return `<button data-a="spr:${x}" aria-pressed="${t===x}" ${yk?'disabled':''}><b>${SPR[x][0]}</b><small class="${t===x?'':yk?'kotu':y[1]}">${yk?'Kanat oyuncun yok':y[0]}</small><span>${SPR[x][1]}</span></button>`}).join('')}</div></section>`}
Object.assign(EE,{spr(t){const m=benimMac();if(!m)return;const k=m.h===G.kulup?m.d:m.h;G.tak.spr=sprSec(k)===t?null:{k,t};UI.onm_=null;son()},cvt(k){UI.onm_=null;cvYap(k);UI.onm_=null;son()},cvm(k){const s=ben(),b=[...cvL(M.cvp.o,s)].find(x=>x[1]===k);cvYap(k,s);if(b){M.cvp.ok=b[0]+'.';olay(M,'plan',M.s.indexOf(s),`Cevabımız: ${kucH(b[0])}.`)}macSakla();guncelle()},cvk(){M.cvp=null;macSakla();guncelle()}});
