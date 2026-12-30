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
/* oklar: düz sarı pas, kesik beyaz koşu; viewBox 100x80 */
function stOk(Y,id,ince){const P=q=>{const a=syO(q);return[a[0].toFixed(1),(a[1]*.8).toFixed(1)]},ok=(a,b,c,d)=>{const A=P(a),B=P(b);return Math.hypot(A[0]-B[0],A[1]-B[1])<3?'':`<path d="M${A}L${B}" stroke="${c}" ${d?'stroke-dasharray="2.4 1.8"':''} marker-end="url(#${id}${d?'k':'p'})"/>`},m=(s,c)=>`<marker id="${id}${s}" viewBox="0 0 6 6" refX="5" refY="3" markerWidth="4" markerHeight="4" orient="auto"><path d="M0 0L6 3L0 6z" fill="${c}"/></marker>`,[K,R,B]=Y.bas,L=Y.son;
 return `<defs>${m('p','#ffe14d')}${m('k','#fff')}</defs><g stroke-width="${ince?1.6:.8}">${ok(K,L[0],'#fff',1)}${ok(R,L[1],'#fff',1)}${ok(B,L[2],'#fff',1)}${Y.u?ok(L[0],L[1],'#ffe14d')+ok(L[1],L[2],'#ffe14d'):ok(K,L[2],'#ffe14d')}${ok(L[2],Y.g,'#ffe14d')}</g>`}
