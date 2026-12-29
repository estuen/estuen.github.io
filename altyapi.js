// KULÜBE altyapı: genç takım, özel çalışma, kiralık takibi. G.akd={k,s:seviye,l:[oyuncular],y:son yatırım sezonu}
const AKS=['','Temel','Gelişen','İyi','Çok iyi','Üst düzey'],AKH=20;
const OZC={bit:['Bitiricilik',[0,12,7]],tek:['Teknik',[1,4,3]],pas:['Pas ve vizyon',[2,13,11]],sav:['Savunma',[5,6,14]],fiz:['Fizik',[8,9,10]]},ODK={ref:['Refleks',[0,3,5]],eld:['Top hâkimiyeti',[1,2,6]],aya:['Ayakla oyun',[4,7]]};
const odL=p=>p.pos[0]==='GK'?ODK:OZC;
/* kulübün ülkesine göre genç üretir */
function gencU(t,ca,a,b,pos){const u=ulkesi(t);if(u==='Türkiye')return genc(t,ca,a,b,pos);const p=yabanciGenc(t,ca,pos||[sec(SIRA)],u),y=ri(a,b);p.dob=(G.sezon-y)+p.dob.slice(4);p.pa=Math.max(p.ca,p.pa);p.ozl=1;return p}
function akdPa(k){const s=G.akd.s,r=G.tk[k].rep;return Math.round(kis(51+(r-62)*.35+s*1.8+gauss()*12+(rnd()<.05+s*.017?ri(7,17):0),46,94))}
function akdGenc(k,y){const pa=akdPa(k),ca=Math.round(kis(pa*.5+(y-15)*3+ri(8,13),36,pa)),p=gencU(k,ca,y,y,[sec(['GK','CB','CB','RB','LB','DM','CM','CM','AM','RW','LW','ST','ST'])]);
 p.pa=pa;p.ca=ca;p.oz=ozUret(p).map(x=>+x.toFixed(1));p.ilk=ca;p.gs=G.sezon;p.akd=k;p.maas=.02;delete G.oy[p.i];G.akd.l.push(p);return p}
function akdKur(k){G.akd={k,s:Math.round(kis((G.tk[k].rep-57)/6,1,4)),l:[],y:0};
 // kadrodaki gerçek gençler altyapı takımına geçer
 const xi=new Set((G.tak&&G.tak.xi)||[]);for(const p of kadro(k))if(G.sezon-+p.dob.slice(0,4)<=19&&p.ca<58&&!p.kir&&!p.st.m&&!xi.has(p.i)&&(p.pos[0]!=='GK'||kadro(k).filter(q=>q.pos[0]==='GK').length>2)){p.pa=Math.max(p.pa,akdPa(k));p.ilk=p.ca;p.gs=G.sezon;p.akd=k;p.ozl=1;p.od=0;delete G.oy[p.i];G.akd.l.push(p)}
 for(const y of[15,16,16,17,17,17,18,18].slice(Math.min(6,G.akd.l.length)))akdGenc(k,y)}
