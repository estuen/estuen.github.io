// KULÜBE analiz: rakipler tekrarlanan taktiği çözer, maç içinde plan değiştirir; maç sonu taktik raporu.
// G.hf: son maçlarda ne oynadığımız (yeni başta), G.rap: son raporlar. M.sr: maçın şutları, s.kp: rakibin bize karşı planı.
const YON3=['Sol','Orta','Sağ'],SRC={acik:'Yerleşik hücum',hiz:'Hızlı çıkış',set:'Hücum setleri',kor:'Korner',utac:'Uzun taç',fr:'Serbest vuruş',pen:'Penaltı'};
const yn=x=>x<36?0:x>64?2:1;
/* atak hangi yönden geldi: pası veren, yoksa vuran oyuncunun yeri */
const yonB=(s,x)=>{const q=s.B&&x&&s.B.h[2][x.i];return q?yn(q[0]):1};
/* rakibin fark edebileceği alışkanlıklar: v 0-1 ne kadar belli olduğumuz */
function anOku(){const H=(G.hf||[]).slice(0,5),n=H.length,R=[];if(n<3)return R;const say=f=>H.filter(f).length/n,tl=[0,1,2].map(j=>topla(H,h=>h.l[j])),tt=topla(tl,x=>x)||1;
 tl.forEach((x,j)=>{const p=x/tt,v=j===1?(p-.42)/.24:(p-.36)/.24;R.push({t:'l',k:j,v:kis(v,0,1),ad:['Soldan gelmek','Ortadan gelmek','Sağdan gelmek'][j],n:`Ataklarının %${Math.round(p*100)} kadarı buradan`})});
 const S={};for(const h of H)for(const k in h.s)(S[k]||(S[k]=[])).push(h.s[k]);for(const k in S){const u=topla(S[k],x=>x)/n;R.push({t:k==='utac'?'u':'s',k,v:S[k].length<3?0:kis(u/2.4,0,1),ad:k==='utac'?'Uzun taç':KLP[k][0],n:`Maç başına ${u.toFixed(1).replace('.',',')} şut`})}
 for(const [k,v,ad] of [['oyun',1,'Topa sahip oyun'],['oyun',2,'Kontra atak'],['oyun',3,'Kanat ortaları'],['pres',2,'Önde baskı'],['hat',2,'Önde savunma hattı'],['ment',3,'Hücum anlayışı']]){const q=say(h=>k==='ment'?h.t.ment>2:h.t[k]===v);if(q)R.push({t:'t',k:k+v,v:q,ad,n:`Son ${n} maçta ${Math.round(q*n)} kez`})}
 const kh=H[0].kh,q=kh&&kh!=='pen'?say(h=>h.kh===kh):0;if(q)R.push({t:'k',k:kh,v:q*.9,ad:'Korneri hep '+KHD[kh][0].toLocaleLowerCase('tr')+(kh==='kisa'?' kullanmak':' tarafına atmak'),n:`Son ${n} maçta ${Math.round(q*n)} kez`});
 const ay=say(h=>h.d===H[0].d);if(ay>.5)R.push({t:'g',k:'g',v:ay*.95,ad:'Hep aynı oyun planı',n:`Son ${n} maçta ${Math.round(ay*n)} kez aynı diziliş ve tarz`});
 return R.sort((a,b)=>b.v-a.v)}
