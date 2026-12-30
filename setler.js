// KULÜBE hücum setleri ekranı: çizimli kütüphane, sahada oynayan set, rol kartları. Set: {k kalıp, y:[üç yer numarası], s sıklık, b: role göre üç yer ya da yok, z: ne zaman}
const SZM=['Her zaman','Öndeyken','Berabere','Gerideyken'];
/* setin üç yeri: elle konduysa o, yoksa 3. bölge dizilişi */
const setYer=(S,B)=>S.y.map((i,r)=>S.b&&S.b[r]||B[i]);
/* koşular ve top: bitiş yerleri kalıba göre */
function setYol(k,[K,R,B]){const w=R[0]<50?9:91,o=(x,a)=>x+(50-x)*a,L={
 bin:[K,[w,90],[w<50?55:45,90]],cev:[K,[w<50?20:80,94],[o(B[0],.7),81]],ara:[K,[R[0],R[1]-13],[o(B[0],.4),91]],duv:[[K[0],K[1]+5],R,[o(B[0],.6),91]],
 don:[K,[w,86],[w<50?60:40,92]],uza:[K,[R[0]+(R[0]<50?-13:13),R[1]+4],[o(B[0],.4),Math.min(80,Math.max(76,B[1]))]],ucu:[K,R,[o(B[0],.4),90]]}[k],u=KLP[k][5],g=[L[2][0]<50?47:53,100];
 return{bas:[K,R,B],son:L,u,g,top:u?[[0,L[0],K],[1,L[1]],[2,L[2]],[3,g]]:[[0,K],[2,L[2]],[3,g]]}}
const SEMA={bin:[[70,64],[88,68],[52,80]],cev:[[72,66],[84,74],[46,70]],ara:[[42,58],[60,78],[34,74]],duv:[[44,62],[54,78],[38,72]],don:[[26,62],[88,70],[42,80]],uza:[[34,64],[56,84],[50,70]],ucu:[[40,58],[60,68],[46,74]]};
const syT=y=>(100-y)/56*94+3,syO=k=>{const o=k[1]<46?46:k[1];return[kis(k[0],4,96),kis(syT(o),4,94)]};
const stCiz='<path d="M2 3h96v77M2 3v77M21 3v24h58V3M37 3v9h26V3M44 3V.6h12V3M40 27q10 8 20 0"/>';
/* oklar sırayla numaralı: düz sarı yerden pas, kavisli sarı orta ve uzun top, kesik beyaz koşu, kalın turuncu şut. viewBox 100x80 */
const STR={pas:'#ffe14d',kos:'#fff',sut:'#ff9a4a'};
/* [ok adı, tür, nereden, nereye, kavis] ; oynanış sırasıyla */
function stOkL(Y,k){const [K,R,B]=Y.bas,L=Y.son,h=k==='bin'||k==='don',l=Y.u?[['R','kos',R,L[1],.12],['p1','pas',L[0],L[1],k==='don'?.2:0],['K','kos',K,L[0],0],['B','kos',B,L[2],-.12],['p2','pas',L[1],L[2],h?.22:0],['s','sut',L[2],Y.g,0]]:[['R','kos',R,L[1],.12],['B','kos',B,L[2],-.14],['p2','pas',K,L[2],k==='ara'?.1:0],['s','sut',L[2],Y.g,0]];
 return l.filter(o=>{const a=syO(o[2]),b=syO(o[3]);return Math.hypot(a[0]-b[0],(a[1]-b[1])*.8)>=4})}