const akdBul=i=>G.akd.l.find(p=>p.i===+i);
const akdBedel=()=>yuv(Math.max(.2,Math.exp((G.tk[G.kulup].rep-62)/6.5)*.12*(G.akd.s+1)));
function akdYatir(){const A=G.akd,t=G.tk[G.kulup],b=akdBedel();if(A.s>=5)return'Altyapı zaten en üst düzeyde.';if(A.y===G.sezon)return'Bu sezon yatırım yaptın. Yeni yatırım gelecek sezon yapılabilir.';if(t.butce<b)return'Transfer bütçen bu yatırıma yetmiyor.';t.butce=yuv2(t.butce-b);t.kasa-=b;A.y=G.sezon;A.s++;return''}
/* özel çalışma: genç takım ve A takımdan en çok üç oyuncu */
const odlar=()=>G.akd.l.concat(kadro(G.kulup)).filter(p=>p.od);
function odSec(p,t){if(!t){p.od=0;return''}if(!p.od&&odlar().length>=3)return'Aynı anda en çok üç oyuncuya özel çalışma verebilirsin.';p.od=t;return''}
function ozArt(p,d){const w=p.od&&odL(p)[p.od];for(let q=0;q<p.oz.length;q++)p.oz[q]=kis(p.oz[q]+d*.25*(w?w[1].includes(q)?2.4:.75:1),1,20)}
/* maçta oynamış gibi istatistik: kiralıklar ve genç takım */
function macYaz(p,sev){const g=gW[p.pos[0]]*.055*Math.pow(1+(p.ca-sev)/40,2),gol=poi(Math.max(.001,g)),as=poi(Math.max(.001,(p.pos[0]==='GK'?0:p.pos[0]==='CB'?.4:2.6)*.05));p.st.m++;p.st.g+=gol;p.st.a+=as;const n=kis(6.55+(p.ca-sev)*.035+gauss()*.9+gol*.7+as*.4,4,10);p.st.r+=n;p.frm.push(+n.toFixed(1));if(p.frm.length>5)p.frm.shift()}
/* ligdeki kulüpler, kiralık gencimize söz verdikleri süreyi verir */
function kirKoy(k,xi,S){for(const p of kadro(k))if(p.kir&&p.ev===G.kulup&&p.sns&&uygun(p)&&!xi.includes(p)&&rnd()<p.sns){const i=S.findIndex((x,j)=>p.pos.includes(x[0])&&xi[j]&&!xi[j].sns);if(i>=0)xi[i]=p}return xi}
const kiraliklar=()=>Object.values(G.oy).filter(p=>p.kir&&p.ev===G.kulup);
function akdHafta(){const A=G.akd,k=G.kulup;if(!A||A.k!==k)return;const s=A.l.length?topla(A.l,p=>p.ca)/A.l.length:48;
 for(const p of A.l){const d=(p.pa-p.ca)*.0085*(.95+A.s*.07)*(p.od?1.35:1)*(.6+rnd()*.8);p.ca=kis(p.ca+d,35,p.pa);ozArt(p,d);if(rnd()<.85)macYaz(p,s)}
 for(const p of kiraliklar())if(!G.lig.includes(p.t)&&!p.sak&&rnd()<yok(p.sns,.4))macYaz(p,G.tk[p.t].rep);
 const h=G.hafta;
 if(h===AKH){const n=ri(5,7),y=[];for(let i=0;i<n;i++)y.push(akdGenc(k,ri(15,16)));const e=[...y].sort((a,b)=>b.pa-a.pa)[0];postaAt('Altyapıya yeni gençler katıldı',`${n} genç oyuncu geldi. Hocaların en beğendiği isim ${e.n}, ${yas(e)} yaşında, ${MEVKI[e.pos[0]].toLocaleLowerCase('tr')}. Potansiyeli ${potA(e)}.`,{y:'kadro',g:'alt'})}
 else if(h===28){const b=A.l.filter(p=>yasS(p)>=20);if(b.length)postaAt('Altyapıda karar zamanı',`Yaşı dolan oyuncular sezon sonunda ayrılacak: ${b.map(p=>p.n).join(', ')}. Tutmak istediğini A takıma çıkar.`,{y:'kadro',g:'alt'})}
 else if(h&&h%7===0&&A.l.length){const e=A.l.filter(p=>p.st.m>2).sort((a,b)=>b.st.r/b.st.m-a.st.r/a.st.m)[0];if(e)postaAt('Genç takım raporu: '+e.n,`${e.st.m} maçta ${e.st.g} gol, ${e.st.a} asist, not ortalaması ${(e.st.r/e.st.m).toFixed(2).replace('.',',')}. ${e.ca>=G.tk[k].rep-13?'A takımda denenebilir.':'Gelişimi sürüyor.'}`,{y:'kadro',g:'alt'})}
 if(h&&h%9===0){const l=kiraliklar();if(l.length)postaAt('Kiralıklardan haber',l.slice(0,6).map(p=>`${p.n} (${tAd(p.t)}): ${p.st.m} maç, ${p.st.g} gol`).join('. ')+'.',{y:'kadro',g:'alt'})}}