/* karşı önlem: [ne yaptılar, nasıl bozulur, ayarlar] */
const ONL={l0:['Sol kanadını kapatıyorlar','Sağa ağırlık ver, orası boş kalıyor.'],l1:['Göbeği kapatıyorlar','Kanatlardan gel, kenarlar boş kalıyor.'],l2:['Sağ kanadını kapatıyorlar','Sola ağırlık ver, orası boş kalıyor.'],
oyun1:['Pasına önde basıyorlar','Kaleden uzun çık ya da topu kapınca hızlı çık.',{pres:2,kaz:2}],oyun2:['Kontrana karşı geride bekliyorlar','Topu sen al, sabırlı oyna ya da erken şut dene.',{hat:0,pres:0}],oyun3:['Ortalarına karşı ceza sahasını kalabalık tutuyorlar','Ortadan oyna, yerden pasla gir.',{sgen:2}],
pres2:['Baskının üstünden uzun atıyorlar','Daha geride karşıla.',{cik:2,pas:2}],hat2:['Savunmanın arkasına koşuyorlar','Hattını biraz geri çek.',{pas:2,kaz:2}],ment3:['Bıraktığın boşluğa hızlı çıkıyorlar','Dengeli başla, arkada adam bırak.',{oyun:2,kaz:2}]};
const onlY=o=>o.t==='s'?[`"${KLP[o.k][0]}" setini çalışmışlar`,'Başka bir set kullan.']:o.t==='u'?['Uzun tacını çalışmışlar','Bu maç kısa oyna ya da bitireni değiştir.']:o.t==='k'?['Korner düzenini çalışmışlar','Topun gideceği yeri değiştir.']:ONL[o.t==='l'?'l'+o.k:o.k];
/* takımın hazırlık kalitesi: güçlü ve hocası iyi takım daha çok çözer */
const akil=k=>kis(.42+(G.tk[k].rep-64)*.017+tohum([...k].reduce((a,c)=>a*37+c.charCodeAt(0)|0,G.sezon*13+5))()*.35,.25,1);
const kpBos=()=>({l:null,s:{},k:null,oy:0,ls:[]});
function anUyg(s,o){const K=s.kp,a=onlY(o);if(o.t==='l'){K.l=o.k;/* savunması o yana kayar */if(s.B)s.B.s=s.B.s.map(T=>T.map((q,i)=>!q||!i?q:[Math.round(kis(o.k===1?50+(q[0]-50)*.86:q[0]+(o.k?-5:5),4,96)),q[1]]))}else if(o.t==='k')K.k=o.k;else if(o.t==='t'){if(o.k==='oyun3')K.oy=1;Object.assign(s.tak,a[2])}else K.s[o.k]=1}
/* maç öncesi hazırlık: aynı maçın önizlemesiyle aynı sonucu verir */
function anHaz(M){const u=M.s.find(s=>s.ben);if(!u||M.s.every(s=>s.ben))return;const r=M.s.find(s=>!s.ben);u.t0={...u.tak};M.sr=[];r.kp=kpBos();const H=G.hf||[],n=H.length?H[0].n:0,q=tohum([...r.k].reduce((a,c)=>a*41+c.charCodeAt(0)|0,G.sezon*71+n*17)),ak=akil(r.k);r.kp.g=anSev()*ak*.2;const mx=ak>.75?3:ak>.5?2:1;let l=0;
 for(const o of anOku()){if(r.kp.ls.length>=mx)break;const z=q();if(o.t==='g'||o.v<.6||z>ak*(.35+o.v*.6))continue;if(o.t==='l'&&l++||o.k==='ment3'&&r.kp.ls.some(x=>x.k==='pres2'))continue;anUyg(r,o);r.kp.ls.push({t:o.t,k:o.k,dk:0})}}
/* maç içi: devre arasında ve 66. dakikada gördüğüne göre plan değiştirir */
function anMac(M,i){if(M.dk!==46&&M.dk!==66)return;const r=M.s[i],K=r.kp;if(!K||!M.sr||rnd()>akil(r.k)*.95)return;const S=M.sr.filter(z=>z.b&&z.l!=null&&['acik','hiz','set'].includes(z.t)),f=M.sk[i]-M.sk[1-i],n=S.length,xl=[0,1,2].map(j=>topla(S,z=>z.l===j?1+z.x*4:0)),en=xl.indexOf(Math.max(...xl)),st={};for(const z of M.sr)if(z.b&&z.k)st[z.k]=(st[z.k]||0)+1;const sk=Object.keys(st).filter(k=>!K.s[k]).sort((a,b)=>st[b]-st[a])[0];let o,y;
 if(n>=4&&K.l!==en&&S.filter(z=>z.l===en).length/n>=(en===1?.55:.45)){o={t:'l',k:en};y=['sol kanadımızı','göbeği','sağ kanadımızı'][en]+' kapattı'}
 else if(sk&&st[sk]>=2){o={t:sk==='utac'?'u':'s',k:sk};y=sk==='utac'?'uzun tacımıza önlem aldı':`"${KLP[sk][0]}" setimizi çözdü`}
 else if(f<0&&M.dk===66&&r.tak.pres<2){Object.assign(r.tak,{pres:2,hat:2});y='takımını öne çıkardı, arkaları boşalıyor'}
 else if(f>0&&M.dk===66&&r.tak.hat){Object.assign(r.tak,{hat:0,kaz:2});y='takımını geri çekti, kontra kolluyor'}
 if(!y)return;if(o)anUyg(r,o);K.ls.push({...(o||{t:'m'}),dk:M.dk,y});olay(M,'plan',i,`${tAd(r.k)} plan değiştirdi: ${y}.`);gucHesap(M)}
