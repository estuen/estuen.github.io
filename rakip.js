// KULÜBE rakip raporu ve adama özel görevler.
// G.gy[takım]: ligdeki maçların golleri {n, a:{kaynak:gol}, y:{kaynak}, al:[sol,orta,sağ], yl:[...]} (yönler takımın kendi gözünden)
// G.tak.ozg={k:rakip, l:[{t:'tut'|'yuk'|'kur', a:bizim oyuncu, b:rakip oyuncu}]}: yalnız o rakibe karşı geçerli. Sayı sınırı yok: üçten sonrası azalarak işler, fazla markaj düzeni bozar.
const TVR={ST:8,RW:5.5,LW:5.5,AM:5,CM:2.4,DM:1,RB:.7,LB:.7,CB:.8,GK:0},TAR={AM:5,RW:4.5,LW:4.5,CM:3.2,ST:2.5,RB:2.2,LB:2.2,DM:1.4,CB:.4,GK:0};
/* oyuncunun hücumdaki payı: şut ve asist ağırlığı */
const tehd=x=>x.s==='GK'?0:TVR[x.s]/30*Math.pow((oz(x.p,0)+oz(x.p,14)*.3+4)/16,1.6)+TAR[x.s]/30*Math.pow((oz(x.p,2)+oz(x.p,13)+oz(x.p,4)*.5)/33,1.6);
const tehP=(s,x)=>tehd(x)/(topla(s.xi,tehd)||1),oz3_=(p,l)=>topla(l,q=>oz(p,q[0])*q[1]);
const yatay=(s,x)=>x.xy?x.xy[0]:D[s.d][x.i][1];
/* eşleşme gücü: artı iyi, eksi kötü */
function ozgD(t,s,r,a,b){if(t==='tut')return oz3_(a.p,[[6,.35],[5,.25],[8,.25],[9,.15]])-oz3_(b.p,[[14,.25],[4,.3],[8,.3],[9,.15]])+(['CB','RB','LB','DM'].includes(a.sx||a.s)?0:-1.5);
 if(t==='yuk'){const u=Math.abs(yatay(s,a)-(100-yatay(r,b)));return oz3_(a.p,[[4,.4],[8,.4],[1,.2]])-oz3_(b.p,[[5,.35],[6,.3],[8,.35]])-(u>30?(u-30)*.12:0)-({CB:3,DM:2.5,RB:1,LB:1}[a.s]||0)}
 const o=s.xi.filter(x=>x.s!=='GK');return oz3_(a.p,[[2,.4],[13,.4],[1,.2]])-topla(o,x=>oz3_(x.p,[[2,.4],[13,.4],[1,.2]]))/(o.length||1)-({CB:3,RB:1.5,LB:1.5,ST:1}[a.s]||0)-1.2}