/* mini: kütüphane çizimi; r: oyuncu dairesinin yarıçapı */
function stOk(Y,id,k,mini){const r=mini?5.4:4.6,w=mini?1.35:.8,P=q=>{const a=syO(q);return[a[0],a[1]*.8]},n=v=>v.toFixed(1),L=stOkL(Y,k),bas=Y.bas.map(P);let o='',no='';
 L.forEach(([ad,t,a,b,kv],i)=>{let A=P(a),B=P(b),d=Math.hypot(B[0]-A[0],B[1]-A[1]),u=[(B[0]-A[0])/d,(B[1]-A[1])/d];const y=(B[0]>A[0]?1:-1)*kv*d,C=[(A[0]+B[0])/2+u[1]*y,(A[1]+B[1])/2-u[0]*y],ka=(X,g)=>{const m=Math.hypot(C[0]-X[0],C[1]-X[1])||1;return[X[0]+(C[0]-X[0])/m*g,X[1]+(C[1]-X[1])/m*g]},yk=(X)=>bas.some(q=>Math.hypot(q[0]-X[0],q[1]-X[1])<3),A2=ka(A,Math.min(yk(A)?r:t==='kos'?0:2.6,d*.35)),B2=ka(B,Math.min(t==='sut'?.6:t==='kos'?3.4:yk(B)?r:3.8,d*.35)),yol=`M${n(A2[0])} ${n(A2[1])}Q${n(C[0])} ${n(C[1])} ${n(B2[0])} ${n(B2[1])}`,kl=t==='sut'?w*1.5:w;
  o+=`<path d="${yol}" stroke="#0007" stroke-width="${n(kl+w*.9)}"/><path class="so-${ad}" d="${yol}" stroke="${STR[t]}" stroke-width="${kl.toFixed(2)}" ${t==='kos'?`stroke-dasharray="${w*2.2} ${w*1.7}"`:''} marker-end="url(#${id}${t})"/>`;
  if(t==='kos')o+=`<circle cx="${n(B[0])}" cy="${n(B[1])}" r="${mini?2.7:2.2}" stroke="#fff" stroke-width="${w*.6}" stroke-dasharray="1.4 1"/>`;
  const f=t==='sut'?.42:.5,M=[(1-f)*(1-f)*A2[0]+2*f*(1-f)*C[0]+f*f*B2[0],(1-f)*(1-f)*A2[1]+2*f*(1-f)*C[1]+f*f*B2[1]];
  if(!mini)no+=`<g class="so-${ad}"><circle cx="${n(M[0])}" cy="${n(M[1])}" r="2.1" fill="#17181a" stroke="${STR[t]}" stroke-width=".5"/><text x="${n(M[0])}" y="${n(M[1]+.95)}" font-size="2.7" font-weight="700" text-anchor="middle" fill="#fff" stroke="none">${i+1}</text></g>`});
 return `<defs>${Object.keys(STR).map(t=>`<marker id="${id}${t}" viewBox="0 0 8 8" refX="5.500" refY="4" markerWidth="${t==='sut'?3.4:4.6}" markerHeight="${t==='sut'?3.4:4.6}" orient="auto"><path d="M.5.6L7.600 4L.5 7.400L2.200 4z" fill="${STR[t]}"/></marker>`).join('')}</defs><g stroke-linecap="butt">${o}</g>${no}`}