/* sezon sonunda kaç yaşında olacak */
const yasS=p=>G.sezon+1-+p.dob.slice(0,4);
/* sezon devri: yeni sezon numarası atandıktan sonra */
function akdSezon(){const A=G.akd,g=[];if(!A||A.k!==G.kulup)return g;A.l=A.l.filter(p=>{p.st=bosSt();p.frm=[];p.ilk=p.ca;if(G.sezon-+p.dob.slice(0,4)>=20){g.push(p.n);return false}return true});
 for(const k of G.kgc||[]){for(const p of kadro(k))delete G.oy[p.i];delete G.tk[k]}G.kgc=[];return g}
function akdCikar(i){const p=akdBul(i),k=G.kulup;if(!p)return'Oyuncu bulunamadı.';if(kadro(k).length>=45)return'A takım kadron dolu (45).';const v=new Set(kadro(k).map(q=>q.no));if(v.has(p.no)){let n=30;while(v.has(n))n++;p.no=n}
 G.akd.l=G.akd.l.filter(q=>q!==p);p.st=bosSt();p.frm=[];p.kon=100;p.mor=88;p.sz=G.sezon+3;p.maas=yuv(Math.max(.03,maasBek(p)*.7));p.t=k;p.rol=null;G.oy[p.i]=p;return''}
/* potansiyel tahmini: tesis iyiyse aralık dar */
function potA(p){const s=G.akd.s,h=((p.i*37)%7-3)*(6-s)*.55,o=p.pa+h,g=(7-s)*1.1,y=x=>Math.round(kis((x-50)/8,.5,5)*2)/2,a=y(o-g),b=y(o+g),f=x=>String(x).replace('.',',');return(a===b?f(a):f(a)+'-'+f(b))+' / 5'}
/* ---- kiralama ---- */
const sansY=s=>s>=.7?'düzenli oynar':s>=.42?'sık sık oynar':s>=.2?'ara sıra oynar':'az oynar';
function oynaSans(p,k){if(G.lig.includes(k)){const o=kadro(k).filter(q=>q!==p&&q.pos.includes(p.pos[0])).map(q=>q.ca).sort((a,b)=>b-a),n={CB:2,CM:2}[p.pos[0]]||1;return kis(.75+(p.ca-yok(o[n-1],50))*.055,.06,.9)}return kis(.55+(p.ca-tkB(k).rep)*.045,.08,.92)}
function kiraTalip(p){const r=tohum(p.i*31+G.hafta+G.sezon*50),g=yas(p)<=21?15:7,al=Object.keys(KTK).filter(k=>/^T\d/.test(k)),h=[...new Set([...G.lig,...G.alt,...(ulkesi(G.kulup)==='Türkiye'?al:[]),...YD()])].filter(k=>{const t=tkB(k);return k!==G.kulup&&p.ca>=t.rep-g&&p.ca<=t.rep+7&&(!G.tk[k]||kadro(k).length<38)}),o=[];
 const ic=h.filter(k=>ulkesi(k)===ulkesi(G.kulup)),L=[ic,ic,ic,h];for(const l of L){const m=l.filter(k=>!o.includes(k));if(m.length)o.push(m[Math.floor(r()*m.length)])}return o.map(k=>({k,s:oynaSans(p,k)})).sort((a,b)=>b.s-a.s)}