/* görevlerin maça etkisi: gucHesap sonunda çağrılır, her seferinde baştan kurar */
function ozgEt(M){const s=M.s.find(x=>x.ben),r=M.s.find(x=>!x.ben);if(!M.lb&&(!s||!r||!s.ozg)||M.lb&&!M.s.some(q=>q.ozg))return;for(const x of M.s[0].xi.concat(M.s[1].xi)){delete x.gs;delete x.ga;delete x.gf;delete x.gy}if(!M.lb)return ozgE1(s,r);M.s.forEach((q,i)=>{if(q.ozg)ozgE1(q,M.s[1-i])})}
function ozgE1(s,r){const ay={},kc={},L=s.ozg.length>3?[...s.ozg].sort((g,h)=>{const T=q=>q.t==='tut'?r.xi.find(x=>x.p.i===q.b):null,a=T(g),b=T(h);return(b?tehd(b):9)-(a?tehd(a):9)}):s.ozg;
 for(const g of L){const a=s.xi.find(x=>x.p.i===g.a),b=g.t==='kur'?null:r.xi.find(x=>x.p.i===g.b);if(!a||a.s==='GK'||g.t!=='kur'&&!b)continue;const d=ozgD(g.t,s,r,a,b),nc=kc[g.t]=(kc[g.t]||0)+1,kn=(ay[g.b]?.35:1)*(nc>3?[.6,.4,.25][nc-4]||.15:1);if(b)ay[g.b]=1;const c=v=>v>0?v*kn:v;
  if(g.t==='tut'){const e=c(kis(.45+d*.06,.05,.75)),p=tehP(r,b);r.hu*=1-p*e;b.gs=(b.gs||1)*(1-e*.75);b.ga=(b.ga||1)*(1-e*.6);s.hu*=1-tehP(s,a)*.25;if(d<-1.2)s.sv*=1+Math.max(-.04,(d+1.2)*.01);if(nc>3){s.or*=.982;s.sv*=.988}a.gf=1.6;a.gy=1.2}
  else if(g.t==='yuk'){s.hu*=1+c(kis(.01+d*.016,-.045,.08));a.gs=1.25;a.ga=1.4;a.gy=1.12}
  else{const e=kis(.01+d*.02,-.045,.07);s.or*=1+e;s.hu*=1+e*.5;a.ga=1.8;a.gy=1.08}}}
/* gollerin kaynağı: yalnız kendi ligimizdeki takımlar */
function gyIsle(M){if(!M.gk)return;const T=G.gy||(G.gy={});M.s.forEach((s,i)=>{if(!G.lig.includes(s.k))return;const z=T[s.k]||(T[s.k]={n:0,a:{},y:{},al:[0,0,0],yl:[0,0,0]});z.n++;for(const g of M.gk){const b=g[0]===i,h=b?z.a:z.y;h[g[1]]=(h[g[1]]||0)+1;if(g[2]!=null)(b?z.al:z.yl)[b?g[2]:2-g[2]]++}})}