/* rakip savunması: çizimde yer duygusu versin diye */
const STSV=[[28,80],[43,84],[57,84],[72,80]];
const stMini=k=>{const Y=setYol(k,SEMA[k]);return `<svg class="stm" viewBox="0 0 100 80" fill="none" aria-hidden="true"><g stroke="#fff6" stroke-width="1">${stCiz}</g>${STSV.map(q=>{const a=syO(q);return `<circle cx="${a[0]}" cy="${a[1]*.8}" r="2.6" fill="#0006"/>`}).join('')}${stOk(Y,'m'+k,k,1)}${Y.bas.map((q,i)=>{const a=syO(q);return `<circle cx="${a[0]}" cy="${a[1]*.8}" r="4.9" fill="${i?'#fff':'#ffe14d'}" stroke="#0007" stroke-width=".7"/><text x="${a[0]}" y="${a[1]*.8+2.3}" font-size="6.6" font-weight="700" text-anchor="middle" fill="#17181a">${i+1}</text>`}).join('')}</svg>`};
/* her setin uzun açıklaması ve adımları: ok adı -> [kim, ne yapar] (k topu tutan, r ikinci, b bitiren) */
const STAC={
bin:['Kanatta ikiye bir yapılır. Topu tutan beki üstüne çeker, arkasından gelen dışından geçip boş kalan çizgiden ortalar.',{R:['r','Topu tutanın dışından bindirip çizgi boyunca koşar.'],p1:['k','Topu bindirenin koşu yoluna bırakır.'],B:['b','Stoperlerin arasından kale önüne koşar.'],p2:['r','Ceza sahasına ortalar.'],s:['b','Kafayla ya da gelişine tamamlar.']}],
cev:['Top son çizgiye taşınır, savunma kaleye doğru koşarken geriden gelene yerden çıkarılır.',{R:['r','Bekin arkasından son çizgiye iner.'],p1:['k','Topu çizgiye, koşu yoluna atar.'],B:['b','Geriden gelip penaltı noktasının önünde boş kalır.'],p2:['r','Topu yerden geriye çevirir.'],s:['b','Gelişine vurur.']}],
ara:['Öndeki oyuncu geri gelip stoperi yerinden çıkarır, açılan boşluğa ikinci oyuncu koşar.',{R:['r','Geri gelir, stoperi peşinden çeker.'],B:['b','Açılan boşluğa, savunmanın arkasına koşar.'],p2:['k','Topu savunmanın arkasına, koşu yoluna atar.'],s:['b','Kaleciyle karşı karşıya bitirir.']}],
duv:['Ceza sahası önünde kısa ver kaç. Duvar olan sırtı dönük alır, tek dokunuşla içeri girene bırakır.',{p1:['k','Topu öndeki duvara oynar.'],K:['k','Pastan sonra öne çıkıp seçenek olur.'],B:['b','Savunmacının arkasından ceza sahasına dalar.'],p2:['r','Tek dokunuşla topu içeri girene bırakır.'],s:['b','Dar alanda bitirir.']}],
don:['Oyun bir yanda toplanmışken top uzun pasla öbür kanada geçer, savunma kaymadan içeri kesilir.',{R:['r','Boş kanatta çizgiye açılıp öne çıkar.'],p1:['k','Oyunu uzun topla ters kanada çevirir.'],B:['b','İkinci direğe koşar.'],p2:['r','Savunma yerleşmeden içeri keser.'],s:['b','İkinci direkte tamamlar.']}],
uza:['Öndeki oyuncu yana açılıp savunmacıyı götürür, yayın önü boşalır ve oradan vurulur.',{R:['r','Yana açılıp stoperi yanında götürür.'],B:['b','Yayın önünde boşalan yere gelir.'],p2:['k','Topu şut yoluna bırakır.'],s:['b','Ceza sahası dışından vurur.']}],
ucu:['İki oyuncu paslaşırken savunma topa bakar, üçüncü oyuncu görünmeden boşluğa koşar.',{p1:['k','Topu yakınındaki arkadaşına oynar.'],B:['b','Paslaşma sürerken boşluğa koşar.'],p2:['r','Tek dokunuşla topu koşana çıkarır.'],s:['b','Kaleye yakın bitirir.']}]};
const STLJ='<div class="stlj"><span><i class="p"></i>Pas</span><span><i class="k"></i>Koşu</span><span><i class="s"></i>Şut</span></div>';
/* adımlar oklarla aynı numarada; oyuncu adı ve rolü yazar */
function stAd(S,Y,xi){const A=KLP[S.k];return `<div class="sta"><h3>Nasıl oynanır</h3><p>${STAC[S.k][0]}</p><ol>${stOkL(Y,S.k).map((o,i)=>{const [q,y]=STAC[S.k][1][o[0]],j='krb'.indexOf(q),p=xi[S.y[j]];return `<li id="sa-${o[0]}"><i class="${o[1]}">${i+1}</i><div><b>${p?esc(kisa(p)):'Boş'}</b> <span class="sol">${A[2][j].toLocaleLowerCase('tr')}</span><p>${y}</p></div></li>`}).join('')}</ol></div>`}
const stJ=()=>Math.min(UI.st||0,(G.tak.set||[]).length-1);
function setC(){const L=G.tak.set||[],j=stJ(),S=L[j],Z=G.setS||{},var_=L.map(s=>s.k),ek=Object.keys(KLP).filter(k=>!var_.includes(k)),kt=(k,a,al,c='')=>`<button class="stq" data-a="${a}" ${c}>${stMini(k)}<span><b>${KLP[k][0]}</b><small>${al}</small></span></button>`,rl=k=>`<span class="stro_">${KLP[k][2].map((x,i)=>`<i>${i+1} ${x}</i>`).join('')}</span>`,kut=ek.length?`<div class="stl">${ek.map(k=>kt(k,'stek:'+k,`${STAC[k][0]}${rl(k)}`)).join('')}</div>`:'<p class="sol">Bütün setler ekli.</p>';
 if(!S)return `<div class="pn stbos"><h2>Hücum setleri</h2><p class="sol">Maçta oynanacak kalıpları buradan ekle. Eklediğin setin oyuncularını, yerlerini ve ne zaman oynanacağını belirlersin.</p>${STLJ}${kut}</div>`;
 const A=KLP[S.k],xi=benim11(),B=tahta('h',2),P=setYer(S,B),Y=setYol(S.k,P),z=Z[S.k],K=onmK(),r=K&&K.s.find(s=>!s.ben),R=r&&r.B&&UI.rkp!==0?r.B.s[0]:null,h=S.y.every(i=>xi[i])?setHes(S.k,S.y.map(i=>xi[i]),P,null,0):null,yz=v=>Math.round(kis(v,0,1)*100),br=(a,v,y)=>`<div class="stv"><span>${a}</span><u><i style="width:${v}%"></i></u><b>${y||v}</b></div>`;
 if(UI.stoy&&!STO.az){UI.stoy=0;setTimeout(()=>stOyna(1),420)}
 return `<div class="stg"><div class="pn sts1"><h3>Setlerin <span>${L.length}</span></h3><div class="stl">${L.map((s,i)=>{const q=Z[s.k];return kt(s.k,'stn:'+i,`${SKL[s.s]}, ${SZM[s.z||0].toLocaleLowerCase('tr')}${q?`, ${q[0]} deneme ${q[1]} gol`:''}`,`aria-pressed="${i===j}"`)}).join('')}</div></div>
 <div class="pn stp"><div class="stb0"><div><h2>${A[0]}</h2><p class="sol">${A[1]}</p></div><button class="dg ana" data-a="stoy" id="stoy">${ik('<path d="M7 4l13 8-13 8z"/>')}<span>Oynat</span></button></div>
 <div class="saha yari tht sth"><svg viewBox="0 0 100 80" fill="none" stroke="#fff8" stroke-width=".5" preserveAspectRatio="none">${stCiz}</svg><svg class="okl sto_" viewBox="0 0 100 80" fill="none" preserveAspectRatio="none">${stOk(Y,'st',S.k)}</svg>${R?r.xi.map(x=>R[x.i]&&100-R[x.i][1]>=46?(a=>`<i class="rkn" style="left:${a[0]}%;top:${a[1]}%"></i>`)(syO([100-R[x.i][0],100-R[x.i][1]])):'').join(''):''}${S.y.map((i,q)=>{const a=syO(P[q]);return `<button class="yer sec1" data-tt="st,${q}" data-a="stw:${q}" style="left:${a[0]}%;top:${a[1]}%"><span>${xi[i]?xi[i].no||q+1:'?'}</span><em>${xi[i]?esc(kisa(xi[i])):'Boş'}</em></button>`}).join('')}<i class="stt" style="left:${syO(P[0])[0]}%;top:${syO(P[0])[1]}%"></i></div>
 <div class="sira stc"><button class="dg" data-a="stay">Yönü çevir</button>${S.b?'<button class="dg" data-a="stys">Yerleri sıfırla</button>':''}${UI.geri?'<button class="dg" data-a="geri">Geri al</button>':''}${K?`<button class="dg" data-a="rkp">${UI.rkp===0?'Rakibi göster':'Rakibi gizle'}</button>`:''}</div>${STLJ}<p class="sol kucuk">Oyuncuyu sürükleyip başlangıç yerini değiştir.</p>${stAd(S,Y,xi)}</div>
 <div class="pn str"><div class="stro">${A[2].map((ad,q)=>{const p=xi[S.y[q]];return `<div class="stkr"><label><b>${q+1}. ${ad}</b><select id="st-${j}-${q}">${xi.map((p,i)=>p&&i&&p.pos[0]!=='GK'?`<option value="${i}" ${S.y[q]===i?'selected':''}>${esc(p.n)} (${MK[dizi()[i][0]]})</option>`:'').join('')}</select></label>${p?A[3][q].map(o=>br(OZ[o],Math.round(parseFloat(oz1(p,o))),oz1(p,o))).join(''):''}</div>`}).join('')}</div>
 ${h?`<div class="stkr">${br('Oyuncuların role uyumu',yz((h.at+.09)/.21),'%'+yz((h.at+.09)/.21))}${br('Yerleşim',yz(A[6](...P)),'%'+yz(A[6](...P)))}${G.ant?br('Hücum çalışması',Math.round(uyV('huc')),'%'+Math.round(uyV('huc'))):''}</div>`:''}
 <div class="alan">Ne sıklıkta<div class="sg">${SKL.map((x,i)=>`<button data-a="sts:${j},${i}" aria-pressed="${S.s===i}">${x}</button>`).join('')}</div></div>
 <div class="alan">Ne zaman<div class="sg stz">${SZM.map((x,i)=>`<button data-a="stz:${i}" aria-pressed="${(S.z||0)===i}">${x}</button>`).join('')}</div></div>
 <div class="bil stbl"><div><b>${z?z[0]:0}</b>Deneme</div><div><b>${z?z[1]:0}</b>Gol</div><div><b>${z&&z[0]?'%'+Math.round(z[1]/z[0]*100):'-'}</b>Golle biten</div></div>
 <div class="sira"><button class="dg" data-a="sto:${j}">Otomatik seç</button><button class="dg teh" data-a="stx:${j}">Seti sil</button></div></div>
 <div class="pn sts2"><h3>Set kütüphanesi</h3>${STLJ}${kut}</div></div>`}