const stMini=k=>{const Y=setYol(k,SEMA[k]);return `<svg class="stm" viewBox="0 0 100 80" fill="none" aria-hidden="true"><g stroke="#fff6" stroke-width="1">${stCiz}</g>${stOk(Y,'m'+k,1)}${Y.bas.map((q,i)=>{const a=syO(q);return `<circle cx="${a[0]}" cy="${a[1]*.8}" r="4.6" fill="${i?'#fff':'#ffe14d'}"/>`}).join('')}</svg>`};
const stJ=()=>Math.min(UI.st||0,(G.tak.set||[]).length-1);
function setC(){const L=G.tak.set||[],j=stJ(),S=L[j],Z=G.setS||{},var_=L.map(s=>s.k),ek=Object.keys(KLP).filter(k=>!var_.includes(k)),kt=(k,a,al,c='')=>`<button class="stq" data-a="${a}" ${c}>${stMini(k)}<span><b>${KLP[k][0]}</b><small>${al}</small></span></button>`,kut=ek.length?`<div class="stl">${ek.map(k=>kt(k,'stek:'+k,KLP[k][1])).join('')}</div>`:'<p class="sol">Bütün setler ekli.</p>';
 if(!S)return `<div class="pn stbos"><h2>Hücum setleri</h2><p class="sol">Maçta oynanacak kalıpları buradan ekle. Eklediğin setin oyuncularını, yerlerini ve ne zaman oynanacağını belirlersin.</p>${kut}</div>`;
 const A=KLP[S.k],xi=benim11(),B=tahta('h',2),P=setYer(S,B),Y=setYol(S.k,P),z=Z[S.k],K=onmK(),r=K&&K.s.find(s=>!s.ben),R=r&&r.B&&UI.rkp!==0?r.B.s[0]:null,h=S.y.every(i=>xi[i])?setHes(S.k,S.y.map(i=>xi[i]),P,null,0):null,yz=v=>Math.round(kis(v,0,1)*100),br=(a,v,y)=>`<div class="stv"><span>${a}</span><u><i style="width:${v}%"></i></u><b>${y||v}</b></div>`;
 if(UI.stoy&&!STO.az){UI.stoy=0;setTimeout(()=>stOyna(1),420)}
 return `<div class="stg"><div class="pn sts1"><h3>Setlerin <span>${L.length}</span></h3><div class="stl">${L.map((s,i)=>{const q=Z[s.k];return kt(s.k,'stn:'+i,`${SKL[s.s]}, ${SZM[s.z||0].toLocaleLowerCase('tr')}${q?`, ${q[0]} deneme ${q[1]} gol`:''}`,`aria-pressed="${i===j}"`)}).join('')}</div></div>
 <div class="pn stp"><div class="stb0"><div><h2>${A[0]}</h2><p class="sol">${A[1]}</p></div><button class="dg ana" data-a="stoy" id="stoy">${ik('<path d="M7 4l13 8-13 8z"/>')}<span>Oynat</span></button></div>
 <div class="saha yari tht sth"><svg viewBox="0 0 100 80" fill="none" stroke="#fff8" stroke-width=".5" preserveAspectRatio="none">${stCiz}</svg><svg class="okl sto_" viewBox="0 0 100 80" fill="none" preserveAspectRatio="none">${stOk(Y,'st')}</svg>${R?r.xi.map(x=>R[x.i]&&100-R[x.i][1]>=46?(a=>`<i class="rkn" style="left:${a[0]}%;top:${a[1]}%"></i>`)(syO([100-R[x.i][0],100-R[x.i][1]])):'').join(''):''}${S.y.map((i,q)=>{const a=syO(P[q]);return `<button class="yer sec1" data-tt="st,${q}" data-a="stw:${q}" style="left:${a[0]}%;top:${a[1]}%"><span>${xi[i]?xi[i].no||q+1:'?'}</span><em>${xi[i]?esc(kisa(xi[i])):'Boş'}</em></button>`}).join('')}<i class="stt" style="left:${syO(P[0])[0]}%;top:${syO(P[0])[1]}%"></i></div>
 <div class="sira stc"><button class="dg" data-a="stay">Yönü çevir</button>${S.b?'<button class="dg" data-a="stys">Yerleri sıfırla</button>':''}${UI.geri?'<button class="dg" data-a="geri">Geri al</button>':''}${K?`<button class="dg" data-a="rkp">${UI.rkp===0?'Rakibi göster':'Rakibi gizle'}</button>`:''}</div><p class="sol kucuk">Oyuncuları başlangıç yerine sürükle. Sarı çizgi pas, kesik çizgi koşu.</p></div>
 <div class="pn str"><div class="stro">${A[2].map((ad,q)=>{const p=xi[S.y[q]];return `<div class="stkr"><label><b>${q+1}. ${ad}</b><select id="st-${j}-${q}">${xi.map((p,i)=>p&&i&&p.pos[0]!=='GK'?`<option value="${i}" ${S.y[q]===i?'selected':''}>${esc(p.n)} (${MK[dizi()[i][0]]})</option>`:'').join('')}</select></label>${p?A[3][q].map(o=>br(OZ[o],Math.round(parseFloat(oz1(p,o))),oz1(p,o))).join(''):''}</div>`}).join('')}</div>
 ${h?`<div class="stkr">${br('Oyuncuların role uyumu',yz((h.at+.09)/.21),'%'+yz((h.at+.09)/.21))}${br('Yerleşim',yz(A[6](...P)),'%'+yz(A[6](...P)))}${G.ant?br('Hücum çalışması',Math.round(uyV('huc')),'%'+Math.round(uyV('huc'))):''}</div>`:''}
 <div class="alan">Ne sıklıkta<div class="sg">${SKL.map((x,i)=>`<button data-a="sts:${j},${i}" aria-pressed="${S.s===i}">${x}</button>`).join('')}</div></div>
 <div class="alan">Ne zaman<div class="sg stz">${SZM.map((x,i)=>`<button data-a="stz:${i}" aria-pressed="${(S.z||0)===i}">${x}</button>`).join('')}</div></div>
 <div class="bil stbl"><div><b>${z?z[0]:0}</b>Deneme</div><div><b>${z?z[1]:0}</b>Gol</div><div><b>${z&&z[0]?'%'+Math.round(z[1]/z[0]*100):'-'}</b>Golle biten</div></div>
 <div class="sira"><button class="dg" data-a="sto:${j}">Otomatik seç</button><button class="dg teh" data-a="stx:${j}">Seti sil</button></div></div>
 <div class="pn sts2"><h3>Set kütüphanesi</h3>${kut}</div></div>`}