function geriCagir(i){const p=G.oy[i];if(!p||p.ev!==G.kulup||!p.kir)return'Oyuncu kiralık değil.';if(!pencere())return'Kiralık oyuncular ancak transfer döneminde geri çağrılabilir.';p.t=G.kulup;p.kir=0;p.ev=null;p.sns=null;const v=new Set(kadro(p.t).filter(q=>q!==p).map(q=>q.no));if(v.has(p.no)){let n=2;while(v.has(n))n++;p.no=n}return''}

/* ---- ekran ---- */
const artY=p=>{const d=p.ca-yok(p.ilk,p.ca);return d>=.5?`<span class="iyi">+${d.toFixed(1).replace('.',',')}</span>`:'yeni'};
const altS=p=>`<button class="okt" data-a="aac:${p.i}">${forma(p)}<span class="oka"><b>${esc(p.n)}</b><small>${mvP(p)} ${yas(p)} yaş</small><span>${p.od?'<span class="et n">Özel çalışma</span>':''}${yasS(p)>=20?'<span class="et">Sezon sonu ayrılır</span>':''}</span></span><span class="okf"><b>${potA(p).replace(' / 5','')} yıldız</b><small>gelişim ${artY(p)}</small></span>${gucR(p.ca)}</button>`;
function altC(){const A=G.akd,l=[...A.l].sort((a,b)=>b.ca-a.ca),kr=kiraliklar(),od=odlar(),mz=Object.values(G.oy).filter(p=>p.akd===G.kulup).sort((a,b)=>b.ca-a.ca),h=G.hafta<=AKH?AKH-G.hafta+1:0;
 return `<div class="ser"><div><b>${A.s} / 5</b>Altyapı: ${AKS[A.s].toLocaleLowerCase('tr')}</div><div><b>${l.length}</b>Genç oyuncu</div><div><b>${od.length} / 3</b>Özel çalışma</div><div><b>${h?h+' hafta':'Gelecek yıl'}</b>Yeni gençlere</div></div>
 <div class="iki genis"><div><section><h2>Genç takım</h2><p class="sol kucuk">Dokun: özellikleri, özel çalışma, A takıma çıkarma ve kiralama.</p><div class="oks">${l.map(altS).join('')||'<p class="sol">Genç takımda oyuncu yok. Sezonun 21. haftasında yeni grup gelir.</p>'}</div></section></div>
 <div><section><h2>Altyapı yatırımı</h2><p>Seviye yükseldikçe daha yetenekli gençler gelir, daha hızlı gelişirler ve potansiyel tahmini netleşir.</p>${A.s>=5?'<p class="iyi">En üst düzeydesin.</p>':`<button class="dg" data-a="akdyat" ${A.y===G.sezon?'disabled':''}>${A.y===G.sezon?'Bu sezon yatırım yapıldı':`${A.s+1}. seviyeye çıkar (${para(akdBedel())})`}</button>`}</section>
 <section><h2>Kiradakiler</h2>${kr.length?`<table>${kr.map(p=>satirP(p,`<td style="white-space:normal">${esc(tAd(p.t))}</td><td>${p.st.m} maç<br><span class="mv">${p.st.g} gol</span></td>`)).join('')}</table>`:'<p class="sol">Kiraladığın oyuncu yok.</p>'}</section>
 <section><h2>Altyapıdan yetişenler</h2>${mz.length?`<table>${mz.slice(0,15).map(p=>satirP(p,`<td>${p.t===G.kulup?'Bizde':p.t?esc(tAd(p.t)):'Serbest'}</td><td>${gucP(p)}</td>`)).join('')}</table>`:'<p class="sol">A takıma çıkardığın gençler burada listelenir, satsan da izlersin.</p>'}</section></div></div>`}
