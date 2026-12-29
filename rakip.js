// KULÜBE rakip raporu ve adama özel görevler.
// G.gy[takım]: ligdeki maçların golleri {n, a:{kaynak:gol}, y:{kaynak}, al:[sol,orta,sağ], yl:[...]} (yönler takımın kendi gözünden)
// G.tak.ozg={k:rakip, l:[{t:'tut'|'yuk'|'kur', a:bizim oyuncu, b:rakip oyuncu}]}: yalnız o rakibe karşı geçerli, en çok 3.
const TVR={ST:8,RW:5.5,LW:5.5,AM:5,CM:2.4,DM:1,RB:.7,LB:.7,CB:.8,GK:0},TAR={AM:5,RW:4.5,LW:4.5,CM:3.2,ST:2.5,RB:2.2,LB:2.2,DM:1.4,CB:.4,GK:0};
/* oyuncunun hücumdaki payı: şut ve asist ağırlığı */
const tehd=x=>x.s==='GK'?0:TVR[x.s]/30*Math.pow((oz(x.p,0)+oz(x.p,14)*.3+4)/16,1.6)+TAR[x.s]/30*Math.pow((oz(x.p,2)+oz(x.p,13)+oz(x.p,4)*.5)/33,1.6);
const tehP=(s,x)=>tehd(x)/(topla(s.xi,tehd)||1),oz3_=(p,l)=>topla(l,q=>oz(p,q[0])*q[1]);
const yatay=(s,x)=>x.xy?x.xy[0]:D[s.d][x.i][1];
/* eşleşme gücü: artı iyi, eksi kötü */
function ozgD(t,s,r,a,b){if(t==='tut')return oz3_(a.p,[[6,.35],[5,.25],[8,.25],[9,.15]])-oz3_(b.p,[[14,.25],[4,.3],[8,.3],[9,.15]])+(['CB','RB','LB','DM'].includes(a.sx||a.s)?0:-1.5);
 if(t==='yuk'){const u=Math.abs(yatay(s,a)-(100-yatay(r,b)));return oz3_(a.p,[[4,.4],[8,.4],[1,.2]])-oz3_(b.p,[[5,.35],[6,.3],[8,.35]])-(u>30?(u-30)*.12:0)-({CB:3,DM:2.5,RB:1,LB:1}[a.s]||0)}
 const o=s.xi.filter(x=>x.s!=='GK');return oz3_(a.p,[[2,.4],[13,.4],[1,.2]])-topla(o,x=>oz3_(x.p,[[2,.4],[13,.4],[1,.2]]))/(o.length||1)-({CB:3,RB:1.5,LB:1.5,ST:1}[a.s]||0)-1.2}
const ozgN=(d,t)=>d>(t==='tut'?0:1)?[1,'İyi eşleşme','iyi']:d>(t==='tut'?-4:-.8)?[0,'Ortada','orta']:[-1,'Kötü eşleşme','kotu'];
/* görevlerin maça etkisi: gucHesap sonunda çağrılır, her seferinde baştan kurar */
function ozgEt(M){const s=M.s.find(x=>x.ben),r=M.s.find(x=>!x.ben);if(!s||!r||!s.ozg)return;for(const x of s.xi.concat(r.xi)){delete x.gs;delete x.ga;delete x.gf;delete x.gy}const ay={};
 for(const g of s.ozg){const a=s.xi.find(x=>x.p.i===g.a),b=g.t==='kur'?null:r.xi.find(x=>x.p.i===g.b);if(!a||a.s==='GK'||g.t!=='kur'&&!b)continue;const d=ozgD(g.t,s,r,a,b),kn=ay[g.b]?.35:1;if(b)ay[g.b]=1;const c=v=>v>0?v*kn:v;
  if(g.t==='tut'){const e=c(kis(.45+d*.06,.05,.75)),p=tehP(r,b);r.hu*=1-p*e;b.gs=(b.gs||1)*(1-e*.75);b.ga=(b.ga||1)*(1-e*.6);s.hu*=1-tehP(s,a)*.25;if(d<-1.2)s.sv*=1+Math.max(-.04,(d+1.2)*.01);a.gf=1.6;a.gy=1.2}
  else if(g.t==='yuk'){s.hu*=1+c(kis(.01+d*.016,-.045,.08));a.gs=1.25;a.ga=1.4;a.gy=1.12}
  else{const e=kis(.01+d*.02,-.045,.07);s.or*=1+e;s.hu*=1+e*.5;a.ga=1.8;a.gy=1.08}}}