/* genel çözülme: en belirgin üç alışkanlığın toplamı; rakip savunması buna göre daha hazır */
const anSev=O=>{const L=O||anOku(),l=L.filter(o=>o.t!=='g').slice(0,3),g=L.find(o=>o.t==='g');return Math.max(kis((topla(l,o=>o.v)/3-.35)/.6,0,1),g&&g.v>=.7?.45*g.v:0)};
/* rakibi okuma: belirgin her özelliğine doğru cevap verdik mi. [özellik, oldu mu, verdiğimiz cevap] */
function anCev(s,r){const T=k=>yok(s.tak[k],TAK0[k]),U=k=>yok(r.tak[k],TAK0[k]),o=[],g=U('gen')-1+(U('yon')!==1?1:0)+(U('oyun')===3?1:0),f=kanatF(s,r,true)-kanatF(s,r,false),e=(a,b,c)=>o.push([a,!!b,c]);
 if(U('pres')>1)e('Önde basıyorlar',T('cik')>1,'kaleden uzun çıkıyoruz');if(U('hat')<1)e('Geride kapanıyorlar',T('bit')<1,'erken şut deniyoruz');if(U('hat')>1)e('Arkalarında boşluk var',T('pas')>1,'arkaya uzun atıyoruz');
 if(U('ment')>2||U('kay')>1)e(U('ment')>2?'Çok adamla çıkıyorlar':'Topu kaybedince hemen basıyorlar',T('kaz')>1,'kapınca hızlı çıkıyoruz');if(U('kaz')>1)e('Topu kapınca hızlı çıkıyorlar',T('kay')<1,'kaybedince geri çekiliyoruz');if(U('pas')>1)e('Uzun oynuyorlar',T('hat')<1,'hattı geride tutuyoruz');
 if(g>0)e('Kanatlardan geliyorlar',T('sgen')>1,'savunmayı genişlettik');else if(g<0)e('Ortadan geliyorlar',T('sgen')<1,'savunmayı daralttık');if(Math.abs(f)>=2)e((f>0?'Sağ':'Sol')+' kanatları zayıf',T('yon')===(f>0?0:2),(f>0?'soldan':'sağdan')+' yükleniyoruz');return o}
/* cevap oranı güce döner; en az iki özellikli rakipte tam değerine ulaşır */
let OKG=.09;const cevO=l=>l.length?l.filter(x=>x[1]).length/Math.max(2,l.length):0;
const cevC=(s,r)=>{const l=anCev(s,r),n=l.filter(x=>x[1]).length;return l.length?`<div class="hzl"><b>Rakibi okuma: ${n}/${l.length}</b><p class="sol kucuk">Her doğru cevap takımını güçlendirir.</p><ul class="rpo">${l.map(x=>`<li class="${x[1]?'iyi':'sol'}"><span>${x[0]}: ${x[1]?`<b>${x[2]}</b>`:'cevabın yok'}</span></li>`).join('')}</ul></div>`:'<p class="kucuk">Rakibin belirgin bir özelliği yok, kendi oyununu oyna.</p>'};
function anGuc(M){M.s.forEach((s,i)=>{const r=M.s[1-i];if(s.kp&&s.kp.g){s.sv*=1+s.kp.g;s.or*=1+s.kp.g*.5}if(s.ben&&!r.ben){const c=cevO(anCev(s,r))*OKG;s.hu*=1+c;s.or*=1+c;s.sv*=1+c*.8}})}
/* şut kalitesine önlemlerin etkisi */
function anXg(M,i,t,l,k,kafa){const K=M.s[1-i].kp;if(!K||!M.s[i].ben)return 1;let c=1;if(K.l!=null&&['acik','hiz','set'].includes(t))c*=l===K.l?.78:l===2-K.l||K.l===1?1.09:1;if(k&&K.s[k])c*=.76;if(t==='kor'&&K.k&&(M.s[i].kor||{}).h===K.k)c*=.8;if(K.oy&&kafa&&t!=='kor')c*=.8;return c}
/* şut kaydı; döndürdüğü nesneye gol yazılır */
function anKay(M,i,t,l,k,x,p){if(!M.sr)return{};const z={b:M.s[i].ben?1:0,dk:M.dk,t,l,x:+x.toFixed(3),p};if(k)z.k=k;M.sr.push(z);return z}
function anTur(M,i,pen,fr,kor,ST){if(pen)return'pen';if(fr)return'fr';if(kor)return'kor';if(ST)return ST.ad?'utac':'set';const s=M.s[i];return M.ot===1-i&&rnd()<.25+(s.tak.oyun===2?.3:0)+(s.tak.kaz===2?.2:0)?'hiz':'acik'}