const odC=p=>`<h3 style="margin-top:18px">Özel çalışma</h3><div class="sg sar">${[['','Yok'],...Object.entries(odL(p)).map(x=>[x[0],x[1][0]])].map(x=>`<button data-a="oda:${p.i},${x[0]}" aria-pressed="${(p.od||'')===x[0]}">${x[1]}</button>`).join('')}</div><p class="sol kucuk">Seçtiğin alan hızlı gelişir. Aynı anda en çok üç oyuncu.</p>`;
function akdAc(i){const p=akdBul(i);if(!p)return;const o=p.pos[0]==='GK'?OZK:OZ,s=p.st;ac(`<h2 style="padding-right:44px;margin-bottom:4px">${esc(p.n)}</h2><p class="sol">${MEVKI[p.pos[0]]}, ${yas(p)} yaş, genç takım</p><div class="bil"><div><b>${Math.round(p.ca)}</b>Güç</div><div><b>${potA(p)}</b>Potansiyel</div><div><b>${s.m?(s.r/s.m).toFixed(2).replace('.',','):'-'}</b>${s.m} maç, ${s.g} gol, ${s.a} asist</div></div><div class="sira"><button class="dg ana" data-a="akdal:${p.i}">A takıma çıkar</button><button class="dg" data-a="akdkir:${p.i}">Kiraya yolla</button><button class="dg teh" data-a="akdsil:${p.i}">Yolları ayır</button></div>${odC(p)}<h3 style="margin-top:18px">Özellikler</h3><div class="oz">${o.map((n,j)=>`<div><span>${n}</span><span>${ozR(p.oz[j])}</span></div>`).join('')}</div>`)}
function kirAc(i,not){const p=G.oy[i],l=kiraTalip(p);ac(`<h2 style="padding-right:44px">${esc(p.n)} nereye gitsin?</h2>${not?`<p class="kotu"><b>${esc(not)}</b></p>`:''}<p class="sol">Çok oynadığı yerde daha hızlı gelişir. Sezon sonunda döner.</p>${l.length?`<div class="oks">${l.map(x=>`<button class="okt" data-a="kirg:${i},${x.k}"><span>${arma(x.k,1)}</span><span class="oka"><b>${esc(tAd(x.k))}</b><small>${ulkesi(x.k)}, güç ${Math.round(tkB(x.k).rep)}</small></span><span class="okf"><b>${sansY(x.s)}</b><small>beklenen süre</small></span></button>`).join('')}</div>`:'<p>Şu an isteyen kulüp yok.</p>'}<p><button class="dg" data-a="oyuncu:${i}">Oyuncuya dön</button></p>`)}
if(typeof EE!=='undefined')Object.assign(EE,{aac(i){akdAc(i)},akdal(i){const p=akdBul(i),h=akdCikar(i);if(h)return bildir(h);kapat();son();bildir(p.n+' artık A takımda.')},
akdkir(i){if(!pencere())return bildir('Kiralama yalnız transfer döneminde yapılır.');const h=akdCikar(i);if(h)return bildir(h);son();kirAc(+i)},
akdsil(i){if(UI.asil!==i){UI.asil=i;return bildir('Oyuncu kulüpten ayrılacak. Emin isen tekrar bas.')}UI.asil=0;G.akd.l=G.akd.l.filter(p=>p.i!==+i);kapat();son()},
akdyat(){const h=akdYatir();bildir(h||`Altyapı ${G.akd.s}. seviyeye çıktı.`);son()},
oda(v){const [i,t]=v.split(','),a=akdBul(i),h=odSec(a||G.oy[i],t);if(h)return bildir(h);const y=$('.kut').scrollTop;kaydet();a?akdAc(i):oyuncuAc(+i);$('.kut').scrollTop=y},
kirg(v){const [i,k]=v.split(','),r=kiraya(+i,k);if(!r.ok)return kirAc(+i,r.y);kapat();son();bildir(`${G.oy[i].n}, ${tAd(k)} kulübüne kiralandı.`)},
gcag(i){const h=geriCagir(+i);bildir(h||'Oyuncu geri döndü.');kaydet();oyuncuAc(+i)}});