/* gollerin kaynağı: yalnız kendi ligimizdeki takımlar */
function gyIsle(M){if(!M.gk)return;const T=G.gy||(G.gy={});M.s.forEach((s,i)=>{if(!G.lig.includes(s.k))return;const z=T[s.k]||(T[s.k]={n:0,a:{},y:{},al:[0,0,0],yl:[0,0,0]});z.n++;for(const g of M.gk){const b=g[0]===i,h=b?z.a:z.y;h[g[1]]=(h[g[1]]||0)+1;if(g[2]!=null)(b?z.al:z.yl)[b?g[2]:2-g[2]]++}})}

/* ---- rapor ---- */
const ozAk=()=>{const m=M&&!M.bitti,K=m?M:UI.onm_||(UI.onm_=onMac());return K&&{m,s:K.s.find(x=>x.ben),r:K.s.find(x=>!x.ben)}};
const IYI={0:'bitirici',2:'pası iyi',3:'ortası iyi',4:'çalımcı',7:'havadan güçlü',8:'hızlı',9:'güçlü',13:'oyunu iyi görüyor',14:'boşluğu buluyor'},ZYF={5:'top kapmada zayıf',6:'markajı zayıf',7:'havadan zayıf',8:'yavaş',9:'ikili mücadelede zayıf',14:'yerini kaybediyor'};
const ozE=(p,K,y)=>Object.keys(K).map(i=>[oz1(p,+i),K[i]]).sort((a,b)=>y*(a[0]-b[0])).slice(0,2).map(x=>x[1]).join(', ');
const rkTeh=r=>[...r.xi].sort((a,b)=>tehd(b)-tehd(a)).slice(0,3),savG=x=>x.p.ca*(.74+.26*x.kon/100)*savAlisk(x.p,x.sx||x.s,x.s);
const rkZyf=r=>r.xi.filter(x=>['CB','RB','LB','DM'].includes(x.s)).sort((a,b)=>savG(a)-savG(b)).slice(0,2);
function rkSon(k){const o=[];(G.fik||[]).forEach(w=>w.forEach(m=>{if((m[0]===k||m[1]===k)&&m[2]!=null){const e=m[0]===k?0:1;o.push([m[1-e],m[2+e],m[3-e],!e])}}));return o.slice(-5).reverse()}
function rkOku(r,z){const o=[];if(z&&z.n>=3){const en=(l,t)=>{const s=topla(l,x=>x),i=l.indexOf(Math.max(...l));return s>=4&&l[i]/s>=.45?i:-1},a=en(z.al),y=en(z.yl),dt=h=>(h.kor||0)+(h.fr||0)+(h.utac||0),ta=topla(Object.values(z.a),x=>x),ty=topla(Object.values(z.y),x=>x);
  if(a>=0)o.push([-1,`Gollerini en çok ${['sol kanattan','ortadan','sağ kanattan'][a]} buluyorlar, yani ${['senin sağından','göbeğinden','senin solundan'][a]}.`]);if(y>=0)o.push([1,`En çok ${['sol kanatlarından','göbekten','sağ kanatlarından'][y]} gol yiyorlar. ${['Sağdan','Ortadan','Soldan'][y]} yüklen.`]);
  if(ta>=4&&dt(z.a)/ta>=.28)o.push([-1,'Duran toplarda tehlikeliler. "Korner rakipte" yerleşimine bak.']);if(ty>=4&&dt(z.y)/ty>=.28)o.push([1,'Duran toptan çok gol yiyorlar. Korner düzenini hazırla.']);if(ta>=4&&(z.a.hiz||0)/ta>=.25)o.push([-1,'Hızlı çıkışlarla gol buluyorlar. Topu kaybedince geri çekil.']);if(ty>=4&&(z.y.hiz||0)/ty>=.25)o.push([1,'Hızlı çıkışlara karşı açık veriyorlar. Kapınca hızlı çık.'])}
 const t=rkTeh(r)[0],p=tehP(r,t);if(p>.2)o.push([-1,`Hücumları ${esc(kisa(t.p))} üzerinden dönüyor. Onu birine tuttur.`]);return o}