/* ---- rapor ---- */
const ozAk=()=>{const m=M&&!M.bitti,K=m?M:UI.onm_||(UI.onm_=onMac());return K&&{m,s:K.lb?ben():K.s.find(x=>x.ben),r:K.lb?K.s[K.bi>0?0:1]:K.s.find(x=>!x.ben)}};
const rkTeh=r=>[...r.xi].sort((a,b)=>tehd(b)-tehd(a)).slice(0,3);
function rkSon(k){const o=[];(G.fik||[]).forEach(w=>w.forEach(m=>{if((m[0]===k||m[1]===k)&&m[2]!=null){const e=m[0]===k?0:1;o.push([m[1-e],m[2+e],m[3-e],!e])}}));return o.slice(-5).reverse()}
const gkS=p=>{const q=p.sk||{g:0,a:0},g=p.st.g+q.g,a=p.st.a+q.a;return p.st.m+(q.m||0)?`, ${g} gol, ${a} asist`:''};
const rkOyn=x=>{const f=/ST|RW|LW|AM/.test(x.s),o=x.s==='GK'?[]:f?[4,8,0]:/CB|RB|LB|DM/.test(x.s)?[6,8,7]:[2,13,8];return `<div class="rkoy"><div><b>${esc(x.p.n)}</b><small>${MEVKI[x.s]}${gkS(x.p)}</small>${o.length?`<small class="sol">${o.map(i=>OZ[i]+' '+oz1(x.p,i)).join(', ')}</small>`:''}</div>${o.length?`<button class="dg" data-a="ozt:${f?'tut':'yuk'},${x.p.i}">${f?'Markaj':'Yüklen'}</button>`:''}</div>`};
/* eşleşme ekranında yorum yerine oyuncunun o işe bakan özellikleri */
const ozH=(t,p)=>({tut:[6,8],yuk:[4,8],kur:[2,13]})[t].map(i=>OZ[i]+' '+oz1(p,i)).join(', ');
const rkYok=()=>!benimMac()?'<div class="pn"><p>Sıradaki maçın yok.</p></div>':!ozAk()?'<div class="pn"><p>Rakip raporu için önce ilk 11\'ini tamamla.</p></div>':'';
/* taktik bölümündeki sayfa: yalnız bu rakibe karşı geçerli ayarlar */
function ozelC(){UI.onm_=null;const y=rkYok();if(y)return y;const A=ozAk();return `<div class="iki"><div class="pn">${karsiC()}</div><div>${(G.takt||[]).length?`<div class="pn"><h2>Maç planın</h2>${planS()}</div>`:''}<div class="pn">${ozgC(A)}</div>${sprC(A)}</div></div>`}
function rakipC(){UI.onm_=null;const ust='',m=benimMac(),y=rkYok();if(y)return y;const A=ozAk();const r=A.r,k=r.k,z=(G.gy||{})[k],sn=G.lig.includes(k)?rkSon(k):[],t=G.lig.includes(k)?puan().findIndex(x=>x.k===k)+1:0,kay=z?[...new Set([...Object.keys(z.a),...Object.keys(z.y)])].sort((a,b)=>Object.keys(SRC).indexOf(a)-Object.keys(SRC).indexOf(b)):[],yn3=(ad,L)=>{const s=topla(L,x=>x)||1;return `<div class="rps"><h3>${ad}</h3><div class="rpy">${L.map((x,i)=>`<div class="${ad[0]==='A'?'on':'bz'}" style="--o:${(.12+.75*x/s).toFixed(2)}"><small>${YON3[i]}</small><b>${x}</b><small>gol</small></div>`).join('')}</div></div>`};
 return ust+`<div class="iki rkp"><div class="pn"><h2>${esc(tAd(k))}</h2><p class="sol">${TN[m.c]}, ${m.tar?'tarafsız sahada':m.h===G.kulup?'evimizde':'deplasmanda'}${t?`. Ligde ${t}. sıradalar`:''}.</p>
 ${hocaC(k)}${sn.length?`<h3>Son maçları</h3><div class="sonm">${sn.map(x=>`<span class="${x[1]>x[2]?'iyi':x[1]<x[2]?'kotu':'sol'}"><b>${x[1]}-${x[2]}</b><small>${esc(tAd(x[0]))}</small></span>`).join('')}</div>`:''}
 </div>
 <div><div class="pn"><h3>Muhtemel 11'leri</h3>${r.xi.map(rkOyn).join('')}</div>
 ${z?kat('gln','Golleri nereden',`${yn3('Attıkları',z.al)}${yn3('Yedikleri',z.yl)}<p class="sol kucuk">Yönler onların gözünden: solları senin sağın. Penaltı, korner ve serbest vuruşlar yönlere sayılmaz.</p><table><thead><tr><th></th><th>Attıkları</th><th>Yedikleri</th></tr></thead>${kay.map(q=>`<tr><td>${SRC[q]}</td><td>${z.a[q]||0}</td><td>${z.y[q]||0}</td></tr>`).join('')}</table>`,`${z.n} maçta`):''}</div></div>`}