/* ---- maç sonu ---- */
function anRap(M){const u=M.s.find(s=>s.ben),r=M.s.find(s=>!s.ben);if(!u||!r||!M.sr)return;const j=M.s.indexOf(u),B=M.sr.filter(z=>z.b),R=M.sr.filter(z=>!z.b),oz3=(L,f)=>[0,1,2].map(q=>{const l=L.filter(z=>z.l===q&&f.includes(z.t));return[l.length,+topla(l,z=>z.x).toFixed(2),l.filter(z=>z.g).length]}),ac_=['acik','hiz','set'],ky=L=>{const o={};for(const z of L){const q=o[z.t]||(o[z.t]=[0,0,0]);q[0]++;q[1]=+(q[1]+z.x).toFixed(2);q[2]+=z.g?1:0}return o},S={};for(const z of B)if(z.k){const q=S[z.k]||(S[z.k]=[0,0,0]);q[0]++;q[1]=+(q[1]+z.x).toFixed(2);q[2]+=z.g?1:0}
 let H=null;try{if(u.B&&r.B)H=bolHes({...u,B0:null},r)}catch(e){}
 const al=H?[H.cik.b.t,H.oyn.b.t,H.son.b.t,1-H.son.d.t,1-H.oyn.d.t,1-H.cik.d.t].map(x=>Math.round(x*100)):null;
 const rl=R.filter(z=>z.l!=null).map(z=>({...z,l:2-z.l})),D3={c:M.c||'LIG',k:r.k,sk:[M.sk[j],M.sk[1-j]],ev:M.tar?-1:j?0:1,t:G.kp.gd,x:[+topla(B,z=>z.x).toFixed(2),+topla(R,z=>z.x).toFixed(2)],sut:[B.length,R.length],b:oz3(B,ac_),r:oz3(rl,ac_),kb:ky(B),kr:ky(R),st:S,al,cv:(l=>[l.filter(x=>x[1]).length,l.length,l.filter(x=>!x[1]).map(x=>x[0])])(anCev(u,r)),pl:(r.kp||{ls:[]}).ls.map(p=>p.t==='l'?{...p,n:B.filter(z=>z.l===p.k&&z.dk>p.dk&&ac_.includes(z.t)).length}:p),kn:Math.round(topla(u.xi,x=>x.kon)/(u.xi.length||1))};
 const h=G.hf||(G.hf=[]);h.unshift({n:(h[0]?h[0].n:0)+1,l:D3.b.map(x=>x[0]),s:Object.fromEntries(Object.entries(S).map(x=>[x[0],x[1][0]])),t:Object.fromEntries(['oyun','pres','hat','ment'].map(k=>[k,(u.t0||u.tak)[k]])),kh:(u.kor||{}).h||'pen',d:[u.d+(G.tak.oz?JSON.stringify(G.tak.oz).length:''),(u.t0||u.tak).oyun,(u.t0||u.tak).pres,(u.t0||u.tak).ment,(u.t0||u.tak).tempo].join()});h.length=Math.min(h.length,6);D3.o=anOn(D3);const L=G.rap||(G.rap=[]);L.unshift(D3);L.length=Math.min(L.length,5);M.rp=1;if(typeof UI!=='undefined')UI.rp=0;return D3}