const gkS=p=>{const q=p.sk||{g:0,a:0},g=p.st.g+q.g,a=p.st.a+q.a;return p.st.m+(q.m||0)?`, ${g} gol, ${a} asist`:''};
const rkOyn=(x,y,c)=>`<div class="rkoy"><div><b>${esc(x.p.n)}</b><small>${MEVKI[x.s]}${gkS(x.p)}</small><small class="${c}">${y}</small></div>${c==='kotu'?`<button class="dg" data-a="ozt:tut,${x.p.i}">Tuttur</button>`:`<button class="dg" data-a="ozt:yuk,${x.p.i}">Yüklen</button>`}</div>`;
function rakipC(){UI.onm_=null;const m=benimMac();if(!m)return'<div class="pn"><p>Sıradaki maçın yok.</p></div>';const A=ozAk();if(!A)return'<div class="pn"><p>Rakip raporu için önce ilk 11\'ini tamamla.</p></div>';const r=A.r,k=r.k,z=(G.gy||{})[k],sn=G.lig.includes(k)?rkSon(k):[],Z=rkOku(r,z),t=G.lig.includes(k)?puan().findIndex(x=>x.k===k)+1:0,kay=z?[...new Set([...Object.keys(z.a),...Object.keys(z.y)])].sort((a,b)=>Object.keys(SRC).indexOf(a)-Object.keys(SRC).indexOf(b)):[],yn3=(ad,L)=>{const s=topla(L,x=>x)||1;return `<div class="rps"><h3>${ad}</h3><div class="rpy">${L.map((x,i)=>`<div class="${ad[0]==='A'?'on':'bz'}" style="--o:${(.12+.75*x/s).toFixed(2)}"><small>${YON3[i]}</small><b>${x}</b><small>gol</small></div>`).join('')}</div></div>`};
 return `<div class="iki rkp"><div class="sec"><div class="pn"><h2>Rakip raporu: ${esc(tAd(k))}</h2><p class="sol">${TN[m.c]}, ${m.tar?'tarafsız sahada':m.h===G.kulup?'evimizde':'deplasmanda'}${t?`. Ligde ${t}. sıradalar`:''}.</p>
 ${hocaC(k)}${sn.length?`<h3>Son maçları</h3><div class="sonm">${sn.map(x=>`<span class="${x[1]>x[2]?'iyi':x[1]<x[2]?'kotu':'sol'}"><b>${x[1]}-${x[2]}</b><small>${esc(tAd(x[0]))}</small></span>`).join('')}</div>`:''}
 ${Z.length?`<h3>Analistin notu</h3><ul class="rpo">${Z.map(x=>`<li class="${x[0]>0?'iyi':'kotu'}"><span>${x[1]}</span></li>`).join('')}</ul>`:''}
 <h3>En tehlikeli oyuncuları</h3>${rkTeh(r).map(x=>rkOyn(x,ozE(x.p,IYI,-1),'kotu')).join('')}<h3>Zayıf halkaları</h3>${rkZyf(r).map(x=>rkOyn(x,ozE(x.p,ZYF,1),'iyi')).join('')}</div>
 <div class="pn">${z?`<h2>Golleri nereden</h2>${yn3('Attıkları',z.al)}${yn3('Yedikleri',z.yl)}<p class="sol kucuk">Yönler onların gözünden: solları senin sağın. Penaltı, korner ve serbest vuruşlar yönlere sayılmaz.</p><table><thead><tr><th></th><th>Attıkları</th><th>Yedikleri</th></tr></thead>${kay.map(q=>`<tr><td>${SRC[q]}</td><td>${z.a[q]||0}</td><td>${z.y[q]||0}</td></tr>`).join('')}</table><p class="sol kucuk">${z.n} maçın gollerinden.</p>`:'<h2>Golleri nereden</h2><p>Bu takımın maçlarından henüz gol bilgisi toplanmadı.</p>'}</div></div>
 <div class="sec">${plnC()}<div class="pn">${ozgC(A)}</div><div class="pn">${karsiC()}</div></div></div>`}