/* ---- sahada oynatma ---- */
const STO={r:0,az:matchMedia('(prefers-reduced-motion:reduce)').matches};
function stDur(){if(STO.r)cancelAnimationFrame(STO.r);STO.r=0;const b=$('#stoy span');if(b)b.textContent='Oynat'}
function stOyna(n){stDur();const s=$('.sth'),S=(G&&G.tak.set||[])[stJ()];if(!s||!S||UI.tks!=='set')return;const Y=setYol(S.k,setYer(S,tahta('h',2))),e=[...s.querySelectorAll('.yer')],t=s.querySelector('.stt'),b=$('#stoy span'),yum=x=>x<=0?0:x>=1?1:x*x*(3-2*x),ar=(a,c,x)=>[a[0]+(c[0]-a[0])*x,a[1]+(c[1]-a[1])*x],SR=3400;let z0=0,tur=n;if(b)b.textContent='Durdur';
 const ko=(el,q)=>{const a=syO(q);el.style.left=a[0]+'%';el.style.top=a[1]+'%'},kar=ts=>{if(!s.isConnected){STO.r=0;return}if(!z0)z0=ts;let x=(ts-z0)/SR;if(x>=1.15){if(tur&&--tur<1){Y.bas.forEach((q,i)=>ko(e[i],q));ko(t,Y.bas[0]);return stDur()}z0=ts;x=0}
  const u=Y.u,p=[ar(Y.bas[0],Y.son[0],yum(x/.22)),ar(Y.bas[1],Y.son[1],yum(x/(u?.58:.4))),ar(Y.bas[2],Y.son[2],yum((x-(u?.34:.22))/.46))];p.forEach((q,i)=>ko(e[i],q));
  /* top: tutanla durur, pasla gider, koşanla birlikte ilerler, sonra kaleye */
  const D=u?[[.22,.44,0,1],[.6,.8,1,2]]:[[.4,.68,0,2]];let q=p[0],bit=0;for(const [a,c,f,g] of D){if(x>=c)q=p[g],bit=c;else if(x>=a)q=ar(p[f],p[g],(x-a)/(c-a))}const vs=bit===(u?.8:.68)?bit+.03:9;if(x>vs)q=ar(p[2],Y.g,Math.min(1,(x-vs)/.13));ko(t,q);STO.r=requestAnimationFrame(kar)};STO.r=requestAnimationFrame(kar)}
const stSe=()=>G.tak.set[stJ()],stYz=(S)=>{if(!S.b)S.b=setYer(S,tahta('h',2)).map(q=>[Math.round(q[0]),Math.round(q[1])]);return S.b};
Object.assign(EE,{stoy(){STO.r?(stDur(),ciz()):stOyna(0)},stw(){},
stn(i){UI.st=+i;UI.stoy=1;ciz();if(!genis())scrollTo(0,0)},
stek(k){const L=G.tak.set||(G.tak.set=[]);uyEs0();L.push({k,y:setOto(k),s:1});UI.st=L.length-1;UI.stoy=1;son();scrollTo(0,0)},
stx(i){geriKoy();G.tak.set.splice(+i,1);UI.st=0;son()},sto(i){geriKoy();const S=G.tak.set[+i];S.y=setOto(S.k);UI.stoy=1;son()},sts(v){const [i,s]=v.split(',').map(Number);G.tak.set[i].s=s;son()},stz(i){stSe().z=+i;son()},
stay(){geriKoy();const S=stSe();S.b=stYz(S).map(q=>[100-q[0],q[1]]);UI.stoy=1;son()},stys(){geriKoy();stSe().b=null;son()}});