/* düz dille sonuç: [iyi mi, yazı] */
function anOn(d){const o=[],yz=v=>v.toFixed(1).replace('.',','),tb=topla(d.b,x=>x[1]),tr=topla(d.r,x=>x[1]),nr=topla(d.r,x=>x[0]),lp=d.pl.filter(p=>p.t==='l').pop(),sir=d.b.map((x,i)=>[x[1],i]).sort((a,b)=>b[0]-a[0]);
 const f=d.x[0]-d.x[1];o.push([f>.25?1:f<-.25?-1:0,(f>.6?'Rakipten çok daha iyi pozisyonlar buldun.':f>.25?'Pozisyon kalitesinde öndeydin.':f<-.6?'Rakip senden çok daha iyi pozisyonlar buldu.':f<-.25?'Rakip biraz daha iyi pozisyonlar buldu.':'Pozisyonlar dengeliydi.')+(d.sk[0]>d.sk[1]&&f<-.25?' Skor oyundan iyi.':d.sk[0]<d.sk[1]&&f>.25?' Skor oyunun hakkını vermedi.':'')]);
 if(d.cv&&d.cv[1]>1){if(d.cv[0]/d.cv[1]>=.6)o.push([1,`Rakibi iyi okudun: ${d.cv[1]} özelliğinden ${d.cv[0]} tanesine cevap verdin.`]);else o.push([-1,`Rakibin ${d.cv[1]} özelliğinden ${d.cv[0]||'hiçbirine'}${d.cv[0]?' tanesine':''} cevap verdin. Cevapsız kalan: ${d.cv[2].slice(0,2).join(', ').toLocaleLowerCase('tr')}.`])}
 if(tb>.4&&sir[0][0]/tb>.45)o.push([1,`En tehlikeli yerin ${['sol kanattı','göbekti','sağ kanattı'][sir[0][1]]}.`]);
 if(lp&&lp.n>=3)o.push([-1,`Rakip ${['sol kanadını','göbeği','sağ kanadını'][lp.k]} kapattı, sen yine oradan ${lp.n} şut denedin. ${ONL['l'+lp.k][1]}`]);
 if(nr>=4&&tr>.45){const e=d.r.map(x=>x[1]),k=e.indexOf(Math.max(...e));if(e[k]/tr>.5)o.push([-1,`Rakip en çok ${['solundan','göbekten','sağından'][k]} geldi. "Top rakipte" dizilişinde 1. ve 2. bölgede orayı kalabalıklaştır.`])}
 const g=k=>(d.kr[k]||[0,0,0]);if(g('kor')[2]+g('utac')[2])o.push([-1,'Duran toptan gol yedin. "Korner rakipte" yerleşimine bak, duran top çalıştır.']);else if(g('hiz')[1]>.5)o.push([-1,'Rakip hızlı çıkışlarla tehlike yarattı. 3. bölgede arkada bir adam daha bırak.']);
 for(const k in d.st){const s=d.st[k],ad=k==='utac'?'Uzun taç':KLP[k][0];if(s[2])o.push([1,`${ad} ${s[2]} gol getirdi.`]);else if(d.pl.some(p=>p.k===k))o.push([-1,`Rakip "${ad}" setini çözmüştü. Bir süre dinlendir.`]);else if(s[0]>=3&&s[1]/s[0]<.06)o.push([-1,`${ad} ${s[0]} kez denendi, iyi pozisyon çıkmadı.`])}
 if(d.al){if(d.al[1]<44)o.push([-1,'Orta sahada topla sıkıştın. 2. bölgede hatların arasına adam koy.']);else if(d.al[2]<33)o.push([-1,'Rakip ceza sahası önünde az kaldın. 3. bölgede bir oyuncu daha ileri çıksın.'])}
 if(d.kn<62)o.push([-1,`Takım maçı ortalama %${d.kn} kondisyonla bitirdi. Tempoyu ya da antrenman yükünü düşür.`]);
 return o.slice(0,1).concat(o.slice(1).sort((a,b)=>a[0]-b[0]).slice(0,4))}

