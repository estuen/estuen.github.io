// KULÜBE gezinme: altta beş bölüm, üstte bölümün sayfaları (simgeler), telefonun geri hareketi; ana ekran, mesajlar ve kulüp sayfası.
// Yeni sayfa eklemek için BLM'ye satır ekle; sayfa adresi "bölüm:sayfa" biçimindedir (data-a="git:kadro:ant").
const ik=d=>`<svg class="ik" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const IKON={ayr:ik('<circle cx="5" cy="18" r="2.500"/><circle cx="19" cy="18" r="2.500"/><circle cx="12" cy="5" r="2.500"/><path d="M7 16l4-8M17 16l-4-8M8 18h8"/>'),ana:ik('<path d="M3 11l9-8 9 8M5 9.500V21h5v-6h4v6h5V9.500"/>'),kadro:ik('<path d="M8 3L2 7l3 5 2-1v10h10V11l2 1 3-5-6-4c-1 3-7 3-8 0z"/>'),taktik:ik('<path d="M3 4h18v16H3zM12 4v16"/><circle cx="12" cy="12" r="3"/>'),lig:ik('<path d="M7 4h10v6a5 5 0 0 1-10 0zM7 6H3c0 4 2 5 4 5M17 6h4c0 4-2 5-4 5M12 15v5M8 20h8"/>'),transfer:ik('<path d="M4 8h15l-4-4M20 16H5l4 4"/>'),kulup:ik('<path d="M4 4h16v8c0 5-4 7-8 9-4-2-8-4-8-9zM12 4v17"/>'),
mek:ik('<path d="M3 5h18v14H3zM3 7l9 6 9-6"/>'),tkv:ik('<path d="M4 5h16v15H4zM4 10h16M8 3v4M16 3v4"/>'),kis:ik('<circle cx="9" cy="8" r="3.500"/><path d="M2.500 20c0-4 3-6 6.500-6s6.500 2 6.500 6M16 4.800a3.400 3.400 0 0 1 0 6.400M18.500 14.500c2 .9 3 2.800 3 5.500"/>'),
yuz:ik('<circle cx="12" cy="12" r="9"/><path d="M8 14.500c2 2.600 6 2.600 8 0M9 9.500v.1M15 9.500v.1"/>'),ant:ik('<path d="M3 9.500v5M6.500 6.500v11M17.500 6.500v11M21 9.500v5M6.500 12h11"/>'),fid:ik('<path d="M12 21v-9M12 13c0-4.500-3-7-8-7 0 4.500 3 7 8 7zM12 10.500C12 7 15 4 20 4c0 4.500-3 6.500-8 6.500"/>'),lis:ik('<path d="M10 6h11M10 12h11M10 18h11M3 6l1.500 1.500L7 4.800M3 12l1.500 1.500L7 10.800M3 18l1.500 1.500L7 16.800"/>'),
aya:ik('<path d="M3 7h9M18 7h3M3 17h3M12 17h9"/><circle cx="15" cy="7" r="2.500"/><circle cx="9" cy="17" r="2.500"/>'),blg:ik('<path d="M5 3h14v18H5zM5 9h14M5 15h14"/>'),set:ik('<circle cx="5" cy="18" r="2.200"/><path d="M7.500 16.500C11 14 9.500 7.500 19 7M15.500 3.500L19 7l-3.500 3.500"/>'),byr:ik('<path d="M7 21V3l11 4-11 4M4 21h7"/>'),kay:ik('<path d="M6 3h12v18l-6-5-6 5z"/>'),hed:ik('<circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="2"/><path d="M12 2v5M12 17v5M2 12h5M17 12h5"/>'),
ara:ik('<circle cx="10.500" cy="10.500" r="6.500"/><path d="M15.500 15.500L21 21"/>'),yil:ik('<path d="M12 3l2.700 5.700 6.300.8-4.600 4.300 1.200 6.200-5.600-3.100L6.400 20l1.200-6.200L3 9.500l6.300-.8z"/>'),goz:ik('<path d="M2 12c4-7 16-7 20 0-4 7-16 7-20 0z"/><circle cx="12" cy="12" r="3"/>'),kon:ik('<path d="M4 4h16v11h-9l-5 5v-5H4z"/>'),hab:ik('<path d="M3 4h14v16H5a2 2 0 0 1-2-2zM17 9h4v9a2 2 0 0 1-2 2h-2M7 8h6M7 12h6M7 16h4"/>'),
tab:ik('<path d="M4 4h16v16H4zM4 9.300h16M4 14.600h16M9.500 4v16"/>'),cub:ik('<path d="M5 20v-8M12 20V4M19 20v-6"/>'),dun:ik('<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3.500 4 3.500 14 0 18M12 3c-3.500 4-3.500 14 0 18"/>'),
oyn:ik('<path d="M7 4l13 8-13 8z"/>'),dur:ik('<path d="M8 4v16M16 4v16"/>'),hiz:ik('<path d="M3 5l8 7-8 7zM12.500 5l8 7-8 7z"/>'),bit:ik('<path d="M5 4l11 8-11 8zM20 4v16"/>'),fks:ik('<path d="M3 5h6v5H3zM15 5h6v5h-6zM3 14h6v5H3zM15 14h6v5h-6zM9 7.500h6M9 16.500h6"/>'),men:ik('<path d="M4 6h16M4 12h16M4 18h16"/>')};
/* [bölüm, ad, [[sayfa, kısa ad, simge, uzun ad]]] */
const BLM=[['ana','Ana Sayfa',[]],['mes','Mesajlar',[]],['fik','Fikstür',[]],['tak','Takvim',[]],
['kadro','Kadro',[['','Oyuncular','kadro'],['ant','Antrenman','ant'],['oda','Soyunma','yuz','Soyunma odası'],['alt','Altyapı','fid'],['plan','Planlama','lis','Kadro planlaması'],['soz','Sözleşme','blg','Sözleşme masası']]],
['taktik','Taktik',[['','Diziliş','taktik'],['talimat','Talimat','aya','Talimatlar'],['sema','Şemalar','ayr','Kurulum ve pres şemaları'],['rakip','Rakip','hed','Rakibe özel'],['set','Setler','set','Hücum setleri'],['duran','Duran top','byr','Duran toplar'],['kayit','Planlar','kay','Kayıtlı planlar']]],
['analiz','Analiz',[['','Rakip','hed','Sıradaki rakip'],['takim','Takımlar','cub','Takım analizi'],['mac','Maçlar','tab','Maç analizi'],['oyuncu','Oyuncular','kadro','Oyuncu istatistikleri'],['lig','Lig','lig','Lig karşılaştırması'],['rapor','Raporlar','lis','Taktik raporların']]],
['transfer','Transfer',[['','Ara','ara','Oyuncu ara'],['oner','Öneriler','yil','Gözlemci önerileri'],['takip','Takip','goz','Gözlem ve takip'],['gorus','Görüşmeler','kon'],['haber','Haberler','hab','Transfer haberleri']]],
['lig','Lig',[['','Puan','tab','Puan durumu'],['krallik','Krallar','yil','Krallıklar'],['kupa','Kupalar','lig'],['dunya','Dünya','dun','Diğer ligler']]],
['kulup','Kulüp',[['','Yönetim','kulup','Yönetim ve para'],['e','Ekip','kis','Yardımcı ekip'],['t','Tesisler','ana'],['h','Kariyerim','kay'],['m','Müze','lig']]]];
const BLS={mes:'mek',fik:'fks',tak:'tkv',analiz:'cub'},blS=k=>IKON[BLS[k]||k];
/* her bölümün açık sayfası UI'da tutulur; ILK: ilk sayfanın iç adı */
const ALTS={kadro:'kas',taktik:'tks',transfer:'ts',lig:'ls',analiz:'ans',kulup:'kls'},ILK={taktik:'kadro',transfer:'ara',kulup:'k'};
const altY=b=>{const v=UI[ALTS[b]]||'';return v===ILK[b]?'':v};
const bekler=p=>(p.tk||p.is||p.odt)&&!p.ok,anlS=()=>Object.keys(G.anlasma).filter(i=>G.oy[i]);
const mesN=()=>G.posta.filter(p=>bekler(p)&&!p.tk||!p.gr&&!p.ok&&!p.tk).length+tkGr().length;
const rozS=(b,k)=>G.dst?0:b==='kadro'&&k==='oda'?G.posta.filter(p=>p.odt&&!p.ok).length:b==='transfer'&&k==='gorus'?anlS().length:0;
const roz=n=>n?`<i>${n}</i>`:'',navR=b=>b==='mes'?mesN():b==='transfer'?anlS().length:0;
const altL=b=>{const B=BLM.find(x=>x[0]===b);return B?B[2].filter(x=>!G.dst||x[0]!=='rakip'):[]};
/* telefonda dar menüye sığsın diye iki sayfa ana sayfasının altında durur; yan çevrilince ve bilgisayarda hepsi görünür */
const GRP={duran:['set',['Hücum setleri','Duran toplar']]};
const altD=(b,uz)=>altL(b).map(([k,ad,i,u])=>`<button data-a="git:${b}:${k}" class="${GRP[k]?'gz':GRP[altY(b)]&&GRP[altY(b)][0]===k&&b==='taktik'?'ga':''}" ${u&&!uz?`aria-label="${u}"`:''} ${k===altY(b)?'aria-current="page"':''}>${IKON[i]}<span>${uz&&u||ad}</span>${roz(rozS(b,k))}</button>`).join('');
const grpC=b=>{const a=altY(b),g=b==='taktik'&&Object.keys(GRP).find(k=>k===a||GRP[k][0]===a);return g?`<div class="sg gsg">${[GRP[g][0],g].map((k,i)=>`<button data-a="git:taktik:${k}" aria-pressed="${a===k}">${GRP[g][1][i]}</button>`).join('')}</div>`:''};
const smgC=b=>altL(b).length?`<div class="smg">${altD(b)}</div>${grpC(b)}`:'';
/* S: [bölüm, ad, simge, rozet] */
const navC=S=>`<nav aria-label="Bölümler"><div>${S.map(([k,ad,i,n])=>`<button data-a="git:${k}" ${UI.ek===k?'aria-current="page"':''}>${IKON[i]}<span>${ad}</span>${roz(n)}</button>${UI.ek===k&&altL(k).length?`<div class="nas">${altD(k,1)}</div>`:''}`).join('')}</div></nav>`;

/* asıl menü. Bilgisayarda soldaki panel: bölümler birbirinden bağımsız açılır kapanır ve öyle kalır. Telefonda altta altı düğme, gerisi "Menü" penceresinde */
const NAL=['ana','mes','kadro','taktik','transfer'];let NAK=null;
const nakL=()=>{if(!NAK){try{NAK=JSON.parse(localStorage.getItem('kulube.menu'))}catch(e){}if(!Array.isArray(NAK))NAK=['lig','kulup']}return NAK};
/* sol panel ve telefondaki Menü: [kategori, ad, [[adres, ad, simge]]]. Kategoriler ayrı ayrı açılır kapanır, kapalı olanlar cihazda saklanır */
const PAN=(()=>{const L=b=>BLM.find(x=>x[0]===b)[2].map(([k,ad,i,u])=>[b+':'+k,u||ad,i]);return[['','',[['ana','Ana Sayfa','ana'],['mes','Mesajlar','mek']]],['mac','Maç',[['fik','Fikstür','fks'],['tak','Takvim','tkv'],...L('analiz').slice(0,1)]],['kadro','Takım',L('kadro')],['taktik','Taktik',L('taktik')],['analiz','Analiz',L('analiz').slice(1)],['transfer','Transfer',L('transfer')],['lig','Lig',L('lig')],['kulup','Kulüp',L('kulup')]]})();
const panS=()=>UI.ek+(ALTS[UI.ek]&&UI.ek!=='fik'?':'+altY(UI.ek):''),panR=v=>{const [b,a]=v.split(':');return a==null?navR(b):rozS(b,a)},panK=v=>(PAN.find(g=>g[2].some(x=>x[0]===v))||[''])[0];
function navP(){const k_=nakL(),s=panS();return `<div class="npan">${PAN.map(([k,ad,L])=>{const kp=k&&k_.includes(k);return `<div class="ng">${k?`<button class="ngb" data-a="ngr:${k}" aria-expanded="${!kp}"><span>${ad}</span>${kp?roz(topla(L,x=>panR(x[0]))):''}${ik('<path d="M6 9l6 6 6-6"/>')}</button>`:''}${kp?'':L.map(([v,n,i])=>`<button class="nt" data-a="git:${v}" ${v===s?'aria-current="page"':''}>${IKON[i]}<span>${n}</span>${roz(panR(v))}</button>`).join('')}</div>`}).join('')}</div>`}
function navB(){const d=!NAL.includes(UI.ek);return `<nav class="ny" aria-label="Bölümler"><div class="nbar">${NAL.map(k=>`<button data-a="git:${k}" ${UI.ek===k?'aria-current="page"':''}>${blS(k)}<span>${BLM.find(x=>x[0]===k)[1]}</span>${roz(navR(k))}</button>`).join('')}<button data-a="menuac" ${d?'aria-current="page"':''}>${IKON.men}<span>Menü</span></button></div>${navP()}</nav>`}
const menuAc=()=>{const s=panS();ac(`<h2 style="padding-right:44px">Menü</h2><div class="mnu">${PAN.filter(g=>g[0]).map(([k,ad,L])=>`<section><h3>${ad}</h3><div>${L.map(([v,n,i])=>`<button data-a="git:${v}" ${v===s?'aria-current="page"':''}>${IKON[i]}<span>${n}</span>${roz(panR(v))}</button>`).join('')}</div></section>`).join('')}</div>`)};

/* ---- sayfa değiştirme ve geri ---- */
const YK=['ek','kas','tks','ts','ls','ans','tur','av','bz','kls','pls','ant_','anm','ank','fkt'];let YOL=[],HN=0;
try{HN=(history.state&&history.state.kn)||0}catch(e){}
const itele=()=>{try{history.pushState({kn:HN+1},'');HN++}catch(e){}},koru=()=>{if(!HN)itele()};
function gitS(b,a=''){kapat();if(b==='ana'&&a){b=a;a=''}if(b==='lig'&&a==='fikstur'){b='fik';a=''}if(UI.ek!==b||ALTS[b]&&altY(b)!==a){const o={y:scrollY};for(const k of YK)o[k]=UI[k];YOL.push(o);if(YOL.length>40)YOL.shift();itele()}UI.ek=b;if(ALTS[b])UI[ALTS[b]]=a||ILK[b]||'';{const L=nakL(),i=L.indexOf(panK(panS()));if(i>=0){L.splice(i,1);try{localStorage.setItem('kulube.menu',JSON.stringify(L))}catch(e){}}}UI.tduz=0;UI.yds=0;UI.trz=null;ciz();scrollTo(0,0)}
function geriGit(){const o=YOL.pop();if(!o)return 0;for(const k of YK)UI[k]=o[k];ciz();scrollTo(0,o.y);return 1}
const basaDon=()=>{UI.ek='ana';YOL=[]};
/* telefonun geri hareketi: önce pencereyi kapatır, sonra önceki sayfaya döner; maçtan çıkarmaz */
addEventListener('popstate',e=>{const n=(e.state&&e.state.kn)||0;if(n>=HN){HN=n;return}HN=n;if(!$('#pencere').hidden){E.kapat();return itele()}if(M)return itele();if(G?geriGit():acGeri())return;if(n)history.back()});

/* açılır kapanır bölüm: açık kalanlar UI.d içinde */
const kat=(id,ad,ic,ek='',sag='')=>`<details class="kat" data-d="${id}" ${UI.d[id]?'open':''}><summary><b>${ad}</b><small>${ek}</small>${sag}</summary><div>${ic}</div></details>`;
const ipu=(t,ad='Nasıl çalışır?')=>`<details class="ip"><summary>${ad}</summary><p>${t}</p></details>`;
document.addEventListener('toggle',e=>{const d=e.target.dataset&&e.target.dataset.d;if(d)UI.d[d]=e.target.open},true);
/* dokununca bir yere götüren satır; d: ac acil, dk dikkat, yn yeni */
const ils=(a,b,y,d='')=>`<button class="ils" data-a="${a}"><i class="${d}"></i><span><b>${b}</b>${y?`<small>${y}</small>`:''}</span></button>`;

/* ---- ana ekran ---- */
const macKal=()=>benimMac()?gunNo(G.kp.gd)-gunNo(G.gun||G.kp.gd):0;
/* yapılacaklar: [önem, başlık, açıklama, işlem] */
function isler(){const L=[],e=(r,b,y,a)=>L.push([r,b,y,a]),k=G.kulup,t=G.tk[k],bm=benimMac(),xi=benim11(),kl=macKal(),ad=l=>l.slice(0,3).map(kisa).join(', ')+(l.length>3?` ve ${l.length-3} kişi daha`:'');
 for(const g of tkGr())e(2,tkB1(g),tkB2(g),'tkl:'+g[0].i);for(const p of G.posta)if(bekler(p)&&!p.tk)e(2,p.b,p.is?'Başka bir kulüp seni istiyor':'Cevabını bekliyor','mes:'+p.id);
 if(oda().sr)e(2,'Basın seni bekliyor','Gazetecilerin bir sorusu var','bsn');
 for(const i of anlS())e(2,G.oy[i].n+' imza bekliyor',G.anlasma[i].kira?'Kiralamayı tamamla':'Kulübüyle anlaştın, sıra oyuncuda','oyuncu:'+i);
 if(bm){if(xi.some(p=>!p))e(2,'Sahaya çıkacak 11 oyuncun yok','Dokun, altyapıdan tamamlayalım','eksik');
  const d=G.tak.xi.map((i,j)=>[G.oy[i],xi[j]]).filter(([p,q])=>p&&q&&p.t===k&&!uygun(p)),y=xi.filter(p=>p&&p.kon+kl*4.4<76);
  if(d.length===1)e(1,`${kisa(d[0][0])} ${d[0][0].sak?'sakat':'cezalı'}`,`Yerine ${kisa(d[0][1])} oynayacak`,'git:taktik');else if(d.length)e(1,`${d.length} oyuncun bu maçta yok`,ad(d.map(x=>x[0])),'git:taktik');
  if(y.length)e(1,y.length>1?`${y.length} oyuncu maça yorgun çıkacak`:`${kisa(y[0])} maça yorgun çıkacak`,y.length>1?ad(y):`Kondisyonu %${Math.round(y[0].kon)}`,'git:taktik');
  }
 if(pencere()&&pencereH()===1)e(1,'Transfer dönemi kapanıyor','Son 1 hafta','git:transfer');
 if(G.hafta>=penH()[1]){const s=kadro(k).filter(p=>p.sz===G.sezon+1&&!p.kir&&!p.on&&p.ca>=t.rep-4);if(s.length)e(1,s.length>1?`${s.length} önemli oyuncunun sözleşmesi bitiyor`:`${kisa(s[0])} sözleşmesinin sonunda`,'Yenilemezsen bedelsiz ayrılır','git:kadro:plan')}
 for(const [,b,a] of hzEk())e(1,b,'Göreve yeni başladın',a);if(bm&&xi.every(Boolean)&&!kadOnay())e(1,G.on?'Kadro değişti, yeniden onayla':'İlk 11 ve yedekleri kur','Kadro onay bekliyor','git:taktik');
 const eb=Object.keys(EKR).filter(r=>!ekpL()[r]);if(eb.length)e(1,`${EKR[eb[0]][0]} arıyoruz`,'Bu görev boş','kulgit:e');
 if(t.kasa<0)e(1,'Kasa ekside',para(t.kasa),'git:kulup');if(G.guven<25)e(1,'Koltuğun tehlikede',`Yönetim güveni %${Math.round(G.guven)}`,'git:kulup');
 return L.sort((a,b)=>b[0]-a[0])}
/* eksik kadroyu altyapıdan 11'e tamamlar; genç takımda uygun kimse yoksa yeni genç gelir */
function gencTamam(){const c=[],k=G.kulup;for(let z=0;z<12;z++){const i=benim11().findIndex(p=>!p);if(i<0&&kadro(k).filter(uygun).length>10)break;const m=i<0?'CM':dizi()[i][0],p=G.akd.l.filter(q=>(q.pos[0]==='GK')===(m==='GK')).sort((x,y)=>y.ca*alisk(y,m)-x.ca*alisk(x,m))[0]||(q=>{q.pos=[m];q.oz=ozUret(q).map(x=>+x.toFixed(1));return q})(akdGenc(k,17));if(akdCikar(p.i))break;c.push(p)}return c}
const eksikAc=()=>ac('<h2>Kadron eksik</h2><p>Sahaya çıkacak 11 sağlam oyuncun yok. Altyapıdaki gençleri A takıma çıkarıp kadroyu tamamlayabiliriz.</p><button class="dg ana tam" data-a="genc11">Altyapıdan tamamla</button><div class="iks"><button class="dg" data-a="git:transfer">Transfere git</button><button class="dg" data-a="git:kadro:alt">Kendim seçeyim</button></div>');
/* uzun takım adları telefonda kelime ortasından bölünmesin diye küçülür */
const uzA=k=>tAd(k).split(' ').some(w=>w.length>11)?' uzn':'';
const isS=x=>ils(x[3],esc(x[1]),esc(x[2]),x[0]>1?'ac':'dk');
function genelC(){const k=G.kulup,T=puan(),bm=benimMac(),s=siraKulup(k),L=isler(),P=G.posta.filter(p=>!bekler(p)).slice(0,3),mo=morO(kadro(k).sort((x,y)=>y.ca-x.ca).slice(0,18));
 return `<div class="anag">${fikS()}<div class="kol1">${bm?afis(bm,T):`<div class="pn afs">${arma(k)}<h2>Sezon tamamlandı</h2><p>${esc(tAd(k))} ligi ${s}. bitirdi.</p><button class="dg ana tam" data-a="sezon">Sezonu kapat</button></div>`}
 <section class="isb"><h2>Yapılacaklar</h2>${L.slice(0,UI.isa?99:6).map(isS).join('')||`<p class="sol">${bm?'Kadron onaylı, bekleyen iş yok.':'Bekleyen iş yok.'}</p>`}${L.length>6&&!UI.isa?`<button class="bag" data-a="isa">${L.length-6} iş daha</button>`:''}</section>
 <section class="msb"><h2>Son mesajlar</h2>${P.map(mesS).join('')||'<p class="sol">Mesaj yok.</p>'}<button class="bag" data-a="git:mes">Bütün mesajlar</button></section></div>
 <div class="kol2"><div class="ser">${[['lig',s+'.',T[s-1].p+' puan',''],['kulup','%'+Math.round(G.guven),'Yönetim',G.guven<25?'kotu':G.guven<50?'orta':'iyi'],['kadro:oda','%'+Math.round(mo),'Moral',mo<48?'kotu':mo<62?'orta':'iyi'],['transfer',para(G.tk[k].butce),'Bütçe','']].map(x=>`<button data-a="git:${x[0]}"><b class="${x[3]}">${x[1]}</b>${x[2]}</button>`).join('')}</div>
 ${bm&&(G.takt||[]).length?`<section class="pls"><h2>Maç planın</h2>${planS()}</section>`:''}<section class="pnb"><h2>Puan durumu</h2>${miniPuan()}</section></div></div>`}

/* ---- kupalar ---- */
/* ülkenin kupası, Avrupa kupaları ve UEFA puanları; bizim kupamız açık gelir */
function kupaSec(){if(['K','UEFA',...AVR].includes(UI.tur))return UI.tur;const K=G.kp,k=G.kulup;return AVR.find(c=>K.lp[c].includes(k)||(K.T[c].p||[]).flat().includes(k)||['O2','O3','OP'].some(t=>(K.T[c].k[t]||[]).some(r=>!r.w&&(r.a===k||r.b===k))))||'K'}
function kupalarC(){const c=kupaSec();return `<div class="dar">${secB('tns',[['K',G.ulke==='Türkiye'?'Türkiye':'Ülke'],['CL','Şampiyonlar'],['EL','Avrupa'],['ECL','Konferans'],['UEFA','UEFA']],c)}</div>`+`<div class="pn">${c==='UEFA'?'':`<h2>${TN[c]}</h2>`}${c==='UEFA'?uefaC():c==='K'?kupaC():avrupaC(c)}</div>`}

/* ---- mesajlar ---- */
const mesS=p=>ils('mes:'+p.id,esc(p.b),esc(p.ok&&p.son?p.son:p.m),bekler(p)?'ac':!p.gr?'yn':'');
const GTY={lig:'Ayrıntıya',transfer:'Transfere',kadro:'Kadroya',kulup:'Kulübe',taktik:'Taktiğe'};
const mesD=p=>p.ok&&p.son?`<p><b>${esc(p.son)}</b></p>`:p.odt?odtD(p):p.is?`<div class="sira"><button class="dg ana" data-a="iskabul:${p.id}">${UI.is===p.id?'Eminim, geçiyorum':'Kabul et'}</button><button class="dg" data-a="isret:${p.id}">Reddet</button><button class="dg" data-a="takim:${p.is.k}">Takıma bak</button></div>`:p.o&&G.oy[p.o]?`<button class="dg ana" data-a="oyuncu:${p.o}">Oyuncuya git</button>`:p.y?`<button class="dg ana" data-a="pgit:${p.y},${p.g||''}">${GTY[p.y]} git</button>`:'';
function mesAc0(id){const p=G.posta.find(q=>q.id===+id);if(!p)return;if(p.tk&&!p.ok&&G.oy[p.tk.p])return E.tkl(p.tk.p);if(!p.gr){p.gr=1;kaydet()}UI.mes=p.id;ac(`<h2 style="padding-right:44px">${esc(p.b)}</h2><p>${esc(p.m)}</p>${mesD(p)}`)}

/* ---- kulüp ve kariyer ---- */
function kulupC(){const t=G.tk[G.kulup],K=G.kariyer,s=UI.kls||'k',bil=l=>`<div class="bil">${l.map(([b,a,c])=>`<div><b class="${c||''}">${b}</b>${a}</div>`).join('')}</div>`,ust='',alt_=`<section><h2>Kayıt</h2><p class="sol">Oyun her adımda bu cihaza kaydedilir${bulut?', hesabına da yedeklenir':''}.</p><div class="sira">${cvKayC()}<button class="dg" data-a="menu">Ana menüye dön</button></div></section>`;
 if(s==='h')return ust+kariyerC(bil,alt_);if(s==='m')return ust+kariyerC(bil,'',1);if(s==='e')return ust+ekipC();if(s==='t')return ust+tesisC();
 return ust+`<div class="iki"><div><section><h2>Yönetim</h2>${guvenC()}<h3 style="margin-top:16px">Sezon hedefleri</h3><table>${hedefler().map(hedefT).join('')}</table><p class="sol kucuk" style="margin-top:8px">Tutturduğun hedefin parası sezon sonunda bütçene eklenir.</p></section><section><h2>Taraftar</h2>${trC()}<p class="sol">${esc(t.stat)}, ${t.kap.toLocaleString('tr-TR')} kişilik.</p></section></div>
 <div><section><h2>Para</h2>${bil([[para(t.kasa),'Kasa',t.kasa<0?'kotu':''],[para(t.butce),'Transfer bütçesi'],[para(maasPay(G.kulup)),'Boş maaş payı'],[para(topla(kadro(G.kulup),p=>p.maas)),'Yıllık maaş'],[para(t.maasB),'Maaş sınırı'],[para(t.gelir*TUR),'Yayın, sponsor']])}${dengeC()}<button class="bag" data-a="kls:t">Kasadaki parayı tesislere yatır</button></section>${alt_}</div></div>`}
Object.assign(EE,{kulgit(s){gitS('kulup',s==='k'?'':s)},git(v){const [b,a]=v.split(':');gitS(b,a)},menuac(){menuAc()},
ngr(k){const L=nakL(),i=L.indexOf(k);i<0?L.push(k):L.splice(i,1);try{localStorage.setItem('kulube.menu',JSON.stringify(L))}catch(e){}const p=document.querySelector('.npan'),y=p.scrollTop;p.outerHTML=navP();document.querySelector('.npan').scrollTop=y},mes(i){mesAc(+i)},isa(){UI.isa=1;ciz()},eksik(){eksikAc()},genc11(){const c=gencTamam();kapat();son();bildir(c.length?`${c.map(kisa).join(', ')} A takıma çıktı.`:'Kadron tamam.')},kls(v){gitS('kulup',v==='k'?'':v)}});