/* ---- görev ekranı ---- */
const OZT={tut:['Tut','Gittiği her yere gider. Rakibin yıldızı topla az buluşur ama tutan oyuncu hücuma az katılır, yorulur, faul yapar.'],yuk:['Üstüne git','Oyuncun hep o savunmacının üstüne oynar. Hızlı ve çalımcıysa kazandırır, savunmacı iyiyse atakların boşa gider.'],kur:['Oyunu ona kur','Toplar hep ondan geçer. Pası ve oyun görüşü takımın üstündeyse kazandırır.']};
const KUY=['Uygun değil','Ortada','Uygun'];
const ozgL=A=>A.m?A.s.ozg||[]:(G.tak.ozg&&G.tak.ozg.k===A.r.k?G.tak.ozg.l:[]);
function ozgY(g,A){const a=A.s.xi.find(x=>x.p.i===g.a),b=A.r.xi.find(x=>x.p.i===g.b),n=i=>G.oy[i]?`<b>${esc(kisa(G.oy[i]))}</b>`:'?',ok=a&&(g.t==='kur'||b),d=ok?ozgN(ozgD(g.t,A.s,A.r,a,b),g.t):[0,a?'Rakibi sahada değil':'Oyuncun sahada değil','sol'];return[g.t==='tut'?`${n(g.a)}, ${n(g.b)} oyuncusunu tutuyor`:g.t==='yuk'?`${n(g.a)}, ${n(g.b)} üstüne gidiyor`:`Oyun ${n(g.a)} üzerinden kuruluyor`,ok&&g.t==='kur'?[d[0],KUY[d[0]+1],d[2]]:d]}
function ozgC(A){const L=ozgL(A);return `<h2>Adama özel görev <small class="sol">${L.length}/3</small></h2>${L.length?L.map((g,i)=>{const y=ozgY(g,A);return `<div class="rkoy"><div><span>${y[0]}</span><small class="${y[1][2]}">${y[1][1]}</small></div><button class="dg" data-a="ozs:${i}">Kaldır</button></div>`}).join(''):'<p class="sol">Henüz görev yok.</p>'}${L.length<3?`<div class="sira" style="margin-top:12px"><button class="dg" data-a="ozr:tut">Adam tuttur</button><button class="dg" data-a="ozr:yuk">Adama yüklen</button><button class="dg" data-a="ozt:kur,0">Oyunu birine kur</button></div>`:''}<p class="sol kucuk">Yalnız ${esc(tAd(A.r.k))} maçında geçerli. Maç içinde "Taktik" düğmesinden değiştirebilirsin.</p>`}
/* rakip seçimi, sonra kendi oyuncumuzun seçimi */
function ozRAc(t){const A=ozAk();if(!A)return;const l=A.r.xi.filter(x=>x.s!=='GK').sort((a,b)=>t==='tut'?tehd(b)-tehd(a):savG(a)-savG(b));ac(`<h2>${t==='tut'?'Kimi tutalım?':'Kimin üstüne gidelim?'}</h2><p class="sol">${OZT[t][1]}</p>${l.map(x=>`<button class="rks" data-a="ozt:${t},${x.p.i}"><b>${esc(x.p.n)}</b><small>${MEVKI[x.s]}, ${t==='tut'?ozE(x.p,IYI,-1):ozE(x.p,ZYF,1)}</small></button>`).join('')}`)}
function ozTAc(t,b){const A=ozAk();if(!A)return;const L=ozgL(A);if(L.length>=3)return bildir('En çok 3 görev verebilirsin. Önce birini kaldır.');const y=A.r.xi.find(x=>x.p.i===b);if(t!=='kur'&&!y)return;const l=A.s.xi.filter(x=>x.s!=='GK').map(x=>[x,ozgD(t,A.s,A.r,x,y)]).sort((a,c)=>c[1]-a[1]);
 ac(`<h2>${t==='tut'?`${esc(kisa(y.p))} oyuncusunu kim tutsun?`:t==='yuk'?`${esc(kisa(y.p))} üstüne kim gitsin?`:'Oyunu kim kursun?'}</h2><p class="sol">${OZT[t][1]}</p>${l.map(([x,d])=>{const n=ozgN(d,t),v=L.some(g=>g.a===x.p.i);return `<button class="rks" ${v?'disabled':''} data-a="oze:${t},${x.p.i},${b}"><b>${esc(x.p.n)}</b><small>${MEVKI[t==='tut'?x.sx||x.s:x.s]}</small><small class="${v?'sol':n[2]}">${v?'Görevi var':t==='kur'?KUY[n[0]+1]:n[1]}</small></button>`}).join('')}`)}
function ozYaz(A,L){if(A.m){A.s.ozg=L;gucHesap(M);macSakla();mtakAc()}else{G.tak.ozg={k:A.r.k,l:L};UI.onm_=null;kapat();son()}}
if(typeof EE!=='undefined')Object.assign(EE,{ozr(t){ozRAc(t)},ozt(v){const[t,b]=v.split(',');ozTAc(t,+b)},oze(v){const[t,a,b]=v.split(','),A=ozAk();if(!A)return;const L=[...ozgL(A)];if(L.length>=3||L.some(g=>g.a===+a))return;L.push({t,a:+a,b:+b});ozYaz(A,L);bildir('Görev verildi.')},ozs(i){const A=ozAk();if(!A)return;const L=[...ozgL(A)];L.splice(+i,1);ozYaz(A,L)}});