/* ---- ekranlar ---- */
const xgY=v=>v.toFixed(2).replace('.',',');
function rapC(d){const tek=(ad,L,c)=>{const t=topla(L,x=>x[0])||1;return `<div class="rps"><h3>${ad}</h3><div class="rpy">${L.map((x,i)=>`<div class="${c}" style="--o:${(.12+.75*x[0]/t).toFixed(2)}"><small>${YON3[i]}</small><b>${x[0]}</b><small>şut</small><small>${x[2]?x[2]+' gol':'gol yok'}</small></div>`).join('')}</div></div>`},src=[...new Set([...Object.keys(d.kb),...Object.keys(d.kr)])].sort((a,b)=>Object.keys(SRC).indexOf(a)-Object.keys(SRC).indexOf(b)),h=(o,k)=>o[k]?`${o[k][0]}${o[k][2]?` <b>(${o[k][2]} gol)</b>`:''}`:'-';
 return `<div class="rap"><h2>${esc(tAd(d.k))} maçı: ${d.sk[0]} - ${d.sk[1]}</h2><p class="sol">${TN[d.c]}, ${d.ev<0?'tarafsız sahada':d.ev?'evimizde':'deplasmanda'}. Gol beklentisi ${xgY(d.x[0])} - ${xgY(d.x[1])}.</p>
 <h3>Ne öğrendik</h3><ul class="rpo">${d.o.map(x=>`<li class="${x[0]>0?'iyi':x[0]<0?'kotu':'sol'}"><span>${esc(x[1])}</span></li>`).join('')}</ul>
 <div class="iki"><div>${tek('Biz nereden geldik',d.b,'bz')}${tek('Onlar nereden geldi (bize göre)',d.r,'on')}</div><div>
 <h3>Şutların kaynağı</h3><table><thead><tr><th></th><th>Biz</th><th>Onlar</th></tr></thead>${src.map(k=>`<tr><td>${SRC[k]}</td><td>${h(d.kb,k)}</td><td>${h(d.kr,k)}</td></tr>`).join('')}</table>
 ${d.al?`<h3 style="margin-top:16px">Bölge üstünlüğü</h3><table><thead><tr><th></th><th>Top bizdeyken</th><th>Top rakipteyken</th></tr></thead>${BLG.map((b,i)=>`<tr><td>${b[0]}</td><td>%${d.al[i]}</td><td>%${d.al[i+3]}</td></tr>`).join('')}</table>`:''}</div></div>
 <h3 style="margin-top:16px">Rakibin sana karşı planı</h3>${d.pl.length?`<ul class="rpo">${d.pl.map(p=>`<li class="sol"><span>${p.dk?`<b>${p.dk}'</b> ${esc(p.y[0].toLocaleUpperCase('tr')+p.y.slice(1))}.`:`${esc(onlY(p)[0])}. <b>Çare:</b> ${esc(onlY(p)[1])}`}</span></li>`).join('')}</ul>`:'<p class="sol">Sana özel bir önlem almadılar.</p>'}</div>`}
function anC(){const L=G.rap||[],i=Math.min(UI.rp||0,Math.max(0,L.length-1)),O=anOku().filter(o=>o.v>=.25).slice(0,6);
 return `<div class="pn"><h2>Rakipler seni ne kadar çözdü</h2>${(G.hf||[]).length<3?'<p>En az 3 maç oynayınca burada hangi alışkanlıklarının belli olduğunu görürsün.</p>':O.length?`${O.map(o=>`<div class="okm"><div><b>${esc(o.ad)}</b><small>${esc(o.n)}</small></div><div class="cub"><i style="width:${Math.round(o.v*100)}%"></i></div><b class="${o.v>=.8?'kotu':o.v>=.6?'orta':'iyi'}">${o.v>=.8?'Çözüldü':o.v>=.6?'Fark ediliyor':'Gizli'}</b></div>`).join('')}`:'<p>Şu an belli bir alışkanlığın yok, rakipler sana hazırlanamıyor.</p>'}<p class="sol kucuk">Son 5 maça bakılır. Aynı şeyi tekrarladıkça rakipler önlem alır, iyi takımlar daha çabuk çözer. Değiştirince birkaç maçta unutulur.</p></div>
 <div class="pn"><h2>Maç raporları</h2>${L.length?`<div class="tns ic">${L.map((d,j)=>`<button data-a="rpg:${j}" aria-pressed="${j===i}">${esc(tAd(d.k))} ${d.sk.join('-')}</button>`).join('')}</div>${rapC(L[i])}`:'<p>İlk maçından sonra rapor burada olacak.</p>'}</div>`}
/* sıradaki maç panelinde rakibin hazırlığı */
const anKar=B=>{const l=(B.kp||{ls:[]}).ls,gn=(B.kp||{}).g>.035?`<p class="${B.kp.g>.08?'kotu':'orta'} kucuk"><b>${B.kp.g>.08?'Oyununu iyi biliyorlar':'Oyununu az çok biliyorlar'}</b>, savunmaları daha hazır. Diziliş ya da tarz değiştirmek onları şaşırtır.</p>`:'';return gn+(l.length?`<div class="hzl"><b>Sana hazırlanmışlar</b><ul class="rpo">${l.map(o=>`<li class="kotu"><span>${esc(onlY(o)[0])}. <b>Çare:</b> ${esc(onlY(o)[1])}</span></li>`).join('')}</ul></div>`:(G.hf||[]).length>=3?'<p class="kucuk">Analistin sana özel bir önlem görmedi.</p>':'')};
if(typeof EE!=='undefined')Object.assign(EE,{rpg(i){UI.rp=+i;ciz()},rapac(){ac(rapC(G.rap[0])+'<button class="dg ana" style="margin-top:14px" data-a="kapat">Tamam</button>')},angit(){kapat();UI.ek='taktik';UI.tks='analiz';ciz();scrollTo(0,0)}});
