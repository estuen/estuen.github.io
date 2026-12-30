// KULÜBE tesisler: G.tes={k,k0:başlangıç kapasitesi,tl:taraftar talebi,ls,lb,as,ab (seviye ve başlangıç seviyesi),is:{t:iş,h:kalan hafta,o:haftalık ödeme},dl:[son iç saha dolulukları],n:biten iş}.
// Hepsi kasadan ödenir: yarısı baştan, kalanı inşaat boyunca. Başlangıç seviyesi etkisizdir, yalnız yükseltmeler kazandırır. rnd kullanmaz.
const TSA=['','Temel','Orta','İyi','Çok iyi','Üst düzey'],TSK=90000,TSH={st:26,lo:18,an:22};
function tesKur(){const t=G.tk[G.kulup],s=Math.round(kis((t.rep-60)/6.5,1,4));return G.tes={k:G.kulup,k0:t.kap,tl:1,ls:s,lb:s,as:s,ab:s,is:null,dl:[],n:0}}
const tesL=()=>G.tes&&G.tes.k===G.kulup?G.tes:tesKur(),tesO=()=>Math.exp((G.tk[G.kulup].rep-62)/6.5);
const tesKol=()=>Math.min(TSK-G.tk[G.kulup].kap,Math.max(2500,Math.round(G.tk[G.kulup].kap*.12/100)*100));
/* iş bilgisi: bedel, hafta, kapalıysa sebep */
function tesIs(t){const T=tesL(),k=t==='st'?tesKol():0,s=t==='lo'?T.ls:T.as;return t==='st'?{b:yuv(k*.0026),h:TSH.st,k,son:k<500?'Stat en büyük hâlinde.':''}:{b:yuv(tesO()*(t==='lo'?.11:.13)*(s+1)*(s+1)),h:TSH[t],s,son:s>=5?'En üst düzeyde.':''}}
const TSB={st:'Stat',lo:'Loca ve mağaza',an:'Antrenman merkezi'};
function tesBas(t){const T=tesL(),i=tesIs(t),g=G.tk[G.kulup];if(i.son)return i.son;if(T.is)return`Önce ${kucH(TSB[T.is.t])} inşaatı bitmeli.`;if(g.kasa<i.b/2)return'Kasada baştan ödenecek yarısı yok.';g.kasa-=i.b/2;T.is={t,h:i.h,o:i.b/2/i.h,k:i.k};return''}
function tesHafta(){const T=tesL(),w=T.is,g=G.tk[G.kulup];if(!w)return;g.kasa-=w.o;if(--w.h>0)return;T.is=null;T.n++;g.rep+=.12;let y;if(w.t==='st'){g.kap+=w.k;T.tl=+(T.tl+.03).toFixed(3);y=`${g.stat} artık ${g.kap.toLocaleString('tr-TR')} kişilik.`}else if(w.t==='lo'){T.ls++;y=`Loca ve mağaza ${T.ls}. seviyede. Maç günü geliri %8 arttı.`}else{T.as++;y=`Antrenman merkezi ${T.as}. seviyede. Oyuncuların daha hızlı gelişecek.`}postaAt(TSB[w.t]+' inşaatı bitti',y,{y:'kulup'})}
/* maç günü: ham doluluk 1'i aşabilir, büyüyen stat bu fazlayı içeri alır */
const tesKap=t=>Math.round(t.kap*(tesL().is&&tesL().is.t==='st'?.92:1));
function tesSey(t,ham){const T=tesL(),k=tesKap(t),n=Math.round(Math.min(k,T.k0*Math.max(.2,ham*T.tl)));T.dl.unshift(+(n/k).toFixed(2));if(T.dl.length>8)T.dl.length=8;return n}
const tesGel=()=>1+.08*(tesL().ls-tesL().lb),tesGls=()=>1+.05*(tesL().as-tesL().ab),tesTop=()=>1+.015*(tesL().as-tesL().ab);
/* başarı taraftarı büyütür */
function tesSezon(sira,kupa){const T=tesL();T.tl=+kis(T.tl+(sira===1?.04:sira<4?.02:sira>12?-.02:0)+kupa*.02,.8,1.8).toFixed(3)}

/* ---- ekran ---- */
function tesisC(){const T=tesL(),g=G.tk[G.kulup],w=T.is,d=T.dl.length?topla(T.dl,x=>x)/T.dl.length:null,kg=T.dl.filter(x=>x>=.985).length,D_=(t,ad,durum_,y)=>{const i=tesIs(t),ben_=w&&w.t===t,tm=TSH[t];return `<section class="tsk"><h2>${ad}<small>${durum_}</small></h2><p>${y}</p>${ben_?`<div class="cub"><i style="width:${Math.round((1-w.h/tm)*100)}%"></i></div><p class="orta"><b>İnşaat sürüyor</b>, ${w.h} hafta kaldı.</p>`:i.son?`<p class="iyi">${i.son}</p>`:`<button class="dg ${w||g.kasa<i.b/2?'':'ana'}" data-a="tesbas:${t}" ${w?'disabled':''}>${t==='st'?`${i.k.toLocaleString('tr-TR')} koltuk ekle`:`${i.s+1}. seviyeye çıkar`}, ${para(i.b)}</button><p class="sol kucuk">${i.h} hafta sürer.${t==='st'?' Bu sürede stadın %8\'i kapalı kalır.':''}</p>`}</section>`};
 return `<div class="ser"><div><b class="${g.kasa<0?'kotu':''}">${para(g.kasa)}</b>Kasa</div><div><b>${g.kap.toLocaleString('tr-TR')}</b>Kapasite</div><div><b>${d==null?'-':'%'+Math.round(d*100)}</b>Doluluk</div><div><b>${T.n}</b>Biten iş</div></div>
 <div class="iki"><div>${D_('st',esc(g.stat),'',d==null?'İlk iç saha maçından sonra ne kadar dolduğunu görürsün.':d>.93?`Son ${T.dl.length} maçın ${kg} tanesi kapalı gişe. Büyütmek gelir getirir.`:d>.8?'Çoğu maç doluya yakın. Başarı geldikçe büyütmek mantıklı olur.':'Boş koltuk çok. Şimdi büyütmek kazandırmaz.')}${D_('lo','Loca ve mağaza',TSA[T.ls],'Her seviye maç günü gelirini %8 artırır.')}</div>
 <div>${D_('an','Antrenman merkezi',TSA[T.as],'Her seviyede oyuncular %5 daha hızlı gelişir, biraz daha çabuk toparlanır.')}<section class="tsk"><h2>Altyapı<small>${AKS[G.akd.s]}</small></h2><p>Daha yetenekli gençler getirir. Transfer bütçesinden ödenir.</p><button class="dg" data-a="git:kadro:alt">Altyapıya git</button></section></div></div>${ipu('Tesisler kasadan ödenir: yarısı baştan, kalanı inşaat boyunca haftalık. Aynı anda tek inşaat olur. Sezon sonunda yönetim kasadaki paranın yarısını alır, bu yüzden biriken parayı yatırıma çevirmek iyi fikirdir. Kasa eksiye düşerse yönetimin güveni azalır.')}`}
Object.assign(EE,{tesbas(t){if(UI.tso!==t){const i=tesIs(t);UI.tso=t;return bildir(`${para(i.b/2)} şimdi, ${para(i.b/2)} ${i.h} haftada ödenecek. Onaylıyorsan tekrar bas.`)}UI.tso='';const h=tesBas(t);if(h)bildir(h);son()}});