/* ---- görev ekranı ---- */
const OZT={tut:['Markaj','Gittiği her yere gider.'],yuk:['Üstüne git','Oyuncun hep o savunmacının üstüne oynar.'],kur:['Oyunu ona kur','Toplar hep ondan geçer.']};
const ozgL=A=>A.m?A.s.ozgB||A.s.ozg||[]:(G.tak.ozg&&G.tak.ozg.k===A.r.k?G.tak.ozg.l:[]);
function ozgY(g,A){const a=A.s.xi.find(x=>x.p.i===g.a),b=A.r.xi.find(x=>x.p.i===g.b),n=i=>{const p=G.oy[i]||(A.s.xi.concat(A.r.xi).find(x=>x.p.i===i)||{}).p;return p?`<b>${esc(kisa(p))}</b>`:'?'},ok=a&&(g.t==='kur'||b),d=ok?[1,ozH(g.t,a.p),'sol']:[0,a?'Rakibi sahada değil':'Oyuncun sahada değil','sol'];return[g.t==='tut'?`${n(g.a)}, ${n(g.b)} oyuncusuna markaj yapıyor`:g.t==='yuk'?`${n(g.a)}, ${n(g.b)} üstüne gidiyor`:`Oyun ${n(g.a)} üzerinden kuruluyor`,d]}
function ozgC(A){const L=ozgL(A);return `${mkC(A)}<h3 style="margin-top:18px">Diğer görevler</h3>${L.map((g,i)=>[g,i]).filter(x=>x[0].t!=='tut').map(([g,i])=>{const y=ozgY(g,A);return `<div class="rkoy"><div><span>${y[0]}</span><small class="${y[1][2]}">${y[1][1]}</small></div><button class="dg" data-a="ozs:${i}">Kaldır</button></div>`}).join('')}<div class="iks" style="margin-top:8px"><button class="dg" data-a="ozr:yuk">Adama yüklen</button><button class="dg" data-a="ozt:kur,0">Oyunu birine kur</button></div><p class="sol kucuk" style="margin-top:8px">Yalnız ${esc(tAd(A.r.k))} maçında geçerli.</p>`}
/* rakip seçimi, sonra kendi oyuncumuzun seçimi */
function ozRAc(t){const A=ozAk();if(!A)return;const l=A.r.xi.filter(x=>x.s!=='GK');ac(`<h2>${t==='tut'?'Kime markaj yapalım?':'Kimin üstüne gidelim?'}</h2><p class="sol">${OZT[t][1]}</p>${l.map(x=>`<button class="rks" data-a="ozt:${t},${x.p.i}"><b>${esc(x.p.n)}</b><small>${MEVKI[x.s]}, ${/ST|RW|LW|AM/.test(x.s)?ozH('yuk',x.p):ozH('tut',x.p)}</small></button>`).join('')}`)}
function ozTAc(t,b){const A=ozAk();if(!A)return;const L=ozgL(A);const y=A.r.xi.find(x=>x.p.i===b);if(t!=='kur'&&!y)return;const l=A.s.xi.filter(x=>x.s!=='GK');
 ac(`<h2 style="padding-right:44px">${t==='tut'?`${esc(kisa(y.p))} oyuncusuna kim markaj yapsın?`:t==='yuk'?`${esc(kisa(y.p))} üstüne kim gitsin?`:'Oyunu kim kursun?'}</h2><p class="sol">${OZT[t][1]}</p>${l.map(x=>{const v=L.some(g=>g.a===x.p.i);return `<button class="rks" ${v?'disabled':''} data-a="oze:${t},${x.p.i},${b}"><b>${esc(x.p.n)}</b><small>${MEVKI[t==='tut'?x.sx||x.s:x.s]}</small><small class="sol">${v?'Görevi var':ozH(t,x.p)}</small></button>`}).join('')}`)}
function ozYaz(A,L){if(A.m&&M.lb){A.s.ozgB=L;lbEmir('o',L);mtakAc()}else if(A.m){A.s.ozg=L;gucHesap(M);macSakla();mtakAc()}else{G.tak.ozg={k:A.r.k,l:L};UI.onm_=null;kapat();son()}}
if(typeof EE!=='undefined')Object.assign(EE,{ozr(t){ozRAc(t)},ozt(v){const[t,b]=v.split(',');ozTAc(t,+b)},oze(v){const[t,a,b]=v.split(','),A=ozAk();if(!A)return;const L=ozgL(A).filter(g=>t==='kur'?g.t!=='kur':!(g.t===t&&g.b===+b));if(L.some(g=>g.a===+a))return;L.push({t,a:+a,b:+b});ozYaz(A,L)},ozs(i){const A=ozAk();if(!A)return;const L=[...ozgL(A)];L.splice(+i,1);ozYaz(A,L)}});