/* ---- sahada oynatma ---- */
const STO={r:0,az:matchMedia('(prefers-reduced-motion:reduce)').matches};
function stDur(){if(STO.r)cancelAnimationFrame(STO.r);STO.r=0;const b=$('#stoy span');if(b)b.textContent='Oynat';stVur()}
/* oynayan adımlar: oku ve satırı parlar */
function stVur(l){const p=$('.stp');if(!p||STO.v===(l||'')+'')return;STO.v=(l||'')+'';p.classList.toggle('oyn',!!l);for(const a of['R','K','B','p1','p2','s']){const v=!!l&&l.includes(a);p.querySelectorAll('.so-'+a).forEach(e=>e.classList.toggle('vr',v));const e=$('#sa-'+a);if(e)e.classList.toggle('vr',v)}}
function stOyna(n){stDur();const s=$('.sth'),S=(G&&G.tak.set||[])[stJ()];if(!s||!S||UI.tks!=='set')return;const Y=setYol(S.k,setYer(S,tahta('h',2))),e=[...s.querySelectorAll('.yer')],t=s.querySelector('.stt'),b=$('#stoy span'),yum=x=>x<=0?0:x>=1?1:x*x*(3-2*x),ar=(a,c,x)=>[a[0]+(c[0]-a[0])*x,a[1]+(c[1]-a[1])*x],SR=3400;let z0=0,tur=n;if(b)b.textContent='Durdur';
 const ko=(el,q)=>{const a=syO(q);el.style.left=a[0]+'%';el.style.top=a[1]+'%'},kar=ts=>{if(!s.isConnected){STO.r=0;return}if(!z0)z0=ts;let x=(ts-z0)/SR;if(x>=1.15){if(tur&&--tur<1){Y.bas.forEach((q,i)=>ko(e[i],q));ko(t,Y.bas[0]);return stDur()}z0=ts;x=0}
  const u=Y.u,p=[ar(Y.bas[0],Y.son[0],yum(x/.22)),ar(Y.bas[1],Y.son[1],yum(x/(u?.58:.4))),ar(Y.bas[2],Y.son[2],yum((x-(u?.34:.22))/.46))];p.forEach((q,i)=>ko(e[i],q));
  /* top: tutanla durur, pasla gider, koşanla birlikte ilerler, sonra kaleye */
  const D=u?[[.22,.44,0,1],[.6,.8,1,2]]:[[.4,.68,0,2]];let q=p[0],bit=0;for(const [a,c,f,g] of D){if(x>=c)q=p[g],bit=c;else if(x>=a)q=ar(p[f],p[g],(x-a)/(c-a))}const vs=bit===(u?.8:.68)?bit+.03:9;if(x>vs)q=ar(p[2],Y.g,Math.min(1,(x-vs)/.13));ko(t,q);const Z=u?{K:[0,.22],R:[0,.56],p1:[.22,.44],B:[.34,.8],p2:[.6,.8],s:[.83,1.2]}:{R:[0,.4],B:[.22,.68],p2:[.4,.68],s:[.71,1.2]};stVur(Object.keys(Z).filter(a=>x>=Z[a][0]&&x<Z[a][1]));STO.r=requestAnimationFrame(kar)};STO.r=requestAnimationFrame(kar)}
const stSe=()=>G.tak.set[stJ()],stYz=(S)=>{if(!S.b)S.b=setYer(S,tahta('h',2)).map(q=>[Math.round(q[0]),Math.round(q[1])]);return S.b};
Object.assign(EE,{stoy(){STO.r?(stDur(),ciz()):stOyna(0)},stw(){},
stn(i){UI.st=+i;UI.stoy=1;ciz();if(!genis())scrollTo(0,0)},
stek(k){const L=G.tak.set||(G.tak.set=[]);uyEs0();L.push({k,y:setOto(k),s:1});UI.st=L.length-1;UI.stoy=1;son();scrollTo(0,0)},
stx(i){geriKoy();G.tak.set.splice(+i,1);UI.st=0;son()},sto(i){geriKoy();const S=G.tak.set[+i];S.y=setOto(S.k);UI.stoy=1;son()},sts(v){const [i,s]=v.split(',').map(Number);G.tak.set[i].s=s;son()},stz(i){stSe().z=+i;son()},
stay(){geriKoy();const S=stSe();S.b=stYz(S).map(q=>[100-q[0],q[1]]);UI.stoy=1;son()},stys(){geriKoy();stSe().b=null;son()}});
